import React from 'react';
import ActivityItem from './ActivityItem';
import Icon from '../../../components/AppIcon';

const RecentActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'user_created',
      user: 'John Smith',
      action: 'created a new user account for Sarah Johnson',
      details: 'Role: Project Engineer',
      timestamp: new Date(Date.now() - 300000) // 5 minutes ago
    },
    {
      id: 2,
      type: 'project_updated',
      user: 'Maria Garcia',
      action: 'updated project status',
      details: 'Downtown Office Complex - Changed to Active',
      timestamp: new Date(Date.now() - 900000) // 15 minutes ago
    },
    {
      id: 3,
      type: 'data_import',
      user: 'David Chen',
      action: 'imported user data',
      details: '25 users imported from CSV file',
      timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
    },
    {
      id: 4,
      type: 'project_created',
      user: 'Lisa Anderson',
      action: 'created new construction project',
      details: 'Residential Complex Phase 2',
      timestamp: new Date(Date.now() - 3600000) // 1 hour ago
    },
    {
      id: 5,
      type: 'user_updated',
      user: 'Robert Wilson',
      action: 'updated user permissions',
      details: 'Mike Thompson - Added Manager role',
      timestamp: new Date(Date.now() - 7200000) // 2 hours ago
    },
    {
      id: 6,
      type: 'data_export',
      user: 'Jennifer Lee',
      action: 'exported project data',
      details: 'Q3 2024 Construction Report (XLSX)',
      timestamp: new Date(Date.now() - 10800000) // 3 hours ago
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Icon name="Activity" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-1 max-h-96 overflow-y-auto">
        {activities?.map((activity) => (
          <ActivityItem key={activity?.id} activity={activity} />
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-150">
          View all activity →
        </button>
      </div>
    </div>
  );
};

export default RecentActivityFeed;