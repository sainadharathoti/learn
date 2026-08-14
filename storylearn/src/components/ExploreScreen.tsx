import React, { useState } from 'react';
import { Search, Filter, Clock, BookOpen, Sparkles, ArrowRight, Play } from 'lucide-react';
import { Story, DifficultyLevel } from '../types';

interface ExploreScreenProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onNavigateToCreate: (topic?: string) => void;
}

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  stories,
  onSelectStory,
  onNavigateToCreate
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const categories = ['All', 'Computer Science', 'Science', 'AI & Tech', 'Life Skills', 'Physics'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredStories = stories.filter((story) => {
    const matchSearch =
      story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchCategory = selectedCategory === 'All' || story.category === selectedCategory;
    const matchDifficulty = selectedDifficulty === 'All' || story.difficulty === selectedDifficulty;

    return matchSearch && matchCategory && matchDifficulty;
  });

  return (
    <div className="max-w-2xl mx-auto px-4 pt-2 pb-28 flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-headline text-[26px] sm:text-[28px] font-bold text-[#191c1e] mb-1">
          Explore Narratives
        </h1>
        <p className="text-[15px] text-[#464554]">
          Browse story-based guides across science, tech, economics, and life.
        </p>
      </div>

      {/* Search & AI Topic Generator Banner */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#767586]" />
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by topic, keyword, or concept..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-2 border-[#e0e3e5] bg-white text-[#191c1e] focus:border-[#4648d4] focus:outline-none shadow-sm text-[15px]"
        />
      </div>

      {/* Categories Horizontal Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#4648d4] text-white shadow-sm scale-105'
                : 'bg-white text-[#464554] border border-[#e0e3e5] hover:bg-[#f2f4f6]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Difficulty Filters */}
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-bold text-[#767586]">Level:</span>
        {difficulties.map((diff) => (
          <button
            key={diff}
            onClick={() => setSelectedDifficulty(diff)}
            className={`px-3 py-1 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
              selectedDifficulty === diff
                ? 'bg-[#6063ee]/20 text-[#4648d4] font-bold'
                : 'text-[#767586] hover:bg-[#eceef0]'
            }`}
          >
            {diff}
          </button>
        ))}
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredStories.map((story) => (
          <div
            key={story.id}
            onClick={() => onSelectStory(story)}
            className="bg-white rounded-2xl overflow-hidden soft-shadow lift-hover border border-[#e0e3e5]/70 flex flex-col justify-between cursor-pointer group"
          >
            <div className="h-40 w-full relative bg-[#191c1e] overflow-hidden">
              <img
                src={story.coverImage}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2.5 left-2.5 bg-black/50 backdrop-blur-sm text-white text-[11px] font-bold px-2 py-0.5 rounded">
                {story.category}
              </div>
              <div className="absolute bottom-2.5 right-2.5 bg-[#4648d4] text-white p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                <Play className="w-3.5 h-3.5 fill-white" />
              </div>
            </div>

            <div className="p-4 flex flex-col gap-2 flex-1 justify-between">
              <div>
                <h3 className="font-headline text-[16px] font-bold text-[#191c1e] group-hover:text-[#4648d4] transition-colors leading-snug">
                  {story.title}
                </h3>
                <p className="text-[13px] text-[#464554] line-clamp-2 mt-1">
                  {story.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-[12px] text-[#767586] pt-2 border-t border-[#f2f4f6] font-medium">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {story.durationMinutes} min • {story.difficulty}
                </span>
                <span className="text-[#4648d4] font-bold flex items-center gap-0.5">
                  {story.scenes.length} Scenes
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Generate Prompt Card */}
      <div className="bg-gradient-to-r from-[#e1e0ff] to-[#f2f4f6] rounded-3xl p-5 border border-[#c0c1ff]/70 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#4648d4] text-white flex items-center justify-center shrink-0 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-headline text-[16px] font-bold text-[#07006c]">
              Don't see your topic?
            </h4>
            <p className="text-[13px] text-[#2f2ebe]">
              Turn any query into a tailored learning story in seconds.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateToCreate()}
          className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#4648d4] text-white font-bold text-[13px] hover:bg-[#3638b2] transition-colors whitespace-nowrap shadow-sm cursor-pointer"
        >
          Create Custom Story
        </button>
      </div>
    </div>
  );
};
