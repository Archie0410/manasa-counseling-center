const SMILEY_COUNT = 100;

export default function SmileyLoader() {
  return (
    <div className="smiley-loader">
      {Array.from({ length: SMILEY_COUNT }).map((_, i) => (
        <span
          key={i}
          className="smiley"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        >
          😊
        </span>
      ))}
      <div className="loader-content">
        <div className="main-smiley">😊</div>
        <p>Caring for your mind.</p>
      </div>
    </div>
  );
}
