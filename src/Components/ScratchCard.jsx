import "bootstrap/dist/css/bootstrap.min.css";

function ScratchCard({ Date, Weather, Temp, Time,onViewMore }) {
  return (
    <div
      className="card shadow-lg mb-4 border-0"
      style={{
        width: "300px",
        borderRadius: "16px",
        overflow: "hidden",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      {/* Header */}
      <div
        className="text-white text-center py-2"
        style={{
          background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        }}
      >
        <h5 className="mb-0">{Date}</h5>
      </div>

      {/* Body */}
      <div className="card-body text-center">
        {Weather && <p className="fw-bold text-primary mb-1">{Weather}</p>}
        {Temp && <p className="text-muted mb-1">🌡 {Math.round(Temp - 273.15)}°C</p>}
        {Time && <p className="text-muted">🕒 {Time}</p>}
      </div>
      <button
        className="btn btn-sm btn-outline-primary mt-3"
        style={{ borderRadius: "20px", padding: "6px 16px" }}
        onClick={onViewMore} 
      >
        View More
      </button>
    </div>
  );
}

export default ScratchCard;

