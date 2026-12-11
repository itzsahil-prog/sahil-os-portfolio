import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Search,
  ArrowLeft,
  Heart,
  Eye,
  Clock,
  Calendar,
  Tag,
  Folder,
  Share2,
  Bookmark,
  TrendingUp,
} from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';
import { MarkdownRenderer } from '../ui/MarkdownRenderer';
import { LoadingSkeleton } from '../ui/LoadingSkeleton';
import { showToast } from '../ui/Toast';
import { useBlogStore, type BlogPost } from '../../store/blogStore';
import { debounce } from '../../utils/performance';

export function BlogApp() {
  const { posts, likePost, incrementViews } = useBlogStore();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [savedPostIds, setSavedPostIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sahil-os-saved-posts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Debounce search to avoid filtering on every keystroke
  const debouncedSetSearchQuery = useMemo(
    () => debounce((value: string) => setDebouncedSearchQuery(value), 300),
    []
  );

  const publishedPosts = posts.filter((post) => post.published);

  
  const filteredPosts = publishedPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(debouncedSearchQuery.toLowerCase()));

    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);

    return matchesSearch && matchesCategory && matchesTag;
  });

  
  const categories = Array.from(new Set(publishedPosts.map((post) => post.category)));

  
  const allTags = Array.from(
    new Set(publishedPosts.flatMap((post) => post.tags))
  );

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    incrementViews(post.id);
  };

  const handleBackToList = () => {
    setSelectedPost(null);
  };

  const handleLike = (postId: string) => {
    likePost(postId);
    showToast('Post liked!', 'success');
  };

  const handleToggleSave = (postId: string) => {
    setSavedPostIds((prev) => {
      const exists = prev.includes(postId);
      const next = exists ? prev.filter((id) => id !== postId) : [...prev, postId];
      try {
        localStorage.setItem('sahil-os-saved-posts', JSON.stringify(next));
      } catch (storageError) {
        console.error('Failed to save to localStorage:', storageError);
      }
      showToast(exists ? 'Removed from saved posts' : 'Post saved!', 'success');
      return next;
    });
  };

  const handleShare = async (post: BlogPost) => {
    const shareUrl = `${window.location.origin}/#blog-${post.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.excerpt, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Post link copied to clipboard!', 'success');
      }
    } catch {
      showToast('Share cancelled', 'info');
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-gray-900 via-blue-900/10 to-gray-900">
      <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gradient-to-r from-blue-900/20 to-cyan-900/20">
        <div className="flex items-center gap-3">
          {selectedPost && (
            <CyberButton
              onClick={handleBackToList}
              variant="ghost"
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
            </CyberButton>
          )}
          <BookOpen className="w-6 h-6 text-blue-400" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {selectedPost ? selectedPost.title : 'Blog'}
          </h1>
        </div>
        {!selectedPost && (
          <CyberBadge variant="info">
            {publishedPosts.length} {publishedPosts.length === 1 ? 'Post' : 'Posts'}
          </CyberBadge>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!selectedPost ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
          >
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => {
                      const value = e.target.value;
                      setSearchQuery(value);
                      debouncedSetSearchQuery(value);
                    }}
                    className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <CyberButton
                    variant={!selectedCategory ? 'primary' : 'ghost'}
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs"
                  >
                    All Categories
                  </CyberButton>
                  {categories.map((category) => (
                    <CyberButton
                      key={category}
                      variant={selectedCategory === category ? 'primary' : 'ghost'}
                      onClick={() => setSelectedCategory(category)}
                      className="text-xs gap-1"
                    >
                      <Folder className="w-3 h-3" />
                      {category}
                    </CyberButton>
                  ))}
                </div>
                {allTags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {allTags.slice(0, 8).map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                        className={`text-xs px-2 py-1 rounded transition-colors ${
                          selectedTag === tag
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500'
                            : 'bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CyberCard
                      onClick={() => handlePostClick(post)}
                      className="cursor-pointer hover:border-blue-500 transition-all group"
                    >
                      {post.coverImage && (
                        <div className="relative h-48 overflow-hidden rounded-t-lg">
                          <img
                            loading="lazy"
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                        </div>
                      )}
                      <div className="p-4 space-y-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CyberBadge variant="info" className="text-[10px]">
                            {post.category}
                          </CyberBadge>
                          <span className="text-xs text-gray-500">
                            {formatDate(post.publishedAt)}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-gray-400 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.readTime} min
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {post.views}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CyberCard>
                  </motion.div>
                ))}
              </div>

              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No posts found</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="post"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
          >
            <div className="max-w-4xl mx-auto p-6 space-y-6">
              {selectedPost.coverImage && (
                <div className="relative h-96 overflow-hidden rounded-lg">
                  <img
                    loading="lazy"
                    src={selectedPost.coverImage}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                </div>
              )}
              <div className="space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <CyberBadge variant="info">{selectedPost.category}</CyberBadge>
                  {selectedPost.tags.map((tag) => (
                    <span key={tag} className="text-xs text-gray-500">
                      #{tag}
                    </span>
                  ))}
                </div>

                <h1 className="text-4xl font-bold text-white">
                  {selectedPost.title}
                </h1>

                <div className="flex items-center gap-6 text-sm text-gray-400">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {formatDate(selectedPost.publishedAt)}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {selectedPost.readTime} min read
                  </span>
                  <span className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    {selectedPost.views} views
                  </span>
                </div>
              </div>
              <CyberCard className="p-8">
                <MarkdownRenderer content={selectedPost.content} />
              </CyberCard>
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="flex items-center gap-4">
                  <CyberButton
                    onClick={() => handleLike(selectedPost.id)}
                    variant="ghost"
                    className="gap-2"
                  >
                    <Heart className="w-5 h-5" />
                    {selectedPost.likes}
                  </CyberButton>
                  <CyberButton
                    onClick={() => handleToggleSave(selectedPost.id)}
                    variant="ghost"
                    className="gap-2"
                  >
                    <Bookmark className={`w-5 h-5 ${savedPostIds.includes(selectedPost.id) ? 'fill-current text-cyber-lime' : ''}`} />
                    {savedPostIds.includes(selectedPost.id) ? 'Saved' : 'Save'}
                  </CyberButton>
                  <CyberButton
                    onClick={() => handleShare(selectedPost)}
                    variant="ghost"
                    className="gap-2"
                  >
                    <Share2 className="w-5 h-5" />
                    Share
                  </CyberButton>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
