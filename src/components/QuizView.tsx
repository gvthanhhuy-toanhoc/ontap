import { useState, useRef } from 'react';
import { Topic, Question, QuestionType } from '../data/types';
import { CheckCircle2, XCircle, RefreshCcw, Download, Share2, Eye, HelpCircle, RotateCcw } from 'lucide-react';
import { cn } from '../utils/cn';
import { toPng } from 'html-to-image';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface QuizViewProps {
  topic: Topic;
}

export default function QuizView({ topic }: QuizViewProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [essaySelfCheck, setEssaySelfCheck] = useState<Record<string, boolean>>({}); // true = correct, false = incorrect
  const [submittedSections, setSubmittedSections] = useState<QuestionType[]>([]);
  const [showEssaySolution, setShowEssaySolution] = useState<Record<string, boolean>>({});
  const resultRef = useRef<HTMLDivElement>(null);

  // Group questions by type
  const questionsByType = {
    'multiple-choice': topic.questions.filter(q => q.type === 'multiple-choice'),
    'true-false': topic.questions.filter(q => q.type === 'true-false'),
    'short-answer': topic.questions.filter(q => q.type === 'short-answer'),
    'essay': topic.questions.filter(q => q.type === 'essay'),
  };

  const typeLabels: Record<QuestionType, string> = {
    'multiple-choice': 'Trắc nghiệm',
    'true-false': 'Đúng / Sai',
    'short-answer': 'Trả lời ngắn',
    'essay': 'Tự luận'
  };

  const isSectionSubmitted = (type: QuestionType) => submittedSections.includes(type);

  const handleSelectOption = (questionId: string, option: string, type: QuestionType) => {
    if (isSectionSubmitted(type)) return;
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleShortAnswerChange = (questionId: string, value: string, type: QuestionType) => {
    if (isSectionSubmitted(type)) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const toggleEssaySolution = (questionId: string) => {
    setShowEssaySolution(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleEssaySelfCheck = (questionId: string, isCorrect: boolean, type: QuestionType) => {
    if (isSectionSubmitted(type)) return;
    setEssaySelfCheck(prev => ({ ...prev, [questionId]: isCorrect }));
    setAnswers(prev => ({ ...prev, [questionId]: isCorrect ? "correct" : "incorrect" }));
  };

  const checkAnswers = () => {
    // Submit all sections that have answers
    const sectionsToSubmit = (Object.keys(questionsByType) as QuestionType[]).filter(type => {
      const questions = questionsByType[type];
      return questions.length > 0;
    });
    setSubmittedSections(sectionsToSubmit);

    // Open all essay solutions
    const allEssayIds = topic.questions.filter(q => q.type === 'essay').map(q => q.id);
    const newEssayState = { ...showEssaySolution };
    allEssayIds.forEach(id => newEssayState[id] = true);
    setShowEssaySolution(newEssayState);
  };

  const resetQuiz = () => {
    setAnswers({});
    setEssaySelfCheck({});
    setShowEssaySolution({});
    setSubmittedSections([]);
  };

  const resetSection = (type: QuestionType) => {
    const questionIds = questionsByType[type].map(q => q.id);
    
    setAnswers(prev => {
      const next = { ...prev };
      questionIds.forEach(id => delete next[id]);
      return next;
    });

    setEssaySelfCheck(prev => {
      const next = { ...prev };
      questionIds.forEach(id => delete next[id]);
      return next;
    });

    if (type === 'essay') {
      setShowEssaySolution(prev => {
        const next = { ...prev };
        questionIds.forEach(id => delete next[id]);
        return next;
      });
    }

    setSubmittedSections(prev => prev.filter(t => t !== type));
  };

  const calculateScore = () => {
    let correct = 0;
    topic.questions.forEach(q => {
      if (q.type === 'essay') {
        if (essaySelfCheck[q.id]) correct++;
      } else if (q.type === 'short-answer') {
        if (answers[q.id]?.trim().toLowerCase() === q.correctAnswer?.toString().toLowerCase()) correct++;
      } else {
        if (answers[q.id] === q.correctAnswer) correct++;
      }
    });
    return correct;
  };

  const exportResult = async () => {
    if (resultRef.current === null) return;

    try {
      const dataUrl = await toPng(resultRef.current, { cacheBust: true, backgroundColor: '#ffffff' });
      const link = document.createElement('a');
      link.download = `ket-qua-${topic.id}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export image', err);
    }
  };

  const score = calculateScore();
  const total = topic.questions.length;
  const percentage = Math.round((score / total) * 100);
  const isAllSubmitted = submittedSections.length > 0 && submittedSections.length === Object.keys(questionsByType).filter(t => questionsByType[t as QuestionType].length > 0).length;

  const renderQuestionContent = (text: string) => (
    <ReactMarkdown 
      remarkPlugins={[remarkMath]} 
      rehypePlugins={[rehypeKatex]}
      components={{
        p: ({node, ...props}) => <span {...props} />
      }}
    >
      {text}
    </ReactMarkdown>
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Bài tập thực hành</h2>
          <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {topic.questions.length} câu hỏi
          </span>
        </div>

        <div className="space-y-10">
          {(Object.keys(questionsByType) as QuestionType[]).map((type) => {
            const questions = questionsByType[type];
            if (questions.length === 0) return null;

            const isSubmitted = isSectionSubmitted(type);
            const hasAnswers = questions.some(q => answers[q.id] !== undefined);

            return (
              <div key={type} className="space-y-6">
                <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
                  <h3 className="text-lg font-bold text-indigo-700 uppercase tracking-wide">
                    {typeLabels[type]}
                  </h3>
                  {hasAnswers && (
                    <button 
                      onClick={() => resetSection(type)}
                      className="text-xs flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 font-medium transition-colors px-2 py-1 rounded-md hover:bg-indigo-50"
                    >
                      <RotateCcw size={14} />
                      Làm lại phần này
                    </button>
                  )}
                </div>
                
                <div className="space-y-8">
                  {questions.map((q, index) => (
                    <div key={q.id} className="space-y-3">
                      <div className="flex gap-3">
                        <span className="flex-none flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold mt-0.5">
                          {index + 1}
                        </span>
                        <div className="text-slate-800 font-medium leading-relaxed">
                          {renderQuestionContent(q.text)}
                        </div>
                      </div>

                      <div className="pl-9">
                        {/* Multiple Choice & True/False */}
                        {(type === 'multiple-choice' || type === 'true-false') && (
                          <div className={cn(
                            "grid gap-3",
                            type === 'true-false' ? "grid-cols-2 max-w-xs" : "grid-cols-1 sm:grid-cols-2"
                          )}>
                            {(type === 'true-false' ? ["Đúng", "Sai"] : q.options || []).map((option) => {
                              const isSelected = answers[q.id] === option;
                              const isCorrect = q.correctAnswer === option;
                              const showStatus = isSubmitted;

                              let buttonClass = "border-slate-200 hover:border-indigo-300 hover:bg-slate-50";
                              
                              if (showStatus) {
                                if (isCorrect) {
                                  buttonClass = "border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500";
                                } else if (isSelected && !isCorrect) {
                                  buttonClass = "border-red-500 bg-red-50 text-red-700 ring-1 ring-red-500";
                                } else {
                                  buttonClass = "border-slate-200 opacity-50";
                                }
                              } else if (isSelected) {
                                buttonClass = "border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600";
                              }

                              return (
                                <button
                                  key={option}
                                  onClick={() => handleSelectOption(q.id, option, type)}
                                  disabled={isSubmitted}
                                  className={cn(
                                    "relative p-4 text-left rounded-xl border transition-all duration-200 text-sm",
                                    buttonClass
                                  )}
                                >
                                  {renderQuestionContent(option)}
                                  {showStatus && isCorrect && (
                                    <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-600" />
                                  )}
                                  {showStatus && isSelected && !isCorrect && (
                                    <XCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-600" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Short Answer */}
                        {type === 'short-answer' && (
                          <div className="max-w-md">
                            <input
                              type="text"
                              value={answers[q.id] || ''}
                              onChange={(e) => handleShortAnswerChange(q.id, e.target.value, type)}
                              disabled={isSubmitted}
                              placeholder="Nhập câu trả lời của bạn..."
                              className={cn(
                                "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all",
                                isSubmitted 
                                  ? answers[q.id]?.trim().toLowerCase() === q.correctAnswer?.toString().toLowerCase()
                                    ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                    : "border-red-500 bg-red-50 text-red-900"
                                  : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-200"
                              )}
                            />
                            {isSubmitted && answers[q.id]?.trim().toLowerCase() !== q.correctAnswer?.toString().toLowerCase() && (
                              <div className="mt-2 text-sm text-emerald-600 font-medium">
                                Đáp án đúng: {q.correctAnswer}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Essay */}
                        {type === 'essay' && (
                          <div className="space-y-4">
                            <button
                              onClick={() => toggleEssaySolution(q.id)}
                              className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                            >
                              <Eye size={16} />
                              {showEssaySolution[q.id] ? "Ẩn đáp án" : "Xem đáp án chi tiết"}
                            </button>
                            
                            <AnimatePresence>
                              {showEssaySolution[q.id] && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 text-slate-800 text-sm leading-relaxed">
                                    <strong className="block mb-2 text-indigo-900">Lời giải:</strong>
                                    <ReactMarkdown 
                                      remarkPlugins={[remarkMath]} 
                                      rehypePlugins={[rehypeKatex]}
                                    >
                                      {q.solution || ""}
                                    </ReactMarkdown>
                                  </div>

                                  {!isSubmitted && (
                                    <div className="mt-3 flex items-center gap-3">
                                      <span className="text-sm text-slate-500">Bạn làm đúng không?</span>
                                      <button
                                        onClick={() => handleEssaySelfCheck(q.id, true, type)}
                                        className={cn(
                                          "px-3 py-1 rounded-lg text-sm font-medium border transition-colors",
                                          essaySelfCheck[q.id] === true 
                                            ? "bg-emerald-100 text-emerald-700 border-emerald-200" 
                                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                        )}
                                      >
                                        Đúng
                                      </button>
                                      <button
                                        onClick={() => handleEssaySelfCheck(q.id, false, type)}
                                        className={cn(
                                          "px-3 py-1 rounded-lg text-sm font-medium border transition-colors",
                                          essaySelfCheck[q.id] === false 
                                            ? "bg-red-100 text-red-700 border-red-200" 
                                            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                        )}
                                      >
                                        Sai
                                      </button>
                                    </div>
                                  )}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>

                      {/* Explanation for non-essay questions */}
                      {isSubmitted && type !== 'essay' && q.explanation && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pl-9 text-sm text-slate-600 bg-slate-50 p-4 rounded-lg border border-slate-100"
                        >
                          <span className="font-semibold text-indigo-600">Giải thích: </span>
                          <ReactMarkdown 
                            remarkPlugins={[remarkMath]} 
                            rehypePlugins={[rehypeKatex]}
                            components={{ p: ({node, ...props}) => <span {...props} /> }}
                          >
                            {q.explanation}
                          </ReactMarkdown>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end gap-3">
          {!isAllSubmitted ? (
            <button
              onClick={checkAnswers}
              disabled={Object.keys(answers).length < total}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm shadow-indigo-200"
            >
              Kiểm tra đáp án
            </button>
          ) : (
            <button
              onClick={resetQuiz}
              className="px-6 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors flex items-center gap-2"
            >
              <RefreshCcw size={18} />
              Làm lại toàn bộ
            </button>
          )}
        </div>
      </div>

      {/* Result Card for Export */}
      {isAllSubmitted && (
        <div className="flex justify-center">
           <div className="w-full max-w-md">
             <div ref={resultRef} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 text-center space-y-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Share2 className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Kết quả bài làm</h3>
                  <p className="text-slate-500">{topic.title}</p>
                </div>
                
                <div className="py-6">
                  <div className="text-5xl font-black text-indigo-600 mb-2">
                    {score}/{total}
                  </div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Câu trả lời đúng</div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600">
                  {percentage === 100 ? "Xuất sắc! Bạn đã nắm vững kiến thức." : 
                   percentage >= 80 ? "Rất tốt! Bạn làm bài rất chắc chắn." :
                   percentage >= 50 ? "Khá tốt. Hãy ôn lại những câu sai nhé." :
                   "Cần cố gắng hơn. Hãy xem lại lý thuyết nhé!"}
                </div>

                <div className="pt-4 text-xs text-slate-300 font-mono">
                  Học Toán Lớp 6 • {new Date().toLocaleDateString('vi-VN')}
                </div>
             </div>

             <button
                onClick={exportResult}
                className="w-full mt-4 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
              >
                <Download size={20} />
                Tải kết quả về máy
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
