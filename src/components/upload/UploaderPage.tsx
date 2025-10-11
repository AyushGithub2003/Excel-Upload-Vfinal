import React, { useState } from 'react';
import { Title, Select, FileButton, Button, Menu, ActionIcon, Tooltip, useMantineColorScheme, useComputedColorScheme, TextInput } from '@mantine/core';
import { MaterialReactTable, type MRT_ColumnDef } from 'material-react-table';
import * as XLSX from 'xlsx';
import './UploaderPage.css';
import { FaFileExcel, FaEdit, FaTrash, FaUpload, FaCheck, FaListUl, FaSun, FaMoon, FaSearch } from "react-icons/fa";
import { showNotification } from '@mantine/notifications';
import { getTables, validateHeaders, uploadFile } from '../../api/uploader';
import type { HeaderValidationResponse } from '../../api/uploader';
import EditHeaderModal from './EditHeaderModal';
import { Loader, Modal } from '@mantine/core';
import wissenLogo from '../../assets/wissenlogo.png';

function excelDateToJSDate(serial: number): string {
    const utc_days = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    const date_info = new Date(utc_value * 1000);
    return date_info.toISOString().split('T')[0];
}

function isLikelyExcelDate(value: any): boolean {
    return typeof value === 'number' && value > 20000 && value < 60000;
}

function detectDateColumns(data: any[]): string[] {
    if (!data.length) return [];
    const headers = Object.keys(data[0]);
    const dateKeywords = ['date', 'dob'];
    return headers.filter(header => {
        const lowerHeader = header.toLowerCase();
        return dateKeywords.some(keyword => lowerHeader.includes(keyword));
    });
}

function truncate(str: string, n: number) {
    return str.length > n ? str.slice(0, n - 1) + '…' : str;
}

function inferColumnTypes(data: any[], headers: { key: string, name: string }[]) {
    const types: Record<string, string> = {};
    headers.forEach(h => {
        let type = 'STRING';
        for (let i = 0; i < data.length; i++) {
            const value = data[i][h.key];
            if (value === "" || value === null || value === undefined) continue;
            if (typeof value === 'number') {
                type = 'INT';
                break;
            }
            if (typeof value === 'string' && /^\d+$/.test(value)) {
                type = 'INT';
                break;
            }
            if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
                type = 'DATE';
                break;
            }
        }
        types[h.name] = type;
    });
    return types;
}

