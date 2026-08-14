import React, { useState } from 'react';
import { Search, ArrowRight, Clock, MoreVertical, Sparkles, Flame, Play, BookOpen, Layers } from 'lucide-react';
import { Story } from '../types';

interface HomeScreenProps {
  stories: Story[];
  onSelectStory: (story: Story, sceneIndex?: number) => void;
  onSearchSubmit: (topic: string) => void;
  onQuickTagClick: (tag: string) => void;
  onNavigateToCreate: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  stories,
  onSelectStory,
  onSearchSubmit,
  onQuickTagClick,
  onNavigateToCreate
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [showDropdownMenu, setShowDropdownMenu] = useState(false);

  const activeStory = stories.find(s => s.id === 'os-process-states') || stories[0];
  const quickTags = ['AI', 'Electricity', 'Economics', 'TCP/IP', 'Quantum'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearchSubmit(searchValue.trim());
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-24 max-w-2xl mx-auto px-4 pt-2">
      {/* Hero Section */}
      <section className="relative rounded-[1.5rem] overflow-hidden bg-[#f2f4f6] shadow-[0px_10px_30px_rgba(0,0,0,0.04)] border border-[#e0e3e5]/60 p-5 md:p-6 flex flex-col items-center text-center">
        <div className="w-full max-w-sm aspect-video mb-4 rounded-xl overflow-hidden relative shadow-inner bg-[#e6e8ea]">
          <img
            className="w-full h-full object-cover"
            alt="Student joyfully learning with floating holographic concepts"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU9xIhgMnCfqHSSsRMLDpL__ZHbI29WqkX4Ly3ER7tkEvUZKfCvG9EhfhDQ-ZYRSuNqWppSq7Qe14a-nWbeBJGo65tKpNWw5hGeuiKpgsEdkakHHKzIZ5BsScYTJcZfCuwfwIyWQ5W5r9j_UuClvw3tSKjjbBsBNbLCv8BS4P919hpuxTfRVzPwf_W196nkBzByfhimqfGuQfzsRYahCKhcF4l1oMDgHFfmV-0Ysi5deolwNqWxczJ9A"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f2f4f6]/80 via-transparent to-transparent" />
        </div>

        <h1 className="font-headline text-[24px] sm:text-[28px] font-bold text-[#191c1e] mb-2 leading-tight max-w-xl">
          Turn any difficult topic into a story you'll never forget.
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#464554] max-w-lg mb-2">
          Engaging narratives tailored to your learning style.
        </p>
      </section>

      {/* Search Section */}
      <section className="flex flex-col gap-2.5">
        <h2 className="font-headline text-[20px] font-bold text-[#191c1e]">
          What do you want to learn today?
        </h2>

        <form onSubmit={handleSubmit} className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#767586]" />
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pl-12 pr-14 py-3.5 rounded-[1rem] border-2 border-[#e0e3e5] bg-white text-[#191c1e] placeholder:text-[#767586] focus:border-[#4648d4] focus:outline-none transition-all shadow-sm text-[15px]"
            placeholder="Type a topic... (e.g. Explain TCP/IP, Blockchain)"
            type="text"
          />
          <button
            type="submit"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-[#4648d4] hover:bg-[#3a3bc4] text-white rounded-lg p-2.5 transition-transform hover:scale-105 active:scale-95 shadow-[0px_4px_12px_rgba(70,72,212,0.3)] flex items-center justify-center cursor-pointer"
            title="Generate Story"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="flex flex-wrap gap-2 mt-1">
          {quickTags.map((tag) => (
            <button
              key={tag}
              onClick={() => onQuickTagClick(tag)}
              className="text-[13px] font-semibold px-4 py-1.5 rounded-full bg-[#4648d4]/10 text-[#4648d4] hover:bg-[#4648d4]/20 transition-colors border border-[#4648d4]/20 cursor-pointer active:scale-95"
            >
              {tag}
            </button>
          ))}
          <button
            onClick={onNavigateToCreate}
            className="text-[13px] font-semibold px-3.5 py-1.5 rounded-full bg-[#6cf8bb]/30 text-[#006c49] hover:bg-[#6cf8bb]/50 transition-colors border border-[#006c49]/20 flex items-center gap-1.5 cursor-pointer ml-auto"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Custom Topic
          </button>
        </div>
      </section>

      {/* Continue Learning Card */}
      {activeStory && (
        <section className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h2 className="font-headline text-[20px] font-bold text-[#191c1e]">
              Continue Learning
            </h2>
            <span className="text-xs font-semibold text-[#4648d4] flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Active Session
            </span>
          </div>

          <div
            onClick={() => onSelectStory(activeStory, 1)}
            className="group relative bg-white rounded-[1.5rem] shadow-[0px_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0px_15px_35px_rgba(99,102,241,0.15)] transition-all duration-300 hover:scale-[1.01] overflow-hidden flex flex-col sm:flex-row cursor-pointer border border-[#c7c4d7]/40"
          >
            <div className="w-full sm:w-2/5 h-44 sm:h-auto relative bg-[#191c1e] shrink-0">
              <img
                className="w-full h-full object-cover"
                alt={activeStory.title}
                src={activeStory.coverImage}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              
              <div className="absolute bottom-3 left-3 text-[12px] font-bold px-2.5 py-1 bg-white/90 backdrop-blur-md text-[#191c1e] rounded-md flex items-center gap-1.5 shadow-sm">
                <Clock className="w-3.5 h-3.5 text-[#4648d4]" />
                {activeStory.durationMinutes} mins left
              </div>

              <div className="absolute top-3 right-3 sm:hidden bg-[#4648d4] text-white p-2 rounded-full shadow-lg">
                <Play className="w-4 h-4 fill-white" />
              </div>
            </div>

            <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-3">
              <div>
                <div className="flex justify-between items-start mb-1.5">
                  <span className="text-[11px] font-bold text-[#006c49] uppercase tracking-wider bg-[#6cf8bb]/30 px-2 py-0.5 rounded">
                    {activeStory.category}
                  </span>
                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowDropdownMenu(!showDropdownMenu);
                      }}
                      className="text-[#767586] hover:text-[#4648d4] p-1 rounded-full hover:bg-[#f2f4f6]"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {showDropdownMenu && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute right-0 top-6 w-36 bg-white shadow-xl rounded-xl border border-[#e0e3e5] py-1.5 z-20 text-xs font-medium"
                      >
                        <button
                          onClick={() => {
                            setShowDropdownMenu(false);
                            onSelectStory(activeStory, 0);
                          }}
                          className="w-full text-left px-3 py-1.5 hover:bg-[#f2f4f6] text-[#191c1e]"
                        >
                          Restart from Scene 1
                        </button>
                        <button
                          onClick={() => {
                            setShowDropdownMenu(false);
                            onSelectStory(activeStory, activeStory.scenes.length - 1);
                          }}
                          className="w-full text-left px-3 py-1.5 hover:bg-[#f2f4f6] text-[#191c1e]"
                        >
                          Jump to Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="font-headline text-[18px] font-bold text-[#191c1e] mb-1.5 group-hover:text-[#4648d4] transition-colors leading-snug">
                  {activeStory.title}
                </h3>
                <p className="text-[14px] text-[#464554] line-clamp-2 leading-relaxed">
                  {activeStory.description}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 pt-1">
                <div className="flex justify-between text-[12px] font-semibold text-[#464554]">
                  <span>Chapter {activeStory.currentChapter} of {activeStory.totalChapters}</span>
                  <span className="font-bold text-[#4648d4]">{activeStory.progressPercent}%</span>
                </div>
                <div className="h-2 w-full bg-[#e0e3e5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4648d4] rounded-full relative transition-all duration-500"
                    style={{ width: `${activeStory.progressPercent}%` }}
                  >
                    <div className="absolute inset-0 shimmer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* More Recommended Stories */}
      <section className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h2 className="font-headline text-[20px] font-bold text-[#191c1e]">
            Popular Adventures
          </h2>
          <span className="text-xs font-semibold text-[#4648d4] cursor-pointer hover:underline">
            See all
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stories.filter(s => s.id !== activeStory?.id).slice(0, 2).map((story) => (
            <div
              key={story.id}
              onClick={() => onSelectStory(story, 0)}
              className="bg-white rounded-2xl p-4 soft-shadow lift-hover border border-[#e0e3e5]/70 cursor-pointer flex flex-col justify-between gap-3 group"
            >
              <div className="flex items-start gap-3">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-sm"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#825100] bg-[#ffddb8]/50 px-2 py-0.5 rounded">
                    {story.category}
                  </span>
                  <h4 className="font-headline text-[15px] font-bold text-[#191c1e] mt-1 group-hover:text-[#4648d4] transition-colors line-clamp-1">
                    {story.title}
                  </h4>
                  <p className="text-[12px] text-[#464554] line-clamp-2 mt-0.5">
                    {story.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-semibold text-[#767586] pt-1 border-t border-[#f2f4f6]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {story.durationMinutes} min
                </span>
                <span className="text-[#4648d4] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  Start story <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
