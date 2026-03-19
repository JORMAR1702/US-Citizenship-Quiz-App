'use client';

import { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  RotateCcw, 
  Flag, 
  BookOpen, 
  ChevronRight,
  Info,
  Star,
  Target
} from 'lucide-react';
import { getRandomQuestions, type Question } from '@/data/citizenship-questions';

type AnswerState = 'none' | 'correct' | 'incorrect';
type QuizState = 'intro' | 'playing' | 'finished';

interface QuizResult {
  question: Question;
  userAnswer: number;
  isCorrect: boolean;
}

export default function CitizenshipQuizApp() {
  const [quizState, setQuizState] = useState<QuizState>('intro');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('none');
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [passStatus, setPassStatus] = useState<'pass' | 'fail' | 'ongoing'>('ongoing');
  const [questionsAnswered, setQuestionsAnswered] = useState(0);

  // Initialize quiz with random questions
  const startQuiz = useCallback(() => {
    const randomQuestions = getRandomQuestions(20);
    setQuestions(randomQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setWrongAnswers(0);
    setSelectedAnswer(null);
    setAnswerState('none');
    setQuizResults([]);
    setPassStatus('ongoing');
    setQuestionsAnswered(0);
    setQuizState('playing');
  }, []);

  // Handle answer selection
  const handleAnswer = useCallback((answerIndex: number) => {
    if (selectedAnswer !== null) return; // Prevent multiple selections

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;

    setSelectedAnswer(answerIndex);
    setAnswerState(isCorrect ? 'correct' : 'incorrect');
    setQuestionsAnswered(prev => prev + 1);

    // Record the result
    const result: QuizResult = {
      question: currentQuestion,
      userAnswer: answerIndex,
      isCorrect
    };
    setQuizResults(prev => [...prev, result]);

    if (isCorrect) {
      const newScore = score + 1;
      setScore(newScore);

      // Check for guaranteed pass (12 correct answers)
      if (newScore >= 12) {
        setPassStatus('pass');
      }
    } else {
      const newWrongAnswers = wrongAnswers + 1;
      setWrongAnswers(newWrongAnswers);

      // Check for guaranteed fail (9 wrong answers)
      if (newWrongAnswers >= 9) {
        setPassStatus('fail');
      }
    }
  }, [selectedAnswer, questions, currentQuestionIndex, score, wrongAnswers]);

  // Move to next question or finish
  const handleNext = useCallback(() => {
    if (passStatus !== 'ongoing') {
      // Quiz ended early due to pass/fail threshold
      setQuizState('finished');
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setAnswerState('none');
    } else {
      // All questions answered
      setQuizState('finished');
      if (score >= 12) {
        setPassStatus('pass');
      } else {
        setPassStatus('fail');
      }
    }
  }, [passStatus, currentQuestionIndex, questions.length, score]);

  // Get button styling based on state
  const getButtonStyle = (index: number): string => {
    if (selectedAnswer === null) {
      return 'bg-white hover:bg-gray-50 border-gray-200 text-gray-800';
    }

    const currentQuestion = questions[currentQuestionIndex];
    
    if (index === currentQuestion.correctAnswer) {
      return 'bg-green-500 border-green-600 text-white';
    }
    
    if (index === selectedAnswer && !selectedAnswer && selectedAnswer !== currentQuestion.correctAnswer) {
      return 'bg-red-500 border-red-600 text-white';
    }

    if (index === selectedAnswer) {
      return answerState === 'correct' 
        ? 'bg-green-500 border-green-600 text-white'
        : 'bg-red-500 border-red-600 text-white';
    }

    return 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed';
  };

  // Render intro screen
  if (quizState === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-blue-50 flex flex-col">
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg shadow-xl border-0">
            <CardHeader className="text-center pb-2">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-full shadow-lg">
                  <Flag className="w-12 h-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold text-gray-800">
                US Citizenship Practice Quiz
              </CardTitle>
              <p className="text-gray-500 mt-2">2025 Test Standard</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                <h3 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Test Information
                </h3>
                <ul className="text-sm text-blue-700 space-y-2">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>20 random questions from the 128-question bank</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Multiple choice format with 4 options each</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Instant feedback on your answers</span>
                  </li>
                </ul>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Pass/Fail Rules
                </h3>
                <ul className="text-sm text-amber-700 space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" />
                    <span><strong>Pass:</strong> Answer 12 or more questions correctly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
                    <span><strong>Fail:</strong> Get 9 or more questions wrong</span>
                  </li>
                </ul>
              </div>

              <Alert className="bg-gray-50 border-gray-200">
                <Info className="h-4 w-4 text-gray-600" />
                <AlertDescription className="text-gray-600 text-sm">
                  The quiz will automatically end when you reach a pass or fail threshold.
                </AlertDescription>
              </Alert>

              <Button 
                onClick={startQuiz}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg"
              >
                <Star className="w-5 h-5 mr-2" />
                Start Practice Quiz
              </Button>
            </CardContent>
          </Card>
        </main>
        
        <footer className="py-4 text-center text-sm text-gray-500">
          <p>Based on the official USCIS Naturalization Test</p>
        </footer>
      </div>
    );
  }

  // Render results screen
  if (quizState === 'finished') {
    const passed = passStatus === 'pass';
    const percentage = Math.round((score / questionsAnswered) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-blue-50 flex flex-col">
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg shadow-xl border-0">
            <CardHeader className="text-center pb-2">
              <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-full shadow-lg ${
                  passed 
                    ? 'bg-gradient-to-br from-green-500 to-green-600' 
                    : 'bg-gradient-to-br from-red-500 to-red-600'
                }`}>
                  {passed ? (
                    <Trophy className="w-12 h-12 text-white" />
                  ) : (
                    <XCircle className="w-12 h-12 text-white" />
                  )}
                </div>
              </div>
              <CardTitle className={`text-3xl font-bold ${
                passed ? 'text-green-600' : 'text-red-600'
              }`}>
                {passed ? 'Congratulations!' : 'Keep Practicing!'}
              </CardTitle>
              <p className="text-gray-500 mt-2 text-lg">
                {passed ? 'You passed the practice test!' : 'You did not pass this time'}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-white rounded-xl p-6 border shadow-sm">
                <div className="text-center mb-4">
                  <p className="text-5xl font-bold text-gray-800">
                    {score} <span className="text-2xl text-gray-400">/ {questionsAnswered}</span>
                  </p>
                  <p className="text-gray-500 mt-1">Questions Correct</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-green-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{score}</div>
                    <div className="text-sm text-green-700">Correct</div>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-red-600">{wrongAnswers}</div>
                    <div className="text-sm text-red-700">Incorrect</div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Accuracy</span>
                    <span>{percentage}%</span>
                  </div>
                  <Progress value={percentage} className="h-3" />
                </div>
              </div>

              {passed && score >= 12 && (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-700">
                    <strong>Great job!</strong> You met the USCIS passing requirement of 12 correct answers.
                  </AlertDescription>
                </Alert>
              )}

              {!passed && (
                <Alert className="bg-amber-50 border-amber-200">
                  <Info className="h-4 w-4 text-amber-600" />
                  <AlertDescription className="text-amber-700">
                    <strong>Tip:</strong> Review the questions you missed and try again. The official test requires 12 correct answers out of 20.
                  </AlertDescription>
                </Alert>
              )}

              {/* Review Section */}
              {quizResults.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-4 border">
                  <h3 className="font-semibold text-gray-800 mb-3">Question Review</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {quizResults.map((result, index) => (
                      <div 
                        key={index}
                        className={`p-3 rounded-lg border ${
                          result.isCorrect 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {result.isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                          )}
                          <div className="text-sm">
                            <p className="font-medium text-gray-800">{result.question.question}</p>
                            {!result.isCorrect && (
                              <p className="text-green-700 mt-1">
                                <span className="font-medium">Correct answer:</span>{' '}
                                {result.question.options[result.question.correctAnswer]}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button 
                onClick={startQuiz}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Play Again
              </Button>
            </CardContent>
          </Card>
        </main>
        
        <footer className="py-4 text-center text-sm text-gray-500">
          <p>Based on the official USCIS Naturalization Test</p>
        </footer>
      </div>
    );
  }

  // Render quiz screen
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-blue-50 flex flex-col">
      <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {/* Header with Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="bg-white px-3 py-1">
              Question {currentQuestionIndex + 1} of {questions.length}
            </Badge>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-100 text-green-700 border-green-200 px-3 py-1">
                <CheckCircle2 className="w-4 h-4 mr-1" />
                {score} Correct
              </Badge>
              <Badge className="bg-red-100 text-red-700 border-red-200 px-3 py-1">
                <XCircle className="w-4 h-4 mr-1" />
                {wrongAnswers} Wrong
              </Badge>
            </div>
          </div>
          <Progress value={progress} className="h-2 bg-white/50" />
        </div>

        {/* Early End Notification */}
        {passStatus !== 'ongoing' && (
          <Alert className={`mb-4 ${
            passStatus === 'pass' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            {passStatus === 'pass' ? (
              <>
                <Trophy className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-700 font-medium">
                  You have reached 12 correct answers - You PASS! Click Next to see your results.
                </AlertDescription>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-700 font-medium">
                  You have reached 9 incorrect answers - The test has ended. Click Next to see your results.
                </AlertDescription>
              </>
            )}
          </Alert>
        )}

        {/* Question Card */}
        <Card className="shadow-lg border-0 mb-4">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {currentQuestion.topic}
              </Badge>
              <Badge variant="outline" className="text-gray-500">
                {currentQuestion.subtopic}
              </Badge>
            </div>
            <CardTitle className="text-xl leading-relaxed">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Dynamic Question Notice */}
            {currentQuestion.isDynamic && (
              <Alert className="bg-amber-50 border-amber-200 mb-4">
                <Info className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-700 text-sm">
                  This question has location-specific answers. For the actual test, you would need to know your local officials.
                </AlertDescription>
              </Alert>
            )}

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className={`w-full justify-start h-auto py-4 px-5 text-left transition-all duration-200 border-2 ${getButtonStyle(index)}`}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                >
                  <span className="flex items-start gap-3 w-full">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-semibold bg-white/50">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1 pt-1">{option}</span>
                    {selectedAnswer !== null && index === currentQuestion.correctAnswer && (
                      <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0" />
                    )}
                    {selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                      <XCircle className="w-6 h-6 text-white flex-shrink-0" />
                    )}
                  </span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Button */}
        {selectedAnswer !== null && (
          <Button 
            onClick={handleNext}
            className="w-full h-12 font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg"
          >
            {passStatus !== 'ongoing' || currentQuestionIndex === questions.length - 1
              ? 'See Results'
              : 'Next Question'}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        )}

        {/* Pass/Fail Threshold Indicator */}
        <div className="mt-6 bg-white rounded-lg p-4 border shadow-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">To Pass</div>
              <div className="flex items-center justify-center gap-2">
                <span className={`text-2xl font-bold ${score >= 12 ? 'text-green-600' : 'text-gray-400'}`}>
                  {score}
                </span>
                <span className="text-gray-400">/</span>
                <span className="text-xl text-gray-600">12</span>
              </div>
              {score >= 12 && (
                <Badge className="mt-1 bg-green-100 text-green-700">Achieved!</Badge>
              )}
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-1">To Fail</div>
              <div className="flex items-center justify-center gap-2">
                <span className={`text-2xl font-bold ${wrongAnswers >= 9 ? 'text-red-600' : 'text-gray-400'}`}>
                  {wrongAnswers}
                </span>
                <span className="text-gray-400">/</span>
                <span className="text-xl text-gray-600">9</span>
              </div>
              {wrongAnswers >= 9 && (
                <Badge className="mt-1 bg-red-100 text-red-700">Failed</Badge>
              )}
            </div>
          </div>
        </div>
      </main>
      
      <footer className="py-4 text-center text-sm text-gray-500">
        <p>Based on the official USCIS Naturalization Test</p>
      </footer>
    </div>
  );
}
