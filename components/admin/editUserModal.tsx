import React, { useState, useEffect } from 'react';
import * as yup from 'yup';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { LoaderCircle } from 'lucide-react';
import { useFormValidator } from '@/hooks/useFormValidator';

interface EditUserModalProps {
  selectedUser: User | null;
  setSelectedUser: (user: User | null) => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  onUpdate: (userData: Partial<User>) => Promise<void>;
}

// Validation schema
const userValidationSchema = yup.object({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  role: yup
    .string()
    .required('Role is required')
    .oneOf(['student', 'admin'], 'Role must be either student or admin'),
  coins: yup
    .number()
    .required('Coins is required')
    .min(0, 'Coins cannot be negative')
    .integer('Coins must be a whole number'),
  password: yup
    .string()
    .optional()
    .test('password-length', 'Password must be at least 6 characters if provided', function(value) {
      if (!value || value.trim() === '') return true; // Allow empty password (keep current)
      return value.length >= 6;
    })
    .max(100, 'Password must be less than 100 characters'),
});

type UserFormData = yup.InferType<typeof userValidationSchema>;

const EditUserModal: React.FC<EditUserModalProps> = ({
  selectedUser,
  setSelectedUser,
  isEditing,
  setIsEditing,
  onUpdate,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useFormValidator({
    validationSchema: userValidationSchema,
    defaultValues: {
      name: '',
      email: '',
      role: 'student' as 'student' | 'admin',
      coins: 0,
      password: '',
    },
    mode: 'onChange',
  });

  const watchedRole = watch('role');

  // Update form values when selectedUser changes
  useEffect(() => {
    if (selectedUser) {
      setValue('name', selectedUser.name || '');
      setValue('email', selectedUser.email || '');
      setValue('role', selectedUser.role || 'student');
      setValue('coins', selectedUser.coins || 0);
      setValue('password', ''); // Always start with empty password
    }
  }, [selectedUser, setValue]);

  const onSubmit = async (data: UserFormData) => {
    setIsLoading(true);

    try {
      const updateData: Partial<User> = {
        name: data.name,
        email: data.email,
        role: data.role as 'student' | 'admin',
        coins: data.coins,
      };

      // Only include password if it was changed
      if (data.password && data.password.trim()) {
        updateData.password = data.password;
      }

      await onUpdate(updateData);
      handleClose();
    } catch (error) {
      console.error('Error updating user:', error);
      // You could set a form-level error here if needed
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsEditing(false);
    setSelectedUser(null);
    reset();
  };

  const handleRoleChange = (value: string) => {
    setValue('role', value as 'student' | 'admin');
  };

  return (
    <Dialog open={isEditing} onOpenChange={handleClose}>
      <DialogContent className="bg-gray-900 border-gray-800 text-gray-100">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-purple-300">
            Edit User
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-300">Name</Label>
            <Input
              name="name"
              control={control}
              placeholder="Enter user name"
              className="bg-gray-800 border-gray-700 text-gray-100"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-300">Email</Label>
            <Input
              name="email"
              control={control}
              type="email"
              placeholder="Enter email address"
              className="bg-gray-800 border-gray-700 text-gray-100"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="role" className="text-gray-300">Role</Label>
            <Select value={watchedRole} onValueChange={handleRoleChange}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-gray-100">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="student" className="text-gray-100">Student</SelectItem>
                <SelectItem value="admin" className="text-gray-100">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="coins" className="text-gray-300">Coins</Label>
            <Input
              name="coins"
              control={control}
              type="number"
              placeholder="Enter coins amount"
              className="bg-gray-800 border-gray-700 text-gray-100"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-300">
              New Password (leave empty to keep current)
            </Label>
            <Input
              name="password"
              control={control}
              type="password"
              placeholder="Enter new password"
              className="bg-gray-800 border-gray-700 text-gray-100"
            />
          </div>
        </form>
        
        <DialogFooter className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isLoading}
            className="border-gray-700 text-gray-300 bg-gray-800"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={isLoading || !isValid}
            className="bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
                Updating...
              </>
            ) : (
              'Update User'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditUserModal;