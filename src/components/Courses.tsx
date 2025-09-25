import { motion } from "framer-motion";
import {
  Clock,
  Users,
  Star,
  ArrowRight,
  Brain,
  Shield,
  BarChart3,
  MessageCircle,
  Network,
  Code,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Courses() {
  const courses = [
    {
      id: 1,
      title: "AI for Business & Marketing",
      description:
        "Master artificial intelligence tools and techniques to revolutionize your business strategies and marketing campaigns.",
      image: "https://images.unsplash.com/photo-1738003946582-aabeabf5e009",
      duration: "12 weeks",
      students: "2.5K",
      rating: 4.9,
      price: "$599",
      icon: Brain,
      gradient: "from-blue-500 to-purple-600",
      level: "Intermediate",
    },
    {
      id: 2,
      title: "Cybersecurity Fundamentals",
      description:
        "Learn to protect organizations from cyber threats with comprehensive security strategies and ethical hacking.",
      image: "https://images.unsplash.com/photo-1483817101829-339b08e8d83f",
      duration: "16 weeks",
      students: "1.8K",
      rating: 4.8,
      price: "$699",
      icon: Shield,
      gradient: "from-red-500 to-orange-600",
      level: "Beginner",
    },
    {
      id: 3,
      title: "Data Science & Analytics",
      description:
        "Transform raw data into actionable insights using Python, R, and advanced statistical methods.",
      image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86",
      duration: "20 weeks",
      students: "3.2K",
      rating: 4.9,
      price: "$799",
      icon: BarChart3,
      gradient: "from-green-500 to-teal-600",
      level: "Advanced",
    },
    {
      id: 4,
      title: "English Communication",
      description:
        "Enhance your professional communication skills for global business environments and presentations.",
      image: "https://images.unsplash.com/photo-1552417559-f62e53cba705",
      duration: "8 weeks",
      students: "4.1K",
      rating: 4.7,
      price: "$399",
      icon: MessageCircle,
      gradient: "from-pink-500 to-rose-600",
      level: "All Levels",
    },
    {
      id: 5,
      title: "Networking & Infrastructure",
      description:
        "Build and manage robust network infrastructures with hands-on experience in modern technologies.",
      image: "https://images.unsplash.com/photo-1681770678332-3a190df72091",
      duration: "14 weeks",
      students: "1.9K",
      rating: 4.8,
      price: "$649",
      icon: Network,
      gradient: "from-yellow-500 to-orange-600",
      level: "Intermediate",
    },
    {
      id: 6,
      title: "MERN Stack Development",
      description:
        "Master full-stack web development with MongoDB, Express.js, React, and Node.js technologies.",
      image: "https://images.unsplash.com/photo-1649451844931-57e22fc82de3",
      duration: "18 weeks",
      students: "2.7K",
      rating: 4.9,
      price: "$749",
      icon: Code,
      gradient: "from-indigo-500 to-blue-600",
      level: "Intermediate",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 100, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,

        
      },
    },
  };

  return (
    <section
      id="courses"
      className="py-24 bg-gradient-to-b from-background to-secondary/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 mb-6">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Popular Courses</span>
          </div>

          <h2 className="text-3xl md:text-5xl mb-6">
            Transform Your Career with
            <span className="block bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Industry-Leading Courses
            </span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Join thousands of professionals who have advanced their careers with
            our comprehensive, hands-on training programs designed by industry
            experts.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {courses.map((course) => {
            const IconComponent = course.icon;
            return (
              <motion.div
                key={course.id}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50"
              >
                {/* Course Image */}
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${course.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                  />

                  {/* Level Badge */}
                  <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm border border-border/50">
                    {course.level}
                  </div>

                  {/* Price Badge */}
                  {/* <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {course.price}
                  </div> */}

                  {/* Floating Icon */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg border border-border/50"
                  >
                    <IconComponent className="w-6 h-6 text-primary" />
                  </motion.div>
                </div>

                {/* Course Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    {course.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {course.description}
                  </p>

                  {/* Course Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {course.students}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {course.rating}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-4 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground px-6 py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group font-medium"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.button>
                </div>

                {/* 3D Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Can't find what you're looking for?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-primary/25 font-medium"
          >
            View All Courses
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}