// players.js
// Array of player objects, exported for use in PlayersList.js
// Images use ui-avatars.com, which generates a reliable placeholder
// avatar from the player's initials (no hotlink/CORS issues).

const players = [
  {
    id: 1,
    name: "Lionel Messi",
    position: "Forward",
    team: "Inter Miami",
    number: 10,
    image: "https://ui-avatars.com/api/?name=Lionel+Messi&background=4a90e2&color=fff&size=150",
  },
  {
    id: 2,
    name: "Kevin De Bruyne",
    position: "Midfielder",
    team: "Manchester City",
    number: 17,
    image: "https://ui-avatars.com/api/?name=Kevin+De+Bruyne&background=4a90e2&color=fff&size=150",
  },
  {
    id: 3,
    name: "Virgil van Dijk",
    position: "Defender",
    // team intentionally omitted to demonstrate the default value in action
    number: 4,
    image: "https://ui-avatars.com/api/?name=Virgil+van+Dijk&background=4a90e2&color=fff&size=150",
  },
];

export default players;
