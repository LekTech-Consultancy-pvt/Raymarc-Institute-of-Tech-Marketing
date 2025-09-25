import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Courses } from './components/Courses';
import { Features } from './components/Features';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <Courses />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}