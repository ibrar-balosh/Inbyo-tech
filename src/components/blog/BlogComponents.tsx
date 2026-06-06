import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, X, Clock, Calendar, ArrowRight, ChevronRight, Tag,
  Mail, Send, Linkedin, Facebook, Twitter, MessageCircle,
  BookOpen, User, Sparkles, TrendingUp, ArrowUpRight, Link2, Check
} from 'lucide-react';
import type { Blog } from '../../data/blogs';

/* ─────────────── READING PROGRESS BAR ─────────────── */
export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / totalHeight) * 100;
      setProgress(Math.min(scrolled, 100));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-gray-100/50">
      <motion.div
        className="h-full bg-gradient-to-r from-primary via-blue-400 to-primary"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}

/* ─────────────── CATEGORY FILTER ─────────────── */
const CATEGORIES = [
  'All', 'Web Development', 'AI', 'SaaS', 'Startups', 'React',
  'Next.js', 'UI/UX', 'SEO', 'Digital Marketing'
];

interface CategoryFilterProps {
  selected: string;
  onChange: (cat: string) => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat, i) => (
        <motion.button
          key={cat}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03, duration: 0.3 }}
          onClick={() => onChange(cat)}
          className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer border ${
            selected === cat
              ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
              : 'bg-white text-gray-500 border-gray-200 hover:border-primary/40 hover:text-primary hover:shadow-md'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
}

/* ─────────────── BLOG SEARCH ─────────────── */
interface BlogSearchProps {
  value: string;
  onChange: (val: string) => void;
}

export function BlogSearch({ value, onChange }: BlogSearchProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
      className="relative w-full max-w-md"
    >
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search articles..."
        className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 text-gray-400 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </motion.div>
  );
}

/* ─────────────── BLOG CARD ─────────────── */
interface BlogCardProps {
  blog: Blog;
  index: number;
  onSelect: (slug: string) => void;
}

export function BlogCard({ blog, index, onSelect }: BlogCardProps) {
  const date = new Date(blog.publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(blog.slug)}
      className="group cursor-pointer bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500"
      whileHover={{ y: -6 }}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-primary uppercase tracking-wider">
          {blog.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="font-sans text-base font-extrabold text-gray-900 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {blog.title}
        </h3>
        <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2">
          {blog.excerpt}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-gray-50">
          <div className="flex items-center gap-3 text-xs text-gray-400 font-semibold">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{blog.readTime}</span>
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{date}</span>
          </div>
          <span className="text-primary text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Read <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* ─────────────── FEATURED BLOG CARD ─────────────── */
interface FeaturedBlogCardProps {
  blog: Blog;
  onSelect: (slug: string) => void;
}

export function FeaturedBlogCard({ blog, onSelect }: FeaturedBlogCardProps) {
  const date = new Date(blog.publishedAt).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric'
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(blog.slug)}
      className="group cursor-pointer relative rounded-2xl overflow-hidden bg-gray-950 border border-gray-800/50"
      whileHover={{ scale: 1.005 }}
    >
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[380px]">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-gray-950/30 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-gray-950" />
        </div>

        {/* Content */}
        <div className="relative p-8 md:p-10 flex flex-col justify-center space-y-5">
          <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/30">
              Featured
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-[10px] font-bold uppercase tracking-wider">
              {blog.category}
            </span>
          </div>

          <h2 className="font-sans text-2xl md:text-3xl font-black text-white leading-tight tracking-tight">
            {blog.title}
          </h2>

          <p className="text-gray-400 text-sm font-medium leading-relaxed line-clamp-3">
            {blog.excerpt}
          </p>

          <div className="flex items-center gap-4 text-xs text-gray-500 font-semibold">
            <div className="flex items-center gap-2">
              <img src={blog.author.avatar} alt={blog.author.name} className="w-6 h-6 rounded-full" />
              <span className="text-gray-300">{blog.author.name}</span>
            </div>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{blog.readTime}</span>
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{date}</span>
          </div>

          <motion.button
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-bold transition-all w-fit shadow-lg shadow-primary/25 cursor-pointer"
            whileHover={{ x: 4 }}
          >
            Read Article <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

/* ─────────────── NEWSLETTER CTA ─────────────── */
export function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(''); }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative rounded-2xl overflow-hidden bg-gray-950 p-8 md:p-12 border border-gray-800/50"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/30">
          <Sparkles className="h-3 w-3" /> Newsletter
        </div>
        <h3 className="font-sans text-2xl md:text-3xl font-black text-white tracking-tight">
          Stay Ahead of Technology Trends
        </h3>
        <p className="text-gray-400 text-sm font-medium leading-relaxed">
          Get exclusive insights on web development, AI, and business growth delivered to your inbox weekly.
        </p>

        {submitted ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center justify-center gap-2 text-green-400 font-bold text-sm py-4">
            <Check className="h-5 w-5" /> Thank you! You're subscribed.
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-gray-700 text-white text-sm font-medium placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
            >
              Subscribe <Send className="h-3.5 w-3.5" />
            </motion.button>
          </form>
        )}
      </div>
    </motion.section>
  );
}

