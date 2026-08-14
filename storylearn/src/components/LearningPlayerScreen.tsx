import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Coffee,
  Cpu,
  Layers,
  HelpCircle,
  Share2,
  RotateCcw,
  Zap,
  Award,
  BookOpen,
  ArrowDown
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Story, Scene } from '../types';

interface LearningPlayerScreenProps {
  story: Story;
  initialSceneIndex?: number;
  onCompleteStory?: (storyId: string) => void;
  onBackToHome?: () => void;
}

export const LearningPlayerScreen: React.FC<LearningPlayerScreenProps> = ({
  story,
  initialSceneIndex = 1,
  onCompleteStory,
  onBackToHome
}) => {
  const [currentSceneIdx, setCurrentSceneIdx] = useState(
    Math.min(initialSceneIndex, (story.scenes?.length || 1) - 1)
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [showAiAsk, setShowAiAsk] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAskingAi, setIsAskingAi] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoContainerRef = useRef<HTMLDivElement>(null);
  const scenes = story.scenes || [];
  const currentScene: Scene | undefined = scenes[currentSceneIdx] || scenes[0];

  // Speech synthesis for voice narration
  const speakScene = () => {
    if (!('speechSynthesis' in window) || !currentScene) return;

    window.speechSynthesis.cancel();

    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const textToRead = `${currentScene.title}. ${currentScene.storyText}. In ${currentScene.connectionTitle}: ${currentScene.conceptTitle}. ${currentScene.conceptExplanation}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    setIsPlaying(false);
  }, [currentSceneIdx]);

  const handleNextScene = () => {
    if (currentSceneIdx < scenes.length - 1) {
      setCurrentSceneIdx(currentSceneIdx + 1);
    } else {
      // Completed all scenes
      if (story.quiz && story.quiz.length > 0) {
        setShowQuizModal(true);
      } else {
        triggerConfetti();
        if (onCompleteStory) onCompleteStory(story.id);
      }
    }
  };

  const handlePrevScene = () => {
    if (currentSceneIdx > 0) {
      setCurrentSceneIdx(currentSceneIdx - 1);
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || !currentScene) return;

    setIsAskingAi(true);
    setAiAnswer(null);

    try {
      const res = await fetch('/api/ask-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: aiQuestion.trim(),
          sceneTitle: currentScene.title,
          conceptTitle: currentScene.conceptTitle,
          conceptExplanation: currentScene.conceptExplanation
        })
      });

      const data = await res.json();
      setAiAnswer(data.answer || 'Here is an easy way to understand this: Think of it like a kitchen prep line.');
    } catch {
      setAiAnswer('Think of this concept like a line at an amusement park: everyone has a ticket, and the ride operator takes one person per turn.');
    } finally {
      setIsAskingAi(false);
    }
  };

  const handleToggleFullscreen = () => {
    if (!videoContainerRef.current) return;
    if (!document.fullscreenElement) {
      videoContainerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  if (!currentScene) {
    return (
      <div className="p-8 text-center text-gray-500">
        <p>No scenes available for this story.</p>
        <button onClick={onBackToHome} className="mt-4 px-4 py-2 bg-[#4648d4] text-white rounded-lg">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f7f9fb] pb-28 max-w-md md:max-w-xl mx-auto shadow-2xl relative">
      {/* Video / Visual Hero Player Section */}
      <section
        ref={videoContainerRef}
        className="relative w-full aspect-video bg-[#191c1e] group overflow-hidden shadow-md"
      >
        <img
          className={`w-full h-full object-cover opacity-90 transition-transform duration-700 ${
            isPlaying ? 'scale-105 filter brightness-105' : 'group-hover:scale-105'
          }`}
          alt={currentScene.mediaAlt}
          src={currentScene.mediaUrl}
        />

        {/* Video Overlay Play/Pause Button */}
        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
          <button
            onClick={() => {
              setIsPlaying(!isPlaying);
              speakScene();
            }}
            className="w-16 h-16 rounded-full bg-[#4648d4]/90 hover:bg-[#4648d4] text-white flex items-center justify-center shadow-2xl backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
            title={isPlaying ? 'Pause Narration' : 'Play Narration & Scene'}
          >
            {isPlaying || isSpeaking ? (
              <Pause className="w-8 h-8 fill-white" />
            ) : (
              <Play className="w-8 h-8 fill-white translate-x-0.5" />
            )}
          </button>
        </div>

        {/* Top bar info */}
        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-white/90 text-xs font-semibold drop-shadow-md">
          <span className="bg-black/40 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
            {story.title}
          </span>
          <span className="bg-[#4648d4]/80 text-white px-2 py-0.5 rounded-full backdrop-blur-sm text-[11px]">
            Scene {currentScene.sceneNumber} of {scenes.length}
          </span>
        </div>

        {/* Bottom Control Bar */}
        <div className="absolute bottom-0 left-0 w-full px-3 py-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-white text-xs font-medium">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setIsMuted(!isMuted);
                if (window.speechSynthesis) {
                  if (!isMuted) window.speechSynthesis.cancel();
                  else speakScene();
                }
              }}
              className="hover:text-[#c0c1ff] transition-colors p-1"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="text-[12px] opacity-90">{currentScene.durationTimestamp}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowCaptions(!showCaptions)}
              className={`px-1.5 py-0.5 rounded text-[11px] font-bold border transition-colors ${
                showCaptions ? 'bg-white text-black border-white' : 'border-white/50 text-white/70'
              }`}
            >
              CC
            </button>
            <button
              onClick={handleToggleFullscreen}
              className="hover:text-[#c0c1ff] transition-colors p-1"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar Scrubber */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/20">
          <div
            className="h-full bg-[#4648d4] relative transition-all duration-300"
            style={{ width: `${((currentSceneIdx + 1) / scenes.length) * 100}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#6063ee] rounded-full ring-2 ring-white shadow-sm" />
          </div>
        </div>
      </section>

      {/* Content Canvas */}
      <div className="flex-1 flex flex-col p-4 sm:p-5 gap-5">
        {/* Scene Switcher Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {scenes.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => setCurrentSceneIdx(idx)}
              className={`px-3 py-1 rounded-full text-[12px] font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
                idx === currentSceneIdx
                  ? 'bg-[#4648d4] text-white shadow-sm scale-105'
                  : idx < currentSceneIdx
                  ? 'bg-[#6cf8bb]/40 text-[#006c49]'
                  : 'bg-[#e0e3e5] text-[#767586]'
              }`}
            >
              {idx < currentSceneIdx && <CheckCircle2 className="w-3 h-3 text-[#006c49]" />}
              Scene {sc.sceneNumber}
            </button>
          ))}
          {story.quiz && story.quiz.length > 0 && (
            <button
              onClick={() => setShowQuizModal(true)}
              className="px-3 py-1 rounded-full text-[12px] font-bold bg-[#ffddb8] text-[#825100] hover:bg-[#ffb95f] transition-all shrink-0 flex items-center gap-1 cursor-pointer"
            >
              <Award className="w-3 h-3" />
              Quiz Check
            </button>
          )}
        </div>

        {/* Context Header */}
        <section className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#eceef0] rounded-full w-max">
            <span className="w-2 h-2 rounded-full bg-[#4648d4] animate-pulse" />
            <span className="text-[12px] font-bold text-[#464554]">
              Scene {currentScene.sceneNumber}: {currentScene.title}
            </span>
          </div>

          <h2 className="font-headline text-[22px] font-bold text-[#191c1e] mt-1">
            What's happening?
          </h2>

          <p className="text-[15px] text-[#464554] leading-relaxed mt-1">
            {currentScene.storyText}
          </p>
        </section>

        {/* Interactive Concept Card (Glassmorphism / Bento style matching mockup) */}
        <section className="relative bg-[#e1e0ff] rounded-2xl p-5 shadow-sm border border-[#c0c1ff]/60 overflow-hidden hover:shadow-[0px_15px_35px_rgba(70,72,212,0.15)] transition-all duration-300 group">
          {/* Decorative background watermark */}
          <Cpu className="absolute -right-4 -bottom-4 w-32 h-32 text-[#4648d4]/10 rotate-12 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-[#2f2ebe]">
              <Zap className="w-4 h-4 fill-[#2f2ebe]/20" />
              <span className="text-[13px] font-bold tracking-wide uppercase">
                {currentScene.connectionTitle}
              </span>
            </div>

            <h3 className="font-headline text-[22px] font-extrabold text-[#07006c] tracking-tight">
              {currentScene.conceptTitle}
            </h3>

            <p className="text-[14px] text-[#07006c]/90 leading-relaxed font-medium">
              {currentScene.conceptExplanation}
            </p>

            <div className="mt-2 pt-2 border-t border-[#c0c1ff]/80 flex items-center justify-between text-[12px] text-[#2f2ebe] font-semibold">
              <span>💡 {currentScene.keyTakeaway}</span>
            </div>
          </div>
        </section>

        {/* Visual Concept Mapping Diagram */}
        <section className="bg-[#f2f4f6] rounded-2xl p-4 sm:p-5 border border-[#e0e3e5] flex flex-col items-center gap-3">
          <h4 className="text-[11px] font-bold text-[#767586] w-full text-center tracking-widest uppercase">
            CONCEPT MAPPING
          </h4>

          <div className="w-full flex flex-col items-center gap-2 max-w-[260px]">
            {/* Real World Node */}
            <div className="bg-white w-full px-4 py-2.5 rounded-xl shadow-sm border border-[#e0e3e5] flex items-center justify-center gap-2.5 hover:scale-102 transition-transform">
              <Coffee className="w-5 h-5 text-[#825100]" />
              <span className="text-[14px] font-bold text-[#191c1e]">
                {currentScene.conceptMapping.realWorldLabel}
              </span>
            </div>

            {/* Flow Arrow */}
            <div className="h-6 flex items-center justify-center text-[#767586]">
              <ArrowDown className="w-5 h-5 animate-bounce text-[#4648d4]" />
            </div>

            {/* Tech Node (Highlighted) */}
            <div className="bg-[#6063ee] text-white w-full px-4 py-2.5 rounded-xl shadow-md border-2 border-[#4648d4] flex items-center justify-center gap-2.5 hover:scale-102 transition-transform">
              <Cpu className="w-5 h-5 text-white" />
              <span className="text-[14px] font-bold text-white">
                {currentScene.conceptMapping.techLabel}
              </span>
            </div>
          </div>
        </section>

        {/* Interactive AI Tutor Trigger */}
        <section className="bg-white rounded-2xl p-4 border border-[#e0e3e5] flex flex-col gap-2.5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4648d4]" />
              <span className="text-[13px] font-bold text-[#191c1e]">
                Confused? Ask for another analogy
              </span>
            </div>
            <button
              onClick={() => setShowAiAsk(!showAiAsk)}
              className="text-[12px] font-bold text-[#4648d4] hover:underline"
            >
              {showAiAsk ? 'Close' : 'Ask AI'}
            </button>
          </div>

          {showAiAsk && (
            <form onSubmit={handleAskAi} className="flex flex-col gap-2 pt-2 border-t border-[#f2f4f6]">
              <div className="flex gap-2">
                <input
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder={`Ask anything about ${currentScene.conceptTitle}...`}
                  className="flex-1 px-3 py-2 text-[13px] rounded-xl border border-[#e0e3e5] focus:outline-none focus:border-[#4648d4]"
                />
                <button
                  type="submit"
                  disabled={isAskingAi}
                  className="px-3.5 py-2 bg-[#4648d4] text-white rounded-xl text-[13px] font-bold hover:bg-[#3638b2] transition-colors disabled:opacity-50"
                >
                  {isAskingAi ? 'Thinking...' : 'Ask'}
                </button>
              </div>

              {aiAnswer && (
                <div className="p-3 bg-[#f7f9fb] rounded-xl border border-[#e0e3e5] text-[13px] text-[#191c1e] leading-relaxed mt-1">
                  <p className="font-semibold text-[#4648d4] mb-1">AI Story Tutor:</p>
                  {aiAnswer}
                </div>
              )}
            </form>
          )}
        </section>
      </div>

      {/* Floating Action Button for Next Scene (matching mockup layout) */}
      <div className="fixed bottom-[84px] right-4 sm:right-8 z-40 flex items-center gap-2">
        {currentSceneIdx > 0 && (
          <button
            onClick={handlePrevScene}
            className="w-11 h-11 rounded-full bg-white text-[#464554] shadow-lg border border-[#e0e3e5] flex items-center justify-center hover:bg-[#f2f4f6] active:scale-95 transition-all"
            title="Previous Scene"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <button
          onClick={handleNextScene}
          className="bg-[#4648d4] text-white rounded-full pl-5 pr-4 py-3 flex items-center gap-2 shadow-[0px_10px_25px_rgba(70,72,212,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 font-bold text-[14px] cursor-pointer"
        >
          <span>
            {currentSceneIdx < scenes.length - 1 ? 'Next Scene' : 'Check Knowledge'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quiz Modal */}
      {showQuizModal && story.quiz && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-[#4648d4]" />
                <h3 className="font-headline text-[18px] font-bold text-[#191c1e]">
                  Story Comprehension Check
                </h3>
              </div>
              <button
                onClick={() => setShowQuizModal(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {story.quiz.map((q, qIdx) => (
                <div key={q.id} className="bg-[#f7f9fb] p-4 rounded-2xl border border-[#e0e3e5]">
                  <p className="font-bold text-[14px] text-[#191c1e] mb-3">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="flex flex-col gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selectedAnswers[q.id] === oIdx;
                      const isCorrect = q.correctAnswer === oIdx;
                      let btnStyle = 'bg-white border-[#e0e3e5] text-[#191c1e] hover:bg-[#eceef0]';

                      if (quizSubmitted) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-800 font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-red-100 border-red-500 text-red-800';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-[#6063ee] text-white border-[#4648d4] font-bold';
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={quizSubmitted}
                          onClick={() => {
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-[13px] transition-all ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="text-[12px] text-[#4648d4] mt-2.5 font-medium bg-[#e1e0ff]/50 p-2 rounded-lg">
                      💡 {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              {!quizSubmitted ? (
                <button
                  onClick={() => {
                    setQuizSubmitted(true);
                    triggerConfetti();
                    if (onCompleteStory) onCompleteStory(story.id);
                  }}
                  className="w-full py-3 bg-[#4648d4] text-white font-bold text-[14px] rounded-xl hover:bg-[#3638b2] transition-colors shadow-md"
                >
                  Submit Answers
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowQuizModal(false);
                    if (onCompleteStory) onCompleteStory(story.id);
                  }}
                  className="w-full py-3 bg-[#006c49] text-white font-bold text-[14px] rounded-xl hover:bg-[#005236] transition-colors shadow-md"
                >
                  Complete & Finish Story 🎉
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
