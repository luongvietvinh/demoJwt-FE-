import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const ProjectFilters = ({ 
  searchTerm, 
  onSearchChange, 
  statusFilter, 
  onStatusFilterChange,
  dateRange,
  onDateRangeChange,
  locationFilter,
  onLocationFilterChange,
  onClearFilters,
  resultCount 
}) => {
  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
    { value: 'on hold', label: 'On Hold' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'new york', label: 'New York' },
    { value: 'california', label: 'California' },
    { value: 'texas', label: 'Texas' },
    { value: 'florida', label: 'Florida' },
    { value: 'illinois', label: 'Illinois' }
  ];

  const hasActiveFilters = searchTerm || statusFilter || dateRange?.start || dateRange?.end || locationFilter;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-foreground">Filter Projects</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="X" size={16} className="mr-1" />
            Clear Filters
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Search Input */}
        <div className="lg:col-span-2">
          <Input
            type="search"
            placeholder="Search projects by name or description..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Status Filter */}
        <Select
          placeholder="Filter by status"
          options={statusOptions}
          value={statusFilter}
          onChange={onStatusFilterChange}
        />

        {/* Location Filter */}
        <Select
          placeholder="Filter by location"
          options={locationOptions}
          value={locationFilter}
          onChange={onLocationFilterChange}
        />
      </div>
      {/* Date Range Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          type="date"
          label="Start Date From"
          value={dateRange?.start}
          onChange={(e) => onDateRangeChange({ ...dateRange, start: e?.target?.value })}
        />
        <Input
          type="date"
          label="Start Date To"
          value={dateRange?.end}
          onChange={(e) => onDateRangeChange({ ...dateRange, end: e?.target?.value })}
        />
      </div>
      {/* Results Count */}
      {resultCount !== undefined && (
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Filter" size={16} />
            <span>
              {resultCount} project{resultCount !== 1 ? 's' : ''} found
              {hasActiveFilters && ' (filtered)'}
            </span>
          </div>
          
          {hasActiveFilters && (
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {searchTerm && (
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs">
                    Search: {searchTerm}
                  </span>
                )}
                {statusFilter && (
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-success/10 text-success text-xs">
                    Status: {statusOptions?.find(opt => opt?.value === statusFilter)?.label}
                  </span>
                )}
                {locationFilter && (
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-warning/10 text-warning text-xs">
                    Location: {locationOptions?.find(opt => opt?.value === locationFilter)?.label}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;