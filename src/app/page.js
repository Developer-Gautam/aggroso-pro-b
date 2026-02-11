'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, GripVertical, Download, Copy, Clock, Target, Users, AlertTriangle, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const TEMPLATES = {
  mobile: {
    name: 'Mobile App',
    goal: 'Build a native mobile application',
    users: 'Mobile users on iOS and Android',
    constraints: 'Performance, battery life, small screen real estate'
  },
  web: {
    name: 'Web Application',
    goal: 'Create a responsive web application',
    users: 'Desktop and mobile web users',
    constraints: 'Cross-browser compatibility, SEO, accessibility'
  },
  internal: {
    name: 'Internal Tool',
    goal: 'Develop an internal business tool',
    users: 'Company employees',
    constraints: 'Security, integration with existing systems, data privacy'
  }
};

export default function TasksGenerator() {
  const [specs, setSpecs] = useState({
    goal: '',
    users: '',
    constraints: '',
    template: ''
  });
  
  const [tasks, setTasks] = useState([]);
  const [userStories, setUserStories] = useState([]);
  const [riskUnknowns, setRiskUnknowns] = useState([]);
  const [savedSpecs, setSavedSpecs] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [draggedTask, setDraggedTask] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('savedSpecs');
    if (stored) {
      setSavedSpecs(JSON.parse(stored));
    }
  }, []);

  const saveToHistory = () => {
    const newSpec = {
      id: Date.now(),
      ...specs,
      tasks,
      userStories,
      riskUnknowns,
      timestamp: new Date().toISOString()
    };
    
    const updated = [newSpec, ...savedSpecs.slice(0, 4)];
    setSavedSpecs(updated);
    localStorage.setItem('savedSpecs', JSON.stringify(updated));
  };

  const generateTasks = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation with realistic patterns
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const generatedUserStories = [
      `As a ${specs.users || 'user'}, I want to access the main feature so that I can achieve ${specs.goal || 'my goal'}`,
      `As a ${specs.users || 'user'}, I want to navigate easily so that I can find what I need`,
      `As a ${specs.users || 'user'}, I want to see clear feedback so that I understand what's happening`,
      `As a ${specs.users || 'user'}, I want to save my progress so that I can continue later`
    ];
    
    const generatedTasks = [
      { id: 1, text: 'Set up project structure and dependencies', status: 'pending', priority: 'high' },
      { id: 2, text: 'Design user interface mockups', status: 'pending', priority: 'high' },
      { id: 3, text: 'Implement core functionality', status: 'pending', priority: 'high' },
      { id: 4, text: 'Add authentication and authorization', status: 'pending', priority: 'medium' },
      { id: 5, text: 'Create database schema', status: 'pending', priority: 'medium' },
      { id: 6, text: 'Implement API endpoints', status: 'pending', priority: 'medium' },
      { id: 7, text: 'Add error handling and validation', status: 'pending', priority: 'medium' },
      { id: 8, text: 'Write unit and integration tests', status: 'pending', priority: 'low' },
      { id: 9, text: 'Optimize performance', status: 'pending', priority: 'low' },
      { id: 10, text: 'Deploy to production', status: 'pending', priority: 'low' }
    ];
    
    const generatedRisks = [
      'Technical complexity may require additional research',
      'Integration with third-party services might have limitations',
      'User adoption may require additional training and documentation'
    ];
    
    setUserStories(generatedUserStories);
    setTasks(generatedTasks);
    setRiskUnknowns(generatedRisks);
    setIsGenerating(false);
    saveToHistory();
  };

  const applyTemplate = (templateKey) => {
    const template = TEMPLATES[templateKey];
    setSpecs({
      ...specs,
      goal: template.goal,
      users: template.users,
      constraints: template.constraints,
      template: templateKey
    });
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addTask = () => {
    const newTask = {
      id: Date.now(),
      text: 'New task',
      status: 'pending',
      priority: 'medium'
    };
    setTasks([...tasks, newTask]);
  };

  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetTask) => {
    e.preventDefault();
    if (!draggedTask || draggedTask.id === targetTask.id) return;
    
    const draggedIndex = tasks.findIndex(t => t.id === draggedTask.id);
    const targetIndex = tasks.findIndex(t => t.id === targetTask.id);
    
    const newTasks = [...tasks];
    newTasks.splice(draggedIndex, 1);
    newTasks.splice(targetIndex, 0, draggedTask);
    
    setTasks(newTasks);
    setDraggedTask(null);
  };

  const exportAsMarkdown = () => {
    const content = `# ${specs.goal || 'Feature Specification'}

## Goal
${specs.goal}

## Users
${specs.users}

## Constraints
${specs.constraints}

## User Stories
${userStories.map((story, i) => `${i + 1}. ${story}`).join('\n')}

## Engineering Tasks
${tasks.map((task, i) => `${i + 1}. [${task.priority.toUpperCase()}] ${task.text}`).join('\n')}

## Risks & Unknowns
${riskUnknowns.map((risk, i) => `${i + 1}. ${risk}`).join('\n')}
`;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks-generator-export.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    const content = `Goal: ${specs.goal}\nUsers: ${specs.users}\nConstraints: ${specs.constraints}\n\nUser Stories:\n${userStories.map((story, i) => `${i + 1}. ${story}`).join('\n')}\n\nTasks:\n${tasks.map((task, i) => `${i + 1}. [${task.priority.toUpperCase()}] ${task.text}`).join('\n')}\n\nRisks:\n${riskUnknowns.map((risk, i) => `${i + 1}. ${risk}`).join('\n')}`;
    
    navigator.clipboard.writeText(content);
  };

  const loadSavedSpec = (spec) => {
    setSpecs({
      goal: spec.goal,
      users: spec.users,
      constraints: spec.constraints,
      template: spec.template || ''
    });
    setTasks(spec.tasks || []);
    setUserStories(spec.userStories || []);
    setRiskUnknowns(spec.riskUnknowns || []);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Tasks Generator
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Transform your feature ideas into structured user stories and engineering tasks with AI-powered generation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                Feature Specification
              </h2>

              {/* Templates */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Quick Templates
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {Object.entries(TEMPLATES).map(([key, template]) => (
                    <button
                      key={key}
                      onClick={() => applyTemplate(key)}
                      className="text-left px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors text-sm"
                    >
                      <div className="font-medium">{template.name}</div>
                      <div className="text-xs text-gray-500">{template.goal}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Goal
                  </label>
                  <textarea
                    value={specs.goal}
                    onChange={(e) => setSpecs({...specs, goal: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none"
                    rows={3}
                    placeholder="What do you want to achieve?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Users
                  </label>
                  <textarea
                    value={specs.users}
                    onChange={(e) => setSpecs({...specs, users: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none"
                    rows={2}
                    placeholder="Who are you building this for?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Constraints
                  </label>
                  <textarea
                    value={specs.constraints}
                    onChange={(e) => setSpecs({...specs, constraints: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none"
                    rows={2}
                    placeholder="What limitations should we consider?"
                  />
                </div>

                <button
                  onClick={generateTasks}
                  disabled={isGenerating || !specs.goal}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate Tasks
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Recent Specs */}
            {savedSpecs.length > 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 mt-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600" />
                  Recent Specs
                </h3>
                <div className="space-y-2">
                  {savedSpecs.map((spec) => (
                    <button
                      key={spec.id}
                      onClick={() => loadSavedSpec(spec)}
                      className="w-full text-left px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      <div className="font-medium text-sm truncate">{spec.goal}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(spec.timestamp).toLocaleDateString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Results Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {(tasks.length > 0 || userStories.length > 0) && (
              <div className="space-y-6">
                {/* Export Actions */}
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Copy
                  </button>
                  <button
                    onClick={exportAsMarkdown}
                    className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>

                {/* User Stories */}
                {userStories.length > 0 && (
                  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-green-600" />
                      User Stories
                    </h3>
                    <div className="space-y-3">
                      {userStories.map((story, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white text-xs rounded-full flex items-center justify-center">
                            {index + 1}
                          </span>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{story}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Engineering Tasks */}
                {tasks.length > 0 && (
                  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                        Engineering Tasks
                      </h3>
                      <button
                        onClick={addTask}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        Add Task
                      </button>
                    </div>
                    <div className="space-y-2">
                      <AnimatePresence>
                        {tasks.map((task) => (
                          <motion.div
                            key={task.id}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            draggable
                            onDragStart={() => handleDragStart(task)}
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, task)}
                            className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg cursor-move hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
                          >
                            <GripVertical className="w-4 h-4 text-gray-400" />
                            
                            <select
                              value={task.priority}
                              onChange={(e) => updateTask(task.id, { priority: e.target.value })}
                              className="px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-slate-800"
                            >
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>

                            {editingTask === task.id ? (
                              <input
                                type="text"
                                value={task.text}
                                onChange={(e) => updateTask(task.id, { text: e.target.value })}
                                onBlur={() => setEditingTask(null)}
                                onKeyPress={(e) => e.key === 'Enter' && setEditingTask(null)}
                                className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-slate-800 text-sm"
                                autoFocus
                              />
                            ) : (
                              <span 
                                className="flex-1 text-sm text-gray-700 dark:text-gray-300"
                                onClick={() => setEditingTask(task.id)}
                              >
                                {task.text}
                              </span>
                            )}

                            <button
                              onClick={() => setEditingTask(task.id)}
                              className="p-1 hover:bg-gray-200 dark:hover:bg-slate-600 rounded"
                            >
                              <Edit2 className="w-3 h-3 text-gray-600" />
                            </button>

                            <button
                              onClick={() => deleteTask(task.id)}
                              className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
                            >
                              <Trash2 className="w-3 h-3 text-red-600" />
                            </button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* Risks & Unknowns */}
                {riskUnknowns.length > 0 && (
                  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      Risks & Unknowns
                    </h3>
                    <div className="space-y-3">
                      {riskUnknowns.map((risk, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                          <span className="flex-shrink-0 w-6 h-6 bg-orange-600 text-white text-xs rounded-full flex items-center justify-center">
                            {index + 1}
                          </span>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{risk}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Empty State */}
            {tasks.length === 0 && userStories.length === 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Ready to generate tasks?
                </h3>
                <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                  Fill in the feature specification on the left and click "Generate Tasks" to create user stories, engineering tasks, and identify potential risks.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
