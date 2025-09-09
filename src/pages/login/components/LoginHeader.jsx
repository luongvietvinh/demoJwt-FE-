import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg">
          <Icon name="Building2" size={32} color="var(--color-primary-foreground)" />
        </div>
      </div>

      {/* Title and Description */}
      <h1 className="text-3xl font-semibold text-foreground mb-2">
        Welcome to ConstructPro
      </h1>
      <p className="text-muted-foreground text-base">
        Sign in to your administrative dashboard to manage construction projects and teams
      </p>
    </div>
  );
};

export default LoginHeader;