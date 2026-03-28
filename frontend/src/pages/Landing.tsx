import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sprout, Search, ArrowRight, Shield, Zap, Globe, LayoutGrid, CheckCircle2, ChevronRight, Droplets, Tractor } from 'lucide-react';
import { useEffect, useState } from 'react';

function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Landing() {
  const stats = [
    { value: 28000, suffix: '+', label: 'Agricultural Products', icon: Sprout },
    { value: 420, suffix: '+', label: 'Verified Suppliers', icon: Globe },
    { value: 85, suffix: '', label: 'Crop Categories', icon: Zap },
    { value: 99.9, suffix: '%', label: 'Product Purity', icon: Shield },
  ];

  const categories = [
    { name: 'Seeds', icon: Sprout },
    { name: 'Fertilizers', icon: Droplets },
    { name: 'Pesticides', icon: Shield },
    { name: 'Herbicides', icon: Shield },
    { name: 'Equipment', icon: Tractor },
    { name: 'Irrigation', icon: Droplets },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8"
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Agricultural Inputs, Direct to Farm</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight"
          >
            Smarter Procurement for<br />
            <span className="text-primary"> Precision Agriculture</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-surface-400 mb-10 max-w-2xl mx-auto"
          >
            Source high-quality seeds, chemicals, and equipment from verified global suppliers. 
            EPA-registered products with full transparency and direct-to-farm logistics.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/products" className="btn-primary w-full sm:w-auto">
              <Search className="w-5 h-5" />
              Browse Inputs
            </Link>
            <Link to="/register" className="btn-secondary w-full sm:w-auto">
              <ArrowRight className="w-5 h-5" />
              Start Sourcing
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface border-y border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary">
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-surface-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Input Categories</h2>
            <p className="text-surface-400">Everything you need for a successful growing season.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <Link key={i} to={`/products?category=${cat.name}`} className="group p-6 bg-surface border border-surface-200 rounded-xl hover:border-primary/50 transition-all card-hover">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary group-hover:bg-primary/20 transition-colors">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium text-white group-hover:text-primary transition-colors">{cat.name}</h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary">
                  Explore <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
