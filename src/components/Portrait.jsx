import profile from "../assets/photo_2026-03-23_00-41-31.jpg";

function Portrait({ className = "" }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="dashed-ring absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="49" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2.4 1.2" />
      </svg>
      <img
        src={profile}
        alt="Keng Puthearith in a dark suit and tie"
        width="853"
        height="1280"
        className="absolute inset-[4%] h-[92%] w-[92%] rounded-full object-cover object-[50%_12%] " // grayscale
      />
    </div>
  );
}

export default Portrait;
