import { useState } from "react";
import VoiceInput from "./components/VoiceInput";
import AdPreview from "./components/AdPreview";
import { mockGenerateAd } from "./mockApi";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("hi-IN");

  const handleGenerate = async () => {
    if (!transcript) {
      alert("Please speak something first");
      return;
    }

    setLoading(true);
    const result = await mockGenerateAd(transcript);
    setAd(result);
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>EasyADS</h1>
      <p>🎤 Speak → 🤖 AI → 📢 Ready Ad</p>

      {/* Language Selector */}
      <div className="card">
        <label><strong>Select Language</strong></label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="hi-IN">Hindi</option>
          <option value="mr-IN">Marathi</option>
        </select>
      </div>

      <VoiceInput
        onTranscript={setTranscript}
        language={language}
      />

      {transcript && (
        <div className="card">
          <strong>You said:</strong>
          <p>{transcript}</p>
        </div>
      )}

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Ad"}
      </button>

      {ad && <AdPreview ad={ad} />}
    </div>
  );
}
