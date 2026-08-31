import { useBoard } from "../context/BoardContext";
import { useTheme } from "../context/ThemeContext";

export default function Sidebar() {
  const { boards, activeBoardId, setActiveBoardId } = useBoard();
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">T</span>
        <span className="brand-name">Tracker</span>
      </div>

      <nav className="board-nav">
        <p className="board-nav-label">Boards</p>
        <ul>
          {boards.map((board) => (
            <li key={board.id}>
              <button
                className={`board-link ${
                  board.id === activeBoardId ? "is-active" : ""
                }`}
                onClick={() => setActiveBoardId(board.id)}
              >
                {board.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "Switch to dark" : "Switch to light"}
      </button>
    </aside>
  );
}
