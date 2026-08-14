import React from 'react';
import { Bell, Sparkles } from 'lucide-react';

interface TopAppBarProps {
  onAvatarClick?: () => void;
  onNotificationsClick?: () => void;
  unreadCount?: number;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  onAvatarClick,
  onNotificationsClick,
  unreadCount = 2
}) => {
  return (
    <header className="flex justify-between items-center w-full px-4 md:px-6 py-3 sticky top-0 z-40 bg-[#f7f9fb]/90 backdrop-blur-md border-b border-[#e0e3e5]/60">
      <div 
        className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-transform active:scale-95"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <img
          alt="StoryLearn Logo"
          className="w-8 h-8 rounded-lg shadow-sm object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmeLRSBD7pqj0EXaXExu3z67e4X0AmBYqoLc5D3clya8hAIm7EB4aI2pPdIiX-IfPSUug1rqliDh8fmmc4tl0CRFCNy_-MeUYGUauYcmwCWzeZuoSuiWXeh2NbsYReBtksR418BjIJIbB92MUCNygZL1dvpKnNduLhVR91Te2MB029Ek-uSnbzi3y0DxWtGlKjYR_s2MV0kfx2teHnvTUkKQugwiZ826rXORN9Q_95qotvMxGw4pySaw"
        />
        <div className="flex flex-col">
          <span className="font-headline text-[22px] font-bold text-[#4648d4] leading-tight tracking-tight">
            StoryLearn
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onNotificationsClick}
          className="relative p-2 rounded-full text-[#464554] hover:bg-[#eceef0] hover:text-[#4648d4] transition-all active:scale-95"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#4648d4] rounded-full ring-2 ring-white animate-pulse" />
          )}
        </button>

        <div
          onClick={onAvatarClick}
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#6063ee] hover:opacity-90 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-sm relative"
          title="Profile & Streak"
        >
          <img
            className="w-full h-full object-cover"
            alt="User Avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKFQkvW_GaD2LzYjO7_F0i7UB3B6ytv-Ikt6KYSZGiupvPIKLLs_TEvP_AF9QXYAgZSaDUTqY6KV9WpWQEG8c_Vq2Tv7OR5O30TrDplNPQC4OtjaUjZkEXd1TTTlQ8267JxZTfWRIZhYS7gZJjHmovIWcJ_p9EpZbMWlaPEYjf7lP8S9YbwJqSO4H8vvrAV6KUKCcgosm9j5CL4DdXIwbny4TFuH0IZOgBSpHt1bFb89EDeYfR5_46sg"
          />
        </div>
      </div>
    </header>
  );
};
