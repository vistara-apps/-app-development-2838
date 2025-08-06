import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Target, Code, TrendingUp, Award, Clock, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Please sign in to access your dashboard</h1>
        </div>
      </div>
    );
  }

  const quickStats = [
    { label: 'Lessons Completed', value: user.completedLessons?.length || 0, icon: BookOpen },
    { label: 'Use Cases Explored', value: user.savedUseCases?.length || 0, icon: Target },
    { label: 'Projects Created', value: user.projects?.length || 0, icon: Code },
    { label: 'Learning Streak', value: '5 days', icon: TrendingUp }
  ];

  const recentLessons = [
    { id: 1, title: 'What is Blockchain?', progress: 100, difficulty: 'Beginner' },
    { id: 2, title: 'Understanding Cryptocurrency', progress: 75, difficulty: 'Beginner' },
    { id: 3, title: 'Smart Contracts Basics', progress: 50, difficulty: 'Intermediate' },
    { id: 4, title: 'Decentralized Applications', progress: 0, difficulty: 'Intermediate' }
  ];

  const recommendedUseCases = [
    { id: 1, title: 'Supply Chain Tracking', industry: 'Manufacturing', difficulty: 'Beginner' },
    { id: 2, title: 'Digital Identity', industry: 'Healthcare', difficulty: 'Intermediate' },
    { id: 3, title: 'Decentralized Finance', industry: 'Finance', difficulty: 'Advanced' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}! 👋
        </h1>
        <p className="text-gray-600">
          Continue your blockchain learning journey. You're on the {user.knowledgeLevel} track.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <Icon className="text-primary-600" size={32} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Lessons */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Continue Learning</h2>
            <Link 
              to="/lessons" 
              className="text-primary-600 hover:text-primary-700 text-sm flex items-center space-x-1"
            >
              <span>View all</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentLessons.map((lesson) => (
              <div key={lesson.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    lesson.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    lesson.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {lesson.difficulty}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all"
                      style={{ width: `${lesson.progress}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600">{lesson.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Use Cases */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Explore Use Cases</h2>
            <Link 
              to="/use-cases" 
              className="text-primary-600 hover:text-primary-700 text-sm flex items-center space-x-1"
            >
              <span>View all</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {recommendedUseCases.map((useCase) => (
              <Link
                key={useCase.id}
                to={`/use-cases/${useCase.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{useCase.title}</h3>
                  <Target className="text-primary-600" size={20} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{useCase.industry}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    useCase.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    useCase.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {useCase.difficulty}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/lessons" className="card hover:shadow-lg transition-shadow group">
          <BookOpen className="text-blue-600 mb-4 group-hover:scale-110 transition-transform" size={48} />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Start a Lesson</h3>
          <p className="text-gray-600">Continue your blockchain education with interactive lessons</p>
        </Link>

        <Link to="/use-cases" className="card hover:shadow-lg transition-shadow group">
          <Target className="text-green-600 mb-4 group-hover:scale-110 transition-transform" size={48} />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Explore Use Cases</h3>
          <p className="text-gray-600">Discover real-world blockchain applications</p>
        </Link>

        <Link to="/templates" className="card hover:shadow-lg transition-shadow group">
          <Code className="text-purple-600 mb-4 group-hover:scale-110 transition-transform" size={48} />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Build an App</h3>
          <p className="text-gray-600">Create blockchain applications with our templates</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;