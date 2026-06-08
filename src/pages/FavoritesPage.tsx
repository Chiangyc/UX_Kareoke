import React, { useState, useEffect, useRef } from 'react';
import { Search, Heart, Music, SearchCode, RotateCcw } from 'lucide-react';
import { SongCard } from '../components/common/SongCard';
import { useLanguage } from '../hooks/useLanguage';
import { useFavorites } from '../hooks/useFavorites';
import { MOCK_SONGS } from '../mock/songs';
import type { Song } from '../types/song';

interface UndoBanner {
  songId: string;
  songTitle: string;
}

export function FavoritesPage() {
  const { favorites, toggle: toggleFavorite } = useFavorites();
  const { t, language } = useLanguage();
  const [favoriteSongs, setFavoriteSongs] = useState<Song[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [undoBanner, setUndoBanner] = useState<UndoBanner | null>(null);
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const filtered = MOCK_SONGS.filter((s) => favorites.includes(s.id));
    setFavoriteSongs(filtered);
  }, [favorites]);

  // Clean up undo timer on unmount
  useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  const handleRemoveFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const targetSong = MOCK_SONGS.find((s) => s.id === id);
    // Remove immediately
    toggleFavorite(id);
    // Show undo banner
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    setUndoBanner({ songId: id, songTitle: targetSong?.title || '' });
    // Auto-dismiss undo option after 4 seconds
    undoTimerRef.current = setTimeout(() => {
      setUndoBanner(null);
    }, 4000);
  };

  const handleUndo = () => {
    if (!undoBanner) return;
    // Re-add by toggling again
    toggleFavorite(undoBanner.songId);
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    setUndoBanner(null);
  };

  // Filter based on the local collection query on the page
  const displayedSongs = favoriteSongs.filter((song) => {
    const q = searchQuery.toLowerCase();
    return (
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q)
    );
  });

  return (
    <div id="favorites-page-viewport" className="w-full flex flex-col gap-6 pb-4 animate-fade-in overflow-hidden">
      {/* 1. Page Title Header */}
      <h2 id="favorites-title" className="text-[22px] sm:text-2.5xl font-black text-ink tracking-wide px-1 flex items-center gap-2 select-none">
        <Heart className="w-7 h-7 text-red-500 fill-red-500 stroke-[2.5] shrink-0" />
        <span>{language === 'zh' ? '我的收藏' : 'My Favorites'}</span>
      </h2>

      {/* Undo removal banner */}
      {undoBanner && (
        <div className="flex items-center justify-between bg-slate-800 text-white px-4 py-3 rounded-2xl shadow-lg animate-fade-in gap-3">
          <p className="text-sm font-bold leading-snug flex-1">
            {language === 'zh'
              ? `已移除《${undoBanner.songTitle}》`
              : `Removed "${undoBanner.songTitle}"`}
          </p>
          <button
            onClick={handleUndo}
            className="flex items-center gap-1.5 bg-primary text-white text-sm font-black px-3 py-1.5 rounded-xl shrink-0 active:scale-95 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {language === 'zh' ? '復原' : 'Undo'}
          </button>
        </div>
      )}

      {/* 2. Embedded Search box (With #EEF3F7 Background) */}
      <div id="collection-search-wrap" className="w-full relative">
        <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-ink-secondary w-5.5 h-5.5" />
        <input
          id="fav-search-input"
          type="text"
          placeholder={t('fav.search.placeholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full min-h-[52px] bg-[#EEF3F7] placeholder-ink-secondary/75 text-base sm:text-lg font-bold pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 border-none transition-all leading-normal"
          aria-label={t('fav.search.aria')}
        />
      </div>

      {/* 3. Favorite lists */}
      <main className="flex flex-col gap-3.5 flex-1 w-full">
        {favoriteSongs.length === 0 ? (
          /* Empty collector state */
          <div className="text-center py-16 bg-white border border-warm-border/60 rounded-3xl flex flex-col items-center gap-4.5 p-6 animate-fade-in">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-primary border border-orange-200 shadow-sm">
              <Heart className="w-8 h-8 stroke-[2]" />
            </div>
            <div>
              <h3 className="text-xl font-black text-ink mb-1.5 leading-snug">
                {t('fav.empty.title')}
              </h3>
              <p className="text-sm font-bold text-ink-secondary leading-normal">
                {t('fav.empty.desc')}
              </p>
            </div>
            <div className="text-[17px] font-black text-primary mt-1 select-none flex items-center gap-1.5 leading-snug">
              <Music className="w-4.5 h-4.5 text-primary stroke-[2.5]" />
              <span>{t('fav.empty.continue')}</span>
            </div>
          </div>
        ) : displayedSongs.length === 0 ? (
          /* Query didn't match anything locally */
          <div className="text-center py-12 bg-white border border-warm-border/60 rounded-3xl p-5 flex flex-col items-center justify-center gap-3 animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-ink-secondary">
              <SearchCode className="w-6 h-6 stroke-[2]" />
            </div>
            <p className="text-base font-bold text-ink-secondary leading-normal">
              {t('fav.search.empty')} "{searchQuery}"
            </p>
          </div>
        ) : (
          /* Render list elements */
          <div id="favorites-list" className="flex flex-col gap-3.5">
            {displayedSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                onRemove={handleRemoveFavorite}
              />
            ))}
          </div>
        )}
      </main>

      {/* Additional elder instructions */}
      {favoriteSongs.length > 0 && (
        <p className="text-center text-[15px] text-primary font-black mt-2 select-none flex justify-center items-center gap-1.5">
          <Music className="w-4 h-4 text-primary stroke-[2.5]" />
          <span>{t('fav.empty.continue')}</span>
        </p>
      )}
    </div>
  );
}

export default FavoritesPage;
