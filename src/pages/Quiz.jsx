import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, CheckCircle } from 'lucide-react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);

  // Mock quiz data - in real app, fetch from Firestore
  const questions = [
    {
      question: "What is the preamble of the Constitution?",
      options: [
        "The introduction to the Constitution",
        "The first article of the Constitution",
        "The concluding part of the Constitution",
        "A schedule to the Constitution"
      ],
      correct: 0
    },
    {
      question: "How many Fundamental Rights are there in the Constitution?",
      options: ["5", "6", "7", "8"],
      correct: 1
    },
    {
      question: "Who is known as the 'Architect of the Indian Constitution'?",
      options: [
        "Mahatma Gandhi",
        "Jawaharlal Nehru",
        "Dr. B.R. Ambedkar",
        "Sardar Vallabhbhai Patel"
      ],
      correct: 2
    }
  ];

  useEffect(() => {
    let timer;
    if (quizStarted && !showResult && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      handleNextQuestion();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, showResult]);

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setTimeLeft(30);
    } else {
      setShowResult(true);
      // Placeholder for saving score to Firebase
      // await addDoc(collection(db, 'quizScores'), {
      //   userId: currentUser.uid,
      //   score: score + (selectedAnswer === questions[currentQuestion].correct ? 1 : 0),
      //   totalQuestions: questions.length,
      //   timestamp: new Date()
      // });
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(30);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setQuizStarted(false);
    setTimeLeft(30);
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md"
        >
          <Trophy className="w-16 h-16 text-saffron mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Constitutional Quiz</h1>
          <p className="text-gray-600 mb-6">
            Test your knowledge of the Indian Constitution with this interactive quiz.
          </p>
          <button
            onClick={startQuiz}
            className="bg-green text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            Start Quiz
          </button>
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md"
        >
          <CheckCircle className="w-16 h-16 text-green mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h1>
          <div className="text-6xl font-bold text-saffron mb-4">{percentage}%</div>
          <p className="text-gray-600 mb-6">
            You scored {score} out of {questions.length} questions correctly.
          </p>
          <div className="space-y-3">
            <button
              onClick={resetQuiz}
              className="w-full bg-saffron text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
            >
              Take Quiz Again
            </button>
            <p className="text-sm text-gray-500">
              Score will be saved to Firebase once configured.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-lg shadow-lg"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="text-lg font-semibold text-gray-800">
              Question {currentQuestion + 1} of {questions.length}
            </div>
            <div className="flex items-center text-saffron">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-semibold">{timeLeft}s</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              {questions[currentQuestion].question}
            </h2>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                    selectedAnswer === index
                      ? 'border-saffron bg-orange-50'
                      : 'border-gray-200 hover:border-saffron'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleNextQuestion}
            disabled={selectedAnswer === null}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              selectedAnswer !== null
                ? 'bg-green text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Quiz;