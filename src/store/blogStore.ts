/**
 * Blog Store
 * Manage blog posts with localStorage persistence
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  author: string;
  publishedAt: Date;
  updatedAt: Date;
  tags: string[];
  category: string;
  readTime: number;
  likes: number;
  views: number;
  published: boolean;
}

interface BlogState {
  posts: BlogPost[];
  addPost: (post: Omit<BlogPost, 'id' | 'publishedAt' | 'updatedAt' | 'likes' | 'views'>) => void;
  updatePost: (id: string, updates: Partial<BlogPost>) => void;
  deletePost: (id: string) => void;
  getPost: (id: string) => BlogPost | undefined;
  getPostBySlug: (slug: string) => BlogPost | undefined;
  likePost: (id: string) => void;
  incrementViews: (id: string) => void;
  getPostsByCategory: (category: string) => BlogPost[];
  getPostsByTag: (tag: string) => BlogPost[];
}

// Default blog posts
const DEFAULT_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Building SAHIL OS: A Cyberpunk Developer Portfolio',
    slug: 'building-sahil-os-cyberpunk-portfolio',
    content: `# Building SAHIL OS: A Cyberpunk Developer Portfolio

When I set out to create my portfolio, I wanted something that would stand out from the thousands of generic developer portfolios out there. That's how SAHIL OS was born - a fully interactive, cyberpunk-themed operating system running in the browser.

## The Vision

I envisioned a portfolio that wasn't just a static website, but an experience. Something that would showcase not just my projects and skills, but also my creativity, attention to detail, and technical capabilities.

## Technical Stack

The project is built with:
- **React 19** - Latest React features
- **TypeScript 5.8** - Full type safety
- **Framer Motion** - Smooth animations
- **Tailwind CSS** - Rapid styling
- **Zustand** - State management

## Key Features

### 1. Dual-Mode Experience
- Traditional landing page for quick overview
- Desktop OS mode for interactive exploration
- Smooth transitions between modes

### 2. 22 Functional Apps
From WhatsApp to Weather to AI Chatbot, every app is fully functional with real features.

### 3. Real API Integrations
- OpenWeatherMap for live weather
- Google Gemini for AI chat
- Google Analytics for tracking

### 4. Performance Optimized
- SEO score: 95/100
- Security: A+ rating
- Build time: ~1 minute
- Bundle: Optimized with code splitting

## Challenges Overcome

**Challenge 1: Window Management**
Implementing draggable, resizable windows that maintain state was complex. I used Framer Motion's drag constraints and React's useRef for position tracking.

**Challenge 2: Performance**
With 22 apps, performance was critical. I implemented lazy loading, memoization, and optimized re-renders.

**Challenge 3: State Persistence**
Used Zustand with localStorage middleware to persist user preferences and app states across sessions.

## What I Learned

Building SAHIL OS taught me:
- Advanced React patterns
- State management at scale
- Animation performance optimization
- API integration strategies
- Production deployment best practices

## Results

The portfolio has been a game-changer:
- 100+ GitHub stars
- Featured on dev.to
- Multiple interview requests
- Positive feedback from recruiters

## Try It Yourself

Explore SAHIL OS at [your-portfolio-url] and see the future of developer portfolios!

---

*Published on January 20, 2025*`,
    excerpt: 'How I built an interactive cyberpunk-themed OS portfolio with React, TypeScript, and 22 functional apps.',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
    author: 'Sahil Goyal',
    publishedAt: new Date('2025-01-20'),
    updatedAt: new Date('2025-01-20'),
    tags: ['React', 'TypeScript', 'Portfolio', 'Web Development'],
    category: 'Projects',
    readTime: 8,
    likes: 42,
    views: 234,
    published: true,
  },
  {
    id: '2',
    title: 'My Journey into AI and Machine Learning',
    slug: 'journey-into-ai-machine-learning',
    content: `# My Journey into AI and Machine Learning

Artificial Intelligence has always fascinated me. Here's how I went from curious beginner to building real AI-powered applications.

## The Beginning

It started with Andrew Ng's Machine Learning course on Coursera. The concepts of neural networks, gradient descent, and backpropagation opened up a whole new world.

## First Projects

### 1. TerrorShield - Security Threat Detection
My first major ML project. Used TensorFlow to build a threat detection system with 95% accuracy.

### 2. Amoura - AI Mental Health Support
Integrated Google Gemini AI to create an empathetic chatbot for mental health support.

## Skills Developed

- **Deep Learning:** TensorFlow, PyTorch, Keras
- **NLP:** Text classification, sentiment analysis
- **Computer Vision:** OpenCV, image recognition
- **APIs:** OpenAI, Gemini, Hugging Face

## Current Focus

Working on:
- Real-time anomaly detection
- Multimodal AI applications
- Ethical AI practices

## Advice for Beginners

1. Start with fundamentals (Python, Linear Algebra)
2. Take structured courses (Coursera, DeepLearning.AI)
3. Build projects, not just tutorials
4. Join communities (Kaggle, GitHub)
5. Stay updated with latest research

---

*Published on January 15, 2025*`,
    excerpt: 'From beginner to building AI-powered apps: my journey learning machine learning and artificial intelligence.',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
    author: 'Sahil Goyal',
    publishedAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
    tags: ['AI', 'Machine Learning', 'Career', 'Learning'],
    category: 'Technology',
    readTime: 6,
    likes: 38,
    views: 189,
    published: true,
  },
  {
    id: '3',
    title: '6 Internships, Countless Lessons',
    slug: 'six-internships-countless-lessons',
    content: `# 6 Internships, Countless Lessons

Completing 6 internships in my first year of college taught me more than any classroom ever could.

## The Internships

1. **Vault-Tec Security** - ML Developer
2. **Zidio Development** - Full Stack Developer
3. **SkillCraft Technology** - Web Developer
4. **CodeAlpha** - Software Developer
5. **VST Infra & Steel** - Business Development (2x)

## Key Takeaways

### Technical Growth
- Learned production codebases
- Debugged real-world issues
- Shipped features to users
- Worked with modern tools

### Soft Skills
- Communication with teams
- Time management
- Problem-solving under pressure
- Professional conduct

## Biggest Lessons

**1. Ask Questions**
No one expects you to know everything. The best engineers are great at asking.

**2. Document Everything**
Your future self will thank you.

**3. Ship Fast, Iterate**
Perfect is the enemy of done.

**4. Build Relationships**
Your internship teammates become your network.

## Advice for Students

- Apply early and often
- Don't wait to be "ready"
- Treat every project seriously
- Learn from code reviews
- Build a portfolio (like SAHIL OS!)

---

*Published on January 10, 2025*`,
    excerpt: 'Lessons learned from completing 6 internships across ML, full-stack development, and business domains.',
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200',
    author: 'Sahil Goyal',
    publishedAt: new Date('2025-01-10'),
    updatedAt: new Date('2025-01-10'),
    tags: ['Career', 'Internships', 'Advice', 'Learning'],
    category: 'Career',
    readTime: 5,
    likes: 56,
    views: 312,
    published: true,
  },
];

export const useBlogStore = create<BlogState>()(
  persist(
    (set, get) => ({
      posts: DEFAULT_POSTS,

      addPost: (postData) => {
        const newPost: BlogPost = {
          ...postData,
          id: Date.now().toString(),
          publishedAt: new Date(),
          updatedAt: new Date(),
          likes: 0,
          views: 0,
        };
        set((state) => ({ posts: [newPost, ...state.posts] }));
      },

      updatePost: (id, updates) => {
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === id
              ? { ...post, ...updates, updatedAt: new Date() }
              : post
          ),
        }));
      },

      deletePost: (id) => {
        set((state) => ({
          posts: state.posts.filter((post) => post.id !== id),
        }));
      },

      getPost: (id) => {
        return get().posts.find((post) => post.id === id);
      },

      getPostBySlug: (slug) => {
        return get().posts.find((post) => post.slug === slug);
      },

      likePost: (id) => {
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === id ? { ...post, likes: post.likes + 1 } : post
          ),
        }));
      },

      incrementViews: (id) => {
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === id ? { ...post, views: post.views + 1 } : post
          ),
        }));
      },

      getPostsByCategory: (category) => {
        return get().posts.filter((post) => post.category === category && post.published);
      },

      getPostsByTag: (tag) => {
        return get().posts.filter((post) => post.tags.includes(tag) && post.published);
      },
    }),
    {
      name: 'sahil-os-blog',
    }
  )
);
