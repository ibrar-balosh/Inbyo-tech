import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Calendar, ChevronLeft, User } from 'lucide-react';
import { Blog } from '../data/blogs';
import { BLOGS } from '../data/blogs';
import {
  ReadingProgressBar,
  ShareButtons,
  RelatedPosts,
  TableOfContents,
  BlogCTA
} from '../components/blog/BlogComponents';

interface BlogDetailPageProps {
  slug: string;
  onBack: () => void;
  onContactClick: () => void;
  onSelectBlog: (slug: string) => void;
}

export default function BlogDetailPage({ slug, onBack, onContactClick, onSelectBlog }: BlogDetailPageProps) {
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const foundBlog = BLOGS.find(b => b.slug === slug);
    if (foundBlog) {
      setBlog(foundBlog);
      // SEO Meta Tags Simulation
      document.title = foundBlog.seoTitle || `${foundBlog.title} | Inbyo Tech`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', foundBlog.seoDescription || foundBlog.excerpt);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!blog) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Article not found</h2>
          <button onClick={onBack} className="text-primary hover:underline flex items-center gap-2 justify-center w-full">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </button>
        </div>
      </div>
    );
  }

  const date = new Date(blog.publishedAt).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="bg-white min-h-screen pb-24">
      <ReadingProgressBar />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gray-950">
        <div className="absolute inset-0 z-0">
          <img 
            src={blog.coverImage} 
            alt={blog.title} 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm font-semibold cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" /> Back to all articles
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/30">
              {blog.category}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-8"
          >
            {blog.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 text-gray-400 text-sm font-medium"
          >
            <div className="flex items-center gap-3">
              <img src={blog.author.avatar} alt={blog.author.name} className="w-10 h-10 rounded-full border-2 border-gray-800" />
              <div>
                <div className="text-white font-bold">{blog.author.name}</div>
                <div className="text-xs">{blog.author.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l border-gray-800 pl-6">
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {date}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {blog.readTime}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex flex-col xl:flex-row gap-16 relative">
          
          {/* Main Content */}
          <motion.article 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex-1 max-w-3xl xl:max-w-4xl prose prose-lg prose-blue prose-headings:font-black prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary-dark prose-img:rounded-xl prose-img:shadow-lg w-full"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Sidebar */}
          <aside className="xl:w-64 shrink-0 space-y-12">
            <div className="sticky top-28 space-y-12">
              <div className="space-y-4">
                <ShareButtons title={blog.title} url={window.location.href} />
              </div>
              <TableOfContents content={blog.content} />
              
              <div className="space-y-4 pt-8 border-t border-gray-100">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] font-mono">
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-semibold rounded-md border border-gray-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom Sections */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-24 mt-12">
        <RelatedPosts currentBlog={blog} allBlogs={BLOGS} onSelect={onSelectBlog} />
        <BlogCTA onContactClick={onContactClick} />
      </div>
    </div>
  );
}
