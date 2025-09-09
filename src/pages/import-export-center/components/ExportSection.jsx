import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const ExportSection = ({ onExport }) => {
  const [selectedDataType, setSelectedDataType] = useState('users');
  const [selectedFormat, setSelectedFormat] = useState('csv');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const dataTypeOptions = [
    { value: 'users', label: 'Users Data' },
    { value: 'construction', label: 'Construction Projects' }
  ];

  const formatOptions = [
    { value: 'csv', label: 'CSV Format' },
    { value: 'xlsx', label: 'Excel (XLSX)' }
  ];

  const handleDateChange = (field, value) => {
    setDateRange(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    
    // Simulate export process
    for (let i = 0; i <= 100; i += 20) {
      setExportProgress(i);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    // Simulate file download
    const fileName = `${selectedDataType}_export_${new Date()?.toISOString()?.split('T')?.[0]}.${selectedFormat}`;
    const mockData = selectedDataType === 'users' ?'Name,Email,Role,Created Date\nJohn Doe,john@example.com,Admin,2024-01-15\nJane Smith,jane@example.com,User,2024-01-16' :'Project Name,Address,Start Date,End Date,Status\nDowntown Plaza,123 Main St,2024-01-01,2024-06-30,Active\nResidential Complex,456 Oak Ave,2024-02-01,2024-08-31,Planning';
    
    const blob = new Blob([mockData], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    window.URL?.revokeObjectURL(url);
    
    setIsExporting(false);
    setExportProgress(0);
    
    if (onExport) {
      onExport({
        dataType: selectedDataType,
        format: selectedFormat,
        fileName,
        recordCount: selectedDataType === 'users' ? 1247 : 89
      });
    }
  };

  const getEstimatedRecords = () => {
    return selectedDataType === 'users' ? '1,247 records' : '89 projects';
  };

  const getEstimatedSize = () => {
    return selectedDataType === 'users' ? '~2.1 MB' : '~850 KB';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Download" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Export Data</h2>
          <p className="text-sm text-muted-foreground">Download data in CSV or Excel format</p>
        </div>
      </div>
      <div className="space-y-6">
        {/* Data Type Selection */}
        <Select
          label="Data Type"
          options={dataTypeOptions}
          value={selectedDataType}
          onChange={setSelectedDataType}
        />

        {/* Format Selection */}
        <Select
          label="Export Format"
          options={formatOptions}
          value={selectedFormat}
          onChange={setSelectedFormat}
        />

        {/* Date Range Filters */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Date Range (Optional)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={dateRange?.startDate}
              onChange={(e) => handleDateChange('startDate', e?.target?.value)}
            />
            <Input
              label="End Date"
              type="date"
              value={dateRange?.endDate}
              onChange={(e) => handleDateChange('endDate', e?.target?.value)}
            />
          </div>
        </div>

        {/* Export Summary */}
        <div className="bg-muted/50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-foreground mb-3">Export Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Data Type:</span>
              <span className="text-foreground font-medium">
                {dataTypeOptions?.find(opt => opt?.value === selectedDataType)?.label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Format:</span>
              <span className="text-foreground font-medium">
                {formatOptions?.find(opt => opt?.value === selectedFormat)?.label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Records:</span>
              <span className="text-foreground font-medium">{getEstimatedRecords()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Size:</span>
              <span className="text-foreground font-medium">{getEstimatedSize()}</span>
            </div>
            {(dateRange?.startDate || dateRange?.endDate) && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date Filter:</span>
                <span className="text-foreground font-medium">
                  {dateRange?.startDate || 'All'} - {dateRange?.endDate || 'All'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Export Progress */}
        {isExporting && (
          <div className="bg-primary/5 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Exporting data...</span>
              <span className="text-sm text-muted-foreground">{exportProgress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${exportProgress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Preparing your download...
            </p>
          </div>
        )}

        {/* Export Button */}
        <Button
          onClick={handleExport}
          disabled={isExporting}
          loading={isExporting}
          iconName="Download"
          iconPosition="left"
          className="w-full"
          variant="default"
        >
          {isExporting ? 'Exporting...' : 'Export Data'}
        </Button>

        {/* Export Tips */}
        <div className="bg-accent/5 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-accent mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Export Tips:</p>
              <ul className="space-y-1">
                <li>• Large exports may take several minutes to process</li>
                <li>• Date filters help reduce file size and processing time</li>
                <li>• Excel format preserves data types and formatting</li>
                <li>• CSV format is compatible with most applications</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportSection;