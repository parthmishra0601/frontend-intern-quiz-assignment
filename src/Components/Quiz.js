import React, { useMemo, useState, useEffect } from "react";

const questions = [
  {
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correct: "Meow-Meow",
  },
  {
    question: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice-Cream", "Book"],
    correct: "Ice-Cream",
  },
  {
    question: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correct: "Yellow",
  },
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  const isLastQuestion = currentQuestion === questions.length - 1;

  const correctCount = useMemo(() => {
    return answers.reduce((acc, ans, idx) => {
      if (ans && ans === questions[idx].correct) return acc + 1;
      return acc;
    }, 0);
  }, [answers]);

  const percentage = useMemo(() => {
    return Math.round((correctCount / questions.length) * 100);
  }, [correctCount]);

  useEffect(() => {
    if (!showResults) return;

    let start = 0;
    const duration = 900;
    const stepTime = 20;
    const increment = percentage / (duration / stepTime);

    const interval = setInterval(() => {
      start += increment;
      if (start >= percentage) {
        setAnimatedScore(percentage);
        clearInterval(interval);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [showResults, percentage]);

  const handleSelect = (option) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentQuestion] = option;
      return updated;
    });
  };

  const handleNext = () => {
    if (!answers[currentQuestion]) return;
    setCurrentQuestion((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentQuestion > 0) setCurrentQuestion((prev) => prev - 1);
  };

  const handleSubmit = () => {
    if (!answers[currentQuestion]) return;
    setShowResults(true);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers(Array(questions.length).fill(null));
    setAnimatedScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="bg-[#F4FDFF] w-[1100px] h-[620px] rounded-[28px] shadow-xl flex items-center justify-center">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8 inline-flex items-center justify-center h-[24px] px-8 rounded-md bg-white text-[11px] font-medium text-[#1E2E36]">
            Keep Learning!
          </div>

          <h2 className="font-dmserifdisplay text-[34px] italic font-semibold text-[#2B6A83]">
            Your Final score is
          </h2>

          <div className="mt-4 flex items-start justify-center">
            <div className="font-dmserifdisplay text-[110px] leading-none font-semibold text-[#2B6A83]">
              {animatedScore}
            </div>
            <div className="ml-3 font-dmserifdisplay text-[24px] leading-none font-semibold text-[#2B6A83] mt-[18px]">
              %
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="mt-12 h-[34px] px-10 rounded-md bg-[#CFEAF4] text-[12px] font-semibold text-[#15313D]"
          >
            Start Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#F4FDFF] w-[1100px] h-[620px] rounded-[28px] shadow-xl px-14 py-10 overflow-hidden">
      <div className="flex flex-col items-center">
        <h1 className="font-dmserifdisplay text-[60px] font-semibold italic bg-gradient-to-r from-[#15313D] via-[#1E4F63] to-[#2E7FA3] bg-clip-text text-transparent">
          Test Your Knowledge
        </h1>

        <div className="mt-2 inline-flex items-center justify-center h-[28px] px-6 rounded-md border border-[#CFEAF4] bg-white text-[12px] text-[#1E2E36]">
          Answer all questions to see your results
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="flex items-center gap-8">
          {questions.map((_, idx) => (
            <div
              key={idx}
              className={`w-[110px] rounded-full ${
                idx === currentQuestion
                  ? "h-[4px] bg-[#14333E]"
                  : "h-[2px] bg-[#D7EEF6]"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        <div className="w-[520px] h-[54px] rounded-lg border border-[#BFE6F3] bg-[#D9F1FA] flex items-center justify-center">
          <p className="text-[13px] font-semibold text-[#14333E]">
            {currentQuestion + 1}. {questions[currentQuestion].question}
          </p>
        </div>

        {questions[currentQuestion].options.map((opt) => {
          const selected = answers[currentQuestion] === opt;
          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`w-[520px] h-[54px] rounded-lg border flex items-center justify-center text-[13px] font-semibold transition
                ${
                  selected
                    ? "border-[#14333E] bg-[#D9F1FA]"
                    : "border-[#BFE6F3] bg-[#F4FBFE] hover:bg-[#EAF7FD]"
                }
              `}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="absolute bottom-[50px] right-[120px] flex gap-2">
        <button
          onClick={handlePrev}
          className="w-[38px] h-[38px] rounded-md border border-[#96E5FF0D] bg-[#EAF7FD] text-[18px] font-bold text-[#7AA9BB]"
        >
          ←
        </button>

        {!isLastQuestion ? (
          <button
            onClick={handleNext}
            className={`w-[38px] h-[38px] rounded-md border border-[#96E5FF0D] text-[18px] font-bold ${
              answers[currentQuestion]
                ? "bg-[#EAF7FD] text-[#15313D]"
                : "bg-[#F0F8FB] text-[#A0C6D6]"
            }`}
          >
            →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className={`h-[38px] px-4 rounded-md border border-[#96E5FF0D] text-[13px] font-bold ${
              answers[currentQuestion]
                ? "bg-[#EAF7FD] text-[#15313D]"
                : "bg-[#F0F8FB] text-[#A0C6D6]"
            }`}
          >
            Submit
          </button>
        )}
      </div>

      <div className="absolute bottom-[108px] left-[22px]">
        <div className="relative w-[196px] h-[52px] rounded-[10px] bg-white border-2 border-[#6FC3E2] shadow-[0_2px_6px_rgba(0,0,0,0.12)] flex items-center justify-center">
          <span className="text-[16px] font-semibold text-[#1E2E36]">
            Best of Luck !
          </span>
          <div className="absolute -bottom-[8px] left-[110px] w-[14px] h-[14px] bg-white border-r-2 border-b-2 border-[#6FC3E2] rotate-45" />
        </div>
      </div>

      <img
        src="/Animation.gif"
        alt="Paw"
        className="absolute bottom-[28px] left-[78px] w-[92px]"
      />
    </div>
  );
};

export default Quiz;