const UploaderPage: React.FC = () => {
    const { setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme('light');
    const colorScheme = computedColorScheme;
    const [selectedTable, setSelectedTable] = useState<string | null>(null);
    const [tables, setTables] = useState<string[]>([]);
    const [file, setFile] = useState<File | null>(null);
    const [columns, setColumns] = useState<MRT_ColumnDef<any>[]>([]);
    const [data, setData] = useState<any[]>([]);
    const [invalidHeaders, setInvalidHeaders] = useState<string[]>([]);
    const [isValidated, setIsValidated] = useState(false);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [headers, setHeaders] = useState<{ key: string, name: string }[]>([]);
    const [headerEditIdx, setHeaderEditIdx] = useState<number | null>(null);
    const [headerEditValue, setHeaderEditValue] = useState('');
    const [headerEditSuggestion, setHeaderEditSuggestion] = useState<string | null>(null);
    const [headerMappings, setHeaderMappings] = useState<any[]>([]);
    const [unmatchedExcelHeaders, setUnmatchedExcelHeaders] = useState<string[]>([]);
    const [missingTableColumns, setMissingTableColumns] = useState<string[]>([]);
    const headerMappingsRef = React.useRef<any[]>([]);
    const [editedHeaders, setEditedHeaders] = useState<Set<string>>(new Set());
    const [uploadErrors, setUploadErrors] = useState<string[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadChoiceModalOpen, setUploadChoiceModalOpen] = useState(false);

    React.useEffect(() => {
        getTables().then((data) => {
            let tables: string[] = [];
            if (typeof data === 'string') {
                try {
                    tables = JSON.parse(data);
                } catch {
                    tables = [];
                }
            } else if (Array.isArray(data)) {
                tables = data;
            }
            setTables(tables);
        }).catch(() => setTables([]));
    }, []);
    console.log(invalidHeaders)
    const handleFileUpload = (uploadedFile: File | null) => {
        setData([]);
        setHeaders([]);
        setColumns([]);
        setIsValidated(false);
        setInvalidHeaders([]);
        setValidationError(null);
        setHeaderMappings([]);
        setUnmatchedExcelHeaders([]);
        setMissingTableColumns([]);
        setFile(null);
        setUploadErrors([]);

        if (uploadedFile) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const data = new Uint8Array(e.target?.result as ArrayBuffer);
                const workbook = XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: '' });
                const jsonData = worksheet;
                if (jsonData.length > 0) {
                    const headers = Object.keys(jsonData[0] as object);
                    const headerMap = headers.map(h => ({ key: h, name: h }));
                    const dateColumns = detectDateColumns(jsonData);
                    const convertedData = jsonData.map(row => {
                        const convertedRow: Record<string, any> = (row && typeof row === 'object') ? { ...row } : {};
                        dateColumns.forEach(col => {
                            if (isLikelyExcelDate(convertedRow[col])) {
                                convertedRow[col] = excelDateToJSDate(convertedRow[col]);
                            }
                        });
                        return convertedRow;
                    });
                    setHeaders(headerMap);
                    setColumns(generateColumns(headerMap, headerMappings));
                    setData(convertedData);
                    setFile(uploadedFile);
                }
            };
            reader.readAsArrayBuffer(uploadedFile);
        }
    };

    const handleCellEdit = (rowIdx: number, key: string, value: string) => {
        setData(prev =>
            prev.map((row, idx) => {
                if (idx !== rowIdx) return row;

                const originalValue = row[key];
                let newValue: any = value;

                if (typeof originalValue === 'number') {
                    if (value === "") {
                        newValue = "";
                    } else {
                        const parsed = parseFloat(value);
                        newValue = !isNaN(parsed) ? parsed : originalValue;
                    }
                } else if (
                    originalValue instanceof Date ||
                    (typeof originalValue === 'string' && /^\d{4}-\d{2}-\d{2}/.test(originalValue))
                ) if (/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {
                    const parsedDate = new Date(value);
                    newValue = isNaN(parsedDate.getTime()) ? value : parsedDate;
                } else {
                    newValue = value;
                }

                return { ...row, [key]: newValue };
            })
        );
    };

    const handleDeleteRow = (rowIdx: number) => {
        setData(prev => prev.filter((_, idx) => idx !== rowIdx));
    };

    const handleValidate = async () => {
        setUploadErrors([]);
        const updatedHeaderNames = headers.map(h => h.name);
        if (!selectedTable || updatedHeaderNames.length === 0) return;
        try {
            const response: HeaderValidationResponse = await validateHeaders(selectedTable, updatedHeaderNames);
            const { allValid, mappings, unmatchedExcelHeaders: unmatched, missingTableColumns: missing } = response;
            setHeaderMappings(mappings);
            headerMappingsRef.current = mappings;
            setUnmatchedExcelHeaders(unmatched || []);
            setMissingTableColumns(missing || []);
            setColumns(generateColumns(headers, mappings));
            if (!allValid) {
                setIsValidated(false);
                const invalidsWithSuggestions = mappings
                    .filter((m) => !m.valid)
                    .map((m) =>
                        m.suggestedColumn
                            ? `${m.excelColumn} (suggested: ${m.suggestedColumn})`
                            : m.excelColumn
                    );
                const invalids = mappings
                    .filter((m) => !m.valid)
                    .map((m) => m.excelColumn);
                setInvalidHeaders(invalids);
                setValidationError(`${invalidsWithSuggestions.join(', ')}`);
            } else {
                setIsValidated(true);
                setInvalidHeaders([]);
                setValidationError(null);
                showNotification({
                    title: 'Validation Success',
                    message: 'All columns are valid!',
                    color: 'green',
                });
            }
        } catch (err) {
            setIsValidated(false);
            showNotification({
                title: 'Validation Error',
                message: 'Failed to validate headers. Please try again.',
                color: 'red',
            });
        } finally {

        }
    };

    const handleUpload = async (mode: 'DELETE_AND_LOAD' | 'APPEND') => {
        setUploadErrors([]);
        setIsUploading(true);
        if (!selectedTable) return;
        try {
            const headerNames = headers.map(h => h.name);
            const dateColumns = detectDateColumns(data);
            const columnTypes = inferColumnTypes(data, headers);
            const formattedData = data.map(row => {
                const newRow: any = {};
                headers.forEach(h => {
                    let value = row[h.key];
                    const colType = columnTypes[h.name];
                    if (dateColumns.includes(h.name)) {
                        if (!(value instanceof Date)) {
                            const parsed = new Date(value);
                            if (!isNaN(parsed.getTime())) {
                                value = parsed;
                            }
                        }
                    }
                    if (colType === 'INT') {
                        if (value === "" || value === null) {
                            value = null;
                        } else {
                            value = Number(value);
                        }
                    }
                    newRow[h.name] = value;
                });
                return newRow;
            });
            const ws = XLSX.utils.json_to_sheet(formattedData, { header: headerNames, cellDates: true });
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
            const modifiedFile = new File([wbout], file ? file.name : 'modified.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            await uploadFile(modifiedFile, selectedTable, mode);
            showNotification({
                title: 'Upload Success',
                message: 'Upload completed successfully.',
                color: 'green',
            });
        } catch (err: any) {
            const message = err?.response?.data?.errors ?? err?.response?.data?.message ?? err.message ?? 'Unknown error';
            const errorList = Array.isArray(message) ? message : [message];
            setUploadErrors(errorList);
            showNotification({
                title: 'Upload Error',
                message: 'Failed to upload file. See details below.',
                color: 'red',
            });
        } finally {
            setIsUploading(false);
        }
    };

    const handleHeaderEdit = (colIdx: number, newHeaderName: string) => {
        setHeaders(prev => {
            const updated = [...prev];
            if (updated[colIdx].name !== newHeaderName) {
                updated[colIdx] = { ...updated[colIdx], name: newHeaderName };
                setColumns(generateColumns(updated, headerMappings));
            }
            return updated;
        });
        setEditedHeaders(prev => {
            const updated = new Set(prev);
            return updated;
        });
        setInvalidHeaders(prev => {
            const editedHeader = headers[colIdx].name;
            const newInvalids = prev.filter(h => h !== editedHeader && h !== newHeaderName);
            const invalidsWithSuggestions = headerMappings
                .filter(m => newInvalids.includes(m.excelColumn))
                .map(m =>
                    m.suggestedColumn
                        ? `${m.excelColumn} (suggested: ${m.suggestedColumn})`
                        : m.excelColumn
                );
            if (newInvalids.length > 0) {
                setValidationError(`${invalidsWithSuggestions.join(', ')}`);
            } else {
                setValidationError(null);
            }
            return newInvalids;
        });
        setUnmatchedExcelHeaders(prev => prev.filter(h => h !== headers[colIdx].name && h !== newHeaderName));
        setMissingTableColumns(prev => prev.filter(h => h !== headers[colIdx].name && h !== newHeaderName));
    };

    const generateColumns = (headers: any, mappings: {
        excelColumn: string;
        valid: boolean;
        suggestedColumn: string | null;
    }[]): MRT_ColumnDef<any>[] => [
            ...headers.map((headerObj: any, idx: number) => ({
                accessorKey: headerObj.key,
                header: headerObj.name,
                Header: () => {
                    const currentName = headerObj.name.trim();
                    const wasEdited = editedHeaders.has(currentName);

                    const mapping = headerMappingsRef.current.find(
                        m => m.excelColumn.toLowerCase().trim() === currentName.toLowerCase()
                    );

                    const isInvalid = mapping && mapping.valid === false;
                    console.log(mappings)
                    return (
                        <div className="header-flex-gap">
                            {currentName}
                            {!wasEdited && isInvalid && (
                                <span
                                    title="Unmatched header. Click edit to resolve."
                                    className="error-text"
                                >
                                    ❗
                                </span>
                            )}
                            <button
                                className="icon-btn"
                                onClick={() => {
                                    setHeaderEditIdx(idx);
                                    setHeaderEditValue(headerObj.name);
                                    setHeaderEditSuggestion(mapping?.suggestedColumn ?? null);
                                }}
                                title="Edit header"
                            >
                                <FaEdit size={16} />
                            </button>
                        </div>
                    );
                },
                muiFilterTextFieldProps: {
                    placeholder: `Filter by ${headerObj.name}`,
                },
                Cell: ({ cell, row }: { cell: any; row: any }) => (
                    <input
                        className="table-input"
                        value={
                            cell.getValue() instanceof Date
                              ? cell.getValue().toISOString().slice(0, 10)
                              : cell.getValue() ?? ''
                          }
                        onChange={e => handleCellEdit(row.index, headerObj.key, e.target.value)}
                    />
                ),
            })),
            {
                accessorKey: 'actions',
                header: 'Actions',
                Cell: ({ row }: { row: any }) => (
                    <button
                        className="delete-btn"
                        onClick={() => handleDeleteRow(row.index)}
                        title="Delete row"
                    >
                        <FaTrash size={16} />
                    </button>
                ),
            }
        ];

    return (
        <div className={`container ${colorScheme}`}>
            <div className="header-card-row">
                <img src={wissenLogo} alt="Wissen Logo" className="header-logo" />
                <div className="header-card-vertical-separator" />
                <div className="header-card-text-block">
                    <div className="header-card-title">Excel Upload Pro</div>
                    <div className="header-card-subtitle">Professional data import solution</div>
                </div>
                <div className="header-actions-right">
                    <ActionIcon
                        variant="outline"
                        color={colorScheme === 'dark' ? 'yellow' : 'blue'}
                        onClick={() => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')}
                        title="Toggle color scheme"
                    >
                        {colorScheme === 'dark' ? <FaSun /> : <FaMoon />}
                    </ActionIcon>
                </div>
            </div>
            <div className={`header-center-block fade-title ${data.length > 0 ? 'fade-out' : ''}`}>
                <div className="header-title">Professional Excel Upload Solution</div>
                <div className="header-subtitle">Upload, validate, and process your Excel files with advanced column mapping and data preview capabilities.</div>
            </div>

            <div className="action-row-flex">
                <div className="action-row-left">
                    <div className="upload-select-left">
                        <Select
                            label="Select Target Table"
                            placeholder="Choose a database table"
                            data={tables}
                            value={selectedTable}
                            onChange={setSelectedTable}
                            radius={10}
                            searchable
                            clearable
                        />
                    </div>
                    <div className="excel-upload-btn">
                        <FileButton
                            key={file ? file.name + file.size : 'upload-btn'}
                            onChange={handleFileUpload}
                            accept=".xlsx"
                            disabled={!selectedTable}
                        >
                            {(props) => (
                                <Tooltip label={file ? `Selected: ${file.name}` : 'Upload Excel File (.xlsx) after selecting targated table'} withArrow>
                                    <Button {...props} fullWidth variant="outline" color="teal" className="uploadButton" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, minWidth: 35, minHeight: 35 }}>
                                        <FaFileExcel size={20} />
                                    </Button>
                                </Tooltip>
                            )}
                        </FileButton>
                    </div>
                </div>
                <div className="action-row-right">
                    <Tooltip label="Validate headers" withArrow>
                        <Button color="blue" size="sm" className="validate-btn" leftSection={<FaSearch />} onClick={handleValidate}>
                            Validate
                        </Button>
                    </Tooltip>
                    <Button
                        color="blue"
                        size="sm"
                        className="validate-btn"
                        leftSection={<FaUpload />}
                        onClick={() => setUploadChoiceModalOpen(true)}
                        disabled={isUploading || !isValidated}
                    >
                        Upload & Append
                    </Button>
                </div>
            </div>

            {(validationError || unmatchedExcelHeaders.length > 0 || missingTableColumns.length > 0 || (isValidated && uploadErrors.length > 0)) && (
                <div className="validation-row-flex">
                    {(!isValidated && (validationError || unmatchedExcelHeaders.length > 0 || missingTableColumns.length > 0)) && (
                        <div className="validation-fields-container">
                            {unmatchedExcelHeaders.length > 0 && (
                                <Tooltip label={unmatchedExcelHeaders.join(', ')} multiline maw={400} withArrow>
                                    <TextInput
                                        label="Unmatched Excel Columns"
                                        value={truncate(unmatchedExcelHeaders.join(', '), 40)}
                                        readOnly
                                        variant="filled"
                                        radius={10}
                                        styles={{ input: { fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' } }}
                                    />
                                </Tooltip>
                            )}
                            {missingTableColumns.length > 0 && (
                                <Tooltip label={missingTableColumns.join(', ')} multiline maw={400} withArrow>
                                    <TextInput
                                        label="Missing Table Columns"
                                        value={truncate(missingTableColumns.join(', '), 40)}
                                        readOnly
                                        variant="filled"
                                        radius={10}
                                        styles={{ input: { fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' } }}
                                    />
                                </Tooltip>
                            )}
                            {validationError && (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                    <div style={{ fontWeight: 450, color: '#000', marginLeft: 1, fontSize: '0.90em' }}>
                                        Invalid Columns:
                                    </div>
                                    <div className="validation-error-message">
                                        <div className="validation-error-scroll">
                                            {validationError}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    {/* Upload errors (only if validation succeeded) */}
                    {(isValidated && uploadErrors.length > 0) && (
                        <div className="upload-error-box">
                            <div className="">
                                <ul style={{ margin: 0, paddingLeft: 20 }}>
                                    {uploadErrors.map((err, idx) => (
                                        <li key={idx}>{err}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {data.length > 0 ? (
                <div className="table-container mrt-outer-border">
                    <MaterialReactTable
                        columns={columns}
                        data={data}
                        enableColumnOrdering={false}
                        enableRowActions={false}
                        enableColumnResizing={false}
                        enableColumnFilters={true}
                        enableSorting={false}
                        enableTopToolbar={false}
                        muiTableBodyCellProps={{ sx: { p: 1 } }}
                        muiTableHeadCellProps={{ sx: { p: 1 } }}
                        initialState={{ columnVisibility: { actions: true }, pagination: { pageSize: 20, pageIndex: 0 } }}
                        enableStickyFooter={true}
                        enableStickyHeader={true}
                        layoutMode='grid'
                        muiTableContainerProps={{
                            sx: { flex: 1, height: data.length > 7 ? '90%' : "75%", overflow: 'auto' },
                        }}
                    />
                </div>
            ) : (
                <div className="ag-theme-alpine placeholder" style={{ height: 400, width: '100%' }}>
                    <div className="placeholder-content">
                        <FaFileExcel size={48} className="placeholder-icon" />
                        No data to display. Please upload an Excel file.
                    </div>
                </div>
            )}

            <EditHeaderModal
                opened={headerEditIdx !== null}
                value={headerEditValue}
                suggestion={headerEditSuggestion}
                onChange={setHeaderEditValue}
                onSave={() => {
                    if (headerEditIdx !== null) {
                        handleHeaderEdit(headerEditIdx, headerEditValue);
                    }
                    setHeaderEditIdx(null);
                    setHeaderEditValue('');
                    setHeaderEditSuggestion(null);
                }}
                onCancel={() => {
                    setHeaderEditIdx(null);
                    setHeaderEditValue('');
                    setHeaderEditSuggestion(null);
                }}
            />
            <Modal opened={isUploading} withCloseButton={false} centered onClose={() => { }}>
                <div className="modal-loader">
                    <Loader size="lg" />
                    <div>Uploading and processing file. Please wait...</div>
                </div>
            </Modal>
            <Modal opened={uploadChoiceModalOpen} onClose={() => setUploadChoiceModalOpen(false)} title="Choose Upload Mode" centered>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', justifyContent: 'center', padding: '1rem 0' }}>
                    <Button
                        color="blue"
                        fullWidth
                        onClick={() => { setUploadChoiceModalOpen(false); handleUpload('DELETE_AND_LOAD'); }}
                        disabled={isUploading}
                    >
                        Delete All and Load
                    </Button>
                    <Button
                        color="teal"
                        fullWidth
                        onClick={() => { setUploadChoiceModalOpen(false); handleUpload('APPEND'); }}
                        disabled={isUploading}
                    >
                        Append
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default UploaderPage;
