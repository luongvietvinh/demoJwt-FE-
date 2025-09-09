import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Sidebar = ({ isOpen = false, onClose, className = '' }) => {
  const location = useLocation();

  const navigationItems = [
    { 
      label: 'Dashboard', 
      path: '/', 
      icon: 'LayoutDashboard',
      tooltip: 'System overview and quick actions'
    },
    { 
      label: 'User Management', 
      path: '/user-management', 
      icon: 'Users',
      tooltip: 'Manage users and permissions'
    },
    { 
      label: 'Construction Management', 
      path: '/construction-management', 
      icon: 'Building2',
      tooltip: 'Oversee construction projects'
    },
    { 
      label: 'Import Export Center', 
      path: '/import-export-center', 
      icon: 'Database',
      tooltip: 'Bulk data operations and transfers'
    },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location?.pathname === '/';
    }
    return location?.pathname?.startsWith(path);
  };

  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-1002 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      {/* Sidebar */}
      <aside 
        className={`
          fixed top-0 left-0 h-full w-60 bg-card border-r border-border z-1002
          transform transition-transform duration-300 ease-smooth
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:z-1000
          ${className}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo section */}
          <div className="flex items-center px-6 py-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Building2" size={20} color="var(--color-primary-foreground)" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">ConstructPro</h1>
                <p className="text-xs text-muted-foreground">Admin Dashboard</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6">
            <ul className="space-y-2">
              {navigationItems?.map((item) => (
                <li key={item?.path}>
                  <Link
                    to={item?.path}
                    onClick={handleLinkClick}
                    className={`
                      group flex items-center px-3 py-2.5 rounded-md text-sm font-medium
                      transition-all duration-150 ease-out min-h-44
                      ${isActive(item?.path)
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }
                    `}
                    title={item?.tooltip}
                  >
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      className={`mr-3 transition-colors duration-150 ${
                        isActive(item?.path) ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground'
                      }`}
                    />
                    <span className="truncate">{item?.label}</span>
                    
                    {/* Active indicator */}
                    {isActive(item?.path) && (
                      <div className="ml-auto w-1.5 h-1.5 bg-primary-foreground rounded-full animate-pulse-subtle" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer section */}
          <div className="px-4 py-4 border-t border-border">
            <div className="flex items-center px-3 py-2 text-xs text-muted-foreground">
              <Icon name="Shield" size={16} className="mr-2" />
              <span>Version 2.1.0</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;