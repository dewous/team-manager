import "./App.css";
import { useState, useEffect } from "react";
import PlayerForm from "./components/PlayerForm";
import PlayerList from "./components/PlayerList";
import Filter from "./components/Filter";

function App() {
  const mockPlayers = [
    { id: 1, name: "Волк", role: "assault" },
    { id: 2, name: "Сокол", role: "sniper" },
    { id: 3, name: "Медведь", role: "support" },
  ];

  const [players, setPlayers] = useState(() => {
    const saved = localStorage.getItem("players");
    if (saved === null) {
      localStorage.setItem("players", JSON.stringify(mockPlayers));
      return mockPlayers;
    }
    return JSON.parse(saved);
  });

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("players", JSON.stringify(players));
  }, [players]);

  const addPlayer = (player) => {
    setPlayers(prev => [...prev, { ...player, id: Date.now() }]);
  };

  const deletePlayer = (id) => {
    setPlayers(prev => prev.filter(player => player.id !== id));
  };

  const editPlayer = (id, updatedPlayer) => {
    setPlayers(prev => prev.map(p => (p.id === id ? { ...p, ...updatedPlayer } : p)));
  };

  const filteredPlayers = players
    .filter(p => filter === "all" || p.role === filter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h1>Менеджер страйкбольной команды</h1>
      <PlayerForm addPlayer={addPlayer} />
      <input
        type="text"
        className="search-input"
        placeholder="Поиск по позывному"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Filter filter={filter} setFilter={setFilter} />
      <PlayerList players={filteredPlayers} onDelete={deletePlayer} onEdit={editPlayer} />
      {filteredPlayers.length === 0 && <p>Игроков с таким позывным нет</p>}
    </div>
  );
}

export default App;