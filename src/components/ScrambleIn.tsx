import { useEffect, useState } from "react";

interface ScrambleInProps {
  text: string;
  delay?: number; // delay in ms before starting scramble
  triggered: boolean;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";

export default function ScrambleIn({ text, delay = 0, triggered }: ScrambleInProps) {
  const [displayText, setDisplayText] = useState<string>("\u00A0");
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!triggered) {
      setDisplayText("\u00A0");
      setHasStarted(false);
      return;
    }

    const startTimeout = setTimeout(() => {
      setHasStarted(true);
      let cursor = 0;
      
      const interval = setInterval(() => {
        cursor += 0.5;
        const revealIndex = Math.floor(cursor);

        if (revealIndex >= text.length) {
          setDisplayText(text);
          clearInterval(interval);
          return;
        }

        let currentStr = "";
        for (let i = 0; i < text.length; i++) {
          if (i < revealIndex) {
            currentStr += text[i];
          } else if (i < revealIndex + 4) {
            if (text[i] === " ") {
              currentStr += " ";
            } else {
              const randChar = CHARS[Math.floor(Math.random() * CHARS.length)];
              currentStr += randChar;
            }
          } else {
            // characters beyond that are empty
            break;
          }
        }

        // Ensure we don't render empty string to prevent visual jumps
        setDisplayText(currentStr || "\u00A0");
      }, 25);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [text, delay, triggered]);

  return <span>{displayText}</span>;
}
