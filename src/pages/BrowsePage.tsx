import { useState, useEffect } from 'react';
import { CategoryList } from '../components/browse/CategoryList';
import { SingerGrid } from '../components/browse/SingerGrid';
import { SongCard } from '../components/common/SongCard';
import { useLanguage } from '../hooks/useLanguage';
import { songService } from '../services/songService';
import { Music, TrendingUp, History, Sparkles, Star, UserRound, Inbox } from 'lucide-react';
import type { Song } from '../types/song';
import type { Singer } from '../types/singer';

export function BrowsePage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'popular' | 'nostalgic' | 'ai'>('all');
  const [selectedSinger, setSelectedSinger] = useState<Singer | null>(null);
  const [displayedSongs, setDisplayedSongs] = useState<Song[]>([]);
  const { t } = useLanguage();

  // Fetch initial playlists
  useEffect(() => {
    async function loadBrowseSongs() {
      let filtered: Song[] = [];
      if (activeCategory === 'popular') {
        filtered = await songService.getPopular();
      } else if (activeCategory === 'nostalgic') {
        filtered = await songService.getNostalgic();
      } else if (activeCategory === 'ai') {
        // CURATE AI song choices randomly from mock catalog
        const all = await songService.getPopular();
        filtered = [all[1], all[4], all[5]]; // Honey, Green Island, Fighter
      } else {
        filtered = await songService.getPopular();
      }

      // Filter by singer if selected
      if (selectedSinger) {
        filtered = filtered.filter(song => song.artist === selectedSinger.name);
      }

      setDisplayedSongs(filtered);
    }
    loadBrowseSongs();
  }, [activeCategory, selectedSinger]);

  const handleSelectCategory = (category: 'all' | 'popular' | 'nostalgic' | 'ai') => {
    // Keep singer filter active when changing category
    setActiveCategory(category);
  };

  const handleSelectSinger = (singer: Singer | null) => {
    setSelectedSinger(singer);
    // Keep current category active when selecting a singer
  };

  const handleClearFilters = () => {
    setSelectedSinger(null);
    setActiveCategory('all');
  };

  return (
    <div id="browse-page-viewport" className="w-full flex flex-col gap-6 pb-4 animate-fade-in overflow-hidden">
      {/* 1. Page Header Title */}
      <h2 id="browse-page-title" className="text-[22px] sm:text-2.5xl font-black text-ink tracking-wide px-1 flex items-center gap-2 select-none">
        <Music className="w-7 h-7 text-primary stroke-[2.5] shrink-0" />
        <span>{t('browse.title')}</span>
      </h2>

      {/* 2. Horizontal Category Panels */}
      <CategoryList
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* 3. Three Column Singers grid */}
      <SingerGrid
        selectedSingerId={selectedSinger?.id || null}
        onSelectSinger={handleSelectSinger}
      />

      {/* 4. Active filter chips */}
      {(selectedSinger || activeCategory !== 'all') && (
        <div className="flex items-center gap-2 flex-wrap px-1 -mt-2">
          <span className="text-xs font-bold text-ink-secondary">{t('browse.filter.active') || '篩選中：'}</span>
          {activeCategory !== 'all' && (
            <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-black px-2.5 py-1 rounded-full border border-primary/20">
              {activeCategory === 'popular' ? t('browse.cat.popular') : activeCategory === 'nostalgic' ? t('browse.cat.nostalgic') : t('browse.cat.ai')}
              <button onClick={() => setActiveCategory('all')} className="ml-1 hover:text-primary/60 cursor-pointer leading-none">✕</button>
            </span>
          )}
          {selectedSinger && (
            <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-700 text-xs font-black px-2.5 py-1 rounded-full border border-orange-200">
              {selectedSinger.name}
              <button onClick={() => setSelectedSinger(null)} className="ml-1 hover:text-orange-400 cursor-pointer leading-none">✕</button>
            </span>
          )}
          {selectedSinger && activeCategory !== 'all' && (
            <button onClick={handleClearFilters} className="text-xs font-bold text-ink-secondary underline cursor-pointer hover:text-ink">
              {t('browse.songs.reset.all')}
            </button>
          )}
        </div>
      )}

      {/* 5. Displayed song list matching selections */}
      <div id="filtered-songs-section" className="flex flex-col gap-4 mt-2">
        <div id="filtered-title-strip" className="flex items-center justify-between px-1 flex-wrap gap-2">
          <h3 className="text-[17px] sm:text-[19px] font-black text-ink flex items-center gap-2 min-w-0">
            {selectedSinger ? (
              <>
                <UserRound className="w-5 h-5 text-primary shrink-0" />
                <span className="truncate">{selectedSinger.name}{t('browse.songs.singer')}</span>
              </>
            ) : activeCategory === 'popular' ? (
              <>
                <TrendingUp className="w-5 h-5 text-primary shrink-0" />
                <span className="truncate">{t('browse.songs.popular')}</span>
              </>
            ) : activeCategory === 'nostalgic' ? (
              <>
                <History className="w-5 h-5 text-[#E0AC16] shrink-0" />
                <span className="truncate">{t('browse.songs.nostalgic')}</span>
              </>
            ) : activeCategory === 'ai' ? (
              <>
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <span className="truncate">{t('browse.songs.ai')}</span>
              </>
            ) : (
              <>
                <Star className="w-5 h-5 text-primary" />
                <span className="truncate">{t('browse.songs.all')}</span>
              </>
            )}
          </h3>
          <span className="text-xs sm:text-sm font-bold text-ink-secondary bg-warm-border/40 px-2 py-0.5 rounded-md shrink-0">
            {t('browse.songs.total')} {displayedSongs.length} {t('browse.songs.total.unit')}
          </span>
        </div>

        {displayedSongs.length === 0 ? (
          <div className="text-center py-10 bg-white border border-warm-border/50 rounded-[2rem] p-5 flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-ink-secondary">
              <Inbox className="w-6 h-6 stroke-[2]" />
            </div>
            <p className="text-base font-black text-ink px-2 leading-relaxed">
              {t('browse.songs.empty', { singer: selectedSinger?.name || '' })}
            </p>
            <button
              onClick={() => { setSelectedSinger(null); setActiveCategory('all'); }}
              className="text-primary font-bold text-base mt-1 hover:underline cursor-pointer"
            >
              {t('browse.songs.reset')}
            </button>
          </div>
        ) : (
          <div id="browse-rendered-songcards" className="flex flex-col gap-3.5">
            {displayedSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BrowsePage;
