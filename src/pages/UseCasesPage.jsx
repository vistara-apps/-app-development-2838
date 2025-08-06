import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Search, Filter } from 'lucide-react';

const UseCasesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  const useCases = [
    {
      id: 1,
      title: 'Supply Chain Tracking',
      description: 'Track products from manufacture to consumer, ensuring authenticity and transparency.',
      industry: 'Manufacturing',
      difficulty: 'Beginner',
      companies: ['Walmart', 'Maersk', 'De Beers']
    },
    {
      id: 2,
      title: 'Digital Identity Verification',
      description: 'Secure and decentralized identity management for healthcare records.',
      industry: 'Healthcare',
      difficulty: 'Intermediate',
      companies: ['MedRec', 'Gem', 'Factom']
    },
    {
      id: 3,
      title: 'Decentralized Finance (DeFi)',
      description: 'Financial services without traditional intermediaries like banks.',
      industry: 'Finance',
      difficulty: 'Advanced',
      companies: ['Uniswap', 'Compound', 'Aave']
    },
    {
      id: 4,
      title: 'Real Estate Transactions',
      description: 'Streamlined property buying, selling, and ownership verification.',
      industry: 'Real Estate',
      difficulty: 'Intermediate',
      companies: ['Propy', 'RealBlocks', 'Harbor']
    },
    {
      id: 5,
      title: 'Voting Systems',
      description: 'Transparent and tamper-proof digital voting solutions.',
      industry: 'Government',
      difficulty: 'Intermediate',
      companies: ['Voatz', 'Follow My Vote', 'Agora']
    },
    {
      id: 6,
      title: 'Energy Trading',
      description: 'Peer-to-peer energy trading and renewable energy certificates.',
      industry: 'Energy',
      difficulty: 'Advanced',
      companies: ['Power Ledger', 'WePower', 'Grid+']
    }
  ];

  const industries = [
    'all',
    'Manufacturing',
    'Healthcare',
    'Finance',
    'Real Estate',
    'Government',
    'Energy'
  ];

  const filteredUseCases = useCases.filter(useCase => {
    const matchesSearch = useCase.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         useCase.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || useCase.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Blockchain Use Case Visualizer
        </h1>
        <p className="text-gray-600 text-lg">
          Explore real-world blockchain applications across different industries through interactive visualizations.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search use cases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>
                  {industry === 'all' ? 'All Industries' : industry}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Use Cases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUseCases.map(useCase => (
          <div key={useCase.id} className="card hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-primary-600 font-medium">{useCase.industry}</span>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(useCase.difficulty)}`}>
                {useCase.difficulty}
              </span>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
              {useCase.title}
            </h3>
            
            <p className="text-gray-600 mb-4 leading-relaxed">
              {useCase.description}
            </p>

            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Companies using this:</h4>
              <div className="flex flex-wrap gap-2">
                {useCase.companies.slice(0, 2).map((company, index) => (
                  <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md">
                    {company}
                  </span>
                ))}
                {useCase.companies.length > 2 && (
                  <span className="text-xs text-gray-500">
                    +{useCase.companies.length - 2} more
                  </span>
                )}
              </div>
            </div>

            <Link
              to={`/use-cases/${useCase.id}`}
              className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Explore Use Case
            </Link>
          </div>
        ))}
      </div>

      {filteredUseCases.length === 0 && (
        <div className="text-center py-12">
          <Target className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No use cases found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default UseCasesPage;