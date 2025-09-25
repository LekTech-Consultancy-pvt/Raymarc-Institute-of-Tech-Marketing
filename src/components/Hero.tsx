import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Award, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const floatingElements = [
    { icon: Star, delay: 0, x: 100, y: -100 },
    { icon: Users, delay: 0.5, x: -120, y: -50 },
    { icon: Award, delay: 1, x: 150, y: 100 },
    { icon: TrendingUp, delay: 1.5, x: -100, y: 150 },
  ];

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-secondary/20 to-accent/30"
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Floating 3D Elements */}
      {floatingElements.map((element, index) => {
        const IconComponent = element.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0, rotateY: -90 }}
            animate={{
              opacity: 0.6,
              scale: 1,
              rotateY: 0,
              y: [0, -20, 0],
              rotateZ: [0, 5, -5, 0],
            }}
            transition={{
              delay: element.delay,
              duration: 1.5,
              y: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
              rotateZ: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
            }}
            className="absolute z-10 text-primary hidden lg:block"
            style={{
              left: `calc(50% + ${element.x}px)`,
              top: `calc(50% + ${element.y}px)`,
            }}
          >
            <div className="p-4 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 shadow-2xl">
              <IconComponent className="w-8 h-8" />
            </div>
          </motion.div>
        );
      })}

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                <Star className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">Top-Rated Training Institute</span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl leading-tight">
                Master the
                <motion.span
                //   animate={{
                //     background: [
                //       'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                //       'linear-gradient(45deg, #8b5cf6, #ec4899)',
                //       'linear-gradient(45deg, #ec4899, #3b82f6)',
                //     ],
                //   }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                  className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500"
                >
                  Future of Tech
                </motion.span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                Transform your career with cutting-edge courses in AI, Cybersecurity, Data Science,
                and more. Learn from industry experts and build skills that matter.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-primary text-primary-foreground px-8 py-4 rounded-xl flex items-center gap-3 shadow-2xl hover:shadow-primary/25 transition-all duration-300"
              >
                Start Learning Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-3 px-8 py-4 border border-border rounded-xl hover:bg-card transition-all duration-300"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-primary ml-1" />
                </div>
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="grid grid-cols-3 gap-8 pt-8"
            >
              {[
                { number: '10K+', label: 'Students' },
                { number: '50+', label: 'Courses' },
                { number: '95%', label: 'Success Rate' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl text-primary font-semibold">{stat.number}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Image */}
          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: -30 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{
                rotateY: [0, 5, 0, -5, 0],
                rotateX: [0, 2, 0, -2, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="/hero_img.jpg"
                  alt="Modern tech classroom"
                  className="w-full h-[500px] object-cover"
                  
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />

                {/* Floating UI Elements */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                  className="absolute top-6 right-6 bg-card/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-border/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-white">Live Classes</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2, duration: 0.8 }}
                  className="absolute bottom-6 left-6 bg-card/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-border/50"
                >
                  <div className="text-sm text-muted-foreground">Next Batch Starts</div>
                  <div className="text-primary font-semibold">Jan 15, 2025</div>
                </motion.div>
              </div>

              {/* 3D Floating Cards */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotateZ: [0, 2, -2, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-8 top-1/4 bg-card/90 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-border/50 hidden lg:block"
              >
                <div className="text-xl text-primary font-bold">AI</div>
                <div className="text-xs text-muted-foreground">Machine Learning</div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 15, 0],
                  rotateZ: [0, -2, 2, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-8 bottom-1/4 bg-card/90 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-border/50 hidden lg:block"
              >
                <div className="text-xl text-primary font-bold">🛡️</div>
                <div className="text-xs text-muted-foreground">Cybersecurity</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}