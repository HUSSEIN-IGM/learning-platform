// Mock data for development when backend is not available
export const mockLearningPaths = {
  learning_paths: [
    {
      id: 1,
      title: 'Introduction to React',
      description: 'Learn the basics of React including components, state, and props. Build your first React application from scratch.',
      category: 'web-development',
      difficulty: 'beginner',
      creator_username: 'admin',
      modules_count: 5,
      enrollments_count: 150,
      estimated_duration: 300,
      created_at: '2024-01-15T10:30:00.000Z',
      is_approved: true,
      is_featured: true,
      is_enrolled: true, // User is enrolled in this one
      progress: 40 // Progress percentage
    },
    {
      id: 2,
      title: 'Python for Data Science',
      description: 'Master Python programming for data analysis, visualization, and machine learning with popular libraries.',
      category: 'data-science',
      difficulty: 'intermediate',
      creator_username: 'data_expert',
      modules_count: 8,
      enrollments_count: 89,
      estimated_duration: 450,
      created_at: '2024-01-20T14:20:00.000Z',
      is_approved: true,
      is_featured: false,
      is_enrolled: false, // User is not enrolled
      progress: 0
    },
    {
      id: 3,
      title: 'Full Stack Web Development',
      description: 'Build complete web applications with frontend and backend technologies including React, Node.js, and databases.',
      category: 'web-development',
      difficulty: 'intermediate',
      creator_username: 'web_dev_guru',
      modules_count: 10,
      enrollments_count: 203,
      estimated_duration: 600,
      created_at: '2024-01-25T09:15:00.000Z',
      is_approved: true,
      is_featured: true,
      is_enrolled: true, // User is enrolled in this one
      progress: 75 // Progress percentage
    },
    {
      id: 4,
      title: 'Machine Learning Fundamentals',
      description: 'Understand the core concepts of machine learning and build your first ML models with Python.',
      category: 'data-science',
      difficulty: 'advanced',
      creator_username: 'ml_specialist',
      modules_count: 7,
      enrollments_count: 67,
      estimated_duration: 500,
      created_at: '2024-02-01T11:45:00.000Z',
      is_approved: true,
      is_featured: false,
      is_enrolled: false, // User is not enrolled
      progress: 0
    },
    {
      id: 5,
      title: 'Mobile App Development with React Native',
      description: 'Learn to build cross-platform mobile applications using React Native and modern development tools.',
      category: 'mobile-development',
      difficulty: 'intermediate',
      creator_username: 'mobile_dev',
      modules_count: 6,
      enrollments_count: 95,
      estimated_duration: 400,
      created_at: '2024-02-05T08:30:00.000Z',
      is_approved: true,
      is_featured: false,
      is_enrolled: true, // User is enrolled in this one
      progress: 20 // Progress percentage
    },
    {
      id: 6,
      title: 'DevOps Essentials',
      description: 'Master the fundamentals of DevOps including CI/CD, containerization, and cloud deployment.',
      category: 'devops',
      difficulty: 'intermediate',
      creator_username: 'devops_expert',
      modules_count: 8,
      enrollments_count: 78,
      estimated_duration: 480,
      created_at: '2024-02-08T13:15:00.000Z',
      is_approved: true,
      is_featured: true,
      is_enrolled: false, // User is not enrolled
      progress: 0
    }
  ],
  total: 6,
  pages: 1,
  current_page: 1
};

