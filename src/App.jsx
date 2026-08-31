import { ThemeProvider } from "./context/ThemeContext";
import { BoardProvider } from "./context/BoardContext";
import Sidebar from "./components/Sidebar";
import Board from "./components/Board";

function App() {
  return (
    <ThemeProvider>
      <BoardProvider>
        <div className="app-shell">
          <Sidebar />
          <Board />
        </div>
      </BoardProvider>
    </ThemeProvider>
  );
}

export default App;
