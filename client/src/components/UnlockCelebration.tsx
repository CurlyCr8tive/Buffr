import { useAppData } from '@/lib/AppDataContext';
import { Sparkles, Paintbrush, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export function UnlockCelebration() {
  const { pendingUnlock, dismissUnlock } = useAppData();
  const [, setLocation] = useLocation();

  if (!pendingUnlock) return null;

  const isAvatar = pendingUnlock === 'avatar';

  const handleAction = () => {
    dismissUnlock();
    setLocation('/profile');
  };

  const handleLater = () => {
    dismissUnlock();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleLater} />

      <div className="relative w-full max-w-[340px] rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
        <div
          className="relative px-6 pt-8 pb-6"
          style={{
            background: isAvatar
              ? 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #c084fc 100%)'
              : 'linear-gradient(135deg, #f59e0b 0%, #ef4444 50%, #ec4899 100%)',
          }}
        >
          <button
            onClick={handleLater}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
            data-testid="button-dismiss-unlock"
          >
            <X size={16} color="white" />
          </button>

          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-white/20 flex items-center justify-center">
                {isAvatar ? (
                  <div className="w-16 h-16 rounded-2xl bg-white/30 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 1c1 2 2 4.5 2 8 0 5.5-4.78 11-10 11Z"/>
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                    </svg>
                  </div>
                ) : (
                  <Paintbrush size={40} color="white" />
                )}
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center shadow-lg">
                <Sparkles size={16} color="#92400e" />
              </div>
            </div>
          </div>

          <h2 className="text-white text-xl font-bold text-center leading-tight">
            {isAvatar ? "Dathy's Welcome Gift!" : "Your Space, Your Way!"}
          </h2>
          <p className="text-white/80 text-sm text-center mt-2 leading-relaxed">
            {isAvatar
              ? "You've been so consistent! As a thank you, Dathy is ready for a personal touch. Choose an outfit, hairstyle, and add flair to their Den!"
              : "Incredible work! You've shown amazing consistency with your finances. You've unlocked Full Edit Mode \u2014 customize your dashboard and truly make Buffr your own!"
            }
          </p>
        </div>

        <div className="bg-white px-6 py-5 space-y-3">
          <Button
            onClick={handleAction}
            className="w-full rounded-xl text-white font-semibold py-3"
            style={{
              background: isAvatar
                ? 'linear-gradient(90deg, #7c3aed 0%, #a855f7 100%)'
                : 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)',
            }}
            data-testid="button-unlock-action"
          >
            {isAvatar ? "Style Dathy Now!" : "Start Designing!"}
          </Button>
          <button
            onClick={handleLater}
            className="w-full text-sm text-gray-400 py-2"
            data-testid="button-unlock-later"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}
