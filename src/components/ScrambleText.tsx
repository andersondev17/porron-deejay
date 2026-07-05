import { useEffect, useState } from "react";

interface ScrambleTextProps {
  text: string;
  isHovered: boolean;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";

export default function ScrambleText({ text, isHovered, className = "" }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState<string>(text);

  useEffect(() => {
    if (!isHovered) {
      setDisplayText(text);
      return;
    }

    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      const revealIndex = Math.floor(frame / 4);

      if (revealIndex >= text.length) {
        setDisplayText(text);
        clearInterval(interval);
        return;
      }

      let currentStr = "";
      for (let i = 0; i < text.length; i++) {
        if (i < revealIndex) {
          currentStr += text[i];
        } else {
          if (text[i] === " ") {
            currentStr += " ";
          } else {
            const randChar = CHARS[Math.floor(Math.random() * CHARS.length)];
            currentStr += randChar;
          }
        }
      }

      setDisplayText(currentStr);
    }, 25);

    return () => clearInterval(interval);
  }, [text, isHovered]);

  return <span className={className}>{displayText}</span>;
}
