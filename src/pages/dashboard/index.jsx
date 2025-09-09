import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import MetricCard from './components/MetricCard';
import QuickActionCard from './components/QuickActionCard';
import ProjectStatusChart from './components/ProjectStatusChart';
import UserRoleChart from './components/UserRoleChart';
import RecentActivityFeed from './components/RecentActivityFeed';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentUser] = useState({
    name: 'Admin User',
    email: 'admin@constructpro.com',
    role: 'System Administrator'
  });

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    // Mock logout functionality
    console.log('User logged out');
  };

  // Mock metrics data
  const metrics = [
    {
      title: 'Total Users',
      value: '90',
      change: '+12% from last month',
      changeType: 'positive',
      icon: 'Users',
      color: 'primary'
    },
    {
      title: 'Active Projects',
      value: '48',
      change: '+8% from last month',
      changeType: 'positive',
      icon: 'Building2',
      color: 'success'
    },
    {
      title: 'Recent Imports',
      value: '156',
      change: '+24% from last week',
      changeType: 'positive',
      icon: 'Upload',
      color: 'warning'
    },
    {
      title: 'System Activity',
      value: '2.4k',
      change: '+5% from yesterday',
      changeType: 'positive',
      icon: 'Activity',
      color: 'accent'
    }
  ];

  const quickActions = [
    {
      title: 'Add New User',
      description: 'Create user accounts and assign roles',
      icon: 'UserPlus',
      route: '/user-management',
      color: 'primary'
    },
    {
      title: 'Create Project',
      description: 'Start a new construction project',
      icon: 'Building2',
      route: '/construction-management',
      color: 'success'
    },
    {
      title: 'Import Data',
      description: 'Bulk import users and projects',
      icon: 'Upload',
      route: '/import-export-center',
      color: 'warning'
    }
  ];

  useEffect(() => {
    // Mock data loading
    console.log('Dashboard loaded');
  }, []);

  return (
    <>
      <Helmet>
        <title>Dashboard - ConstructPro Admin</title>
        <meta name="description" content="Construction management dashboard with project overview, user metrics, and quick actions" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={handleSidebarClose}
        />
        
        <Header 
          user={currentUser}
          onLogout={handleLogout}
          onMobileMenuToggle={handleSidebarToggle}
        />

        <main className="lg:ml-60 pt-16">
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back! Here's what's happening with your construction projects today.
              </p>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {metrics?.map((metric, index) => (
                <MetricCard
                  key={index}
                  title={metric?.title}
                  value={metric?.value}
                  change={metric?.change}
                  changeType={metric?.changeType}
                  icon={metric?.icon}
                  color={metric?.color}
                />
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quickActions?.map((action, index) => (
                  <QuickActionCard
                    key={index}
                    title={action?.title}
                    description={action?.description}
                    icon={action?.icon}
                    route={action?.route}
                    color={action?.color}
                  />
                ))}
              </div>
            </div>

            {/* Charts and Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Charts */}
              <div className="lg:col-span-2 space-y-6">
                <ProjectStatusChart />
                <UserRoleChart />
              </div>

              {/* Recent Activity */}
              <div className="lg:col-span-1">
                <RecentActivityFeed />
              </div>
            </div>

            {/* System Status */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-3 h-3 bg-success rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium text-foreground">Database</p>
                  <p className="text-xs text-muted-foreground">Operational</p>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-success rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium text-foreground">File Storage</p>
                  <p className="text-xs text-muted-foreground">Operational</p>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-warning rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium text-foreground">Backup Service</p>
                  <p className="text-xs text-muted-foreground">Maintenance</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;