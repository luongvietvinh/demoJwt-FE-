import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Button from '../../components/ui/Button';

import UserTable from './components/UserTable';
import UserFilters from './components/UserFilters';
import UserModal from './components/UserModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import BulkActions from './components/BulkActions';
import Pagination from './components/Pagination';

const UserManagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [userModal, setUserModal] = useState({ isOpen: false, user: null, mode: 'create' });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, user: null });
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data
  const mockUsers = [
    {
      id: 1,
      name: "John Anderson",
      email: "john.anderson@constructpro.com",
      role: "admin",
      status: "active",
      lastActivity: "2025-01-08T10:30:00Z",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      email: "sarah.mitchell@constructpro.com",
      role: "manager",
      status: "active",
      lastActivity: "2025-01-08T09:15:00Z",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      email: "michael.rodriguez@constructpro.com",
      role: "contractor",
      status: "active",
      lastActivity: "2025-01-07T16:45:00Z",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Emily Chen",
      email: "emily.chen@constructpro.com",
      role: "user",
      status: "pending",
      lastActivity: "2025-01-07T14:20:00Z",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "David Thompson",
      email: "david.thompson@constructpro.com",
      role: "manager",
      status: "inactive",
      lastActivity: "2025-01-05T11:30:00Z",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "Lisa Johnson",
      email: "lisa.johnson@constructpro.com",
      role: "contractor",
      status: "active",
      lastActivity: "2025-01-08T08:00:00Z",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 7,
      name: "Robert Wilson",
      email: "robert.wilson@constructpro.com",
      role: "user",
      status: "active",
      lastActivity: "2025-01-06T13:45:00Z",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 8,
      name: "Amanda Davis",
      email: "amanda.davis@constructpro.com",
      role: "manager",
      status: "active",
      lastActivity: "2025-01-08T12:15:00Z",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 9,
      name: "James Brown",
      email: "james.brown@constructpro.com",
      role: "contractor",
      status: "pending",
      lastActivity: "2025-01-07T10:30:00Z",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 10,
      name: "Jennifer Garcia",
      email: "jennifer.garcia@constructpro.com",
      role: "user",
      status: "active",
      lastActivity: "2025-01-08T15:20:00Z",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face"
    }
  ];

  // Mock current user
  const currentUser = {
    name: "Admin User",
    email: "admin@constructpro.com",
    role: "Administrator"
  };

  // Initialize users
  useEffect(() => {
    setUsers(mockUsers);
  }, []);

  // Filter and sort users
  const filteredAndSortedUsers = useMemo(() => {
    let filtered = users?.filter(user => {
      const matchesSearch = user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesRole = !roleFilter || user?.role === roleFilter;
      const matchesStatus = !statusFilter || user?.status === statusFilter;
      
      return matchesSearch && matchesRole && matchesStatus;
    });

    // Sort users
    filtered?.sort((a, b) => {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      
      if (sortConfig?.direction === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [users, searchTerm, roleFilter, statusFilter, sortConfig]);

  // Paginate users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedUsers?.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedUsers, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedUsers?.length / itemsPerPage);

  // Handlers
  const handleSelectUser = (userId) => {
    setSelectedUsers(prev => 
      prev?.includes(userId) 
        ? prev?.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers?.length === paginatedUsers?.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(paginatedUsers?.map(user => user?.id));
    }
  };

  const handleSort = (sortConfig) => {
    setSortConfig(sortConfig);
  };

  const handleCreateUser = () => {
    setUserModal({ isOpen: true, user: null, mode: 'create' });
  };

  const handleEditUser = (user) => {
    setUserModal({ isOpen: true, user, mode: 'edit' });
  };

  const handleDeleteUser = (user) => {
    setDeleteModal({ isOpen: true, user });
  };

  const handleSaveUser = async (userData) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (userModal?.mode === 'create') {
      setUsers(prev => [...prev, { ...userData, id: Date.now() }]);
    } else {
      setUsers(prev => prev?.map(user => 
        user?.id === userData?.id ? userData : user
      ));
    }
    
    setIsLoading(false);
    setUserModal({ isOpen: false, user: null, mode: 'create' });
  };

  const handleConfirmDelete = async (user) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUsers(prev => prev?.filter(u => u?.id !== user?.id));
    setSelectedUsers(prev => prev?.filter(id => id !== user?.id));
    
    setIsLoading(false);
    setDeleteModal({ isOpen: false, user: null });
  };

  const handleBulkDelete = async (userIds) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUsers(prev => prev?.filter(user => !userIds?.includes(user?.id)));
    setSelectedUsers([]);
    
    setIsLoading(false);
  };

  const handleBulkExport = (format, scope) => {
    const exportUsers = scope === 'all' ? filteredAndSortedUsers : 
                       users?.filter(user => selectedUsers?.includes(user?.id));
    
    console.log(`Exporting ${exportUsers?.length} users as ${format?.toUpperCase()}`);
    // Simulate export functionality
  };

  const handleImport = (file) => {
    console.log('Importing users from file:', file?.name);
    // Simulate import functionality
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setRoleFilter('');
    setStatusFilter('');
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedUsers([]);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    setSelectedUsers([]);
  };

  const handleLogout = () => {
    console.log('Logging out...');
    // Implement logout logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      <div className="lg:ml-60">
        <Header 
          user={currentUser}
          onLogout={handleLogout}
          onMobileMenuToggle={() => setSidebarOpen(true)}
        />
        
        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">User Management</h1>
                <p className="text-muted-foreground">
                  Manage system users, roles, and permissions
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <BulkActions
                  selectedUsers={selectedUsers}
                  onBulkDelete={handleBulkDelete}
                  onBulkExport={handleBulkExport}
                  onImport={handleImport}
                  totalUsers={users?.length}
                />
                
                <Button
                  onClick={handleCreateUser}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Add User
                </Button>
              </div>
            </div>

            {/* Filters */}
            <UserFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              roleFilter={roleFilter}
              onRoleFilterChange={setRoleFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onClearFilters={handleClearFilters}
              resultsCount={filteredAndSortedUsers?.length}
            />

            {/* Users Table */}
            <UserTable
              users={paginatedUsers}
              selectedUsers={selectedUsers}
              onSelectUser={handleSelectUser}
              onSelectAll={handleSelectAll}
              onEditUser={handleEditUser}
              onDeleteUser={handleDeleteUser}
              sortConfig={sortConfig}
              onSort={handleSort}
            />

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredAndSortedUsers?.length}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>
        </main>
      </div>
      {/* Modals */}
      <UserModal
        isOpen={userModal?.isOpen}
        onClose={() => setUserModal({ isOpen: false, user: null, mode: 'create' })}
        user={userModal?.user}
        onSave={handleSaveUser}
        mode={userModal?.mode}
      />
      <DeleteConfirmModal
        isOpen={deleteModal?.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, user: null })}
        user={deleteModal?.user}
        onConfirm={handleConfirmDelete}
        isLoading={isLoading}
      />
    </div>
  );
};

export default UserManagement;