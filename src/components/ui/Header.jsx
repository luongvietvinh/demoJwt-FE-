import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user, onLogout, onMobileMenuToggle, className = '' }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
    { label: 'Users', path: '/user-management', icon: 'Users' },
    { label: 'Projects', path: '/construction-management', icon: 'Building2' },
    { label: 'Data Operations', path: '/import-export-center', icon: 'Database' },
  ];

  const handleUserMenuToggle = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  const handleLogout = () => {
    setUserMenuOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  const currentPage = navigationItems?.find(item => item?.path === location?.pathname);

  return (
    <header className={`fixed top-0 right-0 left-0 lg:left-60 h-16 bg-card border-b border-border z-1001 ${className}`}>
      <div className="flex items-center justify-between h-full px-6">
        {/* Mobile menu toggle */}
        <div className="flex items-center lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMobileMenuToggle}
            className="mr-2"
            aria-label="Toggle navigation menu"
          >
            <Icon name="Menu" size={20} />
          </Button>
        </div>

        {/* Page title - hidden on mobile */}
        <div className="hidden lg:flex items-center">
          <h1 className="text-lg font-semibold text-foreground">
            {currentPage?.label || 'ConstructPro Admin'}
          </h1>
        </div>

        {/* User menu */}
        <div className="relative">
          <Button
            variant="ghost"
            onClick={handleUserMenuToggle}
            className="flex items-center space-x-3 px-3 py-2 hover:bg-muted transition-colors duration-150"
            aria-expanded={userMenuOpen}
            aria-haspopup="true"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-medium text-foreground">
                {user?.name || 'User'}
              </div>
              <div className="text-xs text-muted-foreground">
                {user?.role || 'Administrator'}
              </div>
            </div>
            <Icon 
              name="ChevronDown" 
              size={16} 
              className={`transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`}
            />
          </Button>

          {/* User dropdown menu */}
          {userMenuOpen && (
            <>
              <div 
                className="fixed inset-0 z-1002" 
                onClick={() => setUserMenuOpen(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-md shadow-lg z-1003">
                <div className="py-2">
                  <div className="px-4 py-2 border-b border-border">
                    <div className="text-sm font-medium text-popover-foreground">
                      {user?.name || 'User'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {user?.email || 'user@example.com'}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors duration-150 flex items-center space-x-2"
                  >
                    <Icon name="User" size={16} />
                    <span>Profile</span>
                  </button>
                  
                  <button
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors duration-150 flex items-center space-x-2"
                  >
                    <Icon name="Settings" size={16} />
                    <span>Settings</span>
                  </button>
                  
                  <div className="border-t border-border my-1" />
                  
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-destructive hover:bg-muted transition-colors duration-150 flex items-center space-x-2"
                  >
                    <Icon name="LogOut" size={16} />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;