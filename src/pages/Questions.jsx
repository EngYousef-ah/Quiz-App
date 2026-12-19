import { useEffect, useState } from "react";
import Options from "../components/Options";
import { useNavigate } from "react-router-dom";

import { questions } from "../data/questions";
export default function Questions() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const [userSolution, setUserSolution] = useState([]);
  const [isClickedLastQuestion, setIsClickedLastQuestion] = useState(false);
  const navigate = useNavigate();

  const [secondsLeft, setSecondsLeft] = useState(20);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isRunning, secondsLeft]);

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(20);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    if (currentIndex === questions.length - 1) return;

    setCurrentIndex((prevIndex) => prevIndex + 1);
    setSelectedOption(null);
  };

  const handleSelectOption = (indexOption) => {
    if (currentIndex === 19) {
      setIsClickedLastQuestion(true);
    }
    setSelectedOption(indexOption);

    setUserSolution((prev) => [
      ...prev,
      {
        question: questions[currentIndex].question,
        selectedAnswer: questions[currentIndex].options[indexOption],
        correctAnswer:
          questions[currentIndex].options[questions[currentIndex].answer],
        isCorrect: indexOption === questions[currentIndex].answer,
      },
    ]);
  };

  const handleShowResult = () => {
    if (currentIndex !== 19) return;
    navigate("/result", { state: { userSolution } });
    console.log(userSolution);
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-blue-800 via-blue-900 to-blue-950 flex items-center justify-center p-4 font-quizapp">
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="flex flex-col gap-5 items-center justify-center w-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between w-full">
          <p className="sm:text-lg text-blue-100/50 ">
            question {currentIndex + 1} from {totalQuestions}
          </p>
          {secondsLeft === 0 && <div className="text-xl text-red-300">Time is up!</div>}

          <div
            className={`flex items-center justify-center p-1 bg-white/30 rounded-full  w-10 h-10 ${secondsLeft < 5 ? "text-red-500" : "text-blue-950"}`}
          >
            <h2>{secondsLeft}s</h2>
          </div>
        </div>

        <div className="w-full">
          <h1 className="text-white text-2xl md:text-3xl">
            {currentQuestion?.question}
          </h1>

          <div className="flex flex-col gap-4 justify-center mt-10 w-full">
            {currentQuestion?.options?.map((option, indexOption) => {
              const isSelected = selectedOption === indexOption;
              const showResult = selectedOption !== null ;
              const isCorrectOption = indexOption === currentQuestion.answer;

              return (
                <Options
                  key={indexOption}
                  index={indexOption}
                  option={option}
                  isSelected={isSelected}
                  isCorrect={showResult && isCorrectOption}
                  isWrong={showResult && isSelected && !isCorrectOption}
                  disabled={showResult}
                  onSelect={(index) => handleSelectOption(index)}
                />
              );
            })}
          </div>
        </div>
        <div className="flex gap-4 items-center">
          {!isClickedLastQuestion && (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleNext}
              className="mt-3 px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 disabled:pointer-events-none text-blue-950 font-bold text-lg shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Next Question
            </button>
          )}

          {currentIndex === 19 && isClickedLastQuestion && (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleShowResult}
              className="mt-3 px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 disabled:pointer-events-none text-blue-950 font-bold text-lg shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Show Result
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
