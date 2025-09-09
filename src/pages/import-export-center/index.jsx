import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import ImportSection from './components/ImportSection';
import ExportSection from './components/ExportSection';
import OperationHistory from './components/OperationHistory';
import QuickActions from './components/QuickActions';
import Icon from '../../components/AppIcon';

const ImportExportCenter = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Mock user data
  const user = {
    name: "Sarah Johnson",
    email: "sarah.johnson@constructpro.com",
    role: "System Administrator"
  };

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    console.log('User logged out');
  };

  const addNotification = (message, type = 'success') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev?.filter(n => n?.id !== notification?.id));
    }, 5000);
  };

  const handleImport = (importData) => {
    addNotification(
      `Successfully imported ${importData?.recordCount} records from ${importData?.files?.length} file(s)`,
      'success'
    );
  };

  const handleExport = (exportData) => {
    addNotification(
      `Successfully exported ${exportData?.recordCount} records to ${exportData?.fileName}`,
      'success'
    );
  };

  const handleQuickAction = (actionData) => {
    switch (actionData?.type) {
      case 'template_download':
        addNotification(`Downloaded ${actionData?.dataType} template: ${actionData?.fileName}`, 'info');
        break;
      case 'full_backup':
        addNotification(`Full system backup initiated: ${actionData?.fileName} (${actionData?.estimatedSize})`, 'info');
        break;
      case 'validation_report':
        addNotification(`Validation report generated: ${actionData?.fileName} (${actionData?.issuesFound} issues found)`, 'warning');
        break;
      default:
        addNotification('Action completed successfully', 'success');
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      case 'info':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success':
        return 'text-success bg-success/10 border-success/20';
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'error':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'info':
        return 'text-primary bg-primary/10 border-primary/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={handleSidebarClose}
      />
      {/* Main Content */}
      <div className="lg:ml-60">
        {/* Header */}
        <Header 
          user={user}
          onLogout={handleLogout}
          onMobileMenuToggle={handleSidebarToggle}
        />

        {/* Page Content */}
        <main className="pt-16 p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Database" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Import Export Center</h1>
                <p className="text-muted-foreground">
                  Centralized hub for all bulk data operations and file management
                </p>
              </div>
            </div>

            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Dashboard</span>
              <Icon name="ChevronRight" size={16} />
              <span className="text-foreground font-medium">Import Export Center</span>
            </nav>
          </div>

          {/* Notifications */}
          {notifications?.length > 0 && (
            <div className="mb-6 space-y-2">
              {notifications?.map((notification) => (
                <div
                  key={notification?.id}
                  className={`flex items-start space-x-3 p-4 rounded-lg border ${getNotificationColor(notification?.type)} animate-in slide-in-from-top-2 duration-300`}
                >
                  <Icon 
                    name={getNotificationIcon(notification?.type)} 
                    size={16} 
                    className="mt-0.5" 
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{notification?.message}</p>
                    <p className="text-xs opacity-75 mt-1">
                      {notification?.timestamp?.toLocaleTimeString()}
                    </p>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => prev?.filter(n => n?.id !== notification?.id))}
                    className="opacity-50 hover:opacity-100 transition-opacity"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
            {/* Import Section */}
            <ImportSection onImport={handleImport} />

            {/* Export Section */}
            <ExportSection onExport={handleExport} />
          </div>

          {/* Secondary Grid Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Operation History - Takes 2 columns */}
            <div className="xl:col-span-2">
              <OperationHistory />
            </div>

            {/* Quick Actions - Takes 1 column */}
            <div className="xl:col-span-1">
              <QuickActions onQuickAction={handleQuickAction} />
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <span>© {new Date()?.getFullYear()} ConstructPro Admin</span>
                <span>•</span>
                <span>Data Operations Center</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle" />
                  <span>System Operational</span>
                </div>
                <span>•</span>
                <span>Last backup: 2 hours ago</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default ImportExportCenter;