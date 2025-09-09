import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onQuickAction }) => {
  const quickActions = [
    {
      id: 'template-users',
      title: 'Download User Template',
      description: 'Get CSV template for user imports',
      icon: 'Users',
      color: 'bg-blue-500/10 text-blue-600',
      action: () => downloadTemplate('users')
    },
    {
      id: 'template-construction',
      title: 'Download Project Template',
      description: 'Get CSV template for construction projects',
      icon: 'Building2',
      color: 'bg-green-500/10 text-green-600',
      action: () => downloadTemplate('construction')
    },
    {
      id: 'backup-all',
      title: 'Full System Backup',
      description: 'Export all data for backup purposes',
      icon: 'Database',
      color: 'bg-purple-500/10 text-purple-600',
      action: () => handleFullBackup()
    },
    {
      id: 'validation-report',
      title: 'Data Validation Report',
      description: 'Check data integrity and consistency',
      icon: 'Shield',
      color: 'bg-orange-500/10 text-orange-600',
      action: () => generateValidationReport()
    }
  ];

  const downloadTemplate = (type) => {
    const templates = {
      users: 'Name,Email,Password,Role,Phone,Department\nJohn Doe,john@example.com,password123,Admin,+1234567890,IT\nJane Smith,jane@example.com,password456,User,+1234567891,HR',
      construction: 'Project Name,Address,Start Date,End Date,Description,Budget,Status\nDowntown Plaza,123 Main St,2024-01-01,2024-06-30,Commercial building project,500000,Planning\nResidential Complex,456 Oak Ave,2024-02-01,2024-08-31,Residential development,750000,Active'
    };

    const fileName = `${type}_import_template.csv`;
    const blob = new Blob([templates[type]], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    window.URL?.revokeObjectURL(url);

    if (onQuickAction) {
      onQuickAction({
        type: 'template_download',
        dataType: type,
        fileName
      });
    }
  };

  const handleFullBackup = () => {
    // Simulate full backup
    const fileName = `full_backup_${new Date()?.toISOString()?.split('T')?.[0]}.zip`;
    
    if (onQuickAction) {
      onQuickAction({
        type: 'full_backup',
        fileName,
        estimatedSize: '15.2 MB'
      });
    }
  };

  const generateValidationReport = () => {
    // Simulate validation report generation
    const fileName = `validation_report_${new Date()?.toISOString()?.split('T')?.[0]}.pdf`;
    
    if (onQuickAction) {
      onQuickAction({
        type: 'validation_report',
        fileName,
        issuesFound: 3
      });
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="Zap" size={20} className="text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
          <p className="text-sm text-muted-foreground">Common data operations and utilities</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <div
            key={action?.id}
            className="group bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-all duration-150 cursor-pointer border border-transparent hover:border-border"
            onClick={action?.action}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action?.color}`}>
                <Icon name={action?.icon} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-150">
                  {action?.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {action?.description}
                </p>
              </div>
              <Icon 
                name="ArrowRight" 
                size={16} 
                className="text-muted-foreground group-hover:text-primary transition-colors duration-150 opacity-0 group-hover:opacity-100" 
              />
            </div>
          </div>
        ))}
      </div>
      {/* System Status */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-foreground">System Status</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle" />
            <span className="text-xs text-success font-medium">All Systems Operational</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="text-lg font-semibold text-foreground">1,247</div>
            <div className="text-xs text-muted-foreground">Total Users</div>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="text-lg font-semibold text-foreground">89</div>
            <div className="text-xs text-muted-foreground">Projects</div>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="text-lg font-semibold text-foreground">156</div>
            <div className="text-xs text-muted-foreground">Operations</div>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <div className="text-lg font-semibold text-foreground">99.8%</div>
            <div className="text-xs text-muted-foreground">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;