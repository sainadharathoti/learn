import { Story, Badge, UserStats } from '../types';

export const INITIAL_STORIES: Story[] = [
  {
    id: 'os-process-states',
    title: 'The Great Factory: OS Process States',
    topic: 'Operating System Process Lifecycle & Scheduling',
    category: 'Computer Science',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    style: 'Real Life',
    language: 'English (US)',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwKMXoCojAkhv0B9qwD6S_6VShQTG_77PnvJyomTLaCJ09y57dZkOvhjUi5aVeMN10GawFKSLbO0GjhdM-5H2Ll6UJ2SbJDLsE9OxJ20g6FFtWWuDpmRVhOFHMxNMijthAYvlrQNfFAOL7jbnGviiRKDLvQJoRquG1XQbupfP349InwBnmw_wLTig0KMzS2XjeeXj4QC1_mU8H3kw5pDlEpIJV2QC0uUhPTtUYap_1z_lui6SWBHP9ug',
    description: 'Follow worker bot #404 as it navigates the complex management queues of the central CPU facility.',
    summaryQuote: 'Every app on your phone is like a worker in an ultra-busy factory waiting for seconds of attention from the master chef.',
    progressPercent: 45,
    currentChapter: 3,
    totalChapters: 7,
    scenes: [
      {
        id: 'scene-1',
        sceneNumber: 1,
        title: 'Entering the Factory (New State)',
        storyText: 'A brand-new job order arrives at the front desk of the bustling city bakery. Worker bot #404 receives its assignment instructions and recipe blueprint.',
        connectionTitle: 'Computer Connection',
        conceptTitle: 'NEW / CREATED STATE',
        conceptExplanation: 'When you tap to open an app, the OS allocates memory and creates a Process Control Block (PCB) to track it before it can execute.',
        conceptMapping: {
          realWorldIcon: 'receipt',
          realWorldLabel: 'Bakery Order Form',
          arrowLabel: 'Spawns',
          techIcon: 'terminal',
          techLabel: 'Process Creation & PCB'
        },
        mediaUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwKMXoCojAkhv0B9qwD6S_6VShQTG_77PnvJyomTLaCJ09y57dZkOvhjUi5aVeMN10GawFKSLbO0GjhdM-5H2Ll6UJ2SbJDLsE9OxJ20g6FFtWWuDpmRVhOFHMxNMijthAYvlrQNfFAOL7jbnGviiRKDLvQJoRquG1XQbupfP349InwBnmw_wLTig0KMzS2XjeeXj4QC1_mU8H3kw5pDlEpIJV2QC0uUhPTtUYap_1z_lui6SWBHP9ug',
        mediaAlt: 'Isometric 3D diagram of process factory creation floor',
        mediaType: 'image',
        durationTimestamp: '00:45 / 04:50',
        keyTakeaway: 'The OS prepares data structures before running anything.'
      },
      {
        id: 'scene-2',
        sceneNumber: 2,
        title: 'Waiting in the Café (Ready State)',
        storyText: "Waiting in the Café. You placed your order and stepped aside. The barista is busy making someone else's drink, but your ticket is in the queue.",
        connectionTitle: 'Computer Connection',
        conceptTitle: 'READY STATE',
        conceptExplanation: "Just like you are waiting for the chef, a process waits for the CPU. It's fully loaded in memory and ready to run, just waiting its turn in the queue.",
        conceptMapping: {
          realWorldIcon: 'coffee',
          realWorldLabel: 'Café Queue',
          arrowLabel: 'Scheduled to',
          techIcon: 'computer',
          techLabel: 'Ready Queue'
        },
        mediaUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx2fmLthlmhCOKVDgd7lhGpI6zfoQnEpI3KplURKpSv3R29M4CWx0By7WWxv7k9uquC5Ohiz0G5AMzJfTd5soFmoMT8YZH-1TS1RLs5K3SllDN64q6acra774uOVdYMEqv-p1tNRoHMJFb8ZFaByTBD9UXrjM9ajthe8kvQpPyRxm14o0_132W0dmYK3ZhRY8a5UZqdhgxEKJp5tYjxOI-EnFPhKKoWad2XRySN_lBCmE-K6NEinNsIQ',
        mediaAlt: 'Bustling café counter with queue of people waiting for barista',
        mediaType: 'image',
        durationTimestamp: '01:24 / 04:50',
        keyTakeaway: 'In the Ready state, all resources except the CPU core are ready.'
      },
      {
        id: 'scene-3',
        sceneNumber: 3,
        title: 'At the Espresso Machine (Running State)',
        storyText: 'Your number is called! The head barista pulls the espresso shot and steams milk with blinding speed. Worker bot #404 is now actively being served.',
        connectionTitle: 'Computer Connection',
        conceptTitle: 'RUNNING STATE',
        conceptExplanation: 'The CPU scheduler allocates execution time slices (quantum) to the process instructions using context switching.',
        conceptMapping: {
          realWorldIcon: 'flame',
          realWorldLabel: 'Active Barista Work',
          arrowLabel: 'Executes on',
          techIcon: 'cpu',
          techLabel: 'CPU Core Execution'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Barista operating espresso machine steaming coffee',
        mediaType: 'image',
        durationTimestamp: '02:30 / 04:50',
        keyTakeaway: 'Only one process per CPU thread can truly be in the Running state at a time.'
      },
      {
        id: 'scene-4',
        sceneNumber: 4,
        title: 'Waiting for Oat Milk Delivery (Waiting / Blocked State)',
        storyText: 'Midway through preparing the drink, the barista realizes the carton of oat milk is empty in the fridge. They must wait for the storage assistant to bring a new pack before continuing.',
        connectionTitle: 'Computer Connection',
        conceptTitle: 'BLOCKED / WAITING STATE',
        conceptExplanation: 'A process cannot continue until an I/O event completes (such as reading a file from disk, receiving a web packet, or waiting for user keyboard input).',
        conceptMapping: {
          realWorldIcon: 'package',
          realWorldLabel: 'Awaiting Ingredient Delivery',
          arrowLabel: 'Pauses for',
          techIcon: 'hard-drive',
          techLabel: 'I/O & Network Wait'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Worker restocking inventory in warehouse',
        mediaType: 'image',
        durationTimestamp: '03:40 / 04:50',
        keyTakeaway: 'The CPU is freed up for other ready processes while waiting for slow disk or network I/O.'
      },
      {
        id: 'scene-5',
        sceneNumber: 5,
        title: 'Cup Handed Over (Terminated State)',
        storyText: 'Your delicious latte is completed, handed to you with a smile, and your ticket is stamped and discarded into the recycling bin.',
        connectionTitle: 'Computer Connection',
        conceptTitle: 'TERMINATED STATE',
        conceptExplanation: 'The process finishes execution. The operating system deallocates its memory, closes file descriptors, and clears its process table entry.',
        conceptMapping: {
          realWorldIcon: 'check-circle-2',
          realWorldLabel: 'Order Completed & Cleared',
          arrowLabel: 'Releases',
          techIcon: 'trash-2',
          techLabel: 'Resource Cleanup & Deallocation'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Person joyfully holding hot coffee cup with latte art',
        mediaType: 'image',
        durationTimestamp: '04:50 / 04:50',
        keyTakeaway: 'Clean termination prevents memory leaks and zombie processes.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which state is a process in when it has everything it needs to run, but is waiting for the CPU?',
        options: ['Waiting / Blocked', 'Ready State', 'New State', 'Terminated'],
        correctAnswer: 1,
        explanation: 'The Ready State means the program is fully loaded in RAM and only waiting for CPU time!'
      },
      {
        id: 'q2',
        question: 'In the Café analogy, what corresponds to a Blocked / Waiting state?',
        options: [
          'Waiting in line to place an order',
          'Drinking the coffee at a table',
          'The barista waiting for oat milk to be fetched from storage',
          'Throwing the cup into the trash'
        ],
        correctAnswer: 2,
        explanation: 'Waiting for an external ingredient is just like a process waiting for slow disk or network I/O!'
      }
    ]
  },
  {
    id: 'quantum-physics',
    title: 'Quantum Physics: The Alice & Bob Mystery Box',
    topic: 'Superposition & Quantum Entanglement',
    category: 'Science',
    difficulty: 'Intermediate',
    durationMinutes: 15,
    style: 'Mystery',
    language: 'English (US)',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA99M350iEsNOZrywj7M0gOUy91ardXVHwJV04G6TXDxbE2h1TRHy3HYqfdoXUTg6r6rnVesonqG7pYUBQGOaNs1LRrjN0EqsPxhKbzUYwAEwCQjjQWr4xv4xqE34NHljHKdm533MkL1pEVOPZJzXkjlByYfg9Sw7EQD0NYm2OAqUniJ-QnL1RFCdJxDgfqSmZk-SBo9NpwLoiL2NRpv4HnhSAxfe7WDvIPop6Z8mdjaNU2Id5ewKs4w',
    description: 'Dive into the microscopic world and discover the bizarre rules that govern atoms.',
    summaryQuote: 'In the quantum realm, a spinning coin is both Heads and Tails at the exact same moment until you look.',
    progressPercent: 20,
    currentChapter: 1,
    totalChapters: 5,
    scenes: [
      {
        id: 'qp-1',
        sceneNumber: 1,
        title: 'The Spinning Coin in the Dark (Superposition)',
        storyText: 'Imagine flipping a gold coin inside an pitch-black box. While spinning in mid-air, is it heads or tails? It is a blur of both possibilities at once.',
        connectionTitle: 'Physics Connection',
        conceptTitle: 'SUPERPOSITION',
        conceptExplanation: 'Quantum particles like electrons exist in multiple states simultaneously described by a probability wave until observed.',
        conceptMapping: {
          realWorldIcon: 'help-circle',
          realWorldLabel: 'Spinning Mid-Air Coin',
          arrowLabel: 'Represents',
          techIcon: 'atom',
          techLabel: 'Qubit Wavefunction |Ψ⟩'
        },
        mediaUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA99M350iEsNOZrywj7M0gOUy91ardXVHwJV04G6TXDxbE2h1TRHy3HYqfdoXUTg6r6rnVesonqG7pYUBQGOaNs1LRrjN0EqsPxhKbzUYwAEwCQjjQWr4xv4xqE34NHljHKdm533MkL1pEVOPZJzXkjlByYfg9Sw7EQD0NYm2OAqUniJ-QnL1RFCdJxDgfqSmZk-SBo9NpwLoiL2NRpv4HnhSAxfe7WDvIPop6Z8mdjaNU2Id5ewKs4w',
        mediaAlt: 'Quantum superposition shimmering particle model',
        mediaType: 'image',
        durationTimestamp: '01:10 / 03:30',
        keyTakeaway: 'Observation collapses probabilities into a definite reality.'
      },
      {
        id: 'qp-2',
        sceneNumber: 2,
        title: 'Twin Magic Shoes (Entanglement)',
        storyText: 'A magic shoe-maker puts one left shoe in a box for Alice in New York and one right shoe in a box for Bob in Tokyo. Even before looking, their states are locked together.',
        connectionTitle: 'Physics Connection',
        conceptTitle: 'QUANTUM ENTANGLEMENT',
        conceptExplanation: "Entangled particles share an interconnected quantum state. Measuring one instantly determines the other, regardless of distance ('spooky action at a distance').",
        conceptMapping: {
          realWorldIcon: 'boxes',
          realWorldLabel: 'Paired Sealed Shoe Boxes',
          arrowLabel: 'Mirrors',
          techIcon: 'share-2',
          techLabel: 'Entangled Bell State'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Laser optical quantum entanglement table',
        mediaType: 'image',
        durationTimestamp: '02:45 / 03:30',
        keyTakeaway: 'Entanglement enables quantum cryptography and ultra-fast quantum computation.'
      }
    ],
    quiz: [
      {
        id: 'qp-q1',
        question: 'What happens to a quantum superposition when a measurement takes place?',
        options: ['It multiplies into infinite coins', 'The wavefunction collapses into a single state', 'It disappears into a black hole', 'Nothing changes'],
        correctAnswer: 1,
        explanation: 'Measurement forces the probability wave to collapse into a concrete value (Heads or Tails)!'
      }
    ]
  },
  {
    id: 'finance-basics',
    title: 'Finance Basics: The Lemonade Kingdom',
    topic: 'Cash Flow, Profit Margins, & Compound Growth',
    category: 'Life Skills',
    difficulty: 'Beginner',
    durationMinutes: 20,
    style: 'Business',
    language: 'English (US)',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyhS5AP5ltLbaXIdAt-1j12QAhvxWgJKAZuNfdU4mpEbHu1Ngg9ehvOdi5EtTWgc02TWkaBGk8YfUpLxhYspuNzsBUcfw_ls9fx2wcEd7POVHY6wRO8uWW-J4pFaZnZ_V5eNJUdAaEFcnWrufrlMRa-7dhr8u6ymDGywBV2HYrVZvPqWY26J9yyLRzF_G_-NjbSNfs6A4uNdYxND4Jcsin85MVbr4mbRs3DmIDZOD4Qz3-r9jO1CGzfA',
    description: "Learn how to manage your imaginary empire's gold with real-world principles.",
    summaryQuote: 'Wealth is not how much you earn; it is the seeds of profit you replant to grow money trees.',
    progressPercent: 70,
    currentChapter: 4,
    totalChapters: 6,
    scenes: [
      {
        id: 'fin-1',
        sceneNumber: 1,
        title: 'Lemons, Sugar, & Ice (Cost of Goods Sold)',
        storyText: 'Young merchant Leo sells lemonade at $2 per glass. But each glass requires $0.50 of lemons, $0.20 of sugar, and $0.10 of ice. His raw cost is $0.80.',
        connectionTitle: 'Business Connection',
        conceptTitle: 'GROSS PROFIT MARGIN',
        conceptExplanation: 'Revenue minus COGS equals Gross Profit. Leo keeps $1.20 per glass (a 60% gross profit margin) before paying for his wooden stand.',
        conceptMapping: {
          realWorldIcon: 'citrus',
          realWorldLabel: 'Lemon & Sugar Expenses',
          arrowLabel: 'Deducted from Revenue',
          techIcon: 'pie-chart',
          techLabel: 'COGS & Gross Margin'
        },
        mediaUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyhS5AP5ltLbaXIdAt-1j12QAhvxWgJKAZuNfdU4mpEbHu1Ngg9ehvOdi5EtTWgc02TWkaBGk8YfUpLxhYspuNzsBUcfw_ls9fx2wcEd7POVHY6wRO8uWW-J4pFaZnZ_V5eNJUdAaEFcnWrufrlMRa-7dhr8u6ymDGywBV2HYrVZvPqWY26J9yyLRzF_G_-NjbSNfs6A4uNdYxND4Jcsin85MVbr4mbRs3DmIDZOD4Qz3-r9jO1CGzfA',
        mediaAlt: 'Finance dashboard with gold coins and upward growth charts',
        mediaType: 'image',
        durationTimestamp: '01:30 / 04:00',
        keyTakeaway: 'High revenue means nothing if unit economics do not leave healthy margins.'
      },
      {
        id: 'fin-2',
        sceneNumber: 2,
        title: 'The Magic Snowball (Compound Interest)',
        storyText: 'Instead of buying candy, Leo takes $100 profit and puts it in a savings fund yielding 10% each year. The interest begins generating its own interest year after year.',
        connectionTitle: 'Business Connection',
        conceptTitle: 'COMPOUND INTEREST',
        conceptExplanation: 'Compound growth earns returns on both initial principal and accumulated returns, creating exponential wealth over time.',
        conceptMapping: {
          realWorldIcon: 'trending-up',
          realWorldLabel: 'Rolling Snowball',
          arrowLabel: 'Compounds as',
          techIcon: 'dollar-sign',
          techLabel: 'A = P(1 + r/n)^(nt)'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Money plant growing out of coins',
        mediaType: 'image',
        durationTimestamp: '03:15 / 04:00',
        keyTakeaway: 'Time in the market beats timing the market thanks to compound interest.'
      }
    ]
  },
  {
    id: 'ai-neural-networks',
    title: "AI & Neural Networks: The Gourmet Chef's Kitchen",
    topic: 'How Deep Learning Networks Learn from Feedback',
    category: 'AI & Tech',
    difficulty: 'Intermediate',
    durationMinutes: 10,
    style: 'Adventure',
    language: 'English (US)',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
    description: 'See how millions of artificial neurons work together to recognize cats, translate speech, and drive cars.',
    summaryQuote: 'AI is simply a giant recipe with billions of dials that gently tune themselves every time the soup tastes slightly off.',
    progressPercent: 0,
    currentChapter: 1,
    totalChapters: 4,
    scenes: [
      {
        id: 'ai-1',
        sceneNumber: 1,
        title: 'Tasting the Broth (Forward Propagation)',
        storyText: 'Apprentice chefs in a row pass a soup bowl down the line. Each chef tastes it and adds a pinch of salt or pepper based on their personal sensitivity.',
        connectionTitle: 'AI Connection',
        conceptTitle: 'FORWARD PROPAGATION',
        conceptExplanation: 'Input features pass through layers of nodes, multiplied by weights and passed through activation functions to calculate a final prediction.',
        conceptMapping: {
          realWorldIcon: 'soup',
          realWorldLabel: 'Soup Passed Down Assembly Line',
          arrowLabel: 'Computes',
          techIcon: 'network',
          techLabel: 'Layer-by-Layer Activation (W·x + b)'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Glowing neural connections and synapses',
        mediaType: 'image',
        durationTimestamp: '01:00 / 03:00',
        keyTakeaway: 'Data flows forward to produce an initial guess.'
      },
      {
        id: 'ai-2',
        sceneNumber: 2,
        title: 'The Head Chef’s Critique (Backpropagation & Loss)',
        storyText: "The master chef takes a sip, grimaces, and yells 'Too salty by 15%!'. Each apprentice chef adjusts their salt shaker dial by a tiny amount for the next batch.",
        connectionTitle: 'AI Connection',
        conceptTitle: 'BACKPROPAGATION & GRADIENT DESCENT',
        conceptExplanation: 'The loss function computes the prediction error, and gradients are propagated backwards to adjust weights in the direction of lower error.',
        conceptMapping: {
          realWorldIcon: 'sliders',
          realWorldLabel: 'Dialing Down the Salt Shaker',
          arrowLabel: 'Optimizes',
          techIcon: 'git-commit',
          techLabel: 'Weight Update via Gradient Descent'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Code interface and AI algorithms visualized',
        mediaType: 'image',
        durationTimestamp: '02:40 / 03:00',
        keyTakeaway: 'Learning is the iterative tuning of weights to minimize error.'
      }
    ]
  },
  {
    id: 'electricity-basics',
    title: 'Electricity: The Electron Water Park',
    topic: 'Voltage, Current, & Resistance (Ohm’s Law)',
    category: 'Physics',
    difficulty: 'Beginner',
    durationMinutes: 8,
    style: 'Real Life',
    language: 'English (US)',
    coverImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    description: 'Ride along the water slides to master volts, amps, and ohms with zero confusion.',
    summaryQuote: 'Voltage is the water pressure at the top of the slide; Current is the torrent of water rushing through.',
    progressPercent: 0,
    currentChapter: 1,
    totalChapters: 3,
    scenes: [
      {
        id: 'elec-1',
        sceneNumber: 1,
        title: 'The Water Tower Pressure (Voltage)',
        storyText: 'A high water tank pushing water down a narrow pipe creates massive pressure. The higher the tank, the harder the water wants to squirt out.',
        connectionTitle: 'Physics Connection',
        conceptTitle: 'VOLTAGE (V)',
        conceptExplanation: 'Voltage is electrical potential difference—the force that pushes electric charge through a conductor.',
        conceptMapping: {
          realWorldIcon: 'gauge',
          realWorldLabel: 'Water Height / Pressure',
          arrowLabel: 'Drives',
          techIcon: 'zap',
          techLabel: 'Voltage (Volts)'
        },
        mediaUrl: 'https://images.unsplash.com/photo-1558441719-8b489c6ef2d1?auto=format&fit=crop&w=1200&q=80',
        mediaAlt: 'Water tower and pipes demonstrating pressure',
        mediaType: 'image',
        durationTimestamp: '01:00 / 02:40',
        keyTakeaway: 'Voltage is the push that makes electricity move.'
      }
    ]
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'quick-learner',
    title: 'Quick Learner',
    icon: 'bolt',
    colorTheme: 'secondary',
    description: 'Completed your first 5-minute story in a single sitting.',
    unlocked: true,
    unlockedAt: '2 days ago'
  },
  {
    id: 'science-hero',
    title: 'Science Hero',
    icon: 'science',
    colorTheme: 'tertiary',
    description: 'Mastered 3 quantum and physics conceptual stories.',
    unlocked: true,
    unlockedAt: 'Yesterday'
  },
  {
    id: 'story-master',
    title: 'Story Master',
    icon: 'menu_book',
    colorTheme: 'primary',
    description: 'Finished 30+ interactive narrative learning chapters.',
    unlocked: true,
    unlockedAt: 'Today'
  },
  {
    id: 'curious-mind',
    title: 'Concept Hacker',
    icon: 'psychology',
    colorTheme: 'neutral',
    description: 'Created 5 custom stories with custom analogies.',
    unlocked: false
  },
  {
    id: 'streak-titan',
    title: '7-Day Titan',
    icon: 'local_fire_department',
    colorTheme: 'tertiary',
    description: 'Maintained a daily learning streak for 7 consecutive days.',
    unlocked: true,
    unlockedAt: 'Today'
  },
  {
    id: 'quiz-ace',
    title: 'Quiz Ace',
    icon: 'military_tech',
    colorTheme: 'secondary',
    description: 'Scored 100% on 10 story comprehension checkpoints.',
    unlocked: false
  }
];

export const INITIAL_USER_STATS: UserStats = {
  storiesCompleted: 32,
  avgScore: 87,
  learningTimeHours: 12.5,
  streakDays: 7,
  weeklyProgress: [
    { day: 'M', percent: 40, label: '40%' },
    { day: 'T', percent: 80, label: '80%', isToday: true },
    { day: 'W', percent: 60, label: '60%' },
    { day: 'T', percent: 90, label: '90%' },
    { day: 'F', percent: 30, label: '30%' },
    { day: 'S', percent: 50, label: '50%' },
    { day: 'S', percent: 10, label: '10%' }
  ]
};

export const POPULAR_TAGS = ['AI', 'Electricity', 'Economics', 'Quantum', 'TCP/IP', 'Biology', 'Blockchain', 'Psychology'];
