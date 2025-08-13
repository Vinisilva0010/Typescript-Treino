'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, Code, Brain, Trophy, Star, Lightbulb } from 'lucide-react';
import { LearningModule, Question, QuizAttempt } from '@/types';
import Button from './ui/Button';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';
import EditorDeCodigo from './EditorDeCodigo';

interface ModuloDetalheProps {
  module: LearningModule;
  onBack: () => void;
  onComplete: (score: number, timeSpent: number) => void;
  userProgress?: { completed: boolean; score: number };
}

type TabType = 'theory' | 'examples' | 'quiz';

const ModuloDetalhe: React.FC<ModuloDetalheProps> = ({
  module,
  onBack,
  onComplete,
  userProgress
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('theory');
  const [currentExampleIndex, setCurrentExampleIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, any>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [startTime] = useState(Date.now());

  const tabs = [
    { id: 'theory' as TabType, label: 'Teoria', icon: BookOpen },
    { id: 'examples' as TabType, label: 'Exemplos', icon: Code },
    { id: 'quiz' as TabType, label: 'Quiz', icon: Brain }
  ];

  const executeCode = async (code: string): Promise<string> => {
    // Simulação de execução de código
    try {
      // Esta é uma versão simplificada. Em produção, você usaria um ambiente sandbox
      return eval(code)?.toString() || 'Código executado com sucesso';
    } catch (error) {
      return `Erro: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
    }
  };

  const handleQuizAnswer = (questionId: string, answer: any) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const submitQuiz = () => {
    let correctAnswers = 0;
    let totalPoints = 0;
    let earnedPoints = 0;

    module.quiz.questions.forEach(question => {
      totalPoints += question.points;
      const userAnswer = quizAnswers[question.id];
      
      if (question.type === 'multiple-choice') {
        if (userAnswer === question.correctAnswer) {
          correctAnswers++;
          earnedPoints += question.points;
        }
      } else if (question.type === 'true-false') {
        if (userAnswer === question.correctAnswer) {
          correctAnswers++;
          earnedPoints += question.points;
        }
      } else if (question.type === 'code-completion' || question.type === 'fill-blank') {
        if (userAnswer?.toLowerCase().trim() === question.correctAnswer?.toString().toLowerCase().trim()) {
          correctAnswers++;
          earnedPoints += question.points;
        }
      }
    });

    const score = Math.round((earnedPoints / totalPoints) * 100);
    setQuizScore(score);
    setQuizSubmitted(true);

    const timeSpent = Math.round((Date.now() - startTime) / 1000 / 60); // em minutos
    
    if (score >= module.quiz.passingScore) {
      onComplete(score, timeSpent);
    }
  };

  const renderQuestion = (question: Question, index: number) => {
    const userAnswer = quizAnswers[question.id];

    return (
      <Card key={question.id} className="space-y-4">
        <div className="flex items-start justify-between">
          <h4 className="font-cyber font-medium text-lg">
            Questão {index + 1}
          </h4>
          <span className="text-sm text-neon-blue bg-neon-blue/10 px-2 py-1 rounded">
            {question.points} pts
          </span>
        </div>

        <p className="text-gray-300">{question.question}</p>

        {question.code && (
          <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
            <pre className="text-sm font-mono text-neon-green">
              <code>{question.code}</code>
            </pre>
          </div>
        )}

        <div className="space-y-2">
          {question.type === 'multiple-choice' && question.options && (
            <div className="space-y-2">
              {question.options.map((option, optionIndex) => (
                <label
                  key={optionIndex}
                  className="flex items-center gap-3 p-3 rounded-lg border border-dark-border hover:border-neon-purple cursor-pointer transition-colors"
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={optionIndex}
                    checked={userAnswer === optionIndex}
                    onChange={() => handleQuizAnswer(question.id, optionIndex)}
                    className="w-4 h-4 text-neon-purple"
                    disabled={quizSubmitted}
                  />
                  <span className="text-gray-300">{option}</span>
                </label>
              ))}
            </div>
          )}

          {question.type === 'true-false' && (
            <div className="flex gap-4">
              {['true', 'false'].map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 p-3 rounded-lg border border-dark-border hover:border-neon-purple cursor-pointer transition-colors"
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option}
                    checked={userAnswer === option}
                    onChange={() => handleQuizAnswer(question.id, option)}
                    className="w-4 h-4 text-neon-purple"
                    disabled={quizSubmitted}
                  />
                  <span className="text-gray-300 capitalize">
                    {option === 'true' ? 'Verdadeiro' : 'Falso'}
                  </span>
                </label>
              ))}
            </div>
          )}

          {(question.type === 'code-completion' || question.type === 'fill-blank') && (
            <input
              type="text"
              value={userAnswer || ''}
              onChange={(e) => handleQuizAnswer(question.id, e.target.value)}
              className="w-full p-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:border-neon-purple focus:outline-none"
              placeholder="Digite sua resposta..."
              disabled={quizSubmitted}
            />
          )}
        </div>

        {quizSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-3 rounded-lg border ${
              userAnswer === question.correctAnswer ||
              (question.type === 'code-completion' && 
               userAnswer?.toLowerCase().trim() === question.correctAnswer?.toString().toLowerCase().trim())
                ? 'bg-green-500/10 border-green-500 text-green-400'
                : 'bg-red-500/10 border-red-500 text-red-400'
            }`}
          >
            <p className="font-medium mb-1">
              {userAnswer === question.correctAnswer ||
               (question.type === 'code-completion' && 
                userAnswer?.toLowerCase().trim() === question.correctAnswer?.toString().toLowerCase().trim())
                ? '✅ Correto!'
                : '❌ Incorreto'}
            </p>
            <p className="text-sm">{question.explanation}</p>
          </motion.div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4"
        >
          <ArrowLeft size={16} />
          Voltar aos Módulos
        </Button>

        <div className="flex items-center gap-4 mb-4">
          <div className="text-4xl">{module.icon}</div>
          <div>
            <h1 className="text-3xl font-cyber font-bold text-white">
              {module.title}
            </h1>
            <p className="text-gray-400">{module.description}</p>
          </div>
        </div>

        {userProgress && (
          <ProgressBar
            progress={userProgress.completed ? 100 : userProgress.score}
            label="Progresso"
            color="gradient"
          />
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 bg-dark-surface p-1 rounded-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-md font-cyber transition-all ${
                activeTab === tab.id
                  ? 'bg-neon-purple text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-dark-border'
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Conteúdo das Tabs */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'theory' && (
            <Card className="space-y-6">
              <h2 className="text-2xl font-cyber font-bold text-neon-blue">
                {module.theory.title}
              </h2>
              
              <div className="prose prose-invert max-w-none">
                <div 
                  className="text-gray-300 leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: module.theory.content }}
                />
              </div>

              {module.theory.highlights.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-cyber font-semibold text-neon-green flex items-center gap-2">
                    <Star size={20} />
                    Pontos Importantes
                  </h3>
                  <ul className="space-y-2">
                    {module.theory.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-neon-green mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {module.theory.tips.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-cyber font-semibold text-neon-blue flex items-center gap-2">
                    <Lightbulb size={20} />
                    Dicas
                  </h3>
                  <ul className="space-y-2">
                    {module.theory.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-neon-blue mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          )}

          {activeTab === 'examples' && (
            <div className="space-y-6">
              {module.examples.length > 1 && (
                <div className="flex gap-2 justify-center">
                  {module.examples.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentExampleIndex(index)}
                      className={`px-4 py-2 rounded-lg font-cyber transition-all ${
                        currentExampleIndex === index
                          ? 'bg-neon-purple text-white'
                          : 'bg-dark-surface text-gray-400 hover:text-white'
                      }`}
                    >
                      Exemplo {index + 1}
                    </button>
                  ))}
                </div>
              )}

              {module.examples[currentExampleIndex] && (
                <Card className="space-y-4">
                  <div>
                    <h3 className="text-xl font-cyber font-bold text-white mb-2">
                      {module.examples[currentExampleIndex].title}
                    </h3>
                    <p className="text-gray-400">
                      {module.examples[currentExampleIndex].description}
                    </p>
                  </div>

                  <EditorDeCodigo
                    initialCode={module.examples[currentExampleIndex].initialCode}
                    onRun={module.examples[currentExampleIndex].editable ? executeCode : undefined}
                    readOnly={!module.examples[currentExampleIndex].editable}
                    expectedOutput={module.examples[currentExampleIndex].expectedOutput}
                    height="400px"
                  />

                  <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
                    <h4 className="font-cyber font-medium text-neon-green mb-2">
                      Explicação:
                    </h4>
                    <p className="text-gray-300">
                      {module.examples[currentExampleIndex].explanation}
                    </p>
                  </div>
                </Card>
              )}
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-6">
              {!quizSubmitted ? (
                <>
                  <Card>
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-cyber font-bold text-white">
                        Quiz: {module.title}
                      </h2>
                      <span className="text-sm text-gray-400">
                        Nota mínima: {module.quiz.passingScore}%
                      </span>
                    </div>
                  </Card>

                  {module.quiz.questions.map((question, index) => renderQuestion(question, index))}

                  <div className="flex justify-center">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={submitQuiz}
                      disabled={Object.keys(quizAnswers).length !== module.quiz.questions.length}
                    >
                      <Trophy size={20} />
                      Enviar Quiz
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <Card glow className="text-center space-y-4">
                    <Trophy className="mx-auto text-neon-green" size={48} />
                    <h2 className="text-2xl font-cyber font-bold text-white">
                      Quiz Concluído!
                    </h2>
                    <div className="text-3xl font-cyber font-bold">
                      <span className={quizScore >= module.quiz.passingScore ? 'text-neon-green' : 'text-red-400'}>
                        {quizScore}%
                      </span>
                    </div>
                    <p className="text-gray-400">
                      {quizScore >= module.quiz.passingScore
                        ? '🎉 Parabéns! Você passou no quiz!'
                        : '😔 Não foi dessa vez. Estude mais e tente novamente!'
                      }
                    </p>
                  </Card>

                  {module.quiz.questions.map((question, index) => renderQuestion(question, index))}
                </>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ModuloDetalhe;
