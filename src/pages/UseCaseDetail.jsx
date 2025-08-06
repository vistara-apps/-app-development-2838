import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, CheckCircle, AlertCircle, Play, Bookmark } from 'lucide-react';
import { generateUseCaseExplanation } from '../services/openaiService';
import { useAuth } from '../contexts/AuthContext';

const UseCaseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [useCase, setUseCase] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [saved, setSaved] = useState(false);

  const useCaseData = {
    1: { title: 'Supply Chain Tracking', industry: 'Manufacturing' },
    2: { title: 'Digital Identity Verification', industry: 'Healthcare' },
    3: { title: 'Decentralized Finance (DeFi)', industry: 'Finance' },
    4: { title: 'Real Estate Transactions', industry: 'Real Estate' },
    5: { title: 'Voting Systems', industry: 'Government' },
    6: { title: 'Energy Trading', industry: 'Energy' }
  };

  useEffect(() => {
    const loadUseCase = async () => {
      const data = useCaseData[id];
      if (!data) {
        navigate('/use-cases');
        return;
      }

      try {
        const content = await generateUseCaseExplanation(data.title, data.industry);
        if (content) {
          setUseCase({
            id,
            title: data.title,
            industry: data.industry,
            ...content
          });
        }
      } catch (error) {
        console.error('Error loading use case:', error);
        // Fallback content
        setUseCase({
          id,
          title: data.title,
          industry: data.industry,
          problem: "Traditional systems lack transparency and trust",
          solution: "Blockchain provides immutable records and decentralized verification",
          benefits: ["Increased transparency", "Reduced costs", "Enhanced security"],
          challenges: ["Technical complexity", "Scalability issues", "Regulatory uncertainty"],
          examples: ["Leading companies implementing this solution"]
        });
      }
      setLoading(false);
    };

    loadUseCase();
  }, [id]);

  useEffect(() => {
    if (user && user.savedUseCases) {
      setSaved(user.savedUseCases.includes(id));
    }
  }, [user, id]);

  const handleSave = () => {
    if (!user) return;
    
    const savedUseCases = user.savedUseCases || [];
    let updatedSaved;
    
    if (saved) {
      updatedSaved = savedUseCases.filter(caseId => caseId !== id);
    } else {
      updatedSaved = [...savedUseCases, id];
    }
    
    updateUser({ savedUseCases: updatedSaved });
    setSaved(!saved);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  if (!useCase) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Use case not found</h1>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'benefits', label: 'Benefits' },
    { id: 'challenges', label: 'Challenges' },
    { id: 'examples', label: 'Examples' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-red-900 mb-3 flex items-center">
                <AlertCircle className="mr-2" size={20} />
                Problem Being Solved
              </h3>
              <p className="text-red-800">{useCase.problem}</p>
            </div>
            
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                <CheckCircle className="mr-2" size={20} />
                How Blockchain Helps
              </h3>
              <p className="text-blue-800">{useCase.solution}</p>
            </div>
          </div>
        );

      case 'benefits':
        return (
          <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-900 mb-4">Key Benefits</h3>
            <ul className="space-y-3">
              {useCase.benefits?.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={16} />
                  <span className="text-green-800">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'challenges':
        return (
          <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-900 mb-4">Implementation Challenges</h3>
            <ul className="space-y-3">
              {useCase.challenges?.map((challenge, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <AlertCircle className="text-yellow-600 mt-1 flex-shrink-0" size={16} />
                  <span className="text-yellow-800">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'examples':
        return (
          <div className="bg-purple-50 border border-purple-200 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-900 mb-4">Real-World Examples</h3>
            <div className="space-y-3">
              {useCase.examples?.map((example, index) => (
                <div key={index} className="bg-white border border-purple-200 p-4 rounded-lg">
                  <p className="text-purple-800">{example}</p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/use-cases')}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft size={20} />
          <span>Back to Use Cases</span>
        </button>
        
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Building2 className="text-primary-600" size={24} />
              <span className="text-primary-600 font-medium">{useCase.industry}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{useCase.title}</h1>
          </div>
          
          {user && (
            <button
              onClick={handleSave}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                saved 
                  ? 'bg-primary-100 border-primary-300 text-primary-700' 
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Bookmark size={18} className={saved ? 'fill-current' : ''} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Visualization Placeholder */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-xl p-8 text-white mb-8">
        <div className="text-center">
          <Play className="mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold mb-2">Interactive Visualization</h2>
          <p className="text-blue-100 mb-4">
            Experience how {useCase.title} works in the {useCase.industry} industry
          </p>
          <button className="bg-white text-primary-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
            Launch Simulation
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default UseCaseDetail;