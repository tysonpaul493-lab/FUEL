import { useState, useEffect } from 'react';

// Simple in-memory cache to avoid fetching multiple times per session
let cachedPrice = null;
let isFetching = false;
let fetchPromise = null;

export function useFuelPrice(defaultPrice = 102.50) {
  const [price, setPrice] = useState(cachedPrice || defaultPrice);
  const [loading, setLoading] = useState(!cachedPrice);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedPrice) {
      setPrice(cachedPrice);
      setLoading(false);
      return;
    }

    if (!isFetching) {
      isFetching = true;
      fetchPromise = fetch('/api/fuel-price')
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch price');
          return res.json();
        })
        .then(data => {
          if (data.price) {
            cachedPrice = data.price;
            setPrice(data.price);
          }
        })
        .catch(err => {
          console.error('Error fetching fuel price:', err);
          setError(err.message);
        })
        .finally(() => {
          isFetching = false;
          setLoading(false);
        });
    } else if (fetchPromise) {
      // If already fetching, wait for it to finish and then update state
      fetchPromise.then(() => {
        if (cachedPrice) {
           setPrice(cachedPrice);
        }
        setLoading(false);
      });
    }
  }, [defaultPrice]);

  return { price, loading, error, setPrice };
}