/* ─────────────── SHARE BUTTONS ─────────────── */
interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const links = [
    { icon: Linkedin, label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, color: 'hover:text-[#0A66C2]' },
    { icon: Twitter, label: 'X', href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`, color: 'hover:text-gray-900' },
    { icon: Facebook, label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, color: 'hover:text-[#1877F2]' },
    { icon: MessageCircle, label: 'WhatsApp', href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`, color: 'hover:text-[#25D366]' },
  ];

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">Share</span>
      {links.map(({ icon: Icon, label, href, color }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.15, y: -2 }}
          whileTap={{ scale: 0.9 }}
          className={`p-2 rounded-lg border border-gray-200 text-gray-400 ${color} hover:border-gray-300 hover:shadow-md transition-all`}
          title={`Share on ${label}`}
        >
          <Icon className="h-4 w-4" />
        </motion.a>
      ))}
      <motion.button
        onClick={copyLink}
        whileHover={{ scale: 1.15, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="p-2 rounded-lg border border-gray-200 text-gray-400 hover:text-primary hover:border-gray-300 hover:shadow-md transition-all cursor-pointer"
        title="Copy link"
      >
        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Link2 className="h-4 w-4" />}
      </motion.button>
    </div>
  );
}

/* ─────────────── RELATED POSTS ─────────────── */
interface RelatedPostsProps {
  currentBlog: Blog;
  allBlogs: Blog[];
  onSelect: (slug: string) => void;
}

export function RelatedPosts({ currentBlog, allBlogs, onSelect }: RelatedPostsProps) {
  const related = allBlogs
    .filter(b => b.id !== currentBlog.id && (b.category === currentBlog.category || b.tags.some(t => currentBlog.tags.includes(t))))
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="space-y-8">
      <h3 className="font-sans text-2xl font-black text-gray-900 tracking-tight uppercase">
        Related <span className="text-primary">Articles</span>
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        {related.map((blog, i) => (
          <BlogCard key={blog.id} blog={blog} index={i} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

/* ─────────────── TABLE OF CONTENTS ─────────────── */
interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('');

  const headings: TOCItem[] = [];
  const regex = /<h([23])[^>]*(?:id="([^"]*)")?[^>]*>(.*?)<\/h[23]>/gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const text = match[3].replace(/<[^>]*>/g, '');
    const id = match[2] || text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    headings.push({ id, text, level: parseInt(match[1]) });
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 }
    );

    headings.forEach(h => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [content]);

  if (headings.length < 3) return null;

  return (
    <nav className="hidden xl:block sticky top-28 space-y-3 max-h-[70vh] overflow-y-auto pr-4">
      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] font-mono mb-4">
        On This Page
      </h4>
      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className={`block text-xs font-semibold transition-all duration-200 py-1 border-l-2 ${
            h.level === 3 ? 'pl-6' : 'pl-3'
          } ${
            activeId === h.id
              ? 'text-primary border-primary'
              : 'text-gray-400 border-transparent hover:text-gray-600 hover:border-gray-300'
          }`}
        >
          {h.text}
        </a>
      ))}
    </nav>
  );
}

/* ─────────────── BLOG DETAIL CTA ─────────────── */
interface BlogCTAProps {
  onContactClick?: () => void;
}

export function BlogCTA({ onContactClick }: BlogCTAProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative rounded-2xl overflow-hidden bg-primary p-10 md:p-14 text-center space-y-6"
    >
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/5 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-white/5 rounded-full blur-xl pointer-events-none" />

      <h3 className="font-sans text-2xl md:text-3xl font-black text-white tracking-tight relative z-10">
        Need a Professional Web Application?
      </h3>
      <p className="text-blue-100 text-sm font-semibold max-w-lg mx-auto leading-relaxed relative z-10">
        Partner with our team of expert engineers to build scalable, high-performance digital products that drive real business results.
      </p>
      <motion.button
        onClick={onContactClick}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="bg-white hover:bg-gray-50 text-primary px-8 py-4 rounded-lg text-sm font-extrabold tracking-tight shadow-xl transition-all cursor-pointer relative z-10 inline-flex items-center gap-2"
      >
        Book Free Consultation <ArrowUpRight className="h-4 w-4" />
      </motion.button>
    </motion.section>
  );
}
