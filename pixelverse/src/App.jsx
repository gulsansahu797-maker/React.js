
import { useState } from "react";
import "./App.css";

const games = [
  {
    id: 1,
    name: "Dark Horizon",
    category: "Action",
    emoji: "🌌",
    rating: "9.8",
    color: "purple"
  },
  {
    id: 2,
    name: "Space Legends",
    category: "Adventure",
    emoji: "🚀",
    rating: "9.5",
    color: "blue"
  },
  {
    id: 3,
    name: "Street Racer",
    category: "Racing",
    emoji: "🏎️",
    rating: "9.7",
    color: "orange"
  },
  {
    id: 4,
    name: "Shadow Fighter",
    category: "Action",
    emoji: "🥷",
    rating: "9.6",
    color: "pink"
  },
  {
    id: 5,
    name: "Pixel Kingdom",
    category: "Adventure",
    emoji: "👾",
    rating: "9.4",
    color: "green"
  },
  {
    id: 6,
    name: "Turbo Speed",
    category: "Racing",
    emoji: "🏁",
    rating: "9.9",
    color: "red"
},
{
  id: 4,
  name: "Cyber Ninja",
  category: "Action",
  emoji: "🥷",
  rating: "9.7",
  color: "purple"
},
{
  id: 5,
  name: "Dragon Quest",
  category: "Adventure",
  emoji: "🐉",
  rating: "9.8",
  color: "blue"
},
{
  id: 6,
  name: "Neon Racer",
  category: "Racing",
  emoji: "🏎️",
  rating: "9.6",
  color: "red"
},
{
  id: 7,
  name: "Galaxy Warriors",
  category: "Action",
  emoji: "🚀",
  rating: "9.9",
  color: "purple"
}
]

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || game.category === category;

    return matchesSearch && matchesCategory;
  });

  function handleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          PIXEL<span>VERSE</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#games">Games</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-wishlist">
          ♡ {favorites.length}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="tag">✦ WELCOME TO THE FUTURE</p>

          <h1>
            BEYOND
            <br />
            <span>THE GAME.</span>
          </h1>

          <p className="hero-description">
            Discover incredible gaming worlds.
            Experience new adventures and
            explore your imagination.
          </p>

          <a href="#games" className="hero-btn">
            EXPLORE GAMES ↗
          </a>

          <div className="hero-info">
            <div>
              <h3>06+</h3>
              <p>Games</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Gaming World</p>
            </div>

            <div>
              <h3>∞</h3>
              <p>Adventure</p>
            </div>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="outer-ring"></div>
          <div className="inner-ring"></div>
          <div className="main-orb">👾</div>
          <span className="orb-label">PIXELVERSE</span>
        </div>

      </section>

      {/* GAMES SECTION */}
      <section className="games-section" id="games">

        <div className="section-title">
          <div>
            <p className="tag">✦ CHOOSE YOUR WORLD</p>
            <h2>Discover Games</h2>
          </div>

          <p className="total">
            {filteredGames.length} Games Found
          </p>
        </div>

        {/* SEARCH */}
        <input
          className="search-box"
          type="text"
          placeholder="Search your favorite game..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FILTERS */}
        <div className="filters">
          {["All", "Action", "Adventure", "Racing"].map(
            (item) => (
              <button
                key={item}
                className={
                  category === item ? "active" : ""
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            )
          )}
        </div>

        {/* GAME CARDS */}
        <div className="game-grid">

          {filteredGames.length > 0 ? (
            filteredGames.map((game) => (

              <div className="game-card" key={game.id}>

                <div className={`game-art ${game.color}`}>
                  <span>{game.emoji}</span>

                  <button
                    className="favorite"
                    onClick={() => handleFavorite(game.id)}
                  >
                    {favorites.includes(game.id) ? "♥" : "♡"}
                  </button>

                  <p>{game.category}</p>
                </div>

                <div className="game-details">
                  <h3>{game.name}</h3>

                  <div className="game-bottom">
                    <span>⭐ {game.rating}</span>

                    <button
                      onClick={() => setSelectedGame(game)}
                    >
                      DETAILS ↗
                    </button>
                  </div>
                </div>

              </div>

            ))
          ) : (
            <p className="empty">
              No games found!
            </p>
          )}

        </div>
      </section>

      {/* GAME DETAILS */}
      {selectedGame && (
        <div
          className="modal-bg"
          onClick={() => setSelectedGame(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setSelectedGame(null)}
            >
              ×
            </button>

            <div className={`modal-icon ${selectedGame.color}`}>
              {selectedGame.emoji}
            </div>

            <p className="tag">GAME INFORMATION</p>

            <h2>{selectedGame.name}</h2>

            <p>Category: {selectedGame.category}</p>
            <p>Rating: ⭐ {selectedGame.rating}</p>

            <p className="modal-description">
              Welcome to {selectedGame.name}.
              Discover your next gaming adventure!
            </p>

            <button
              className="hero-btn"
              onClick={() => setSelectedGame(null)}
            >
              CLOSE
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer id="about">
        <h2>PIXEL<span>VERSE</span></h2>
        <p>YOUR WORLD. YOUR ADVENTURE.</p>
        <p>© 2027 PIXELVERSE Gaming.</p>
      </footer>

    </div>
  );
}

export default App;
