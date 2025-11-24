"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function FastMoneyGame() {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [timeLeft, setTimeLeft] = useState(35);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // Sample questions - host can update these
  const sampleQuestions = [
    {
      question: "Name something people do when they're nervous",
      answers: [
        { text: "Bite nails", points: 38 },
        { text: "Fidget", points: 24 },
        { text: "Sweat", points: 18 },
        { text: "Pace", points: 12 },
        { text: "Talk fast", points: 8 },
      ],
    },
    {
      question: "Name a popular crypto meme",
      answers: [
        { text: "Pepe", points: 42 },
        { text: "Doge", points: 31 },
        { text: "Wojak", points: 15 },
        { text: "Chad", points: 8 },
        { text: "Diamond hands", points: 4 },
      ],
    },
  ];

  const [surveyQuestion, setSurveyQuestion] = useState(
    "What's your favorite feature?",
  );
  const [surveyOptions, setSurveyOptions] = useState([
    { text: "Fast Money Game", votes: 0 },
    { text: "Pepe Vibes", votes: 0 },
    { text: "Survey System", votes: 0 },
    { text: "Retro Design", votes: 0 },
  ]);

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isPlaying) {
      setGameOver(true);
      setIsPlaying(false);
    }
  }, [timeLeft, isPlaying]);

  const startGame = () => {
    const randomQ =
      sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
    setCurrentQuestion(randomQ);
    setAnswers(randomQ.answers.map((a) => ({ ...a, revealed: false })));
    setTotalPoints(0);
    setTimeLeft(35);
    setIsPlaying(true);
    setGameOver(false);
  };

  const revealAnswer = (index) => {
    if (!isPlaying || answers[index].revealed) return;

    const newAnswers = [...answers];
    newAnswers[index].revealed = true;
    setAnswers(newAnswers);
    setTotalPoints(totalPoints + newAnswers[index].points);
  };

  const handleVote = (index) => {
    const newOptions = [...surveyOptions];
    newOptions[index].votes += 1;
    setSurveyOptions(newOptions);
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white font-mono">
      {/* Header with Pepe/Pill aesthetic */}
      <div className="bg-gradient-to-r from-[#16213e] to-[#0f3460] border-b-4 border-[#00ff88] p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 flex items-center justify-center">
              <img
                src="https://ucarecdn.com/2b7fbf58-7902-4d86-9de7-5d19a960d115/-/format/auto/"
                alt="Pill Logo"
                className="w-16 h-16 object-cover rounded-full"
                style={{
                  objectPosition: "center",
                  filter: "contrast(1.1) brightness(1.1)",
                }}
              />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-[#00ff88]">FAST MONEY</h1>
              <p className="text-sm text-gray-400">
                pump.fun meets family feud
              </p>
            </div>
          </div>
          <div className="w-16 h-16 bg-transparent rounded-full flex items-center justify-center">
            <img
              src="https://ucarecdn.com/c1cea05b-fd32-4470-9c72-19d162d4434d/-/format/auto/"
              alt="Pepe Logo"
              className="w-16 h-16 object-cover rounded-full"
              style={{
                objectPosition: "center",
                filter: "contrast(1.1) brightness(1.1)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="max-w-6xl mx-auto p-8">
        {/* Timer and Score */}
        <div className="flex justify-between items-center mb-8">
          <div className="bg-[#16213e] border-2 border-[#00ff88] rounded-lg p-4 px-8">
            <div className="text-sm text-gray-400">TIME</div>
            <div className="text-5xl font-bold text-[#00ff88]">{timeLeft}s</div>
          </div>
          <div className="bg-[#16213e] border-2 border-[#00ff88] rounded-lg p-4 px-8">
            <div className="text-sm text-gray-400">POINTS</div>
            <div className="text-5xl font-bold text-[#00ff88]">
              {totalPoints}
            </div>
          </div>
        </div>

        {/* Question Display */}
        {!isPlaying && !gameOver && (
          <div className="text-center mb-8">
            <button
              onClick={startGame}
              className="bg-[#00ff88] text-[#1a1a2e] px-12 py-6 rounded-lg text-2xl font-bold hover:bg-[#00dd77] transition-all transform hover:scale-105"
            >
              START FAST MONEY
            </button>
          </div>
        )}

        {isPlaying && currentQuestion && (
          <div className="mb-8">
            <div className="bg-[#16213e] border-4 border-[#00ff88] rounded-lg p-8 mb-6">
              <h2 className="text-3xl font-bold text-center text-[#00ff88]">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Answer Board */}
            <div className="space-y-3">
              {answers.map((answer, index) => (
                <div
                  key={index}
                  onClick={() => revealAnswer(index)}
                  className={`border-4 rounded-lg p-6 cursor-pointer transition-all transform hover:scale-102 ${
                    answer.revealed
                      ? "bg-[#00ff88] border-[#00ff88] text-[#1a1a2e]"
                      : "bg-[#16213e] border-gray-600 hover:border-[#00ff88]"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold w-8">
                        {answer.revealed ? index + 1 : <X size={24} />}
                      </div>
                      <div className="text-2xl font-bold">
                        {answer.revealed
                          ? answer.text.toUpperCase()
                          : "XXXXXXXXXX"}
                      </div>
                    </div>
                    <div className="text-3xl font-bold">
                      {answer.revealed ? answer.points : "??"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {gameOver && (
          <div className="text-center mb-8">
            <div className="bg-[#16213e] border-4 border-[#00ff88] rounded-lg p-12 mb-6">
              <h2 className="text-4xl font-bold text-[#00ff88] mb-4">
                {totalPoints >= 200 ? "🎉 YOU WIN! 🎉" : "GAME OVER"}
              </h2>
              <p className="text-2xl mb-6">Final Score: {totalPoints} points</p>
              <p className="text-gray-400">
                {totalPoints >= 200
                  ? "You reached 200 points!"
                  : "Need 200 points to win"}
              </p>
            </div>
            <button
              onClick={startGame}
              className="bg-[#00ff88] text-[#1a1a2e] px-12 py-6 rounded-lg text-2xl font-bold hover:bg-[#00dd77] transition-all"
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      {/* Survey Section (Host Controlled) */}
      <div className="bg-[#0f3460] border-t-4 border-[#00ff88] mt-12">
        <div className="max-w-6xl mx-auto p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="text-3xl">📊</div>
            <h3 className="text-3xl font-bold text-[#00ff88]">LIVE SURVEY</h3>
          </div>

          <div className="bg-[#16213e] border-2 border-[#00ff88] rounded-lg p-6 mb-6">
            <p className="text-2xl font-bold text-center mb-6">
              {surveyQuestion}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {surveyOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleVote(index)}
                  className="bg-[#1a1a2e] border-2 border-gray-600 hover:border-[#00ff88] rounded-lg p-6 transition-all transform hover:scale-105"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">{option.text}</span>
                    <span className="text-2xl font-bold text-[#00ff88]">
                      {option.votes}
                    </span>
                  </div>
                  <div className="mt-3 bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-[#00ff88] h-full transition-all duration-500"
                      style={{
                        width: `${
                          surveyOptions.reduce((sum, o) => sum + o.votes, 0) > 0
                            ? (
                                option.votes /
                                  surveyOptions.reduce(
                                    (sum, o) => sum + o.votes,
                                    0,
                                  )
                              ) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center text-sm text-gray-500">
            Host can update survey questions and options via admin panel
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#16213e] border-t-2 border-gray-700 p-6 text-center text-gray-500">
        <p className="flex items-center justify-center gap-2">
          Built with{" "}
          <img
            src="https://ucarecdn.com/2b7fbf58-7902-4d86-9de7-5d19a960d115/-/format/auto/"
            alt="Pill"
            className="w-6 h-6 object-cover inline-block rounded-full"
            style={{
              objectPosition: "center",
              filter: "contrast(1.1) brightness(1.1)",
            }}
          />{" "}
          and 🐸 vibes • Not affiliated with pump.fun or Family Feud
        </p>
      </div>
    </div>
  );
}
