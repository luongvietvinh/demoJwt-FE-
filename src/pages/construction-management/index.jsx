import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import ProjectTable from './components/ProjectTable';
import ProjectFilters from './components/ProjectFilters';
import ProjectModal from './components/ProjectModal';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';
import BulkActionsBar from './components/BulkActionsBar';
import Pagination from './components/Pagination';
import Button from '../../components/ui/Button';

const ConstructionManagement = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  
  // Modal states
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  // Mock user data
  const user = {
    name: "Sarah Johnson",
    email: "sarah.johnson@constructpro.com",
    role: "Project Manager"
  };

  // Mock projects data
  const mockProjects = [
    {
      id: "PROJ-001",
      name: "Downtown Office Complex",
      address: "123 Business Ave",
      city: "New York",
      state: "NY",
      startDate: "2024-01-15",
      endDate: "2024-12-20",
      status: "active",
      progress: 65,
      description: `Modern 15-story office complex featuring sustainable design elements and state-of-the-art technology infrastructure.\nThe project includes underground parking, retail spaces on ground floor, and premium office suites.`,
      budget: "2500000",
      contractor: "Metropolitan Construction LLC"
    },
    {
      id: "PROJ-002",
      name: "Riverside Residential Tower",
      address: "456 River Road",
      city: "Los Angeles",
      state: "CA",
      startDate: "2024-03-01",
      endDate: "2025-02-28",
      status: "active",
      progress: 42,
      description: `Luxury residential tower with 200 units offering panoramic river views.\nAmenities include fitness center, rooftop garden, and concierge services.`,
      budget: "3200000",
      contractor: "Pacific Builders Inc"
    },
    {
      id: "PROJ-003",
      name: "Tech Campus Phase 2",
      address: "789 Innovation Blvd",
      city: "Austin",
      state: "TX",
      startDate: "2023-09-15",
      endDate: "2024-08-30",
      status: "completed",
      progress: 100,
      description: `Second phase of the technology campus expansion including research facilities and collaborative workspaces.\nFeatures advanced HVAC systems and smart building automation.`,
      budget: "1800000",
      contractor: "Texas Construction Group"
    },
    {
      id: "PROJ-004",
      name: "Medical Center Expansion",
      address: "321 Health Street",
      city: "Miami",
      state: "FL",
      startDate: "2024-02-10",
      endDate: "2024-11-15",
      status: "on hold",
      progress: 28,
      description: `Expansion of the existing medical center with new emergency wing and surgical suites.\nProject temporarily on hold due to permit revisions.`,
      budget: "4100000",
      contractor: "Healthcare Builders Corp"
    },
    {
      id: "PROJ-005",
      name: "Shopping Mall Renovation",
      address: "654 Commerce Way",
      city: "Chicago",
      state: "IL",
      startDate: "2023-11-01",
      endDate: "2024-06-30",
      status: "cancelled",
      progress: 15,
      description: `Complete renovation of the existing shopping mall including new storefronts and food court.\nProject cancelled due to budget constraints and market conditions.`,
      budget: "950000",
      contractor: "Retail Construction Solutions"
    },
    {
      id: "PROJ-006",
      name: "University Library",
      address: "987 Campus Drive",
      city: "Boston",
      state: "MA",
      startDate: "2024-04-01",
      endDate: "2025-03-31",
      status: "active",
      progress: 35,
      description: `New state-of-the-art university library with digital learning spaces and research facilities.\nIncorporates sustainable building practices and energy-efficient systems.`,
      budget: "2800000",
      contractor: "Academic Builders LLC"
    }
  ];

  useEffect(() => {
    setProjects(mockProjects);
  }, []);

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects?.filter(project => {
      const matchesSearch = !searchTerm || 
        project?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        project?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      
      const matchesStatus = !statusFilter || project?.status === statusFilter;
      
      const matchesLocation = !locationFilter || 
        project?.state?.toLowerCase() === locationFilter?.toLowerCase();
      
      const matchesDateRange = (!dateRange?.start || new Date(project.startDate) >= new Date(dateRange.start)) &&
        (!dateRange?.end || new Date(project.startDate) <= new Date(dateRange.end));
      
      return matchesSearch && matchesStatus && matchesLocation && matchesDateRange;
    });

    // Sort projects
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];
        
        if (sortConfig?.key === 'startDate' || sortConfig?.key === 'endDate') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }
        
        if (sortConfig?.key === 'progress') {
          aValue = parseInt(aValue);
          bValue = parseInt(bValue);
        }
        
        if (aValue < bValue) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [projects, searchTerm, statusFilter, locationFilter, dateRange, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProjects?.length / itemsPerPage);
  const paginatedProjects = filteredAndSortedProjects?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectProject = (projectId) => {
    setSelectedProjects(prev => 
      prev?.includes(projectId)
        ? prev?.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };

  const handleSelectAll = () => {
    if (selectedProjects?.length === paginatedProjects?.length) {
      setSelectedProjects([]);
    } else {
      setSelectedProjects(paginatedProjects?.map(project => project?.id));
    }
  };

  const handleCreateProject = () => {
    setEditingProject(null);
    setProjectModalOpen(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setProjectModalOpen(true);
  };

  const handleDeleteProject = (project) => {
    setDeletingProject(project);
    setDeleteModalOpen(true);
  };

  const handleProjectSubmit = async (formData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (editingProject) {
        // Update existing project
        setProjects(prev => prev?.map(project => 
          project?.id === editingProject?.id 
            ? { ...project, ...formData, progress: editingProject?.progress }
            : project
        ));
      } else {
        // Create new project
        const newProject = {
          ...formData,
          id: `PROJ-${String(projects?.length + 1)?.padStart(3, '0')}`,
          progress: 0
        };
        setProjects(prev => [...prev, newProject]);
      }
      
      setProjectModalOpen(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Error saving project:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async (projectId) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProjects(prev => prev?.filter(project => project?.id !== projectId));
      setSelectedProjects(prev => prev?.filter(id => id !== projectId));
      setDeleteModalOpen(false);
      setDeletingProject(null);
    } catch (error) {
      console.error('Error deleting project:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedProjects?.length === 0) return;
    
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProjects(prev => prev?.filter(project => !selectedProjects?.includes(project?.id)));
      setSelectedProjects([]);
    } catch (error) {
      console.error('Error deleting projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async (format) => {
    setLoading(true);
    try {
      // Simulate file import
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock imported project
      const importedProject = {
        id: `PROJ-${String(projects?.length + 1)?.padStart(3, '0')}`,
        name: "Imported Project",
        address: "123 Import Street",
        city: "Import City",
        state: "NY",
        startDate: "2024-06-01",
        endDate: "2024-12-31",
        status: "active",
        progress: 0,
        description: `Project imported from ${format?.toUpperCase()} file.\nThis is a sample imported project with default values.`,
        budget: "1000000",
        contractor: "Import Construction Co"
      };
      
      setProjects(prev => [...prev, importedProject]);
    } catch (error) {
      console.error('Error importing projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format) => {
    setLoading(true);
    try {
      // Simulate file export
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const projectsToExport = selectedProjects?.length > 0 
        ? projects?.filter(project => selectedProjects?.includes(project?.id))
        : filteredAndSortedProjects;
      
      console.log(`Exporting ${projectsToExport?.length} projects to ${format?.toUpperCase()}`);
      
      // In a real app, this would trigger a file download
      const blob = new Blob([JSON.stringify(projectsToExport, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `construction-projects.${format}`;
      document.body?.appendChild(a);
      a?.click();
      document.body?.removeChild(a);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error exporting projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setLocationFilter('');
    setDateRange({ start: '', end: '' });
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedProjects([]);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    setSelectedProjects([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      <Header 
        user={user}
        onMobileMenuToggle={() => setSidebarOpen(true)}
        onLogout={() => console.log('Logout clicked')}
      />
      <main className="lg:ml-60 pt-16">
        <div className="p-6">
          <BulkActionsBar
            selectedCount={selectedProjects?.length}
            onExport={handleExport}
            onImport={handleImport}
            onBulkDelete={handleBulkDelete}
            onClearSelection={() => setSelectedProjects([])}
            loading={loading}
          />

          {selectedProjects?.length === 0 && (
            <div className="flex items-center justify-end mb-6">
              <Button
                variant="default"
                onClick={handleCreateProject}
                iconName="Plus"
                iconPosition="left"
                disabled={loading}
              >
                Create Project
              </Button>
            </div>
          )}

          <ProjectFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            locationFilter={locationFilter}
            onLocationFilterChange={setLocationFilter}
            onClearFilters={handleClearFilters}
            resultCount={filteredAndSortedProjects?.length}
          />

          <ProjectTable
            projects={paginatedProjects}
            selectedProjects={selectedProjects}
            onSelectProject={handleSelectProject}
            onSelectAll={handleSelectAll}
            onEdit={handleEditProject}
            onDelete={handleDeleteProject}
            sortConfig={sortConfig}
            onSort={handleSort}
          />

          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredAndSortedProjects?.length}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
              loading={loading}
            />
          </div>
        </div>
      </main>
      <ProjectModal
        isOpen={projectModalOpen}
        onClose={() => {
          setProjectModalOpen(false);
          setEditingProject(null);
        }}
        onSubmit={handleProjectSubmit}
        project={editingProject}
        loading={loading}
      />
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setDeletingProject(null);
        }}
        onConfirm={handleConfirmDelete}
        project={deletingProject}
        loading={loading}
      />
    </div>
  );
};

export default ConstructionManagement;