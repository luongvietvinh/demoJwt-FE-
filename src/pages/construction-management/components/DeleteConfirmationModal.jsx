import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  project, 
  loading = false 
}) => {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1003 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
              <Icon name="AlertTriangle" size={24} className="text-error" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Delete Project</h3>
              <p className="text-sm text-muted-foreground">This action cannot be undone</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm text-foreground mb-3">
              Are you sure you want to delete the following project?
            </p>
            
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Building2" size={20} className="text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{project?.name}</div>
                  <div className="text-sm text-muted-foreground">{project?.address}</div>
                  <div className="text-xs text-muted-foreground">
                    Status: {project?.status} • Progress: {project?.progress}%
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-md">
              <div className="flex items-start space-x-2">
                <Icon name="AlertCircle" size={16} className="text-warning mt-0.5" />
                <div className="text-sm text-warning">
                  <strong>Warning:</strong> Deleting this project will permanently remove all associated data, 
                  including documents, progress reports, and historical records.
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => onConfirm(project?.id)}
              loading={loading}
              iconName="Trash2"
              iconPosition="left"
            >
              Delete Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;