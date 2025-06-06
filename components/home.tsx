'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { BookOpen, Search, Library, Star, BookMarked, GraduationCap, ArrowRight, Users, Clock, Trophy } from 'lucide-react';
import { BookRoutes } from '@/routes/BookRoutes';
import { useUser } from '@/hooks/useUser';

const Home = () => {
  const router = useRouter();
  const { user } = useUser();

  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-purple-400" />,
      title: "Extensive Collection",
      description: "Access thousands of academic books covering various subjects and disciplines.",
      highlight: "10,000+ Books"
    },
    {
      icon: <Star className="h-8 w-8 text-purple-400" />,
      title: "Quality Content",
      description: "Carefully curated content from renowned authors and publishers.",
      highlight: "Premium Quality"
    },
    {
      icon: <BookMarked className="h-8 w-8 text-purple-400" />,
      title: "Easy Access",
      description: "Read your books anytime, anywhere, on any device.",
      highlight: "Cross-Platform"
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-purple-400" />,
      title: "Academic Focus",
      description: "Tailored for university students with curriculum-aligned content.",
      highlight: "Student-Focused"
    }
  ];

  const stats = [
    {
      icon: <BookOpen className="h-8 w-8 text-purple-400" />,
      number: "10,000+",
      label: "Academic Books",
      description: "Comprehensive collection"
    },
    {
      icon: <Users className="h-8 w-8 text-purple-400" />,
      number: "50+",
      label: "Subject Areas",
      description: "Diverse disciplines"
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-400" />,
      number: "24/7",
      label: "Access",
      description: "Always available"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-900 to-gray-950"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-8 lg:space-y-12">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm font-medium">
              <Trophy className="h-4 w-4 mr-2" />
              Trusted by 25,000+ Students
            </div>
            
            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Your Digital
                <span className="block bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                  Academic Library
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Access thousands of academic books, textbooks, and research materials all in one place. 
                Your gateway to academic excellence.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Button
                onClick={() => router.push(BookRoutes.search)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-200 group"
              >
                <Search className="mr-2 h-5 w-5" />
                Browse Books
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              {user && (
                <Button
                  onClick={() => router.push(BookRoutes.library)}
                  variant="outline"
                  className="border-2 border-purple-500/50 text-purple-400 hover:bg-purple-900/30 hover:border-purple-400 px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-200"
                >
                  <Library className="mr-2 h-5 w-5" />
                  My Library
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose StudyNest?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Discover the features that make our platform the preferred choice for students worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 hover:bg-gray-800/70 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/10"
              >
                <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 rounded-xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {feature.title}
                    </h3>
                    <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full">
                      {feature.highlight}
                    </span>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-950 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Trusted by Students Worldwide
            </h2>
            <p className="text-lg text-gray-400">
              Join our growing community of successful learners
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm p-10 rounded-2xl border border-gray-800/50 text-center group hover:border-purple-500/30 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="bg-purple-900/20 rounded-xl p-4 w-fit mx-auto mb-6 group-hover:bg-purple-900/30 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-5xl md:text-6xl font-bold text-purple-400 mb-3 group-hover:text-purple-300 transition-colors">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-white mb-2">
                  {stat.label}
                </div>
                <div className="text-gray-400">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-purple-900/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Ready to Start Your
              <span className="block text-purple-400">Academic Journey?</span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Join thousands of students who are already using our digital library for their academic success. 
              Start exploring today and unlock your potential.
            </p>
            <div className="pt-6">
              <Button
                onClick={() => router.push(BookRoutes.search)}
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-10 py-6 text-xl font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/30 transform hover:scale-105 transition-all duration-300 group"
              >
                <BookOpen className="mr-3 h-6 w-6" />
                Explore Library Now
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;