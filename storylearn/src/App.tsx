import React, { useState } from 'react';
import { ActiveTab, Story, UserStats, Badge } from './types';
import { INITIAL_STORIES, INITIAL_BADGES, INITIAL_USER_STATS } from './data/initialStories';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeScreen } from './components/HomeScreen';
import { CreateStoryScreen } from './components/CreateStoryScreen';
import { LearningPlayerScreen } from './components/LearningPlayerScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { ExploreScreen } from './components/ExploreScreen';
import { NotificationsModal } from './components/NotificationsModal';
import { BadgeModal } from './components/BadgeModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [activeStory, setActiveStory] = useState<Story>(INITIAL_STORIES[0]);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(1);
  const [userStats, setUserStats] = useState<UserStats>(INITIAL_USER_STATS);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [createInitialTopic, setCreateInitialTopic] = useState<string>('');
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [showBadgesModal, setShowBadgesModal] = useState<boolean>(false);

  const handleSelectStory = (story: Story, sceneIndex = 0) => {
    setActiveStory(story);
    setActiveSceneIndex(sceneIndex);
    setActiveTab('learning');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (topic: string) => {
    setCreateInitialTopic(topic);
    setActiveTab('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickTagClick = (tag: string) => {
    // Check if there is an existing story matching this tag
    const matched = stories.find(
      (s) =>
        s.category.toLowerCase().includes(tag.toLowerCase()) ||
        s.title.toLowerCase().includes(tag.toLowerCase()) ||
        s.topic.toLowerCase().includes(tag.toLowerCase())
    );

    if (matched) {
      handleSelectStory(matched, 0);
    } else {
      setCreateInitialTopic(`Explain ${tag}`);
      setActiveTab('create');
    }
  };

  const handleStoryGenerated = (newStory: Story) => {
    setStories((prev) => [newStory, ...prev]);
    setActiveStory(newStory);
    setActiveSceneIndex(0);
    setActiveTab('learning');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteStory = (storyId: string) => {
    setUserStats((prev) => ({
      ...prev,
      storiesCompleted: prev.storiesCompleted + 1,
      learningTimeHours: parseFloat((prev.learningTimeHours + 0.25).toFixed(1)),
      avgScore: Math.min(100, prev.avgScore + 1)
    }));

    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? {
              ...s,
              progressPercent: 100,
              currentChapter: s.totalChapters
            }
          : s
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] flex flex-col selection:bg-[#6063ee] selection:text-white">
      {/* Top App Bar with StoryLearn Branding */}
      <TopAppBar
        onNotificationsClick={() => setShowNotifications(true)}
        onAvatarClick={() => setActiveTab('progress')}
        unreadCount={2}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-2xl mx-auto">
        {activeTab === 'home' && (
          <HomeScreen
            stories={stories}
            onSelectStory={handleSelectStory}
            onSearchSubmit={handleSearchSubmit}
            onQuickTagClick={handleQuickTagClick}
            onNavigateToCreate={() => {
              setCreateInitialTopic('');
              setActiveTab('create');
            }}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreScreen
            stories={stories}
            onSelectStory={handleSelectStory}
            onNavigateToCreate={(topic) => {
              setCreateInitialTopic(topic || '');
              setActiveTab('create');
            }}
          />
        )}

        {activeTab === 'create' && (
          <CreateStoryScreen
            initialTopic={createInitialTopic}
            onStoryGenerated={handleStoryGenerated}
          />
        )}

        {activeTab === 'learning' && (
          <LearningPlayerScreen
            story={activeStory}
            initialSceneIndex={activeSceneIndex}
            onCompleteStory={handleCompleteStory}
            onBackToHome={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressScreen
            userStats={userStats}
            badges={badges}
            recommendedStories={stories.filter((s) => s.id !== activeStory.id).slice(0, 2)}
            onSelectStory={handleSelectStory}
            onViewAllBadges={() => setShowBadgesModal(true)}
          />
        )}
      </main>

      {/* Persistent Bottom Nav Bar */}
      <BottomNavBar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        hasActiveLearning={true}
      />

      {/* Notifications Modal */}
      <NotificationsModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      {/* Badges Modal */}
      <BadgeModal
        isOpen={showBadgesModal}
        onClose={() => setShowBadgesModal(false)}
        badges={badges}
      />
    </div>
  );
}
