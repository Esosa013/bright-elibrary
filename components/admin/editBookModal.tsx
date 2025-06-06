import React, { useState, useEffect } from 'react';
import * as yup from 'yup';
import { Book } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { LoaderCircle } from 'lucide-react';
import { useFormValidator } from '@/hooks/useFormValidator';

interface EditBookModalProps {
  selectedBook: Book | null;
  setSelectedBook: (book: Book | null) => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  onUpdate: (bookData: Partial<Book>) => Promise<void>;
}

// Validation schema (same as AddBookModal)
const bookValidationSchema = yup.object({
  name: yup
    .string()
    .required('Book title is required')
    .min(2, 'Title must be at least 2 characters')
    .max(200, 'Title must be less than 200 characters'),
  author: yup
    .string()
    .required('Author is required')
    .min(2, 'Author name must be at least 2 characters')
    .max(100, 'Author name must be less than 100 characters'),
  description: yup
    .string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description must be less than 1000 characters'),
  subject: yup
    .string()
    .required('Subject is required')
    .min(2, 'Subject must be at least 2 characters')
    .max(50, 'Subject must be less than 50 characters'),
  year: yup
    .number()
    .required('Year is required')
    .min(1900, 'Year must be after 1900')
    .max(new Date().getFullYear() + 5, 'Year cannot be too far in the future')
    .integer('Year must be a whole number'),
  price: yup
    .number()
    .required('Price is required')
    .min(0, 'Price cannot be negative')
    .integer('Price must be a whole number'),
  coverPage: yup
    .string()
    .required('Cover image URL is required')
    .url('Please enter a valid URL'),
  content: yup
    .string()
    .required('Content URL is required')
    .url('Please enter a valid URL'),
});

type BookFormData = yup.InferType<typeof bookValidationSchema>;

const EditBookModal: React.FC<EditBookModalProps> = ({
  selectedBook,
  setSelectedBook,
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
    formState: { errors, isValid },
  } = useFormValidator({
    validationSchema: bookValidationSchema,
    defaultValues: {
      name: '',
      author: '',
      description: '',
      subject: '',
      year: new Date().getFullYear(),
      price: 0,
      coverPage: '',
      content: '',
    },
    mode: 'onChange',
  });

  // Update form values when selectedBook changes
  useEffect(() => {
    if (selectedBook) {
      setValue('name', selectedBook.name || '');
      setValue('author', selectedBook.author || '');
      setValue('description', selectedBook.description || '');
      setValue('subject', selectedBook.subject || '');
      setValue('year', selectedBook.year || new Date().getFullYear());
      setValue('price', selectedBook.price || 0);
      setValue('coverPage', selectedBook.coverPage || '');
      setValue('content', selectedBook.content || '');
    }
  }, [selectedBook, setValue]);

  const onSubmit = async (data: BookFormData) => {
    setIsLoading(true);

    try {
      await onUpdate(data);
      handleClose();
    } catch (error) {
      console.error('Error updating book:', error);
      // You could set a form-level error here if needed
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setIsEditing(false);
    setSelectedBook(null);
    reset();
  };

  return (
    <Dialog open={isEditing} onOpenChange={handleClose}>
      <DialogContent className="bg-gray-900 border-gray-800 text-gray-100 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-purple-300">
            Edit Book
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-300">Book Title</Label>
              <Input
                name="name"
                control={control}
                placeholder="Enter book title"
                className="bg-gray-800 border-gray-700 text-gray-100"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="author" className="text-gray-300">Author</Label>
              <Input
                name="author"
                control={control}
                placeholder="Enter author name"
                className="bg-gray-800 border-gray-700 text-gray-100"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-300">Description</Label>
            <Textarea
              name="description"
              control={control}
              placeholder="Enter book description"
              className="bg-gray-800 border-gray-700 text-gray-100"
              rows={3}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject" className="text-gray-300">Subject</Label>
              <Input
                name="subject"
                control={control}
                placeholder="e.g., Mathematics"
                className="bg-gray-800 border-gray-700 text-gray-100"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="year" className="text-gray-300">Year</Label>
              <Input
                name="year"
                control={control}
                type="number"
                placeholder="Publication year"
                className="bg-gray-800 border-gray-700 text-gray-100"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price" className="text-gray-300">Price (coins)</Label>
              <Input
                name="price"
                control={control}
                type="number"
                placeholder="Price in coins"
                className="bg-gray-800 border-gray-700 text-gray-100"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="coverPage" className="text-gray-300">Cover Image URL</Label>
            <Input
              name="coverPage"
              control={control}
              type="url"
              placeholder="https://example.com/cover.jpg"
              className="bg-gray-800 border-gray-700 text-gray-100"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="content" className="text-gray-300">Content URL (PDF)</Label>
            <Input
              name="content"
              control={control}
              type="url"
              placeholder="https://example.com/book.pdf"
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
              'Update Book'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditBookModal;