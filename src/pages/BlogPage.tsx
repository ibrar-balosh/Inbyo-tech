import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ABSTRACT_SHARDS } from '../data';
import { BLOGS } from '../data/blogs';
import {
  BlogCard,
  FeaturedBlogCard,
  CategoryFilter,
  BlogSearch,
  NewsletterCTA
} from '../components/blog/BlogComponents';

interface BlogPageProps {
  onBlogSelect: (slug: string) => void;
}

export default function BlogPage({ onBlogSelect }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter blogs based on search and category
  const filteredBlogs = useMemo(() => {
    return BLOGS.filter(blog => {
      const matchesSearch = 
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const featuredBlog = BLOGS.find(b => b.featured) || BLOGS[0];
  const showFeatured = searchQuery === '' && selectedCategory === 'All';
  const gridBlogs = showFeatured ? filteredBlogs.filter(b => b.id !== featuredBlog.id) : filteredBlogs;

  return (
    <div className="relative min-h-[80vh] flex flex-col bg-white overflow-hidden py-24 lg:py-36">
      {/* Decorative background */}
      <div className="absolute right-0 top-0 w-1/2 opacity-20 select-none pointer-events-none z-0 hidden lg:block translate-y-[-10%] translate-x-[10%]">
        <img 
          alt="Abstract Tech Shards" 
          className="w-full h-auto object-contain" 
          src={ABSTRACT_SHARDS}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10 w-full space-y-24">
        
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-6"
        >
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] block font-mono">
            // Intelligence Center
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-gray-950 uppercase leading-[0.95]">
            Insights, Trends & <br className="hidden sm:block" />
            <span className="text-primary italic font-serif lowercase tracking-normal">Development Guides</span>
          </h1>
          <p className="font-sans text-base sm:text-lg lg:text-xl text-gray-500 font-medium leading-relaxed max-w-2xl">
            Latest articles on web development, AI, SaaS, startups, React, Next.js and business growth. Engineering insights from our lead architects.
          </p>
        </motion.div>

        {/* Search & Filter Controls */}
        <div className="space-y-8 sticky top-20 z-30 bg-white/90 backdrop-blur-md py-4 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
            <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
            <BlogSearch value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>

        {/* Featured Blog */}
        {showFeatured && featuredBlog && (
          <section>
            <FeaturedBlogCard blog={featuredBlog} onSelect={onBlogSelect} />
          </section>
        )}

        {/* Blog Grid */}
        <section className="space-y-12">
          {filteredBlogs.length > 0 && !showFeatured && (
            <h3 className="font-sans text-2xl font-black text-gray-900 tracking-tight">
              Results for {selectedCategory !== 'All' ? `"${selectedCategory}"` : 'All Categories'}
            </h3>
          )}
          
          {gridBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridBlogs.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog} index={index} onSelect={onBlogSelect} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
              <div className="text-4xl">🔍</div>
              <h3 className="text-xl font-bold text-gray-900">No articles found</h3>
              <p className="text-gray-500">Try adjusting your search or category filters.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="text-primary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

        {/* Newsletter Section */}
        <NewsletterCTA />

      </div>
    </div>
  );
}
