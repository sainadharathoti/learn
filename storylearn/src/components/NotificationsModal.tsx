import React from 'react';
import { Bell, Flame, Award, BookOpen, Check, X } from 'lucide-react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNotification?: (action: string) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  onSelectNotification
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 'n1',
      title: '🔥 7 Day Streak Maintained!',
      description: 'You completed your daily lesson. Keep the momentum going tomorrow!',
      time: '10 mins ago',
      unread: true,
      icon: Flame,
      color: 'text-amber-600 bg-amber-100'
    },
    {
      id: 'n2',
      title: '🏆 Badge Unlocked: Story Master',
      description: 'Congratulations! You reached 30 completed narrative chapters.',
      time: '2 hours ago',
      unread: true,
      icon: Award,
      color: 'text-indigo-600 bg-indigo-100'
    },
    {
      id: 'n3',
      title: '📖 Recommended Chapter Waiting',
      description: 'The Great Factory: OS Process States Chapter 3 is ready for you.',
      time: 'Yesterday',
      unread: false,
      icon: BookOpen,
      color: 'text-emerald-600 bg-emerald-100'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl flex flex-col gap-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#4648d4]" />
            <h3 className="font-headline text-[17px] font-bold text-[#191c1e]">
              Notifications
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-2.5 max-h-[60vh] overflow-y-auto">
          {notifications.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`p-3 rounded-2xl border flex gap-3 transition-colors ${
                  item.unread
                    ? 'bg-[#f7f9fb] border-[#e0e3e5]'
                    : 'bg-white border-transparent hover:bg-[#f7f9fb]'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-[13px] font-bold text-[#191c1e] leading-snug">
                      {item.title}
                    </h4>
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-[#4648d4] shrink-0 mt-1" />
                    )}
                  </div>
                  <p className="text-[12px] text-[#464554] mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                  <span className="text-[10px] text-[#767586] font-medium mt-1">
                    {item.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-[#eceef0] hover:bg-[#e0e3e5] text-[#191c1e] text-[13px] font-bold rounded-xl transition-colors"
        >
          Mark all as read
        </button>
      </div>
    </div>
  );
};
