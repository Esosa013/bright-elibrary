import Link from "next/link";
import { Book } from "../lib/mockData";
import { BookOpen, User, Tag, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function BookCard({ book }: { book: Book }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-pink-600/0 to-indigo-600/0 group-hover:from-purple-600/10 group-hover:via-pink-600/10 group-hover:to-indigo-600/10 transition-all duration-500 z-10 pointer-events-none"></div>
      
      {/* Book Cover Section */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-60"></div>
        
        {/* Section badge */}
        <div className="absolute top-3 right-3 z-20">
          <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-xs text-white font-medium">
            <Tag className="w-3 h-3" />
            {book.section}
          </div>
        </div>

        {/* Hover overlay with quick action */}
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="transform transition-transform duration-300" style={{ transform: isHovered ? 'scale(1)' : 'scale(0.8)' }}>
            <BookOpen className="w-12 h-12 text-white" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="relative p-5 z-20">
        {/* Title */}
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 leading-tight group-hover:text-purple-300 transition-colors duration-300">
          {book.title}
        </h3>

        {/* Author */}
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
          <User className="w-4 h-4" />
          <p className="truncate">{book.author}</p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-4"></div>

        {/* Read Button */}
        <Link
          href={`/reader/${book.id}`}
          className="relative flex items-center justify-between w-full px-4 py-2.5 rounded-xl font-medium text-sm overflow-hidden group/button transition-all duration-300 hover:shadow-lg"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 transition-transform duration-300 group-hover/button:scale-105"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 opacity-0 group-hover/button:opacity-100 transition-opacity duration-300"></div>
          
          <span className="relative z-10 text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Read Book
          </span>
          
          <ArrowRight className={`relative z-10 w-4 h-4 text-white transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
        </Link>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent rounded-br-full transition-opacity duration-300 group-hover:opacity-100 opacity-0"></div>
    </div>
  );
}