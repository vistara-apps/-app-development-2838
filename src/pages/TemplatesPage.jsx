import React, { useState } from 'react';
import { Code, Zap, Shield, Users, Search, Filter } from 'lucide-react';

const TemplatesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const templates = [
    {
      id: 1,
      title: 'Decentralized Marketplace',
      description: 'Build a peer-to-peer marketplace for buying and selling goods without intermediaries.',
      category: 'E-commerce',
      difficulty: 'Beginner',
      features: ['User authentication', 'Product listings', 'Smart contract escrow', 'Reputation system'],
      icon: '🛒',
      estimatedTime: '2-3 hours',
      techStack: ['React', 'Ethereum', 'IPFS']
    },
    {
      id: 2,
      title: 'Supply Chain Tracker',
      description: 'Track products from manufacture to consumer with full transparency.',
      category: 'Supply Chain',
      difficulty: 'Intermediate',
      features: ['Product tracking', 'QR code scanning', 'Manufacturer verification', 'Consumer interface'],
      icon: '📦',
      estimatedTime: '3-4 hours',
      techStack: ['React', 'Ethereum', 'Web3.js']
    },
    {
      id: 3,
      title: 'Voting System',
      description: 'Create a transparent and tamper-proof digital voting platform.',
      category: 'Governance',
      difficulty: 'Advanced',
      features: ['Voter registration', 'Ballot creation', 'Anonymous voting', 'Real-time results'],
      icon: '🗳️',
      estimatedTime: '4-5 hours',
      techStack: ['React', 'Ethereum', 'Zero-knowledge proofs']
    },
    {
      id: 4,
      title: 'NFT Collection Platform',
      description: 'Launch your own NFT marketplace for digital art and collectibles.',
      category: 'NFTs',
      difficulty: 'Intermediate',
      features: ['NFT minting', 'Gallery display', 'Trading functionality', 'Royalty management'],
      icon: '🎨',
      estimatedTime: '3-4 hours',
      techStack: ['React', 'Ethereum', 'IPFS', 'OpenSea API']
    },
    {
      id: 5,
      title: 'DeFi Lending Pool',
      description: 'Create a decentralized lending and borrowing platform.',
      category: 'DeFi',
      difficulty: 'Advanced',
      features: ['Liquidity pools', 'Interest calculations', 'Collateral management', 'Yield farming'],
      icon: '💰',
      estimatedTime: '5-6 hours',
      techStack: ['React', 'Ethereum', 'Compound Protocol']
    },
    {
      id: 6,
      title: 'Decentralized Identity',
      description: 'Build a self-sovereign identity management system.',
      category: 'Identity',
      difficulty: 'Advanced',
      features: ['Identity creation', 'Credential verification', 'Privacy controls', 'SSO integration'],
      icon: '🆔',
      estimatedTime: '4-5 hours',
      techStack: ['React', 'Ethereum', 'DID standards']
    }
  ];

  const categories = [
    'all',
    'E-commerce',
    'Supply Chain',
    'Governance',
    'NFTs',
    'DeFi',
    'Identity'
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return <Zap className="text-green-600" size={16} />;
      case 'Intermediate': return <Shield className="text-yellow-600" size={16} />;
      case 'Advanced': return <Users className="text-red-600" size={16} />;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blockchain App Templates
        </h1>
        <p className="text-gray-600 text-lg">
          Kickstart your blockchain development with customizable no-code templates for common applications.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <div key={template.id} className="card hover:shadow-xl transition-all duration-300 group">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{template.icon}</span>
                <span className="text-sm text-primary-600 font-medium">{template.category}</span>
              </div>
              <div className="flex items-center space-x-1">
                {getDifficultyIcon(template.difficulty)}
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(template.difficulty)}`}>
                  {template.difficulty}
                </span>
              </div>
            </div>

            {/* Content */}
            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
              {template.title}
            </h3>
            
            <p className="text-gray-600 mb-4 leading-relaxed">
              {template.description}
            </p>

            {/* Features */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Key Features:</h4>
              <div className="flex flex-wrap gap-1">
                {template.features.slice(0, 3).map((feature, index) => (
                  <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md">
                    {feature}
                  </span>
                ))}
                {template.features.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{template.features.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Tech Stack:</h4>
              <div className="flex flex-wrap gap-1">
                {template.techStack.map((tech, index) => (
                  <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Estimated Time */}
            <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
              <span>⏱️ {template.estimatedTime}</span>
              <span>🔧 No-code setup</span>
            </div>

            {/* Action Button */}
            <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
              <Code size={18} />
              <span>Use Template</span>
            </button>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <Code className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Getting Started Section */}
      <div className="mt-16 bg-gradient-to-r from-primary-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">New to Blockchain Development?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our templates are designed for beginners. Each template includes step-by-step guidance, 
            pre-built components, and detailed documentation to help you build your first blockchain app.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
              📚 View Tutorial
            </button>
            <button className="bg-transparent border-2 border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-primary-600 transition-colors">
              💬 Get Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;