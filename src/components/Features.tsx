import { motion } from 'framer-motion';
import { 
  Users, 
  Award, 
  Clock, 
  BookOpen, 
  Headphones, 
  Globe, 
  Zap, 
  TrendingUp,
  Target
} from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with 10+ years of experience in their respective fields.',
      gradient: 'from-blue-500 to-cyan-500',
      delay: 0.1
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Self-paced courses with lifetime access. Learn at your own schedule, anywhere, anytime.',
      gradient: 'from-purple-500 to-pink-500',
      delay: 0.2
    },
    {
      icon: Award,
      title: 'Industry Certificates',
      description: 'Earn recognized certifications that boost your career prospects and validate your skills.',
      gradient: 'from-yellow-500 to-orange-500',
      delay: 0.3
    },
    {
      icon: BookOpen,
      title: 'Hands-on Projects',
      description: 'Build real-world projects and create a portfolio that showcases your newfound expertise.',
      gradient: 'from-green-500 to-emerald-500',
      delay: 0.4
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Get help whenever you need it with our dedicated support team and active community.',
      gradient: 'from-red-500 to-pink-500',
      delay: 0.5
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Join a network of learners and professionals from around the world to share knowledge.',
      gradient: 'from-indigo-500 to-purple-500',
      delay: 0.6
    }
  ];

  const stats = [
    { icon: Users, value: '50,000+', label: 'Active Students', color: 'text-blue-500' },
    { icon: Award, value: '500+', label: 'Certifications Issued', color: 'text-yellow-500' },
    { icon: TrendingUp, value: '95%', label: 'Job Placement Rate', color: 'text-green-500' },
    { icon: Target, value: '98%', label: 'Satisfaction Score', color: 'text-purple-500' }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-secondary/20 to-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#3b82f6_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Why Choose Us</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl mb-6">
            Everything You Need to
            <span className="block bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Succeed in Tech
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We provide comprehensive learning experiences with cutting-edge curriculum, 
            expert guidance, and continuous support to ensure your success.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: feature.delay,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group relative bg-card rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50"
              >
                {/* Icon Container */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: feature.delay
                  }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 mb-6 shadow-lg flex items-center justify-center`}
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ 
                    y: [0, -5, 0],
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: feature.delay + 1
                  }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-primary/20 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-border/50 shadow-xl"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Trusted by Professionals
              <span className="block text-primary">Worldwide</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of successful graduates who transformed their careers with us
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const StatIconComponent = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                  className="text-center group cursor-pointer"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: index * 0.5
                    }}
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-card to-secondary/50 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                  >
                    <StatIconComponent className={`w-8 h-8 ${stat.color}`} />
                  </motion.div>
                  
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}