export const mockResources = {
  resources: [
    {
      id: 1,
      title: 'React Official Documentation',
      description: 'Complete documentation for React including guides, API reference, and examples.',
      url: 'https://reactjs.org/docs/getting-started.html',
      resource_type: 'document',
      contributor_username: 'admin',
      average_rating: 4.8,
      ratings_count: 45,
      created_at: '2024-01-10T08:00:00.000Z',
      is_approved: true
    },
    {
      id: 2,
      title: 'Python Crash Course Video',
      description: 'A comprehensive video tutorial series for Python beginners covering all basic concepts.',
      url: 'https://www.youtube.com/watch?v=example1',
      resource_type: 'video',
      contributor_username: 'python_teacher',
      average_rating: 4.5,
      ratings_count: 23,
      created_at: '2024-01-12T14:30:00.000Z',
      is_approved: true
    },
    {
      id: 3,
      title: 'Data Science Handbook',
      description: 'Free online book covering data science concepts with practical examples and code snippets.',
      url: 'https://jakevdp.github.io/PythonDataScienceHandbook/',
      resource_type: 'tutorial',
      contributor_username: 'data_scientist',
      average_rating: 4.7,
      ratings_count: 34,
      created_at: '2024-01-18T16:20:00.000Z',
      is_approved: true
    },
    {
      id: 4,
      title: 'Web Development Best Practices',
      description: 'Comprehensive guide to modern web development practices and coding standards.',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Guide',
      resource_type: 'article',
      contributor_username: 'web_expert',
      average_rating: 4.6,
      ratings_count: 28,
      created_at: '2024-01-22T10:15:00.000Z',
      is_approved: true
    },
    {
      id: 5,
      title: 'Mobile Development Podcast',
      description: 'Weekly podcast discussing mobile development trends, tools, and best practices.',
      url: 'https://open.spotify.com/show/example-mobile-podcast',
      resource_type: 'podcast',
      contributor_username: 'mobile_dev',
      average_rating: 4.4,
      ratings_count: 19,
      created_at: '2024-02-06T11:20:00.000Z',
      is_approved: true
    },
    {
      id: 6,
      title: 'DevOps Deployment Guide',
      description: 'Step-by-step guide to deploying applications using modern DevOps practices and tools.',
      url: 'https://example.com/devops-deployment-guide',
      resource_type: 'tutorial',
      contributor_username: 'devops_expert',
      average_rating: 4.9,
      ratings_count: 31,
      created_at: '2024-02-09T09:45:00.000Z',
      is_approved: true
    }
  ],
  total: 6,
  pages: 1,
  current_page: 1
};

export const mockLeaderboard = {
  leaderboard: [
    {
      rank: 1,
      username: 'coding_wizard',
      points: 1250,
      xp: 12500,
      level: 12,
      badges_count: 8
    },
    {
      rank: 2,
      username: 'data_ninja',
      points: 980,
      xp: 9800,
      level: 10,
      badges_count: 6
    },
    {
      rank: 3,
      username: 'web_master',
      points: 870,
      xp: 8700,
      level: 9,
      badges_count: 5
    },
    {
      rank: 4,
      username: 'python_pro',
      points: 760,
      xp: 7600,
      level: 8,
      badges_count: 4
    },
    {
      rank: 5,
      username: 'js_expert',
      points: 650,
      xp: 6500,
      level: 7,
      badges_count: 3
    },
    {
      rank: 6,
      username: 'mobile_maestro',
      points: 580,
      xp: 5800,
      level: 6,
      badges_count: 3
    },
    {
      rank: 7,
      username: 'devops_dynamo',
      points: 520,
      xp: 5200,
      level: 6,
      badges_count: 2
    }
  ],
  total: 7,
  pages: 1,
  current_page: 1
};

export const mockChallenges = {
  challenges: [
    {
      id: 1,
      title: 'Complete 5 Modules',
      description: 'Finish any 5 modules across all learning paths to earn bonus points and a participation badge.',
      start_date: '2024-02-01T00:00:00.000Z',
      end_date: '2024-02-28T23:59:59.000Z',
      challenge_type: 'modules_completed',
      target_value: 5,
      points_reward: 100,
      badge_reward: 'Module Master',
      is_active: true
    },
    {
      id: 2,
      title: 'Share 3 Resources',
      description: 'Contribute to the community by sharing 3 valuable learning resources.',
      start_date: '2024-02-01T00:00:00.000Z',
      end_date: '2024-02-15T23:59:59.000Z',
      challenge_type: 'resources_shared',
      target_value: 3,
      points_reward: 150,
      badge_reward: 'Resource Sharer',
      is_active: true
    },
    {
      id: 3,
      title: 'Maintain 7-Day Streak',
      description: 'Check in and learn for 7 consecutive days to build your learning habit.',
      start_date: '2024-02-01T00:00:00.000Z',
      end_date: '2024-02-29T23:59:59.000Z',
      challenge_type: 'streak_days',
      target_value: 7,
      points_reward: 200,
      badge_reward: 'Consistent Learner',
      is_active: true
    },
    {
      id: 4,
      title: 'Complete First Learning Path',
      description: 'Finish your first complete learning path and earn your path completion badge.',
      start_date: '2024-01-01T00:00:00.000Z',
      end_date: '2024-12-31T23:59:59.000Z',
      challenge_type: 'paths_completed',
      target_value: 1,
      points_reward: 300,
      badge_reward: 'Path Pioneer',
      is_active: true
    }
  ]
};

