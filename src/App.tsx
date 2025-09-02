import { useEffect, useRef, useState } from "react";
import { words } from "./db/words";
import { CHANCES, WORD_LENGTH } from "./utils";

function App() {
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState(false); // false for loosing and true for winning
  const [word, setWord] = useState<string>("");
  const [typedWords, setTypedWord] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState<string>("");
  const currentWordIndx = useRef(0);

  useEffect(() => {
    setWord(words[Math.ceil(Math.random() * words.length)]);
  }, []);

  const handleOnKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || gameOver) return;
    if (e.key === "Enter" && currentWord.length === WORD_LENGTH) {
      if (!words.includes(currentWord)) {
        // alert("Word not in list");
        setCurrentWord("");
        return;
      }
      setTypedWord((prev) => [...prev, currentWord]);
      if (currentWord === word) {
        setGameOver(true);
        setResult(true);
        return;
      }
      setCurrentWord("");
      currentWordIndx.current++;
    } else if (e.key == "Backspace") {
      setCurrentWord((prev) => prev.slice(0, prev.length - 1));
    } else if (
      e.key >= "a" &&
      e.key <= "z" &&
      typedWords.length < CHANCES &&
      currentWord.length < WORD_LENGTH
    ) {
      setCurrentWord(currentWord.concat(e.key.toUpperCase()));
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleOnKeyDown);

    return () => {
      window.removeEventListener("keydown", handleOnKeyDown);
    };
  });

  const getCharBgColor = (i: number, j: number) => {
    if (i < typedWords.length) {
      if (i === currentWordIndx.current) {
        if (currentWord[j] === word[j]) return "bg-green-400";
        else if (word.includes(currentWord[j])) return "bg-yellow-400";
      } else if (i < typedWords.length) {
        if (typedWords[i][j] === word[j]) return "bg-green-400";
        else if (word.includes(typedWords[i][j])) return "bg-yellow-400";
      }
      return "bg-gray-500";
    }
    return "bg-gray-200";
  };

  return (
    <main className="flex flex-col items-center gap-8 py-16 max-w-[1280px] mx-auto">
      {/* <h1 className="text-4xl font-bold">{word}</h1> */}
      <div className="flex flex-col gap-4">
        {Array.from({ length: CHANCES }).map((_, i) => (
          <div key={i} className="flex gap-2">
            {Array.from({ length: WORD_LENGTH }).map((_, indx) => (
              <div
                key={indx}
                className={`${getCharBgColor(
                  i,
                  indx
                )} text-black text-2xl  border-[2px] flex items-center justify-center border-black size-16 border-box`}
              >
                {i === currentWordIndx.current && currentWord.length > indx
                  ? currentWord[indx]
                  : typedWords.length > i
                  ? typedWords[i][indx]
                  : ""}
              </div>
            ))}
          </div>
        ))}
      </div>
      <h3 className="text-3xl">
        {gameOver && (result ? "You Won" : "You Lost")}
      </h3>
    </main>
  );
}

export default App;
