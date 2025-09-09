import React from 'react';
import { useNavigate } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const QuickActionCard = ({ title, description, icon, route, color = 'primary' }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(route);
  };

  const getColorClasses = (color) => {
    const colors = {
      primary: 'border-primary/20 hover:border-primary/40 hover:bg-primary/5',
      success: 'border-success/20 hover:border-success/40 hover:bg-success/5',
      warning: 'border-warning/20 hover:border-warning/40 hover:bg-warning/5',
      accent: 'border-accent/20 hover:border-accent/40 hover:bg-accent/5'
    };
    return colors?.[color] || colors?.primary;
  };

  const getIconColor = (color) => {
    const colors = {
      primary: 'text-primary',
      success: 'text-success',
      warning: 'text-warning',
      accent: 'text-accent'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className={`bg-card border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${getColorClasses(color)}`} onClick={handleClick}>
      <div className="flex items-center space-x-4">
        <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${getIconColor(color)}`}>
          <Icon name={icon} size={24} />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Icon name="ArrowRight" size={20} className="text-muted-foreground" />
      </div>
    </div>
  );
};

export default QuickActionCard;