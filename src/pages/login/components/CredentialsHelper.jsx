import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CredentialsHelper = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mockCredentials = [
    {
      role: 'Administrator',
      email: 'admin@constructpro.com',
      password: 'admin123',
      description: 'Full system access and user management'
    },
    {
      role: 'Project Manager',
      email: 'manager@constructpro.com',
      password: 'manager123',
      description: 'Project oversight and team coordination'
    },
    {
      role: 'Site Supervisor',
      email: 'supervisor@constructpro.com',
      password: 'supervisor123',
      description: 'On-site operations and progress tracking'
    }
  ];

  return (
    <div className="mt-6">
      <Button
        variant="ghost"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full justify-center text-sm text-muted-foreground hover:text-foreground"
        iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
        iconPosition="right"
      >
        Demo Credentials
      </Button>
      {isExpanded && (
        <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-border">
          <div className="space-y-3">
            {mockCredentials?.map((cred, index) => (
              <div key={index} className="p-3 bg-card rounded-md border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="User" size={16} className="text-primary" />
                    <span className="font-medium text-sm text-foreground">{cred?.role}</span>
                  </div>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center space-x-2">
                    <Icon name="Mail" size={12} className="text-muted-foreground" />
                    <span className="text-muted-foreground font-mono">{cred?.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Key" size={12} className="text-muted-foreground" />
                    <span className="text-muted-foreground font-mono">{cred?.password}</span>
                  </div>
                  <p className="text-muted-foreground mt-1">{cred?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CredentialsHelper;