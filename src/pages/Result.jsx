import { Check, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem("quiz_user_solution") || "[]");
    } catch {
      return [];
    }
  })();

  const userSolution = Array.isArray(state?.userSolution)
    ? state.userSolution
    : Array.isArray(saved)
      ? saved
      : [];

  const isObjectFormat =
    userSolution.length > 0 &&
    typeof userSolution[0] === "object" &&
    userSolution[0] !== null;

  const totalQuestions = isObjectFormat
    ? userSolution.length
    : Math.floor(userSolution.length / 3);

  const correctCount = isObjectFormat
    ? userSolution.filter((item) => item.isCorrect).length
    : 0;

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-blue-800 via-blue-900 to-blue-950 flex items-center justify-center p-4 font-quizapp">
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="flex flex-col gap-5 items-center justify-center w-full max-w-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 rounded-2xl shadow-2xl text-white">
        <div className="flex items-center justify-between gap-4 w-full">
          <div>
            <h1 className="text-2xl font-bold">Quiz Result</h1>
            {isObjectFormat && totalQuestions > 0 && (
              <p className="text-sm text-blue-200">
                Score: {correctCount} / {totalQuestions}
              </p>
            )}
          </div>

          <div className="flex items-center justify-center text-2xl font-bold bg-gray-400 text-blue-950 p-3 w-16 h-16 rounded-full shrink-0">
            %{(correctCount / totalQuestions) * 100}
          </div>
        </div>

        {totalQuestions === 0 ? (
          <div className="text-center py-4 space-y-3">
            <p className="text-blue-100">No quiz results found.</p>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold cursor-pointer"
            >
              Back to Quiz
            </button>
          </div>
        ) : isObjectFormat ? (
          <div className="w-full space-y-3 max-h-128 overflow-y-auto pr-1">
            {userSolution?.map((item, idx) => (
              <div
                key={idx}
                className={`relative  rounded-xl bg-white/5  p-5 border-l-4 space-y-1 ${item.isCorrect ? "border-green-400" : "border-red-400"}`}
              >
                <div className="absolute top-2 right-1">
                  {item.isCorrect ? (
                    <div className="bg-teal-300 rounded-sm">
                      <Check color="#355E3B" />
                    </div>
                  ) : (
                    <div className="bg-red-300 rounded-sm">
                      <X color="#d14f34" />
                    </div>
                  )}
                </div>
                <p className="font-semibold">
                  {idx + 1}. {item.question}
                </p>
                <p className="text-sm text-blue-100">
                  Your answer:{" "}
                  <span
                    className={
                      item.isCorrect
                        ? "text-emerald-300 font-medium"
                        : "text-rose-300 font-medium"
                    }
                  >
                    {item.selectedAnswer}
                  </span>
                </p>
                {!item.isCorrect && (
                  <p className="text-sm ">
                    Correct answer:{" "}
                    <span className="text-emerald-300">
                      {item.correctAnswer}
                    </span>
                  </p>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => navigate("/")}
              className=" px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold cursor-pointer"
            >
              Back to Quiz
            </button>
          </div>
        ) : (
          <p className="text-sm text-amber-200">
            Legacy flat array detected ({userSolution.length} entries). Switch
            to object entries for per-question review.
          </p>
        )}
      </div>
    </div>
  );
}
