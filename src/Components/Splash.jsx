import { useEffect, useState } from "react";
import "./Splash.css";

const words = [ "Hello",
  "नमस्ते",
  "Hola",
  "Bonjour",
  "Ciao",
  "ನಮಸ್ಕಾರ"];

const Splash = ({ onFinish }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (wordIndex === words.length) {
      setTimeout(() => onFinish(), 400);
      return;
    }

    const currentWord = words[wordIndex];

    // 🚀 FAST SPEEDS
    const typingSpeed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      // small pause when word completes
      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 300);
      }

      // move to next word
      if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => prev + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, onFinish]);

  return (
    <div className="splash">
      <h1 className="type-text">
        {text}
        <span className="cursor">|</span>
      </h1>
    </div>
  );
};

export default Splash;
