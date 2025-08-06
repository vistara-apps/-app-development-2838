import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Award, Filter } from 'lucide-react';

const LessonsPage = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const lessons = [
    {
      id: 1,
      title: 'What is Blockchain?',
      description: 'Learn the fundamental concepts of blockchain technology and how it works.',
      difficulty: 'beginner',
      category: 'fundamentals',
      duration: '15 min',
      completed: true,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Understanding Cryptocurrency',
      description: 'Explore digital currencies and how they leverage blockchain technology.',
      difficulty: 'beginner',
      category: 'cryptocurrency',
      duration: '20 min',
      completed: false,
      rating: 4.7
    },
    {
      id: 3,
      title: 'Smart Contracts Explained',
      description: 'Discover self-executing contracts and their applications.',
      difficulty: 'intermediate',
      category: 'smart-contracts',
      duration: '25 min',
      completed: false,
      rating: 4.9
    },
    {
      id: 4,
      title: 'Decentralized Applications (DApps)',
      description: 'Learn about applications that run on blockchain networks.',
      difficulty: 'intermediate',
      category: 'dapps',
      duration: '30 min',
      completed: false,
      rating: 4.6
    },
    {
      id: 5,
      title: 'Consensus Mechanisms',
      description: 'Understand how blockchain networks reach agreement.',
      difficulty: 'advanced',
      category: 'technical',
      duration: '35 min',
      completed: false,
      rating: 4.8
    },
    {
      id: 6,
      title: 'DeFi Fundamentals',
      description: 'Explore decentralized finance and its ecosystem.',
      difficulty: 'intermediate',
      category: 'defi',
      duration: '28 min',
      completed: false,
      rating: 4.7
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'fundamentals', label: 'Fundamentals' },
    { value: 'cryptocurrency', label: 'Cryptocurrency' },
    { value: 'smart-contracts', label: 'Smart Contracts' },
    { value: 'dapps', label: 'DApps' },
    { value: 'defi', label: 'DeFi' },
    { value: 'technical', label: 'Technical' }
  ];

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const filteredLessons = lessons.filter(lesson => {
    const difficultyMatch = selectedDifficulty === 'all' || lesson.difficulty === selectedDifficulty;
    const categoryMatch = selectedCategory === 'all' || lesson.category === selectedCategory;
    return difficultyMatch && categoryMatch;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blockchain 101 Interactive Lessons
        </h1>
        <p className="text-gray-600 text-lg">
          Master blockchain fundamentals through step-by-step interactive tutorials designed for complete beginners.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Filter size={20} className="text-gray-600" />
          <span className="font-medium text-gray-900">Filter Lessons</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Difficulty Level
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {difficulties.map(difficulty => (
                <option key={difficulty.value} value={difficulty.value}>
                  {difficulty.label}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map(lesson => (
          <div key={lesson.id} className="card hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(lesson.difficulty)}`}>
                {lesson.difficulty.charAt(0).toUpperCase() + lesson.difficulty.slice(1)}
              </span>
              {lesson.completed && (
                <Award className="text-green-600" size={20} />
              )}
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
              {lesson.title}
            </h3>
            
            <p className="text-gray-600 mb-4 leading-relaxed">
              {lesson.description}
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{lesson.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>⭐</span>
                <span>{lesson.rating}</span>
              </div>
            </div>

            <Link
              to={`/lessons/${lesson.id}`}
              className={`block w-full text-center py-3 px-4 rounded-lg font-medium transition-colors ${
                lesson.completed
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              {lesson.completed ? 'Review Lesson' : 'Start Lesson'}
            </Link>
          </div>
        ))}
      </div>

      {filteredLessons.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No lessons found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more lessons.</p>
        </div>
      )}
    </div>
  );
};

export default LessonsPage;