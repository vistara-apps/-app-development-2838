import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle, Lock } from 'lucide-react';
import { generateLessonContent } from '../services/openaiService';
import { useAuth } from '../contexts/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const LessonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const { createSession } = usePaymentContext();
  const [lesson, setLesson] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [paid, setPaid] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  const lessonTopics = {
    1: { title: 'What is Blockchain?', topic: 'blockchain fundamentals', isPremium: false },
    2: { title: 'Understanding Cryptocurrency', topic: 'cryptocurrency basics', isPremium: true },
    3: { title: 'Smart Contracts Explained', topic: 'smart contracts', isPremium: true },
    4: { title: 'Decentralized Applications', topic: 'decentralized applications', isPremium: true },
    5: { title: 'Consensus Mechanisms', topic: 'blockchain consensus', isPremium: true },
    6: { title: 'DeFi Fundamentals', topic: 'decentralized finance', isPremium: true }
  };

  useEffect(() => {
    const loadLesson = async () => {
      const lessonInfo = lessonTopics[id];
      if (!lessonInfo) {
        navigate('/lessons');
        return;
      }

      // Check if this is a premium lesson and user hasn't paid
      if (lessonInfo.isPremium && !paid) {
        setShowPaywall(true);
        setLoading(false);
        return;
      }

      try {
        const content = await generateLessonContent(lessonInfo.topic, user?.knowledgeLevel || 'beginner');
        if (content) {
          setLesson({
            id,
            title: lessonInfo.title,
            ...content
          });
        }
      } catch (error) {
        console.error('Error loading lesson:', error);
        // Fallback content
        setLesson({
          id,
          title: lessonInfo.title,
          explanation: "This lesson covers the fundamentals of blockchain technology and its applications.",
          examples: ["Bitcoin - the first blockchain application", "Ethereum - smart contract platform"],
          questions: [
            {
              question: "What is a blockchain?",
              options: ["A type of database", "A distributed ledger", "Both A and B", "None of the above"],
              correct: 2
            }
          ],
          keyTakeaways: ["Blockchain is a distributed ledger technology", "It enables trust without intermediaries"]
        });
      }
      setLoading(false);
    };

    loadLesson();
  }, [id, user, paid]);

  const handlePayment = async () => {
    try {
      await createSession("$2");
      setPaid(true);
      setShowPaywall(false);
      window.location.reload(); // Reload to show content
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleAnswer = (questionIndex, answerIndex) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const completeLesson = () => {
    if (user) {
      const completedLessons = user.completedLessons || [];
      if (!completedLessons.includes(id)) {
        updateUser({
          completedLessons: [...completedLessons, id]
        });
      }
    }
    navigate('/lessons');
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  if (showPaywall) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/lessons')}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Lessons</span>
        </button>

        <div className="text-center py-16">
          <Lock className="mx-auto text-primary-600 mb-6" size={64} />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Premium Lesson</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            This advanced lesson is part of our premium content. Unlock it to continue your blockchain education journey.
          </p>
          
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 max-w-md mx-auto">
            <h3 className="text-xl font-semibold mb-4">Unlock Premium Content</h3>
            <div className="text-3xl font-bold text-primary-600 mb-2">$2</div>
            <p className="text-gray-600 mb-6">One-time payment for lifetime access</p>
            
            <button
              onClick={handlePayment}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Unlock Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Lesson not found</h1>
        </div>
      </div>
    );
  }

  const steps = [
    { title: 'Introduction', type: 'explanation' },
    { title: 'Examples', type: 'examples' },
    { title: 'Quiz', type: 'questions' },
    { title: 'Summary', type: 'summary' }
  ];

  const renderStep = () => {
    const step = steps[currentStep];
    
    switch (step.type) {
      case 'explanation':
        return (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding the Concept</h2>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
              <p className="text-gray-800 leading-relaxed">{lesson.explanation}</p>
            </div>
          </div>
        );

      case 'examples':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Real-World Examples</h2>
            <div className="space-y-4">
              {lesson.examples?.map((example, index) => (
                <div key={index} className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <p className="text-gray-800">{example}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'questions':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Test Your Knowledge</h2>
            <div className="space-y-6">
              {lesson.questions?.map((q, qIndex) => (
                <div key={qIndex} className="bg-white border border-gray-200 p-6 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">{q.question}</h3>
                  <div className="space-y-2">
                    {q.options?.map((option, oIndex) => (
                      <button
                        key={oIndex}
                        onClick={() => handleAnswer(qIndex, oIndex)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${
                          userAnswers[qIndex] === oIndex
                            ? 'bg-primary-100 border-primary-500 text-primary-900'
                            : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'summary':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
              <ul className="space-y-2">
                {lesson.keyTakeaways?.map((takeaway, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-800">{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/lessons')}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft size={20} />
          <span>Back to Lessons</span>
        </button>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{lesson.title}</h1>
        
        {/* Progress Bar */}
        <div className="bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
        
        <div className="flex justify-between text-sm text-gray-600">
          <span>Step {currentStep + 1} of {steps.length}</span>
          <span>{steps[currentStep].title}</span>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        
        {currentStep < steps.length - 1 ? (
          <button
            onClick={() => setCurrentStep(currentStep + 1)}
            className="btn-primary"
          >
            Next
          </button>
        ) : (
          <button
            onClick={completeLesson}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-6 rounded-lg"
          >
            Complete Lesson
          </button>
        )}
      </div>
    </div>
  );
};

export default LessonDetail;