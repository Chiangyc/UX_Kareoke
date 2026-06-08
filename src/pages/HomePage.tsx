import { useEffect, useState } from 'react';
import { VoiceCTA } from '../components/home/VoiceCTA';
import { QuickGrid } from '../components/home/QuickGrid';
import { SocialBanner } from '../components/home/SocialBanner';
import { RecentSongs } from '../components/home/RecentSongs';
import { Avatar } from '../components/common/Avatar';
import { useLanguage } from '../hooks/useLanguage';
import { MOCK_USER } from '../mock/user';

export function HomePage() {
  const { t } = useLanguage();
  const [greetingKey, setGreetingKey] = useState('home.morning');

  useEffect(() => {
    // Generate organic timezone greetings based on natural senior life curves
    const hours = new Date().getHours();
    if (hours >= 5 && hours < 11) {
      setGreetingKey('home.morning');
    } else if (hours >= 11 && hours < 14) {
      setGreetingKey('home.noon');
    } else if (hours >= 14 && hours < 18) {
      setGreetingKey('home.afternoon');
    } else {
      setGreetingKey('home.night');
    }
  }, []);

  return (
    <div id="home-view-container" className="flex flex-col gap-6 w-full animate-fade-in pb-4">
      {/* 1. Senior Greeting Header */}
      <header id="greeting-header" className="flex items-center justify-between bg-white px-5 py-4 rounded-[2rem] border border-warm-border/50 shadow-sm min-h-[72px]">
        <div className="flex flex-col flex-1 min-w-0 pr-2">
          <span className="text-xl font-black text-ink tracking-wide leading-snug">
            {t(greetingKey)} {t('avatar.maiduan')}
          </span>
          <span className="text-xs font-bold text-ink-secondary mt-0.5 leading-tight">
            {t('home.subtitle')}
          </span>
        </div>
        
        {/* Avatar */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Avatar name={MOCK_USER.displayName} size="md" />
        </div>
      </header>

      {/* 2. Full-scale voice control card (Primary Action - 1/3 layout) */}
      <VoiceCTA />

      {/* 3. Community Livestream box */}
      <SocialBanner />

      {/* 4. Directory Quick Links */}
      <QuickGrid />

      {/* 5. Historical / Recommended songs */}
      <RecentSongs />
    </div>
  );
}

export default HomePage;
