import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActionsBar = ({ 
  selectedCount, 
  onExport, 
  onImport, 
  onBulkDelete, 
  onClearSelection,
  loading = false 
}) => {
  const [showImportOptions, setShowImportOptions] = useState(false);
  const [showExportOptions, setShowExportOptions] = useState(false);

  const handleImportClick = (format) => {
    onImport(format);
    setShowImportOptions(false);
  };

  const handleExportClick = (format) => {
    onExport(format);
    setShowExportOptions(false);
  };

  if (selectedCount === 0) {
    return (
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-foreground">Construction Projects</h2>
          <div className="text-sm text-muted-foreground">
            Manage and oversee all construction projects
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Import Dropdown */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowImportOptions(!showImportOptions)}
              iconName="Upload"
              iconPosition="left"
              disabled={loading}
            >
              Import
              <Icon name="ChevronDown" size={16} className="ml-1" />
            </Button>
            
            {showImportOptions && (
              <>
                <div 
                  className="fixed inset-0 z-1001" 
                  onClick={() => setShowImportOptions(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-40 bg-popover border border-border rounded-md shadow-lg z-1002">
                  <div className="py-1">
                    <button
                      onClick={() => handleImportClick('csv')}
                      className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    >
                      <Icon name="FileText" size={16} />
                      <span>Import CSV</span>
                    </button>
                    <button
                      onClick={() => handleImportClick('xlsx')}
                      className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    >
                      <Icon name="FileSpreadsheet" size={16} />
                      <span>Import XLSX</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Export Dropdown */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowExportOptions(!showExportOptions)}
              iconName="Download"
              iconPosition="left"
              disabled={loading}
            >
              Export
              <Icon name="ChevronDown" size={16} className="ml-1" />
            </Button>
            
            {showExportOptions && (
              <>
                <div 
                  className="fixed inset-0 z-1001" 
                  onClick={() => setShowExportOptions(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-40 bg-popover border border-border rounded-md shadow-lg z-1002">
                  <div className="py-1">
                    <button
                      onClick={() => handleExportClick('csv')}
                      className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    >
                      <Icon name="FileText" size={16} />
                      <span>Export CSV</span>
                    </button>
                    <button
                      onClick={() => handleExportClick('xlsx')}
                      className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    >
                      <Icon name="FileSpreadsheet" size={16} />
                      <span>Export XLSX</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            disabled={loading}
          >
            Create Project
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} className="text-primary" />
            <span className="font-medium text-foreground">
              {selectedCount} project{selectedCount !== 1 ? 's' : ''} selected
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Export Selected */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExportOptions(!showExportOptions)}
              iconName="Download"
              iconPosition="left"
              disabled={loading}
            >
              Export Selected
              <Icon name="ChevronDown" size={14} className="ml-1" />
            </Button>
            
            {showExportOptions && (
              <>
                <div 
                  className="fixed inset-0 z-1001" 
                  onClick={() => setShowExportOptions(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-40 bg-popover border border-border rounded-md shadow-lg z-1002">
                  <div className="py-1">
                    <button
                      onClick={() => handleExportClick('csv')}
                      className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    >
                      <Icon name="FileText" size={16} />
                      <span>Export CSV</span>
                    </button>
                    <button
                      onClick={() => handleExportClick('xlsx')}
                      className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    >
                      <Icon name="FileSpreadsheet" size={16} />
                      <span>Export XLSX</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={onBulkDelete}
            iconName="Trash2"
            iconPosition="left"
            disabled={loading}
          >
            Delete Selected
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            disabled={loading}
          >
            Clear Selection
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;