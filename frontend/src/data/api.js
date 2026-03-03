import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Forest data endpoints
export const forestAPI = {
  getMetrics: () => api.get('/forest/metrics'),
  getDeforestationZones: () => api.get('/forest/deforestation'),
  getNDVIData: () => api.get('/forest/ndvi'),
};

// Weather data endpoints
export const weatherAPI = {
  getWeatherData: (lat, lng) => api.get(`/weather/${lat}/${lng}`),
};

// Google Earth Engine endpoints
export const geeAPI = {
  getSatelliteData: (region) => api.get(`/gee/satellite/${region}`),
  getAnomalies: () => api.get('/gee/anomalies'),
};

// Custom hook for data fetching
export const useForestData = () => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [metrics, zones, ndvi, anomalies] = await Promise.all([
          forestAPI.getMetrics(),
          forestAPI.getDeforestationZones(),
          forestAPI.getNDVIData(),
          geeAPI.getAnomalies(),
        ]);

        setData({
          metrics: metrics.data,
          deforestationZones: zones.data,
          ndviData: ndvi.data,
          anomalies: anomalies.data,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};

export default api;