import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: '256-bit encryption'
    },
    {
      icon: 'Lock',
      title: 'Secure Login',
      description: 'Protected authentication'
    },
    {
      icon: 'Database',
      title: 'Data Protection',
      description: 'GDPR compliant'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="flex items-center justify-center space-x-8">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-2 text-muted-foreground">
            <Icon name={feature?.icon} size={16} className="text-success" />
            <div className="text-center">
              <div className="text-xs font-medium">{feature?.title}</div>
              <div className="text-xs opacity-75">{feature?.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityBadges;