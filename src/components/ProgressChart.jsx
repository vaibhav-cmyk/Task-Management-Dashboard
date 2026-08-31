import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ProgressChart({ tasks }) {
  const done = tasks.filter((t) => t.status === "done").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const todo = tasks.filter((t) => t.status === "todo").length;
  const total = tasks.length || 1;
  const percentDone = Math.round((done / total) * 100);

  const data = {
    labels: ["Done", "In progress", "To do"],
    datasets: [
      {
        data: [done, inProgress, todo],
        backgroundColor: ["#2FA86B", "#3452FF", "#D7DBE3"],
        borderWidth: 0,
        cutout: "72%",
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="progress-chart">
      <div className="progress-chart-canvas">
        <Doughnut data={data} options={options} />
        <div className="progress-chart-center">
          <strong>{percentDone}%</strong>
          <span>done</span>
        </div>
      </div>
      <ul className="progress-legend">
        <li>
          <span className="dot dot-done" /> Done ({done})
        </li>
        <li>
          <span className="dot dot-progress" /> In progress ({inProgress})
        </li>
        <li>
          <span className="dot dot-todo" /> To do ({todo})
        </li>
      </ul>
    </div>
  );
}
