// src/components/Statistics.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../UI/Loader";

function Statistics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [priorityClosed, statusCounts, totalCount] = await Promise.all([
          axios.get("http://localhost:8000/stats/priority-closed"),
          axios.get("http://localhost:8000/stats/status-counts"),
          axios.get("http://localhost:8000/stats/total-count"),
        ]);
        setStats({
          priorityClosed: priorityClosed.data,
          statusCounts: statusCounts.data,
          total: totalCount.data.total,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader />;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Статистика заявок</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded">
          <h3 className="text-sm font-medium text-blue-800">
            Закрыто по приоритетам
          </h3>
          <ul>
            <li>Низкий: {stats.priorityClosed.low || 0}</li>
            <li>Средний: {stats.priorityClosed.normal || 0}</li>
            <li>Высокий: {stats.priorityClosed.high || 0}</li>
          </ul>
        </div>
        <div className="p-4 bg-green-50 rounded">
          <h3 className="text-sm font-medium text-green-800">Статусы</h3>
          <ul>
            <li>Новые: {stats.statusCounts.new || 0}</li>
            <li>В работе: {stats.statusCounts.in_progress || 0}</li>
            <li>Завершены: {stats.statusCounts.done || 0}</li>
          </ul>
        </div>
        <div className="p-4 bg-yellow-50 rounded">
          <h3 className="text-sm font-medium text-yellow-800">Всего заявок</h3>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
