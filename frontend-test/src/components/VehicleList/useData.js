import { useState, useEffect } from 'react';
import getData from '../../api';

const ERROR_MESSAGE = 'Sorry, we could not load the vehicles. Please try again later.';

export default function useData() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    getData()
      .then((data) => {
        if (isMounted) setVehicles(data);
      })
      .catch(() => {
        if (isMounted) setError(ERROR_MESSAGE);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return [
    loading,
    error,
    vehicles,
  ];
}
