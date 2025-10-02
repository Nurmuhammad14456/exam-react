import axios from "axios";
import { useEffect, useState } from "react";

export const useAxios = ({ url, params }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://dummyjson.com/${url}`, { params })
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [url, params]);

  return { data, loading, error };
};
