import quizImage from "../assets/quiz-app-image.png";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    navigate("/questions");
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
      <div className="flex flex-col items-center gap-6 max-w-xl w-full text-center">
        <img
          src={quizImage}
          alt="Quiz illustration"
          className="w-36 sm:w-44 md:w-48 h-auto drop-shadow-2xl"
        />

        <div className="space-y-3">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
            Quiz App
          </h1>
          <p className="text-base sm:text-lg text-blue-100/80   ">
            This quiz has 20 questions, and you have 20 seconds to answer each
            one before the timer runs out!
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 items-center bg-white/10 backdrop-blur-md border border-white/15 p-6 rounded-2xl shadow-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-white">
            Ready to test your knowledge?
          </h2>
          <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed">
            Once you finish, you'll receive your final percentage score and a
            detailed breakdown showing your selected answers compared to the
            correct ones.
          </p>

          <button
            onClick={handleStartQuiz}
            className="mt-3 px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-lg shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
