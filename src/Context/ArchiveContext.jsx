import { createContext, useContext, useEffect, useState } from 'react';
import { seedSermons } from '../data/seedSermons';

const ArchiveContext = createContext(null);
const STORAGE_KEY = 'sermon_archive_mvp_v1';

export function ArchiveProvider({ children }) {
  const [sermons, setSermons] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : seedSermons;
  });

  const [nowPlaying, setNowPlaying] = useState(null);
  

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sermons));
  }, [sermons]);

  const addSermon = (newSermon) => {
    const entry = {
      ...newSermon,
      id: `sermon-${Date.now()}`,
    };
    setSermons((prev) => [entry, ...prev]);
  };

  const deleteSermon = (id) => {
    setSermons((prev) => prev.filter((item) => item.id !== id));
    if (nowPlaying?.id === id) setNowPlaying(null);
  };

  return (
    <ArchiveContext.Provider
      value={{
        sermons,
        addSermon,
        deleteSermon,
        nowPlaying,
        setNowPlaying,
      }}
    >
      {children}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error('useArchive must be used inside ArchiveProvider');
  return ctx;
}