import { RouterProvider } from 'react-router-dom';
import { ToastProvider } from './hooks/useToast';
import { LanguageProvider } from './hooks/useLanguage';
import { PlayerProvider } from './contexts/PlayerContext';
import { router } from './router';

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <PlayerProvider>
          <RouterProvider router={router} />
        </PlayerProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
