import React, { useState } from 'react';
import { Mic, MicOff, Sparkles, Users, Compass, Briefcase, Search, ChevronDown, Wand2, Loader2 } from 'lucide-react';
import { DifficultyLevel, DurationOption, NarrativeStyle } from '../types';

interface CreateStoryScreenProps {
  onStoryGenerated: (story: any) => void;
  initialTopic?: string;
}

export const CreateStoryScreen: React.FC<CreateStoryScreenProps> = ({
  onStoryGenerated,
  initialTopic = ''
}) => {
  const [topic, setTopic] = useState(initialTopic);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Beginner');
  const [duration, setDuration] = useState<DurationOption>('3 min');
  const [narrativeStyle, setNarrativeStyle] = useState<NarrativeStyle>('Real Life');
  const [language, setLanguage] = useState('English (US)');
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const difficultyOptions: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
  const durationOptions: DurationOption[] = ['1 min', '3 min', '5 min', '10 min'];
  
  const narrativeStyles: { id: NarrativeStyle; label: string; icon: any }[] = [
    { id: 'Real Life', label: 'Real Life', icon: Users },
    { id: 'Adventure', label: 'Adventure', icon: Compass },
    { id: 'Business', label: 'Business', icon: Briefcase },
    { id: 'Mystery', label: 'Mystery', icon: Search }
  ];

  const languages = [
    { code: 'en', label: 'English (US)' },
    { code: 'es', label: 'Spanish' },
    { code: 'fr', label: 'French' },
    { code: 'de', label: 'German' },
    { code: 'ja', label: 'Japanese' },
    { code: 'zh', label: 'Mandarin' }
  ];

  const quickPrompts = [
    'Explain TCP/IP',
    'How CRISPR Works',
    'Inflation & Interest',
    'Blockchain & Proof of Work',
    'Quantum Superposition'
  ];

  const toggleSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your topic.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setTopic((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsRecording(false);
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    } catch {
      setIsRecording(false);
    }
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setErrorMsg('Please enter a topic to transform into a story!');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          difficulty,
          duration,
          style: narrativeStyle,
          language
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to generate story');
      }

      const data = await res.json();
      if (data.story) {
        onStoryGenerated(data.story);
      } else {
        throw new Error('No story data returned');
      }
    } catch (err: any) {
      console.error('Error creating story:', err);
      setErrorMsg(err.message || 'Could not generate story right now. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 pt-2 pb-28 flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="font-headline text-[26px] sm:text-[28px] font-bold text-[#191c1e] mb-1">
          Create Your Story
        </h1>
        <p className="text-[15px] text-[#464554]">
          Design a custom learning adventure tailored just for you.
        </p>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center justify-between">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg(null)} className="font-bold ml-2">×</button>
        </div>
      )}

      {/* Topic Input */}
      <section className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#191c1e]">
          Topic
        </label>
        <div className="relative shadow-[0px_10px_30px_rgba(0,0,0,0.05)] rounded-[1rem] bg-white border-2 border-[#e0e3e5] focus-within:border-[#4648d4] transition-colors">
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={3}
            className="w-full bg-transparent p-4 font-body text-[#191c1e] placeholder:text-[#767586] focus:outline-none resize-none text-[15px]"
            placeholder="Enter any topic... (e.g., Explain TCP/IP, Photosynthesis, Black Holes)"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className={`p-2 rounded-full transition-all ${
                isRecording
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-[#eceef0] text-[#464554] hover:bg-[#e0e3e5]'
              }`}
              title="Voice Input"
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Quick prompt suggestions */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          <span className="text-[11px] font-semibold text-[#767586] shrink-0">Ideas:</span>
          {quickPrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setTopic(p)}
              className="text-[12px] whitespace-nowrap bg-[#f2f4f6] hover:bg-[#e6e8ea] text-[#464554] px-2.5 py-1 rounded-full transition-colors border border-[#e0e3e5]"
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* Difficulty Level Selector */}
      <section className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#191c1e]">
          Difficulty Level
        </label>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {difficultyOptions.map((level) => {
            const isSelected = difficulty === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={`px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#6063ee] text-white shadow-[0px_8px_20px_rgba(96,99,238,0.25)] border border-[#4648d4] scale-105'
                    : 'bg-[#eceef0] text-[#464554] hover:bg-[#e0e3e5] border border-transparent'
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>
      </section>

      {/* Estimated Duration Selector */}
      <section className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#191c1e]">
          Estimated Duration
        </label>
        <div className="grid grid-cols-4 gap-2">
          {durationOptions.map((dur) => {
            const isSelected = duration === dur;
            return (
              <button
                key={dur}
                type="button"
                onClick={() => setDuration(dur)}
                className={`py-3 rounded-xl text-[14px] font-bold text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#6cf8bb] text-[#00714d] shadow-[0px_6px_18px_rgba(108,248,187,0.35)] scale-105 border border-[#00714d]/30'
                    : 'bg-[#eceef0] text-[#464554] hover:bg-[#e0e3e5]'
                }`}
              >
                {dur}
              </button>
            );
          })}
        </div>
      </section>

      {/* Narrative Style Grid */}
      <section className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#191c1e]">
          Narrative Style
        </label>
        <div className="grid grid-cols-2 gap-3">
          {narrativeStyles.map((item) => {
            const Icon = item.icon;
            const isSelected = narrativeStyle === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setNarrativeStyle(item.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-[1.25rem] transition-all cursor-pointer gap-2 ${
                  isSelected
                    ? 'bg-white border-2 border-[#4648d4] shadow-[0px_12px_28px_rgba(70,72,212,0.15)] scale-[1.02] relative'
                    : 'bg-[#eceef0] border-2 border-transparent hover:border-[#c7c4d7] text-[#464554]'
                }`}
              >
                {isSelected && <div className="absolute inset-0 bg-[#4648d4]/5 rounded-[1.25rem]" />}
                <Icon className={`w-8 h-8 ${isSelected ? 'text-[#4648d4]' : 'text-[#767586]'}`} />
                <span className={`text-[14px] font-bold ${isSelected ? 'text-[#4648d4]' : 'text-[#464554]'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Language Selector */}
      <section className="flex flex-col gap-2">
        <label className="text-[14px] font-bold text-[#191c1e]">
          Language
        </label>
        <div className="relative">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full appearance-none bg-white border-2 border-[#e0e3e5] rounded-xl p-3.5 pr-10 font-body text-[#191c1e] focus:border-[#4648d4] focus:outline-none shadow-sm cursor-pointer text-[15px]"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.label}>
                {lang.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#767586]">
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Generate Button */}
      <button
        type="button"
        disabled={isLoading}
        onClick={handleGenerate}
        className="w-full py-4 rounded-full bg-gradient-to-b from-[#4648d4] to-[#3638b2] text-white font-headline text-[18px] font-bold shadow-[0px_12px_28px_rgba(70,72,212,0.3)] flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Weaving Your Learning Story...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 animate-sparkle fill-white/30" />
            <span>Generate My Story</span>
          </>
        )}
      </button>
    </div>
  );
};
