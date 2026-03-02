/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { curriculumData, Topic } from './data/curriculum';
import { cn } from './utils/cn';
import { BookOpen, Calculator, ChevronRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import TheoryView from './components/TheoryView';
import QuizView from './components/QuizView';

type ViewMode = 'theory' | 'quiz';

export default function App() {
  const [activeTopicId, setActiveTopicId] = useState<number>(curriculumData[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('theory');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const activeTopic = curriculumData.find(t => t.id === activeTopicId) || curriculumData[0];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 z-20 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-slate-200 shadow-xl lg:shadow-none lg:static lg:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col",
          !isSidebarOpen && "-translate-x-full"
        )}
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <Calculator className="w-8 h-8" />
            <h1 className="text-xl font-bold tracking-tight">Toán Lớp 6</h1>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1 text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {curriculumData.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                setActiveTopicId(topic.id);
                if (window.innerWidth < 1024) setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-between group",
                activeTopicId === topic.id 
                  ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200" 
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <span className="line-clamp-2">{topic.id}. {topic.title}</span>
              {activeTopicId === topic.id && <ChevronRight className="w-4 h-4 text-indigo-500" />}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-100 text-xs text-slate-400 text-center">
          © 2024 Học Toán Lớp 6
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
            >
              <Menu size={24} />
            </button>
            <div>
              <h2 className="text-lg font-semibold text-slate-800 line-clamp-1">{activeTopic.title}</h2>
              <p className="text-sm text-slate-500 hidden sm:block">{activeTopic.description}</p>
            </div>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('theory')}
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2",
                viewMode === 'theory' 
                  ? "bg-white text-indigo-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <BookOpen size={16} />
              <span className="hidden sm:inline">Lý thuyết</span>
            </button>
            <button
              onClick={() => setViewMode('quiz')}
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2",
                viewMode === 'quiz' 
                  ? "bg-white text-indigo-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Calculator size={16} />
              <span className="hidden sm:inline">Bài tập</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50/50">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTopicId}-${viewMode}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {viewMode === 'theory' ? (
                  <TheoryView topic={activeTopic} />
                ) : (
                  <QuizView topic={activeTopic} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

