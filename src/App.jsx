import React, { useState } from "react";

export default function App() {
  const [userInput, setUserInput] = useState("");
  const [computerInput, setComputerInput] = useState("");
  const [result, setResult] = useState("");
  const [round, setRound] = useState(0);
  const [score, setScore] = useState({ user: 0, computer: 0, tie: 0 });

  const choices = ["stone", "paper", "scissor"];
  const emojis = { stone: "🪨", paper: "📄", scissor: "✂️" };

  const playGame = (choice) => {
    setUserInput(choice);
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    setComputerInput(compChoice);

    if (choice === compChoice) {
      setResult("🤝 It's a tie!");
      setScore((prev) => ({ ...prev, tie: prev.tie + 1 }));
    } else if (
      (choice === "stone" && compChoice === "scissor") ||
      (choice === "paper" && compChoice === "stone") ||
      (choice === "scissor" && compChoice === "paper")
    ) {
      setResult("🎉 You win!");
      setScore((prev) => ({ ...prev, user: prev.user + 1 }));
    } else {
      setResult("💻 Computer wins!");
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }

    setRound((prev) => prev + 1);
  };

  const resetGame = () => {
    setUserInput("");
    setComputerInput("");
    setResult("");
    setRound(0);
    setScore({ user: 0, computer: 0, tie: 0 });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-blue-600 mb-10 drop-shadow-md tracking-wide text-center">
        🪨 📄 ✂️ <br /> Stone Paper Scissors
      </h1>

      {/* Scoreboard */}
      <div className="flex justify-between items-center gap-12 mb-10 bg-white p-6 rounded-xl shadow-md border border-gray-300">
        <div className="text-center">
          <p className="text-lg font-bold text-blue-600">👤 You</p>
          <p className="text-2xl font-extrabold">{score.user}</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-gray-600">🤝 Tie</p>
          <p className="text-2xl font-extrabold">{score.tie}</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-red-600">💻 Computer</p>
          <p className="text-2xl font-extrabold">{score.computer}</p>
        </div>
      </div>

      {/* Choice Buttons */}
      <div className="flex gap-6 mb-10">
        {choices.map((choice) => (
          <button
            key={choice}
            className="px-6 py-4 bg-white border border-gray-300 rounded-xl shadow hover:bg-blue-600 hover:text-white transition"
            onClick={() => playGame(choice)}
          >
            <span className="text-3xl">{emojis[choice]}</span>
            <p className="mt-1 font-semibold">{choice.toUpperCase()}</p>
          </button>
        ))}
      </div>

      {/* Result Card */}
      {userInput && (
        <div className="bg-white shadow-md rounded-xl p-6 w-80 text-center border border-gray-300">
          <p className="text-lg font-medium">
            <span className="font-bold text-blue-600">You:</span>{" "}
            {emojis[userInput]} {userInput}
          </p>
          <p className="text-lg font-medium mt-2">
            <span className="font-bold text-red-600">Computer:</span>{" "}
            {emojis[computerInput]} {computerInput}
          </p>
          <h2
            className={`text-xl font-bold mt-4 ${
              result.includes("win")
                ? "text-blue-600"
                : result.includes("tie")
                ? "text-gray-600"
                : "text-red-600"
            }`}
          >
            {result}
          </h2>
          <p className="text-sm text-gray-500 mt-2">Round: {round}</p>
        </div>
      )}

      {/* Reset Button */}
      {round >= 5 && (
        <button
          className="mt-8 px-8 py-3 bg-red-600 text-white font-semibold rounded-xl shadow hover:bg-red-700 transition"
          onClick={resetGame}
        >
          🔄 Restart Game
        </button>
      )}
    </div>
  );
}
