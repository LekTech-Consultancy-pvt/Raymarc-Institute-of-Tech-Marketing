import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      info: 'info@techmasterinstitute.com',
      description: 'Send us an email anytime',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      title: 'Call Us',
      info: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 5pm',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      info: '123 Tech Street, Silicon Valley',
      description: 'Come say hello at our office',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const benefits = [
    'Free consultation with our advisors',
    'Personalized learning path recommendations',
    'Access to exclusive resources and materials',
    'Priority enrollment in upcoming batches'
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl" />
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
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">Get In Touch</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl mb-6">
            Ready to Start Your
            <span className="block bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Tech Journey?
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Have questions about our courses? Want to discuss your career goals? 
            We're here to help you take the next step toward your future in tech.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border/50 shadow-xl">
              <h3 className="text-2xl mb-6">Send us a message</h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <motion.div
                    whileFocus={{ scale: 1.02 }}
                    className="space-y-2"
                  >
                    <label className="text-sm text-muted-foreground">First Name</label>
                    <Input 
                      placeholder="John" 
                      className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                    />
                  </motion.div>
                  <motion.div
                    whileFocus={{ scale: 1.02 }}
                    className="space-y-2"
                  >
                    <label className="text-sm text-muted-foreground">Last Name</label>
                    <Input 
                      placeholder="Doe" 
                      className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                    />
                  </motion.div>
                </div>
                
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="space-y-2"
                >
                  <label className="text-sm text-muted-foreground">Email</label>
                  <Input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                  />
                </motion.div>
                
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="space-y-2"
                >
                  <label className="text-sm text-muted-foreground">Phone (Optional)</label>
                  <Input 
                    placeholder="+1 (555) 123-4567" 
                    className="bg-background/50 border-border/50 focus:border-primary transition-colors"
                  />
                </motion.div>
                
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="space-y-2"
                >
                  <label className="text-sm text-muted-foreground">Course Interest</label>
                  <select className="w-full px-3 py-2 bg-background/50 border border-border/50 rounded-lg focus:border-primary transition-colors">
                    <option>Select a course...</option>
                    <option>AI for Business & Marketing</option>
                    <option>Cybersecurity Fundamentals</option>
                    <option>Data Science & Analytics</option>
                    <option>English Communication</option>
                    <option>Networking & Infrastructure</option>
                    <option>MERN Stack Development</option>
                  </select>
                </motion.div>
                
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="space-y-2"
                >                  <label className="text-sm text-muted-foreground">Message</label>
                  <Textarea 
                    placeholder="Tell us about your goals and how we can help..." 
                    rows={4}
                    className="bg-background/50 border-border/50 focus:border-primary transition-colors resize-none"
                  />
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-xl shadow-lg hover:shadow-primary/25 transition-all">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </motion.div>
              </form>
            </div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-primary/5 rounded-2xl p-6 border border-primary/20"
            >
              <h4 className="mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                What you'll get:
              </h4>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    {benefit}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-6">
              {contactInfo.map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    y: -5, 
                    rotateY: 5,
                    transition: { duration: 0.3 }
                  }}
                  className="group bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ 
                        duration: 4, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${contact.gradient} p-3 shadow-lg`}
                    >
                      <contact.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <h4 className="mb-1 group-hover:text-primary transition-colors">
                        {contact.title}
                      </h4>
                      <p className="text-primary mb-1">
                        {contact.info}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {contact.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Schedule Call CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-gradient-to-br from-primary/10 to-purple-600/10 rounded-2xl p-8 border border-primary/20"
            >
              <div className="text-center">
                <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl mb-2">Schedule a Free Consultation</h4>
                <p className="text-muted-foreground mb-6 text-sm">
                  Book a 30-minute call with our career advisors to discuss your learning path
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:bg-primary/90 transition-all shadow-lg"
                >
                  Schedule Call
                </motion.button>
              </div>
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-card/30 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
            >
              <h4 className="mb-4">Office Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="text-primary">Closed</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}