import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OperationHistory = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const operationHistory = [
    {
      id: 1,
      type: 'import',
      dataType: 'users',
      fileName: 'users_batch_2024.csv',
      recordCount: 245,
      status: 'completed',
      timestamp: new Date('2024-01-08T14:30:00'),
      fileSize: '1.2 MB',
      duration: '2m 15s'
    },
    {
      id: 2,
      type: 'export',
      dataType: 'construction',
      fileName: 'construction_projects_2024-01-08.xlsx',
      recordCount: 89,
      status: 'completed',
      timestamp: new Date('2024-01-08T13:45:00'),
      fileSize: '850 KB',
      duration: '45s'
    },
    {
      id: 3,
      type: 'import',
      dataType: 'construction',
      fileName: 'new_projects_Q1.xlsx',
      recordCount: 156,
      status: 'failed',
      timestamp: new Date('2024-01-08T12:20:00'),
      fileSize: '2.8 MB',
      duration: '1m 30s',
      error: 'Invalid date format in row 23'
    },
    {
      id: 4,
      type: 'export',
      dataType: 'users',
      fileName: 'active_users_2024-01-07.csv',
      recordCount: 1247,
      status: 'completed',
      timestamp: new Date('2024-01-07T16:10:00'),
      fileSize: '2.1 MB',
      duration: '3m 20s'
    },
    {
      id: 5,
      type: 'import',
      dataType: 'users',
      fileName: 'contractor_list.csv',
      recordCount: 78,
      status: 'processing',
      timestamp: new Date('2024-01-08T15:00:00'),
      fileSize: '450 KB',
      duration: null
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10';
      case 'failed':
        return 'text-destructive bg-destructive/10';
      case 'processing':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'failed':
        return 'XCircle';
      case 'processing':
        return 'Clock';
      default:
        return 'Circle';
    }
  };

  const getOperationIcon = (type) => {
    return type === 'import' ? 'Upload' : 'Download';
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  const filteredHistory = operationHistory?.filter(operation => {
    if (selectedFilter === 'all') return true;
    return operation?.type === selectedFilter;
  });

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="History" size={20} className="text-accent" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Operation History</h2>
            <p className="text-sm text-muted-foreground">Recent import and export activities</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant={selectedFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('all')}
          >
            All
          </Button>
          <Button
            variant={selectedFilter === 'import' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('import')}
            iconName="Upload"
            iconPosition="left"
          >
            Imports
          </Button>
          <Button
            variant={selectedFilter === 'export' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('export')}
            iconName="Download"
            iconPosition="left"
          >
            Exports
          </Button>
        </div>
      </div>
      {/* History List */}
      <div className="space-y-4">
        {filteredHistory?.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="History" size={24} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No operations found</p>
          </div>
        ) : (
          filteredHistory?.map((operation) => (
            <div key={operation?.id} className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors duration-150">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {/* Operation Type Icon */}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    operation?.type === 'import' ? 'bg-success/10' : 'bg-primary/10'
                  }`}>
                    <Icon 
                      name={getOperationIcon(operation?.type)} 
                      size={16} 
                      className={operation?.type === 'import' ? 'text-success' : 'text-primary'} 
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-sm font-medium text-foreground truncate">
                        {operation?.fileName}
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(operation?.status)}`}>
                        <Icon name={getStatusIcon(operation?.status)} size={12} className="mr-1" />
                        {operation?.status?.charAt(0)?.toUpperCase() + operation?.status?.slice(1)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span className="capitalize">{operation?.type}</span>
                      <span>{operation?.dataType === 'users' ? 'Users' : 'Construction Projects'}</span>
                      <span>{operation?.recordCount?.toLocaleString()} records</span>
                      <span>{operation?.fileSize}</span>
                      {operation?.duration && <span>{operation?.duration}</span>}
                    </div>

                    {operation?.error && (
                      <div className="mt-2 text-xs text-destructive bg-destructive/5 rounded px-2 py-1">
                        <Icon name="AlertTriangle" size={12} className="inline mr-1" />
                        {operation?.error}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <span>{formatTimestamp(operation?.timestamp)}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6"
                  >
                    <Icon name="MoreHorizontal" size={14} />
                  </Button>
                </div>
              </div>

              {/* Processing Progress */}
              {operation?.status === 'processing' && (
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Processing...</span>
                    <span className="text-xs text-muted-foreground">65%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div className="bg-warning h-1.5 rounded-full animate-pulse" style={{ width: '65%' }} />
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {/* View All Button */}
      {filteredHistory?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <Button
            variant="outline"
            className="w-full"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All Operations
          </Button>
        </div>
      )}
    </div>
  );
};

export default OperationHistory;