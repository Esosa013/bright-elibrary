import React from 'react';
import { User, Book } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LoaderCircle, Search as SearchIcon, Filter, X, RefreshCw, Plus, Edit, Users, BookOpen, Settings } from 'lucide-react';
import { truncateText } from '@/utils/utils';
import { useAdmin } from './useAdmin';
import EditUserModal from './editUserModal';
import EditBookModal from './editBookModal';
import AddBookModal from './addBookModal';
import FilterSection from '../search/filterSection';

const Admin = () => {
  const { 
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
    // Retry
    handleRetryUsers,
    handleRetryBooks,
    // Stats
    totalUsers,
    totalBooks,
    totalStudents,
    totalRevenue
  } = useAdmin();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Settings },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'books', label: 'Books', icon: BookOpen }
  ];

  const currentData = activeTab === 'users' ? users : books;
  const isLoading = activeTab === 'users' ? usersLoading : booksLoading;
  const error = activeTab === 'users' ? usersError : booksError;
  const handleRetry = activeTab === 'users' ? handleRetryUsers : handleRetryBooks;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <div className="bg-gray-900 mt-16 shadow-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-100">Admin Dashboard</h1>
            
            {activeTab !== 'overview' && (
              <div className="flex items-center gap-4 flex-1 md:max-w-xl">
                <div className="relative flex-1">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder={`Search ${activeTab}...`}
                    className="w-full pl-10 pr-4 py-2 border border-gray-700 rounded-md bg-gray-800 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <Button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  variant="outline"
                  className="flex items-center gap-2 border-gray-700 text-gray-200 bg-gray-800"
                >
                  <Filter className="h-4 w-4" />
                  Filters {Object.keys(filters).length > 0 && `(${Object.keys(filters).length})`}
                </Button>
                {activeTab === 'books' && (
                  <Button
                    onClick={() => setIsAddingBook(true)}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
                  >
                    <Plus className="h-4 w-4" />
                    Add Book
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
          </div>
        </div>
      </div>

      {/* Filters */}
      {isFilterOpen && activeTab !== 'overview' && (
        <div className="bg-gray-900 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-semibold text-gray-100">Filter {activeTab}</h2>
                {Object.keys(filters).length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearAll}
                    className="text-gray-300 hover:text-gray-100"
                  >
                    Clear all filters
                  </Button>
                )}
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsFilterOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filterList.map((filter) => (
                <FilterSection 
                  key={filter.title}
                  title={filter.title} 
                  options={filter.options} 
                  filterHandler={(filter: Record<string, string | number>) => {
                    const [key, value] = Object.entries(filter)[0];
                    FilterItem(key, value as string);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Users</CardTitle>
                <Users className="h-4 w-4 text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-300">{totalUsers}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Books</CardTitle>
                <BookOpen className="h-4 w-4 text-purple-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-300">{totalBooks}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Students</CardTitle>
                <Users className="h-4 w-4 text-green-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-300">{totalStudents}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-300">Total Revenue</CardTitle>
                <Settings className="h-4 w-4 text-yellow-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-300">{totalRevenue} coins</div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col items-center justify-center space-y-4">
            <LoaderCircle className="h-8 w-8 animate-spin text-purple-400" />
            <p className="text-gray-300">Loading {activeTab}...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="text-red-400 text-center">
              <p className="text-lg font-semibold">Unable to load {activeTab}</p>
              <p className="text-sm">{error.message}</p>
            </div>
            <Button onClick={handleRetry} className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* Users Grid */}
      {!isLoading && !error && activeTab === 'users' && users && users.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <Card
                key={user._id as string}
                className="bg-gray-900 border-gray-800 hover:border-purple-500 transition-all duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-purple-300">
                    {user.name}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    {user.email}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Role:</span>
                      <span className={`px-2 py-1 rounded text-xs ${
                        user.role === 'admin' ? 'bg-red-900 text-red-300' : 'bg-blue-900 text-blue-300'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Coins:</span>
                      <span className="text-purple-300">{user.coins}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Books:</span>
                      <span className="text-gray-300">{user.purchasedBooks?.length || 0}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => {
                      setSelectedUser(user);
                      setIsEditingUser(true);
                    }}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit User
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Books Grid */}
      {!isLoading && !error && activeTab === 'books' && books && books.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <Card
                key={book._id as string}
                className="bg-gray-900 border-gray-800 hover:border-purple-500 transition-all duration-300"
              >
                <CardHeader className="space-y-2">
                  <div className="aspect-[3/4] overflow-hidden rounded-lg">
                    <img
                      src={book.coverPage}
                      alt={book.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg font-semibold text-purple-300">
                    {book.name}
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    by {book.author} • {book.year}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 line-clamp-2 text-sm">
                    {truncateText(book.description, 40)}
                  </p>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-900 text-purple-300">
                      {book.subject}
                    </span>
                    <span className="text-lg font-medium text-purple-300">
                      {book.price} coins
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => {
                      setSelectedBook(book);
                      setIsEditingBook(true);
                    }}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Book
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      <EditUserModal 
        selectedUser={selectedUser} 
        setSelectedUser={setSelectedUser} 
        isEditing={isEditingUser} 
        setIsEditing={setIsEditingUser}
        onUpdate={handleUpdateUser}
      />

      <EditBookModal 
        selectedBook={selectedBook} 
        setSelectedBook={setSelectedBook} 
        isEditing={isEditingBook} 
        setIsEditing={setIsEditingBook}
        onUpdate={handleUpdateBook}
      />

      <AddBookModal 
        isOpen={isAddingBook} 
        setIsOpen={setIsAddingBook}
        onAdd={handleAddBook}
      />
    </div>
  );
};

export default Admin;