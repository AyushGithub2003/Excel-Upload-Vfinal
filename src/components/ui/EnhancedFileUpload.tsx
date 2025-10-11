import { useState, useCallback, useRef } from "react";
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, X } from "lucide-react";
import { Button } from "./button";
import { Progress } from "./progress";
import { cn } from "../../lib/utils";
import { toast } from "sonner";

interface EnhancedFileUploadProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  maxSize?: number; // in MB
}

interface FileState {
  file: File | null;
  progress: number;
  status: 'idle' | 'uploading' | 'success' | 'error';
  error?: string;
}

export function EnhancedFileUpload({ 
  onFileSelect, 
  disabled = false, 
  maxSize = 10 
}: EnhancedFileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileState, setFileState] = useState<FileState>({
    file: null,
    progress: 0,
    status: 'idle'
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    // Check file type
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      '.xlsx',
      '.xls'
    ];
    
    const isValidType = validTypes.some(type => 
      file.type === type || file.name.toLowerCase().endsWith(type)
    );
    
    if (!isValidType) {
      return 'Please upload a valid Excel file (.xlsx or .xls)';
    }

    // Check file size
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSize) {
      return `File size must be less than ${maxSize}MB`;
    }

    return null;
  };

  const simulateUpload = useCallback(async (file: File) => {
    setFileState(prev => ({ ...prev, status: 'uploading', progress: 0 }));

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setFileState(prev => ({ ...prev, progress: i }));
    }

    setFileState(prev => ({ ...prev, status: 'success', progress: 100 }));
    onFileSelect(file);
    toast.success(`File "${file.name}" uploaded successfully!`);
  }, [onFileSelect]);

  const handleFile = useCallback(async (file: File) => {
    const error = validateFile(file);
    
    if (error) {
      setFileState({
        file,
        progress: 0,
        status: 'error',
        error
      });
      toast.error(error);
      return;
    }

    setFileState({
      file,
      progress: 0,
      status: 'uploading'
    });

    try {
      await simulateUpload(file);
    } catch (err) {
      setFileState(prev => ({
        ...prev,
        status: 'error',
        error: 'Upload failed. Please try again.'
      }));
      toast.error('Upload failed. Please try again.');
    }
  }, [simulateUpload]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile, disabled]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const clearFile = useCallback(() => {
    setFileState({
      file: null,
      progress: 0,
      status: 'idle'
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = () => {
    switch (fileState.status) {
      case 'success': return 'text-green-600 dark:text-green-400';
      case 'error': return 'text-red-600 dark:text-red-400';
      case 'uploading': return 'text-blue-600 dark:text-blue-400';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = () => {
    switch (fileState.status) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'uploading': return <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />;
      default: return <FileSpreadsheet className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Upload Area */}
      <div
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer group",
          isDragOver && !disabled
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-border hover:border-primary/50 hover:bg-muted/30",
          disabled && "opacity-50 cursor-not-allowed",
          fileState.status === 'success' && "border-green-500 bg-green-50 dark:bg-green-950/20",
          fileState.status === 'error' && "border-red-500 bg-red-50 dark:bg-red-950/20"
        )}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />

        <div className="space-y-4">
          <div className={cn(
            "w-16 h-16 mx-auto rounded-full flex items-center justify-center transition-all duration-300",
            isDragOver ? "bg-primary text-primary-foreground scale-110" : "bg-muted text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground"
          )}>
            <Upload className="w-8 h-8" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {isDragOver ? "Drop your file here" : "Upload Excel File"}
            </h3>
            <p className="text-sm text-muted-foreground mb-1">
              Drag and drop your Excel file here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Supports .xlsx and .xls files up to {maxSize}MB
            </p>
          </div>
        </div>
      </div>

      {/* File Info & Progress */}
      {fileState.file && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {getStatusIcon()}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {fileState.file.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(fileState.file.size)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={cn("text-xs font-medium", getStatusColor())}>
                {fileState.status === 'uploading' && `${fileState.progress}%`}
                {fileState.status === 'success' && 'Complete'}
                {fileState.status === 'error' && 'Failed'}
              </span>
              
              {(fileState.status === 'success' || fileState.status === 'error') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFile}
                  className="h-6 w-6 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {fileState.status === 'uploading' && (
            <Progress value={fileState.progress} className="h-2" />
          )}

          {/* Error Message */}
          {fileState.status === 'error' && fileState.error && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-md p-3">
              <p className="text-sm text-red-600 dark:text-red-400">
                {fileState.error}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || fileState.status === 'uploading'}
          className="flex-1"
        >
          <Upload className="w-4 h-4 mr-2" />
          Choose File
        </Button>
        
        {fileState.file && fileState.status !== 'uploading' && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearFile}
            className="flex-1"
          >
            <X className="w-4 h-4 mr-2" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
} 