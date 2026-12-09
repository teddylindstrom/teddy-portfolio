
import { useState } from "react";
import "../styles/share-button.css";

function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const portfolioUrl = "https://teddylindstrom.netlify.app/";

    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      alert("Det gick inte att kopiera länken.");
    }
  };

  return (
    <button
      type="button"
      className="share-button"
      onClick={handleShare}
    >
      {copied ? "Länk kopierad! ✓" : "Dela sidan ↗"}
    </button>
  );
}

export default ShareButton;
