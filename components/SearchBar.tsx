"use client";

import { Search, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function SearchBar({
  onSearch
}: {
  onSearch: (value: string) => void;
}) {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  const handleClear = () => {
    setValue("");
    onSearch("");
  };

  return (
    <div className="relative w-full group">
      {/* Gradient glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${isFocused ? 'opacity-30' : ''}`}></div>
      
      {/* Main search container */}
      <div className="relative">
        {/* Search icon */}
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <Search className={`w-5 h-5 transition-all duration-300 ${isFocused ? 'text-purple-400 scale-110' : 'text-gray-400'}`} />
        </div>

        {/* Input field */}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search books, authors, or sections..."
          className="w-full pl-14 pr-28 py-4 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 shadow-lg hover:shadow-xl"
        />

        {/* Right side elements */}
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2">
          {/* Clear button */}
          {value && (
            <button
              onClick={handleClear}
              className="p-2 hover:bg-gray-700 rounded-lg transition-all duration-200 group/clear"
            >
              <X className="w-4 h-4 text-gray-400 group-hover/clear:text-white transition-colors duration-200" />
            </button>
          )}
        </div>
      </div>

      {/* Popular searches hint (shows when focused and empty) */}
      {isFocused && !value && (
        <div className="absolute top-full mt-3 left-0 right-0 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-xs text-gray-400 mb-3 flex items-center gap-2">
            <Sparkles className="w-3 h-3" />
            Popular searches
          </p>
          <div className="flex flex-wrap gap-2">
            {["Fiction", "Science", "History", "Mathematics", "Literature"].map((term) => (
              <button
                key={term}
                onClick={() => {
                  setValue(term);
                  onSearch(term);
                }}
                className="px-3 py-1.5 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 border border-gray-700 hover:border-transparent rounded-lg text-sm text-gray-300 hover:text-white transition-all duration-200 hover:scale-105"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}