// App.js — root component
import PlayersList from "./PlayersList";

function App() {
  return (
    <div style={{ backgroundColor: "#f5f7fa", minHeight: "100vh", paddingTop: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>Players Roster</h1>
      <PlayersList />
    </div>
  );
}

export default App;
