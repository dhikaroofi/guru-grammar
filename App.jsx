import React, { useState, useMemo } from 'react';
import { ChevronRight, Search, Home as HomeIcon, Check, X } from 'lucide-react';
import topicsData from './topics.json';
import errorsData from './errors.json';

const STAGES = [
  { id: 1, name: 'Foundation', emoji: '🟢', color: 'green', daysEstimate: 1 },
  { id: 2, name: 'Core Big 5', emoji: '🟡', color: 'yellow', daysEstimate: 4, priority: '🔥' },
  { id: 3, name: 'Advanced TOEFL Patterns', emoji: '🟠', color: 'orange', daysEstimate: 3, priority: '🔥' },
  { id: 4, name: 'Verbs & Clauses', emoji: '🔵', color: 'blue', daysEstimate: 4, priority: '⭐' },
  { id: 5, name: 'Test-Day Ready', emoji: '🔴', color: 'red', daysEstimate: 2, priority: '🔥' }
];

const TOPICS = topicsData.topics;
const TOP_50_ERRORS = errorsData.errors;

export default function TOEFLApp() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [selectedStage, setSelectedStage] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('learn');
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [completedTopics, setCompletedTopics] = useState(new Set());

  const filteredTopics = useMemo(() => {
    return TOPICS.filter(topic => {
      const matchesPriority = priorityFilter === 'all' || topic.priority === priorityFilter;
      const matchesSearch = searchTerm === '' || topic.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesPriority && matchesSearch;
    });
  }, [priorityFilter, searchTerm]);

  const selectedTopic = TOPICS.find(t => t.id === selectedTopicId);

  const startQuickPractice = () => {
    const allQuestions = TOPICS.flatMap(topic => topic.questions || []);
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuizQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
    setCurrentScreen('quiz');
  };

  const handleAnswerQuestion = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === quizQuestions[currentQuestionIndex].answer;
    if (isCorrect) {
      setScore(score + 1);
    }
    setAnswered(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setCurrentScreen('home');
    }
  };

  const markTopicComplete = (topicId) => {
    setCompletedTopics(new Set([...completedTopics, topicId]));
  };

  const priorityColors = {
    high: 'bg-red-50 border-red-200',
    medium: 'bg-amber-50 border-amber-200',
    foundation: 'bg-blue-50 border-blue-200'
  };

  const priorityBadges = {
    high: '🔥 High Priority',
    medium: '⭐ Medium Priority',
    foundation: '📘 Foundation'
  };

  const topicsByStage = {
    1: ['parts-of-speech-adv'],
    2: ['sva', 'parallel-structure', 'word-form', 'articles', 'comparisons'],
    3: ['reduced-clauses', 'word-order', 'redundancy', 'pronouns', 'inversion'],
    4: ['noun-clauses', 'gerunds-infinitives', 'modal-verbs', 'passive-voice', 'sequence-of-tenses', 'conditionals-advanced', 'relative-clauses', 'adverb-clauses', 'reported-speech-indirect', 'causative-advanced', 'subjunctive'],
    5: ['so-such-that', 'quantifiers-determiners', 'prepositions-idioms', 'confusable-verbs', 'conjunctions']
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow-sm z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">📖 TOEFL Grammar Pocket</h1>
            <p className="text-sm text-stone-600">Master Structure & Written Expression</p>
          </div>
          {currentScreen !== 'home' && (
            <button
              onClick={() => {
                setCurrentScreen('home');
                setSelectedTopicId(null);
                setSearchTerm('');
              }}
              className="p-2 hover:bg-stone-100 rounded-lg transition"
            >
              <HomeIcon size={24} />
            </button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* HOME SCREEN */}
        {currentScreen === 'home' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 mb-6">
              <button
                onClick={() => {
                  setCurrentScreen('journey');
                  setSelectedStage(null);
                }}
                className="p-4 bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg hover:shadow-md transition text-left"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-red-900">🎯 TOEFL ITP Journey</h3>
                    <p className="text-sm text-red-700">Structured 5-stage path (13–14 days)</p>
                  </div>
                  <ChevronRight className="text-red-600" />
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('browse')}
                className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg hover:shadow-md transition text-left"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-blue-900">📚 Browse All Topics</h3>
                    <p className="text-sm text-blue-700">All 33 grammar topics organized</p>
                  </div>
                  <ChevronRight className="text-blue-600" />
                </div>
              </button>

              <button
                onClick={startQuickPractice}
                className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-lg hover:shadow-md transition text-left"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-amber-900">⚡ Quick Practice</h3>
                    <p className="text-sm text-amber-700">Random 10 TOEFL-style questions</p>
                  </div>
                  <ChevronRight className="text-amber-600" />
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('errors')}
                className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-lg hover:shadow-md transition text-left"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-orange-900">🚨 Top 50 Error Patterns</h3>
                    <p className="text-sm text-orange-700">Flashcard-style review of all 50 common traps</p>
                  </div>
                  <ChevronRight className="text-orange-600" />
                </div>
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">💡 How to learn faster</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✓ Learn one topic per day (30 min)</li>
                <li>✓ Do 3-5 practice questions per topic (20 min)</li>
                <li>✓ Focus on the "Big 5" high-priority topics first</li>
                <li>✓ Review your errors by pattern daily</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
              ✅ <strong>33 topics</strong> | ~160 practice questions | All 50 error patterns | 5-stage journey
            </div>
          </div>
        )}

        {/* BROWSE TOPICS SCREEN */}
        {currentScreen === 'browse' && (
          <div className="space-y-4">
            <div className="flex gap-2 flex-wrap">
              {['all', 'high', 'medium', 'foundation'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setPriorityFilter(filter)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                    priorityFilter === filter
                      ? filter === 'all'
                        ? 'bg-stone-900 text-white'
                        : filter === 'high'
                        ? 'bg-red-600 text-white'
                        : filter === 'medium'
                        ? 'bg-amber-600 text-white'
                        : 'bg-blue-600 text-white'
                      : 'bg-white border border-stone-300 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {filter === 'all' ? 'All Topics' : filter === 'high' ? '🔥 High' : filter === 'medium' ? '⭐ Medium' : '📘 Foundation'}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search size={20} className="absolute left-3 top-3 text-stone-400" />
              <input
                type="text"
                placeholder="Search topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-400"
              />
            </div>

            <div className="space-y-3">
              {filteredTopics.map(topic => (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    setCurrentScreen('topic');
                    setActiveTab('learn');
                  }}
                  className={`w-full p-4 border rounded-lg text-left hover:shadow-md transition ${priorityColors[topic.priority]}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-stone-900">{topic.title}</h3>
                    {completedTopics.has(topic.id) && <Check size={20} className="text-green-600" />}
                  </div>
                  <p className="text-sm text-stone-600 mb-2">{topic.summary}</p>
                  <div className="flex gap-2 text-xs">
                    <span className="bg-white bg-opacity-60 px-2 py-1 rounded">{priorityBadges[topic.priority]}</span>
                    <span className="bg-white bg-opacity-60 px-2 py-1 rounded">Stage {topic.stage}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TOPIC DETAIL SCREEN */}
        {currentScreen === 'topic' && selectedTopic && (
          <div className="space-y-4">
            <div className={`p-4 border rounded-lg ${priorityColors[selectedTopic.priority]}`}>
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-2xl font-bold text-stone-900">{selectedTopic.title}</h2>
                <button
                  onClick={() => markTopicComplete(selectedTopic.id)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                    completedTopics.has(selectedTopic.id)
                      ? 'bg-green-600 text-white'
                      : 'bg-white text-stone-700 hover:bg-stone-50 border border-stone-300'
                  }`}
                >
                  {completedTopics.has(selectedTopic.id) ? '✓ Got it' : 'Mark done'}
                </button>
              </div>
              <p className="text-stone-700 mb-3">{selectedTopic.summary}</p>
              <div className="flex gap-2 text-sm">
                <span className="bg-white bg-opacity-60 px-2 py-1 rounded">{priorityBadges[selectedTopic.priority]}</span>
                <span className="bg-white bg-opacity-60 px-2 py-1 rounded">Stage {selectedTopic.stage}</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-stone-200">
              {['learn', 'traps', 'practice'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
                    activeTab === tab
                      ? 'border-stone-900 text-stone-900'
                      : 'border-transparent text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab === 'learn' ? '📖 Learn' : tab === 'traps' ? '⚠️ Traps' : '✏️ Practice'}
                </button>
              ))}
            </div>

            {/* Learn Tab */}
            {activeTab === 'learn' && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-stone-200">
                  <h3 className="font-bold text-stone-900 mb-2">Explanation</h3>
                  <p className="text-stone-700 whitespace-pre-wrap">{selectedTopic.explanation}</p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-stone-900">Examples</h3>
                  {selectedTopic.examples.map((ex, idx) => (
                    <div key={idx} className="bg-white rounded-lg border border-stone-200 overflow-hidden">
                      <div className="grid grid-cols-2 gap-0">
                        <div className="bg-red-50 p-4 border-r border-stone-200">
                          <div className="text-sm font-semibold text-red-700 mb-1">❌ Wrong</div>
                          <p className="text-red-900 text-sm">{ex.wrong}</p>
                        </div>
                        <div className="bg-green-50 p-4">
                          <div className="text-sm font-semibold text-green-700 mb-1">✅ Correct</div>
                          <p className="text-green-900 text-sm">{ex.right}</p>
                        </div>
                      </div>
                      <div className="bg-blue-50 p-3 border-t border-stone-200">
                        <p className="text-sm text-blue-900"><strong>Why:</strong> {ex.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Traps Tab */}
            {activeTab === 'traps' && (
              <div className="space-y-3">
                {selectedTopic.traps.map((trap, idx) => (
                  <div key={idx} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-bold text-yellow-900 mb-2">🚨 {trap.name}</h4>
                    <p className="text-yellow-800 text-sm mb-2">{trap.detail}</p>
                    {trap.example && <p className="text-sm text-yellow-700 italic">Example: {trap.example}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* Practice Tab */}
            {activeTab === 'practice' && (
              <div className="space-y-4">
                {selectedTopic.questions.map((q, idx) => (
                  <div key={idx} className="bg-white border border-stone-200 rounded-lg p-4">
                    <p className="font-semibold text-stone-900 mb-3">Q{idx + 1}: {q.prompt}</p>
                    {q.type === 'structure' ? (
                      <div className="space-y-2">
                        {q.options.map((opt, i) => (
                          <button
                            key={i}
                            className="w-full p-2 text-left border border-stone-300 rounded hover:bg-stone-50 transition text-sm"
                          >
                            <span className="font-semibold">({String.fromCharCode(65 + i)})</span> {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-stone-600 mb-2 italic">Underlined words: {q.words.join(', ')}</p>
                    )}
                    <details className="mt-3 cursor-pointer">
                      <summary className="font-semibold text-blue-600 text-sm">Show Answer</summary>
                      <p className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-900">{q.explanation}</p>
                    </details>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* JOURNEY SCREEN */}
        {currentScreen === 'journey' && (
          <div className="space-y-4">
            <div className="bg-stone-100 p-4 rounded-lg border border-stone-300">
              <h3 className="font-bold text-stone-900 mb-2">📍 Your TOEFL ITP Journey</h3>
              <p className="text-sm text-stone-700">5 stages, 13–14 days. Each stage builds on the last. Complete topics as you go!</p>
            </div>

            {STAGES.map((stage, idx) => (
              <div key={stage.id} className="bg-white border border-stone-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setSelectedStage(selectedStage === stage.id ? null : stage.id)}
                  className="w-full p-4 hover:bg-stone-50 transition text-left flex items-start justify-between"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{stage.emoji}</span>
                      <h3 className="font-bold text-lg text-stone-900">Stage {stage.id}: {stage.name}</h3>
                      {stage.priority && <span className="text-lg">{stage.priority}</span>}
                    </div>
                    <p className="text-sm text-stone-600">~{stage.daysEstimate} days</p>
                  </div>
                  <ChevronRight
                    size={20}
                    className={`text-stone-400 transition ${selectedStage === stage.id ? 'rotate-90' : ''}`}
                  />
                </button>

                {selectedStage === stage.id && (
                  <div className="bg-stone-50 border-t border-stone-200 p-4 space-y-2">
                    {topicsByStage[stage.id] && topicsByStage[stage.id].length > 0 ? (
                      topicsByStage[stage.id].map(topicId => {
                        const topic = TOPICS.find(t => t.id === topicId);
                        return topic ? (
                          <button
                            key={topicId}
                            onClick={() => {
                              setSelectedTopicId(topicId);
                              setCurrentScreen('topic');
                              setActiveTab('learn');
                            }}
                            className="w-full p-3 bg-white border border-stone-200 rounded text-left hover:bg-stone-100 transition text-sm flex justify-between items-center"
                          >
                            <span className="font-medium text-stone-900">{topic.title}</span>
                            {completedTopics.has(topicId) && <Check size={16} className="text-green-600" />}
                          </button>
                        ) : null;
                      })
                    ) : (
                      <p className="text-sm text-stone-600 italic">Topics will be shown here</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ERROR PATTERNS SCREEN */}
        {currentScreen === 'errors' && (
          <div className="space-y-4">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
              <h2 className="text-2xl font-bold text-orange-900 mb-2">🚨 Top 50 Error Patterns</h2>
              <p className="text-sm text-orange-700">All 50 patterns appear over and over on TOEFL ITP. Memorize them as a checklist!</p>
            </div>

            <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
              {TOP_50_ERRORS.map((error) => (
                <div key={error.num} className="bg-white border border-orange-200 rounded-lg p-3 hover:shadow-md transition">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-orange-900">{error.num}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-stone-900 text-sm">{error.pattern}</p>
                      <p className="text-xs text-stone-600 mt-1 italic">{error.example}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUIZ SCREEN */}
        {currentScreen === 'quiz' && quizQuestions.length > 0 && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-blue-900">Quick Practice Quiz</h3>
                <span className="text-sm font-semibold text-blue-700">
                  Question {currentQuestionIndex + 1} of {quizQuestions.length}
                </span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <p className="font-semibold text-stone-900 mb-4 text-lg">{quizQuestions[currentQuestionIndex].prompt}</p>

              {quizQuestions[currentQuestionIndex].type === 'structure' ? (
                <div className="space-y-2 mb-4">
                  {quizQuestions[currentQuestionIndex].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswerQuestion(i)}
                      disabled={answered}
                      className={`w-full p-3 text-left border-2 rounded-lg transition font-medium ${
                        selectedAnswer === i
                          ? i === quizQuestions[currentQuestionIndex].answer
                            ? 'border-green-500 bg-green-50 text-green-900'
                            : 'border-red-500 bg-red-50 text-red-900'
                          : answered && i === quizQuestions[currentQuestionIndex].answer
                          ? 'border-green-500 bg-green-50 text-green-900'
                          : 'border-stone-300 hover:border-stone-400'
                      } ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <span className="font-bold">({String.fromCharCode(65 + i)})</span> {opt}
                      {answered && i === quizQuestions[currentQuestionIndex].answer && ' ✓'}
                      {answered && selectedAnswer === i && i !== quizQuestions[currentQuestionIndex].answer && ' ✗'}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-600 mb-4 italic">Type: Written Expression (identify error)</p>
              )}

              {answered && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-900">{quizQuestions[currentQuestionIndex].explanation}</p>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-stone-700">Score: {score}/{currentQuestionIndex + 1}</span>
                {answered && (
                  <button
                    onClick={nextQuestion}
                    className="px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition font-medium"
                  >
                    {currentQuestionIndex < quizQuestions.length - 1 ? 'Next' : 'Done'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
