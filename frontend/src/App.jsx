import React, { useState, useEffect } from 'react';
import { FiSettings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useFetch } from './hooks/useFetch';
import { usePost } from './hooks/usePost';

function App() {
  const [weatherData, setWeatherData] = useState({});
  const [ramUsage, setRamUsage] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  const { data, error, isLoading } = useFetch('/api/weather');
  const { post, postError, isPosting } = usePost('/api/reset');

  useEffect(() => {
    if (data) {
      setWeatherData(data);
    }
  }, [data]);

  useEffect(() => {
    const intervalId = setInterval(async () => {
      const response = await fetch('/api/ram-usage');
      const data = await response.json();
      setRamUsage(data.usage);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const handleReset = async () => {
    await post();
    navigate(0);
  };

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`h-screen ${isDarkMode ? 'dark' : ''}`}>
      <header className="bg-slate-900/80 py-4">
        <nav className="container mx-auto flex justify-between">
          <h1 className="text-2xl font-bold text-white">RAM Weather Optimizer</h1>
          <button
            className="bg-slate-700/80 hover:bg-slate-600/80 py-2 px-4 rounded-md"
            onClick={handleDarkModeToggle}
          >
            <FiSettings size={20} />
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </nav>
      </header>
      <main className="container mx-auto p-4">
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-2">Weather Data</h2>
          {isLoading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>Error: {error.message}</p>
          ) : (
            <ul>
              {Object.keys(weatherData).map((key) => (
                <li key={key}>
                  <strong>{key}</strong>: {weatherData[key]}
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-2">RAM Usage</h2>
          <p>
            Current RAM usage: <strong>{ramUsage}%</strong>
          </p>
          <progress
            className="w-full h-4 bg-slate-700/80"
            value={ramUsage}
            max="100"
          />
        </section>
        <section>
          <h2 className="text-xl font-bold mb-2">Reset Data</h2>
          <button
            className="bg-slate-700/80 hover:bg-slate-600/80 py-2 px-4 rounded-md"
            onClick={handleReset}
            disabled={isPosting}
          >
            Reset
          </button>
          {postError && <p>Error: {postError.message}</p>}
        </section>
      </main>
    </div>
  );
}

export default App;