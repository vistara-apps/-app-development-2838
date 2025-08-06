import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Target, Code, ArrowRight, Play, CheckCircle, Users, Award } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import { useAuth } from '../contexts/AuthContext';

const HomePage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();

  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Blockchain Lessons',
      description: 'Step-by-step tutorials that teach blockchain concepts through gamified learning experiences.',
      color: 'text-blue-600'
    },
    {
      icon: Target,
      title: 'Use Case Visualizer',
      description: 'Explore real-world blockchain applications through interactive visualizations.',
      color: 'text-green-600'
    },
    {
      icon: Code,
      title: 'App Templates',
      description: 'Customizable no-code templates for building blockchain-based applications.',
      color: 'text-purple-600'
    }
  ];

  const stats = [
    { icon: Users, value: '10K+', label: 'Active Learners' },
    { icon: BookOpen, value: '50+', label: 'Interactive Lessons' },
    { icon: Award, value: '95%', label: 'Completion Rate' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-blockchain-purple overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Demystify blockchain for
              <span className="block text-yellow-300">anyone, anytime</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Learn blockchain fundamentals through AI-powered interactive lessons, explore real-world use cases, and build your first blockchain app—no coding required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {user ? (
                <Link
                  to="/dashboard"
                  className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight size={20} />
                </Link>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>Start Learning Free</span>
                  <ArrowRight size={20} />
                </button>
              )}
              <button className="bg-transparent border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-colors duration-200 flex items-center space-x-2">
                <Play size={20} />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-green-300 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-pink-300 rounded-full opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="mx-auto text-primary-600 mb-4" size={48} />
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to master blockchain
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform makes blockchain education accessible, engaging, and practical for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className={`${feature.color} mb-4`}>
                    <Icon size={48} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How BlockchainBoost Works
            </h2>
            <p className="text-xl text-gray-600">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Choose Your Path',
                description: 'Select your blockchain knowledge level and learning goals to get personalized content.'
              },
              {
                step: '2',
                title: 'Learn Interactively',
                description: 'Complete gamified lessons, explore use cases, and practice with real-world scenarios.'
              },
              {
                step: '3',
                title: 'Build & Apply',
                description: 'Use our templates to create your own blockchain applications without writing code.'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 blockchain-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 blockchain-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to start your blockchain journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of learners who are already mastering blockchain technology.
          </p>
          {user ? (
            <Link
              to="/dashboard"
              className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>Continue Learning</span>
              <ArrowRight size={20} />
            </Link>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight size={20} />
            </button>
          )}
        </div>
      </section>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
};

export default HomePage;