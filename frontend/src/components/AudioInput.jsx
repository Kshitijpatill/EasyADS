export default function AudioInput({ onSelect }) {
  return (
    <div className="card">
      <h3>🎤 Speak about your product</h3>
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => onSelect(e.target.files[0])}
      />
    </div>
  );
}
