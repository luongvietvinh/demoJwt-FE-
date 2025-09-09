import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmModal = ({ isOpen, onClose, user, onConfirm, isLoading = false }) => {
  if (!isOpen || !user) return null;

  const handleConfirm = () => {
    onConfirm(user);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg border border-border w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-destructive/10 rounded-full flex items-center justify-center">
              <Icon name="AlertTriangle" size={20} className="text-destructive" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Delete User</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
            disabled={isLoading}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="text-sm text-muted-foreground">
            Are you sure you want to delete this user? This action cannot be undone.
          </div>

          {/* User Info */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary">
                  {user?.name?.charAt(0)}
                </span>
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{user?.name}</div>
                <div className="text-xs text-muted-foreground">{user?.email}</div>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span>Role: {user?.role}</span>
              <span>Status: {user?.status}</span>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} className="text-destructive mt-0.5" />
              <div className="text-xs text-destructive">
                <div className="font-medium">Warning:</div>
                <div>All user data, including project assignments and activity history, will be permanently deleted.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            loading={isLoading}
            iconName="Trash2"
            iconPosition="left"
          >
            Delete User
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;