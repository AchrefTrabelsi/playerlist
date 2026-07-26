// PlayersList.js
import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "10px",
        padding: "20px",
      }}
    >
      {players.map((player) => (
        // The spread operator (...player) unpacks each player object's
        // fields (name, position, team, number, image) into individual
        // props for the Player component. `key` is passed separately
        // since it's a special React prop and isn't received by Player.
        <Player key={player.id} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
