import { useState } from "react";

function App() {
  const randomNum = () => Math.floor(Math.random() * 100) + 1;

  const [secret, setSecret] = useState(randomNum());
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Start guessing...");
  const [attempts, setAttempts] = useState(0);

  const checkGuess = () => {
    const g = Number(guess);
    if (!g) {
      setMessage("❗ Please enter a number!");
      return;
    }

    setAttempts(attempts + 1);

    if (g === secret) {
      setMessage(`🎉 Correct! You guessed it in ${attempts + 1} tries.`);
    } else if (g < secret) {
      setMessage("📉 Too low!");
    } else {
      setMessage("📈 Too high!");
    }
  };

  const resetGame = () => {
    setSecret(randomNum());
    setAttempts(0);
    setGuess("");
    setMessage("Start guessing...");
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-6">🎮 Guess the Number</h1>

      <p className="text-xl mb-4">{message}</p>

      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        type="number"
        className="p-2 text-black rounded mb-4 w-40 text-center"
        placeholder="Enter guess..."
      />

      <div className="flex gap-4">
        <button
          onClick={checkGuess}
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
        >
          Guess
        </button>

        <button
          onClick={resetGame}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Reset
        </button>
      </div>

      <p className="mt-6 text-gray-400">Attempts: {attempts}</p>
    </div>
  );
}

export default App;
