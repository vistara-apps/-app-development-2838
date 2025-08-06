import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, BookOpen, Target, Code, Award, Settings, Save } from 'lucide-react';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    knowledgeLevel: user?.knowledgeLevel || 'beginner'
  });

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Please sign in to view your profile</h1>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const stats = [
    {
      icon: BookOpen,
      label: 'Lessons Completed',
      value: user.completedLessons?.length || 0,
      color: 'text-blue-600'
    },
    {
      icon: Target,
      label: 'Use Cases Explored',
      value: user.savedUseCases?.length || 0,
      color: 'text-green-600'
    },
    {
      icon: Code,
      label: 'Projects Created',
      value: user.projects?.length || 0,
      color: 'text-purple-600'
    },
    {
      icon: Award,
      label: 'Achievements',
      value: 3,
      color: 'text-yellow-600'
    }
  ];

  const achievements = [
    { title: 'First Steps', description: 'Completed your first blockchain lesson', earned: true },
    { title: 'Explorer', description: 'Explored 5 different use cases', earned: user.savedUseCases?.length >= 5 },
    { title: 'Builder', description: 'Created your first blockchain project', earned: user.projects?.length > 0 },
    { title: 'Expert', description: 'Completed all advanced lessons', earned: false }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Profile</h1>
        <p className="text-gray-600">Manage your account and track your blockchain learning progress.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2">
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
              >
                <Settings size={18} />
                <span>{isEditing ? 'Cancel' : 'Edit'}</span>
              </button>
            </div>

            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Knowledge Level
                  </label>
                  <select
                    name="knowledgeLevel"
                    value={formData.knowledgeLevel}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg"
                >
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="text-primary-600" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                    <p className="text-gray-600">{user.email}</p>
                    <span className="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                      {user.knowledgeLevel.charAt(0).toUpperCase() + user.knowledgeLevel.slice(1)} Level
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Achievements */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    achievement.earned
                      ? 'bg-yellow-50 border-yellow-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Award
                      className={achievement.earned ? 'text-yellow-600' : 'text-gray-400'}
                      size={24}
                    />
                    <div>
                      <h3 className={`font-medium ${achievement.earned ? 'text-yellow-900' : 'text-gray-500'}`}>
                        {achievement.title}
                      </h3>
                      <p className={`text-sm ${achievement.earned ? 'text-yellow-700' : 'text-gray-400'}`}>
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Your Progress</h2>
            <div className="space-y-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon className={stat.color} size={20} />
                      <span className="text-gray-700">{stat.label}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Learning Streak</h2>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">5</div>
              <p className="text-gray-600">Days in a row</p>
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Next Goal</h2>
            <div className="space-y-3">
              <p className="text-gray-600">Complete 10 lessons to unlock the "Dedicated Learner" achievement</p>
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full"
                  style={{ width: `${((user.completedLessons?.length || 0) / 10) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-500">
                {user.completedLessons?.length || 0} / 10 lessons completed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;