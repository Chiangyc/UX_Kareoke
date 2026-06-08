import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, RefreshCw, AudioLines, Lightbulb, Mic, Star } from 'lucide-react';
import { SongCard } from '../components/common/SongCard';
import { songService } from '../services/songService';
import { useLanguage } from '../hooks/useLanguage';
import { LanguageButton } from '../components/common/LanguageButton';
import type { Song } from '../types/song';

const MOCK_FALLBACK_SEARCH: Song[] = [
  {
    id: '1',
    title: '月亮代表我的心',
    artist: '鄧麗君',
    year: 1977,
    cover: '🌙',
    coverGradient: 'from-blue-600 to-blue-400',
    duration: 220,
    category: 'nostalgic',
    similarity: 96,
  },
  {
    id: '2',
    title: '月亮灣',
    artist: '費玉清',
    year: 1981,
    cover: '🌛',
    coverGradient: 'from-emerald-600 to-emerald-400',
    duration: 200,
    category: 'nostalgic',
    similarity: 78,
  },
  {
    id: '8',
    title: '明月千里寄相思',
    artist: '吳鶯音',
    year: 1947,
    cover: '🌕',
    coverGradient: 'from-amber-500 to-amber-300',
    duration: 180,
    category: 'nostalgic',
    similarity: 65,
  }
];

export function SearchResultsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '月亮代表我的心';
  const { t, language } = useLanguage();
  
  const [results, setResults] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      setLoading(true);
      
      // Simulate network request for senior-oriented API structure
      setTimeout(async () => {
        try {
          if (query.includes('月亮') || query === '鄧麗君' || query === '月亮代表我的心') {
            setResults(MOCK_FALLBACK_SEARCH);
          } else {
            const apiResults = await songService.search(query);
            setResults(apiResults);
          }
        } catch (err) {
          console.error(err);
          setResults(MOCK_FALLBACK_SEARCH);
        } finally {
          setLoading(false);
        }
      }, 800);
    }
    fetchResults();
  }, [query]);

  return (
    <div
      id="search-results-viewport"
      className="w-full max-w-[430px] min-h-screen bg-warm-bg flex flex-col p-5 pb-8 mx-auto shadow-2xl relative border-x border-warm-border/60 animate-fade-in"
    >
      {/* 1. Page Header */}
      <header id="sresults-header" className="flex items-center justify-between py-2 select-none">
        <div className="flex items-center gap-2">
          <button
            id="btn-back-sresults"
            onClick={() => navigate('/voice-search')}
            className="flex items-center gap-1 px-3 h-13 min-h-[52px] bg-white border border-warm-border hover:bg-orange-50 text-ink font-bold text-lg rounded-xl transition-colors cursor-pointer shadow-sm active:scale-95"
          >
            <ChevronLeft className="w-5.5 h-5.5 stroke-[2.5]" />
            <span>{language === 'zh' ? '重新找歌' : 'Retry'}</span>
          </button>
          <span className="text-lg sm:text-xl font-black text-ink">{language === 'zh' ? '搜尋結果' : 'Results'}</span>
        </div>
        <LanguageButton />
      </header>

      {/* 2. Audio query indicator Badge */}
      <div id="query-pill-wrapper" className="my-5">
        <div className="bg-primary/10 border-2 border-primary/25 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center shadow-sm shrink-0">
            <AudioLines className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-ink-secondary leading-none mb-1 pr-1 truncate">{t('results.query.label')}</span>
            <span className="text-lg sm:text-xl font-black text-primary leading-tight flex items-center gap-1 min-w-0">
              <Mic className="w-5 h-5 text-primary shrink-0" />
              <span className="truncate">「{query}」</span>
            </span>
          </div>
        </div>
      </div>

      {/* 3. Result Song Cards List */}
      <h3 id="recommendations-heading" className="text-[15px] sm:text-lg font-black text-ink mb-4 px-1 flex items-start sm:items-center gap-1.5 leading-snug">
        <Star className="w-5 h-5 text-amber-500 fill-amber-500 stroke-[2.5] shrink-0 sm:mt-0 mt-0.5" />
        <span>{t('results.ref.title')}</span>
      </h3>

      <main className="flex-1 flex flex-col gap-4">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-20 gap-4 text-center">
            <RefreshCw className="w-10 h-10 animate-spin text-primary" />
            <span className="text-lg font-bold text-ink-secondary leading-normal px-2">
              {language === 'zh' ? '樂聲 KTV 正在熱切比對歌譜中...' : 'Comparing pitch and notes database...'}
            </span>
          </div>
        ) : results.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white rounded-3xl border border-warm-border py-14">
            <h4 className="text-lg sm:text-xl font-black text-ink mb-2">{t('results.empty.title')}</h4>
            <p className="text-sm text-ink-secondary mb-6 font-bold leading-normal">
              {t('results.empty.desc')}
            </p>
            <button
              id="btn-retry-vsearch-empty"
              onClick={() => navigate('/voice-search')}
              className="px-6 py-3 bg-primary text-white text-lg font-bold rounded-xl cursor-pointer flex items-center justify-center gap-2 mx-auto shadow"
            >
              <Mic className="w-5 h-5 animate-pulse" />
              <span>{t('results.empty.retry')}</span>
            </button>
          </div>
        ) : (
          <div id="sresults-list" className="flex flex-col gap-4">
            {results.map((song) => (
              <SongCard key={song.id} song={song} showSimilarity={true} />
            ))}
          </div>
        )}
      </main>

      {/* Helper senior tips */}
      <footer className="text-center mt-6 p-4 bg-orange-50 border border-primary/10 rounded-2xl select-none">
        <p className="text-sm text-primary-dark font-black leading-snug flex items-start gap-2 text-left">
          <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <span>{t('results.footer.tip')}</span>
        </p>
      </footer>
    </div>
  );
}

export default SearchResultsPage;
