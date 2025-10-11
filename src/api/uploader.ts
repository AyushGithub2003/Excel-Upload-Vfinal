import api from './axiosConfig';

export const getTables = async (): Promise<string[]> => {
  const response = await api.get('/uploader/tables');
  return response.data;
};

export interface HeaderValidationResponse {
  allValid: boolean;
  mappings: {
    excelColumn: string;
    valid: boolean;
    suggestedColumn: string | null;
  }[];
  unmatchedExcelHeaders: string[];
  missingTableColumns: string[];
}

export const validateHeaders = async (
  tableName: string,
  excelHeaders: string[]
): Promise<HeaderValidationResponse> => {
  const response = await api.post('/uploader/validate', {
    tableName,
    excelHeaders,
  });
  return response.data;
};

export const uploadFile = async (
  file: File,
  table: string,
  mode: 'DELETE_AND_LOAD' | 'APPEND'
): Promise<any> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('table', table);
  formData.append('mode', mode);

  const response = await api.post('/uploader/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}; 