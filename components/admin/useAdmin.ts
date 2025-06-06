import { useState, useEffect, useMemo } from 'react';
import { User, Book } from '@/types';

interface UseAdminReturn {
  // Active Tab
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Users
  users: User[];
  usersLoading: boolean;
  usersError: Error | null;
  selectedUser: User | null;
  setSelectedUser: (user: User | null) => void;
  isEditingUser: boolean;
  setIsEditingUser: (editing: boolean) => void;
  handleUpdateUser: (userData: Partial<User>) => Promise<void>;
  
  // Books
  books: Book[];
  booksLoading: boolean;
  booksError: Error | null;
  selectedBook: Book | null;
  setSelectedBook: (book: Book | null) => void;
  isEditingBook: boolean;
  setIsEditingBook: (editing: boolean) => void;
  handleUpdateBook: (bookData: Partial<Book>) => Promise<void>;
  
  // Add Book
  isAddingBook: boolean;
  setIsAddingBook: (adding: boolean) => void;
  handleAddBook: (bookData: Omit<Book, '_id'>) => Promise<void>;
  
  // Search & Filters
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filters: Record<string, any>;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleClearAll: () => void;
  FilterItem: (key: string, value: string) => void;
  filterList: Array<{ title: string; options: string[] }>;
  
  // Retry functions
  handleRetryUsers: () => void;
  handleRetryBooks: () => void;
  
  // Stats
  totalUsers: number;
  totalBooks: number;
  totalStudents: number;
  totalRevenue: number;
}

export const useAdmin = (): UseAdminReturn => {
  // State
  const [activeTab, setActiveTab] = useState('overview');
  
  // Users
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState<Error | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditingUser, setIsEditingUser] = useState(false);
  
  // Books
  const [books, setBooks] = useState<Book[]>([]);
  const [booksLoading, setBooksLoading] = useState(false);
  const [booksError, setBooksError] = useState<Error | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isEditingBook, setIsEditingBook] = useState(false);
  const [isAddingBook, setIsAddingBook] = useState(false);
  
  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Fetch Users
  const fetchUsers = async () => {
    setUsersLoading(true);
    setUsersError(null);
    try {
      const queryParams = new URLSearchParams();
      
      if (searchTerm) {
        queryParams.append('search', searchTerm);
      }
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          queryParams.append(key, value);
        }
      });

      const response = await fetch(`/api/users?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setUsersError(error as Error);
    } finally {
      setUsersLoading(false);
    }
  };

  // Fetch Books
  const fetchBooks = async () => {
    setBooksLoading(true);
    setBooksError(null);
    try {
      const queryParams = new URLSearchParams();
      
      if (searchTerm) {
        queryParams.append('search', searchTerm);
      }
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          queryParams.append(key, value);
        }
      });

      const response = await fetch(`/api/books?${queryParams.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      setBooksError(error as Error);
    } finally {
      setBooksLoading(false);
    }
  };

  // Update User
  const handleUpdateUser = async (userData: Partial<User>) => {
    try {
      const response = await fetch('/api/users', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _id: selectedUser?._id,
          ...userData,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update user');
      }

      const result = await response.json();
      if (result.success) {
        // Refresh users list
        fetchUsers();
        setSelectedUser(null);
        setIsEditingUser(false);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  };

  // Update Book
  const handleUpdateBook = async (bookData: Partial<Book>) => {
    try {
      const response = await fetch('/api/books', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _id: selectedBook?._id,
          ...bookData,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update book');
      }

      const result = await response.json();
      if (result.success) {
        // Refresh books list
        fetchBooks();
        setSelectedBook(null);
        setIsEditingBook(false);
      }
    } catch (error) {
      console.error('Error updating book:', error);
      throw error;
    }
  };

  // Add Book
  const handleAddBook = async (bookData: Omit<Book, '_id'>) => {
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });

      if (!response.ok) {
        throw new Error('Failed to add book');
      }

      const result = await response.json();
      if (result.success) {
        // Refresh books list
        fetchBooks();
        setIsAddingBook(false);
      }
    } catch (error) {
      console.error('Error adding book:', error);
      throw error;
    }
  };

  // Search handler
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Filter handler
  const FilterItem = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key] === value ? '' : value
    }));
  };

  // Clear all filters
  const handleClearAll = () => {
    setFilters({});
    setSearchTerm('');
  };

  // Retry handlers
  const handleRetryUsers = () => {
    fetchUsers();
  };

  const handleRetryBooks = () => {
    fetchBooks();
  };

  // Filter lists based on active tab
  const filterList = useMemo(() => {
    if (activeTab === 'users') {
      return [
        {
          title: 'Role',
          options: ['admin', 'student']
        },
        {
          title: 'Has Books',
          options: ['yes', 'no']
        }
      ];
    } else if (activeTab === 'books') {
      // Extract unique subjects from books
      const subjects = [...new Set(books.map(book => book.subject))];
      return [
        {
          title: 'Subject',
          options: subjects
        },
        {
          title: 'Price Range',
          options: ['0-10', '11-25', '26-50', '50+']
        }
      ];
    }
    return [];
  }, [activeTab, books]);

  // Stats calculations
  const totalUsers = users.length;
  const totalBooks = books.length;
  const totalStudents = users.filter(user => user.role === 'student').length;
  const totalRevenue = books.reduce((total, book) => total + (book.price || 0), 0);

  // Effects
  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'books') {
      fetchBooks();
    } else if (activeTab === 'overview') {
      // Fetch both for stats
      fetchUsers();
      fetchBooks();
    }
  }, [activeTab, searchTerm, filters]);

  return {
    // Active Tab
    activeTab,
    setActiveTab,
    
    // Users
    users,
    usersLoading,
    usersError,
    selectedUser,
    setSelectedUser,
    isEditingUser,
    setIsEditingUser,
    handleUpdateUser,
    
    // Books
    books,
    booksLoading,
    booksError,
    selectedBook,
    setSelectedBook,
    isEditingBook,
    setIsEditingBook,
    handleUpdateBook,
    
    // Add Book
    isAddingBook,
    setIsAddingBook,
    handleAddBook,
    
    // Search & Filters
    searchTerm,
    setSearchTerm,
    filters,
    isFilterOpen,
    setIsFilterOpen,
    handleSearchChange,
    handleClearAll,
    FilterItem,
    filterList,
    
    // Retry functions
    handleRetryUsers,
    handleRetryBooks,
    
    // Stats
    totalUsers,
    totalBooks,
    totalStudents,
    totalRevenue,
  };
};