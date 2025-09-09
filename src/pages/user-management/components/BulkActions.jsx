import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActions = ({ 
  selectedUsers, 
  onBulkDelete, 
  onBulkExport, 
  onImport,
  totalUsers 
}) => {
  const [showImportModal, setShowImportModal] = useState(false);
  const [importFile, setImportFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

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
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      const file = e?.dataTransfer?.files?.[0];
      if (file?.type === 'text/csv' || file?.name?.endsWith('.xlsx')) {
        setImportFile(file);
      }
    }
  };

  const handleFileSelect = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      const file = e?.target?.files?.[0];
      if (file?.type === 'text/csv' || file?.name?.endsWith('.xlsx')) {
        setImportFile(file);
      }
    }
  };

  const handleImport = () => {
    if (importFile) {
      onImport(importFile);
      setImportFile(null);
      setShowImportModal(false);
    }
  };

  const exportOptions = [
    { label: 'Export All as CSV', action: () => onBulkExport('csv', 'all'), icon: 'FileText' },
    { label: 'Export All as XLSX', action: () => onBulkExport('xlsx', 'all'), icon: 'FileSpreadsheet' },
    { label: 'Export Selected as CSV', action: () => onBulkExport('csv', 'selected'), icon: 'FileText', disabled: selectedUsers?.length === 0 },
    { label: 'Export Selected as XLSX', action: () => onBulkExport('xlsx', 'selected'), icon: 'FileSpreadsheet', disabled: selectedUsers?.length === 0 }
  ];

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Bulk Delete */}
        {selectedUsers?.length > 0 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onBulkDelete(selectedUsers)}
            iconName="Trash2"
            iconPosition="left"
          >
            Delete Selected ({selectedUsers?.length})
          </Button>
        )}

        {/* Import Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowImportModal(true)}
          iconName="Upload"
          iconPosition="left"
        >
          Import Users
        </Button>

        {/* Export Dropdown */}
        <div className="relative group">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export Users
            <Icon name="ChevronDown" size={16} className="ml-1" />
          </Button>
          
          <div className="absolute right-0 top-full mt-1 w-56 bg-popover border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
            <div className="py-1">
              {exportOptions?.map((option, index) => (
                <button
                  key={index}
                  onClick={option?.action}
                  disabled={option?.disabled}
                  className={`w-full px-4 py-2 text-left text-sm flex items-center space-x-2 transition-colors ${
                    option?.disabled 
                      ? 'text-muted-foreground cursor-not-allowed' 
                      : 'text-popover-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={option?.icon} size={16} />
                  <span>{option?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Import Users</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setShowImportModal(false);
                  setImportFile(null);
                }}
                className="h-8 w-8"
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="text-sm text-muted-foreground">
                Upload a CSV or XLSX file containing user data. The file should include columns for name, email, role, and status.
              </div>

              {/* File Upload Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                  dragActive 
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {importFile ? (
                  <div className="space-y-2">
                    <Icon name="FileText" size={32} className="mx-auto text-success" />
                    <div className="text-sm font-medium text-foreground">{importFile?.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {(importFile?.size / 1024)?.toFixed(1)} KB
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setImportFile(null)}
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Icon name="Upload" size={32} className="mx-auto text-muted-foreground" />
                    <div className="text-sm text-muted-foreground">
                      Drag & drop your file here or{' '}
                      <label className="text-primary cursor-pointer hover:underline">
                        browse
                        <input
                          type="file"
                          accept=".csv,.xlsx"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Supports CSV and XLSX files
                    </div>
                  </div>
                )}
              </div>

              {/* Sample Format */}
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="text-xs font-medium text-foreground mb-2">Expected format:</div>
                <div className="text-xs text-muted-foreground font-mono">
                  name, email, role, status<br/>
                  John Doe, john@example.com, user, active<br/>
                  Jane Smith, jane@example.com, manager, active
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-3 p-6 border-t border-border">
              <Button
                variant="outline"
                onClick={() => {
                  setShowImportModal(false);
                  setImportFile(null);
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleImport}
                disabled={!importFile}
                iconName="Upload"
                iconPosition="left"
              >
                Import Users
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkActions;