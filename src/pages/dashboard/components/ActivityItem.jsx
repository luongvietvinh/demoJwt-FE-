import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityItem = ({ activity }) => {
  const getActivityIcon = (type) => {
    const icons = {
      user_created: 'UserPlus',
      user_updated: 'UserCheck',
      user_deleted: 'UserMinus',
      project_created: 'Building2',
      project_updated: 'Edit3',
      project_deleted: 'Trash2',
      data_import: 'Upload',
      data_export: 'Download',
      login: 'LogIn',
      logout: 'LogOut'
    };
    return icons?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    if (type?.includes('created') || type?.includes('import')) return 'text-success';
    if (type?.includes('deleted')) return 'text-error';
    if (type?.includes('updated') || type?.includes('export')) return 'text-warning';
    return 'text-primary';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-muted/50 rounded-lg transition-colors duration-150">
      <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getActivityColor(activity?.type)}`}>
        <Icon name={getActivityIcon(activity?.type)} size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground">
          <span className="font-medium">{activity?.user}</span> {activity?.action}
        </p>
        {activity?.details && (
          <p className="text-xs text-muted-foreground mt-1">{activity?.details}</p>
        )}
        <p className="text-xs text-muted-foreground mt-1">{formatTimeAgo(activity?.timestamp)}</p>
      </div>
    </div>
  );
};

export default ActivityItem;