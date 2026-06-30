import { useState, useEffect } from "react";
import { fetchNotifications } from "../apis/notifications";

export function useNotifications(filter = "All", page = 1) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pageSize = 10;

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true);

        const data = await fetchNotifications();

        let list = data.notifications || [];

        
        const priority = {
          Placement: 1,
          Result: 2,
          Event: 3,
        };

        list.sort((a, b) => {
          if (priority[a.Type] !== priority[b.Type]) {
            return priority[a.Type] - priority[b.Type];
          }

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        if (filter !== "All") {
          list = list.filter((item) => item.Type === filter);
        }

        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        setNotifications(list.slice(start, end));
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, [filter, page]);

  const totalPages = Math.ceil(notifications.length / pageSize) || 1;

  return {
    notifications,
    totalPages,
    loading,
    error,
  };
}