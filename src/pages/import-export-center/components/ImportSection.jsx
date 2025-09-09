import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ImportSection = ({ onImport }) => {
  const [selectedDataType, setSelectedDataType] = useState('users');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const dataTypeOptions = [
    { value: 'users', label: 'Users Data' },
    { value: 'construction', label: 'Construction Projects' }
  ];

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files?.filter(file => {
      const isValidType = file?.type === 'text/csv' || 
                         file?.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'|| file?.name?.endsWith('.csv') || 
                         file?.name?.endsWith('.xlsx');
      return isValidType && file?.size <= 10 * 1024 * 1024; // 10MB limit
    });

    if (validFiles?.length > 0) {
      const newFiles = validFiles?.map(file => ({
        id: Date.now() + Math.random(),
        file,
        name: file?.name,
        size: file?.size,
        type: file?.type,
        status: 'ready',
        preview: null
      }));
      
      setUploadedFiles(prev => [...prev, ...newFiles]);
      
      // Generate preview for first few rows
      newFiles?.forEach(fileObj => {
        if (fileObj?.file?.type === 'text/csv') {
          const reader = new FileReader();
          reader.onload = (e) => {
            const csv = e?.target?.result;
            const lines = csv?.split('\n')?.slice(0, 5);
            const preview = lines?.map(line => line?.split(','));
            setUploadedFiles(prev => 
              prev?.map(f => f?.id === fileObj?.id ? { ...f, preview } : f)
            );
          };
          reader?.readAsText(fileObj?.file);
        }
      });
    }
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev?.filter(f => f?.id !== fileId));
  };

  const processImport = async () => {
    if (uploadedFiles?.length === 0) return;
    
    setIsProcessing(true);
    setUploadProgress(0);
    
    // Simulate processing
    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i);
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    // Mark files as processed
    setUploadedFiles(prev => 
      prev?.map(f => ({ ...f, status: 'completed' }))
    );
    
    setIsProcessing(false);
    
    if (onImport) {
      onImport({
        dataType: selectedDataType,
        files: uploadedFiles,
        recordCount: uploadedFiles?.length * 150 // Mock record count
      });
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    let i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="Upload" size={20} className="text-success" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Import Data</h2>
          <p className="text-sm text-muted-foreground">Upload CSV or XLSX files to import data</p>
        </div>
      </div>
      {/* Data Type Selection */}
      <div className="mb-6">
        <Select
          label="Data Type"
          options={dataTypeOptions}
          value={selectedDataType}
          onChange={setSelectedDataType}
          className="mb-4"
        />
      </div>
      {/* File Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
          dragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".csv,.xlsx"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Icon name="FileUp" size={24} className="text-muted-foreground" />
          </div>
          
          <div>
            <p className="text-foreground font-medium">
              Drop files here or click to browse
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Supports CSV and XLSX files up to 10MB
            </p>
          </div>
          
          <Button
            variant="outline"
            onClick={() => fileInputRef?.current?.click()}
            iconName="Plus"
            iconPosition="left"
          >
            Select Files
          </Button>
        </div>
      </div>
      {/* Uploaded Files */}
      {uploadedFiles?.length > 0 && (
        <div className="mt-6 space-y-4">
          <h3 className="font-medium text-foreground">Uploaded Files</h3>
          
          {uploadedFiles?.map((fileObj) => (
            <div key={fileObj?.id} className="bg-muted/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                    <Icon 
                      name={fileObj?.name?.endsWith('.csv') ? 'FileText' : 'FileSpreadsheet'} 
                      size={16} 
                      className="text-primary" 
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{fileObj?.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(fileObj?.size)} • {fileObj?.status === 'completed' ? 'Processed' : 'Ready'}
                    </p>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(fileObj?.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
              
              {/* File Preview */}
              {fileObj?.preview && (
                <div className="bg-background rounded border border-border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <tbody>
                        {fileObj?.preview?.slice(0, 3)?.map((row, rowIndex) => (
                          <tr key={rowIndex} className={rowIndex === 0 ? 'bg-muted/50' : ''}>
                            {row?.slice(0, 4)?.map((cell, cellIndex) => (
                              <td key={cellIndex} className="px-2 py-1 border-r border-border last:border-r-0">
                                {cell?.trim()}
                              </td>
                            ))}
                            {row?.length > 4 && (
                              <td className="px-2 py-1 text-muted-foreground">
                                +{row?.length - 4} more
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {/* Processing Progress */}
          {isProcessing && (
            <div className="bg-primary/5 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Processing files...</span>
                <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
          
          {/* Process Button */}
          <Button
            onClick={processImport}
            disabled={isProcessing || uploadedFiles?.length === 0}
            loading={isProcessing}
            iconName="Play"
            iconPosition="left"
            className="w-full"
          >
            {isProcessing ? 'Processing...' : 'Process Import'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImportSection;