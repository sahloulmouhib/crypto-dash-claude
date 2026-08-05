import { useState, useEffect } from 'react';
const API_URL = import.meta.env.VITE_COINS_API_URL;

export const useCoins = ({ limit, ids }) => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // `ids` is a new array identity on every render, so the effect depends on a
  // serialized copy of it instead.
  const favoritesMode = Array.isArray(ids);
  const idsParam = ids?.length ? ids.join(',') : null;

  useEffect(() => {
    // Nothing starred means nothing to ask for: skip the round trip and the
    // spinner flash it would cause.
    if (favoritesMode && !idsParam) {
      setCoins([]);
      setError(null);
      setLoading(false);
      return;
    }

    let ignore = false;

    const fetchCoins = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = idsParam
          ? `${API_URL}&ids=${idsParam}&sparkline=false`
          : `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`;

        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch data');
        const data = await res.json();
        if (!ignore) setCoins(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchCoins();

    return () => {
      ignore = true;
    };
  }, [limit, idsParam, favoritesMode]);

  return { coins, loading, error };
};
