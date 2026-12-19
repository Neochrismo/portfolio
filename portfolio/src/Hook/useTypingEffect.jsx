import { useState, useEffect, useRef } from "react";

export const useTypingEffect = (fullText = "", speed = 25, onComplete) => {
  const [displayedText, setDisplayedText] = useState("");
  // Keep the latest callback in a ref so a new function each render does not restart typing
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!fullText) {
      setDisplayedText("");
      return;
    }

    let index = 0;
    const words = fullText.split(" ");
    setDisplayedText("");

    const interval = setInterval(() => {
      if (index < words.length) {
        setDisplayedText((prev) => (prev ? `${prev} ${words[index]}` : words[index]));
        index++;
      } else {
        clearInterval(interval);
        onCompleteRef.current?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [fullText, speed]);

  return displayedText;
};