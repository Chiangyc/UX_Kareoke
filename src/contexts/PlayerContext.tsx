import { createContext, useContext, useState, ReactNode } from 'react';

interface PlayerSnapshot {
  songId: string;
  progress: number;
  currentLine: number;
  isPlaying: boolean;
}

interface PlayerContextType {
  snapshot: PlayerSnapshot | null;
  saveSnapshot: (snap: PlayerSnapshot) => void;
  clearSnapshot: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<PlayerSnapshot | null>(null);

  const saveSnapshot = (snap: PlayerSnapshot) => setSnapshot(snap);
  const clearSnapshot = () => setSnapshot(null);

  return (
    <PlayerContext.Provider value={{ snapshot, saveSnapshot, clearSnapshot }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayerContext() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayerContext must be used within PlayerProvider');
  return ctx;
}
