import { useEffect, useState } from 'react';
import { eventConfig } from './data/eventConfig';
import { parseInviteFromLocation } from './utils/inviteLink';
import AdminPage from './components/AdminPage';
import AmbientMusicButton from './components/AmbientMusicButton';
import BokehBackground from './components/BokehBackground';
import EnvelopeStage from './components/EnvelopeStage';

function isAdminPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === '/admin' || normalized === '/quan-ly';
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [initial] = useState(() => parseInviteFromLocation(window.location));
  const [isOpen, setIsOpen] = useState(false);

  const isAdminRoute = isAdminPath(pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = isAdminRoute
      ? `Quản Lý & Tạo Link — ${eventConfig.eventTitle}`
      : `${eventConfig.eventTitle} — Thư Mời Tất Niên 2027`;
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return (
      <AdminPage
        onNavigateHome={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
        }}
      />
    );
  }

  return (
    <div className="relative flex min-h-screen min-h-dvh w-full flex-col overflow-x-hidden bg-gradient-to-br from-[#FDF5EC] via-[#EAF5FA] to-[#CBE8EE] transition-colors duration-700">
      {/* Ambient Lighting bằng radial-gradient thuần (không blur SVG/CSS nặng GPU trên phone) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{
          background:
            'radial-gradient(48% 42% at 6% 4%, rgba(248,223,200,0.52) 0%, transparent 70%), radial-gradient(50% 45% at 96% 24%, rgba(139,196,232,0.36) 0%, transparent 72%), radial-gradient(48% 42% at 28% 96%, rgba(107,196,184,0.3) 0%, transparent 72%), radial-gradient(42% 36% at 88% 92%, rgba(245,224,200,0.44) 0%, transparent 70%)',
        }}
      />

      <BokehBackground />

      {/* Top Utility Bar (dùng nền sáng sạch nhẹ GPU, không backdrop-blur gây giật header phone) */}
      <header className="relative z-30 mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-2 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#16324A] shadow-xs ring-1 ring-[#D9C08C]/55">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2F94C9]" />
          <span>Govita YEP 2026</span>
        </div>

        <AmbientMusicButton />
      </header>

      {/* Main Centered Invitation Stage */}
      <main className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-3 pb-3 pt-2 sm:px-6 sm:pb-5">
        <EnvelopeStage
          isOpen={isOpen}
          onOpen={() => setIsOpen(true)}
          onClose={() => setIsOpen(false)}
          recipient={initial.recipient}
        />
      </main>
    </div>
  );
}
