"use client";

import { useState } from "react";
import { mockBooks, mockUsers } from "@/lib/mockData";
import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "next/navigation";
import { Library, BookOpen, TrendingUp, Sparkles, LogOut, User, Settings } from "lucide-react";

export default function LibraryPage() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const filtered = mockBooks.filter(
    book =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.section.toLowerCase().includes(query.toLowerCase())
  );

  const stats = [
    { label: "Total Books", value: mockBooks.length, icon: BookOpen, color: "from-purple-500 to-pink-500" },
    { label: "Books Read", value: "12", icon: TrendingUp, color: "from-emerald-500 to-teal-500" },
    { label: "Available", value: filtered.length, icon: Library, color: "from-blue-500 to-cyan-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Welcome Section */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-50"></div>
                  <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-xl">
                    <Library className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-white tracking-tight">
                    Bingham Library
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <p className="text-gray-400">
                      Welcome back, <span className="text-purple-400 font-semibold">{mockUsers[0].name}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-3">
              <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all duration-200 group">
                <Settings className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:rotate-90 transition-all duration-300" />
              </button>
              <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all duration-200 group">
                <User className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200" />
              </button>
              <button 
                onClick={() => router.push("/")}
                className="flex items-center gap-2 px-4 py-3 bg-red-600/10 hover:bg-red-600/20 border border-red-600/20 hover:border-red-600/40 rounded-xl transition-all duration-200 group"
                >
                <LogOut className="w-4 h-4 text-red-400 group-hover:translate-x-1 transition-transform duration-200" />
                <span className="text-red-400 text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6 transition-all duration-300 hover:border-gray-600">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-white text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-4 bg-gradient-to-r ${stat.color} rounded-xl`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={setQuery} />
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">
                {query ? 'Search Results' : 'All Books'}
              </h3>
              <p className="text-gray-400 text-sm">
                {filtered.length} {filtered.length === 1 ? 'book' : 'books'} found
              </p>
            </div>
            
            {/* Sort/Filter buttons */}
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-gray-400 hover:text-white transition-all duration-200">
                Sort by
              </button>
              <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-gray-400 hover:text-white transition-all duration-200">
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((book, index) => (
              <div
                key={book.id}
                className="animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}
              >
                <BookCard book={book} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-full p-8">
                <BookOpen className="w-16 h-16 text-gray-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No books found</h3>
            <p className="text-gray-400 text-center max-w-md">
              We couldn't find any books matching "{query}". Try adjusting your search terms.
            </p>
            <button
              onClick={() => setQuery("")}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white font-medium transition-all duration-200 hover:scale-105"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}