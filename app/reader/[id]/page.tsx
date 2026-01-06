"use client";

import { useParams, useRouter } from "next/navigation";
import { mockBooks } from "@/lib/mockData";
import VoiceReader from "@/components/VoiceReader";
import { JSX, useState } from "react";
import { 
  ArrowLeft, 
  BookOpen, 
  User, 
  Bookmark, 
  Share2, 
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Moon,
  Sun
} from "lucide-react";

export default function ReaderPage(): JSX.Element {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const book = mockBooks.find(b => b.id === id);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [zoom, setZoom] = useState(100);

  if (!book) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-6 inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-full blur-2xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-full p-8">
              <BookOpen className="w-16 h-16 text-gray-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Book not found</h2>
          <p className="text-gray-400 mb-6">The book you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push("/library")}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white font-medium transition-all duration-200 hover:scale-105"
          >
            Back to Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' : 'bg-gradient-to-br from-gray-100 via-white to-gray-100'}`}>
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Sticky Header */}
        <div className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${isDarkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between gap-4">
              {/* Left: Back button */}
              <button
                onClick={() => router.push("/library")}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 group ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                <span className="text-sm font-medium">Back</span>
              </button>

              {/* Center: Book info */}
              <div className="flex-1 flex items-center gap-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg blur opacity-30"></div>
                  <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h1 className={`text-lg font-bold truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {book.title}
                  </h1>
                  <p className={`text-sm truncate ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <User className="w-3 h-3 inline mr-1" />
                    {book.author}
                  </p>
                </div>
              </div>

              {/* Right: Action buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`p-2.5 rounded-xl transition-all duration-200 ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`p-2.5 rounded-xl transition-all duration-200 ${
                    isBookmarked 
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                      : isDarkMode 
                        ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' 
                        : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
                <button className={`p-2.5 rounded-xl transition-all duration-200 ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}>
                  <Share2 className="w-4 h-4" />
                </button>
                <button className={`p-2.5 rounded-xl transition-all duration-200 ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}>
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Book Description Card */}
          <div className="mb-6">
            <div className={`rounded-2xl p-6 border transition-colors duration-300 ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700' : 'bg-white border-gray-200 shadow-lg'}`}>
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Book Cover */}
                <div className="flex-shrink-0">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="relative w-40 h-56 object-cover rounded-xl shadow-xl"
                    />
                  </div>
                </div>

                {/* Book Details */}
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDarkMode ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-purple-100 text-purple-700 border border-purple-200'}`}>
                        {book.section}
                      </span>
                    </div>
                    <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {book.description}
                    </p>
                  </div>

                  {/* Voice Reader */}
                  <div>
                    <VoiceReader pdfUrl={book.pdf} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PDF Viewer Controls */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Read Document
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className={`p-2 rounded-lg transition-all duration-200 ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className={`text-sm font-medium px-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {zoom}%
              </span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 10))}
                className={`p-2 rounded-lg transition-all duration-200 ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button className={`p-2 rounded-lg transition-all duration-200 ${isDarkMode ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white' : 'bg-gray-900/5 hover:bg-gray-900/10 border border-gray-900/10 text-gray-600 hover:text-gray-900'}`}>
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className={`rounded-2xl overflow-hidden border shadow-2xl transition-colors duration-300 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
            <div className="relative h-[80vh]">
              <iframe
                src={book.pdf}
                title={book.title}
                className="w-full h-full"
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}