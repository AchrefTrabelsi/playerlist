// Player.js
// Displays a single player's info. Props are destructured directly in the
// function signature, WITH default values set inline (ES6 default
// parameters) — this is the modern replacement for Player.defaultProps,
// which React 19 no longer supports for function components.

function Player({
  name = "Unknown Player",
  position = "N/A",
  team = "Free Agent",
  number = "--",
  image = "https://ui-avatars.com/api/?name=Unknown&background=cccccc&size=150",
}) {
  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "12px",
        padding: "16px",
        width: "220px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        backgroundColor: "#ffffff",
        margin: "10px",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100px",
          height: "100px",
          objectFit: "cover",
          borderRadius: "50%",
          border: "3px solid #4a90e2",
          marginBottom: "10px",
        }}
      />
      <h3 style={{ margin: "8px 0 4px", fontSize: "1.1rem" }}>{name}</h3>
      <p style={{ margin: "2px 0", color: "#555" }}>
        <strong>Position:</strong> {position}
      </p>
      <p style={{ margin: "2px 0", color: "#555" }}>
        <strong>Team:</strong> {team}
      </p>
      <p
        style={{
          margin: "6px 0 0",
          fontWeight: "bold",
          color: "#4a90e2",
          fontSize: "1.2rem",
        }}
      >
        #{number}
      </p>
    </div>
  );
}

export default Player;