export const mockUserStats = {
  points: 450,
  xp: 4500,
  level: 5,
  streak: 7,
  achievements_count: 3,
  learning_paths_completed: 2,
  resources_shared: 1,
  rank: 12,
  enrolled_paths_count: 3,
  in_progress_paths: 2,
  completed_paths: 1
};

export const mockUserAchievements = {
  achievements: [
    {
      id: 1,
      name: 'First Steps',
      description: 'Complete your first learning module',
      badge_icon: 'first-steps.png',
      points_reward: 50,
      achieved_at: '2024-01-15T10:30:00.000Z'
    },
    {
      id: 2,
      name: 'Path Explorer',
      description: 'Complete your first learning path',
      badge_icon: 'path-explorer.png',
      points_reward: 100,
      achieved_at: '2024-01-25T14:45:00.000Z'
    },
    {
      id: 3,
      name: 'Community Contributor',
      description: 'Share your first resource with the community',
      badge_icon: 'community-contributor.png',
      points_reward: 75,
      achieved_at: '2024-02-01T09:20:00.000Z'
    },
    {
      id: 4,
      name: 'Week Warrior',
      description: 'Maintain a 7-day learning streak',
      badge_icon: 'week-warrior.png',
      points_reward: 150,
      achieved_at: '2024-02-07T16:30:00.000Z'
    },
    {
      id: 5,
      name: 'Module Master',
      description: 'Complete 10 modules across all learning paths',
      badge_icon: 'module-master.png',
      points_reward: 200,
      achieved: false,
      progress: 7,
      target: 10
    }
  ]
};

export const mockEnrolledPaths = {
  enrolled_paths: [
    {
      id: 1,
      title: 'Introduction to React',
      description: 'Learn the basics of React including components, state, and props. Build your first React application from scratch.',
      category: 'web-development',
      difficulty: 'beginner',
      creator_username: 'admin',
      modules_count: 5,
      enrollments_count: 150,
      estimated_duration: 300,
      created_at: '2024-01-15T10:30:00.000Z',
      is_approved: true,
      is_featured: true,
      is_enrolled: true,
      progress: 40,
      enrolled_at: '2024-01-20T09:15:00.000Z',
      completed_modules: 2
    },
    {
      id: 3,
      title: 'Full Stack Web Development',
      description: 'Build complete web applications with frontend and backend technologies including React, Node.js, and databases.',
      category: 'web-development',
      difficulty: 'intermediate',
      creator_username: 'web_dev_guru',
      modules_count: 10,
      enrollments_count: 203,
      estimated_duration: 600,
      created_at: '2024-01-25T09:15:00.000Z',
      is_approved: true,
      is_featured: true,
      is_enrolled: true,
      progress: 75,
      enrolled_at: '2024-01-28T14:30:00.000Z',
      completed_modules: 7
    },
    {
      id: 5,
      title: 'Mobile App Development with React Native',
      description: 'Learn to build cross-platform mobile applications using React Native and modern development tools.',
      category: 'mobile-development',
      difficulty: 'intermediate',
      creator_username: 'mobile_dev',
      modules_count: 6,
      enrollments_count: 95,
      estimated_duration: 400,
      created_at: '2024-02-05T08:30:00.000Z',
      is_approved: true,
      is_featured: false,
      is_enrolled: true,
      progress: 20,
      enrolled_at: '2024-02-10T11:45:00.000Z',
      completed_modules: 1
    }
  ],
  total: 3,
  pages: 1,
  current_page: 1
};