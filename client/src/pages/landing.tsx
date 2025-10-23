import { Button } from "@/components/ui/button";
import { BookOpen, Volume2, Library, Sparkles } from "lucide-react";
import gtgCover from '@assets/G2G Image/GTG 0.jpg';
import mttCover from '@assets/MTT Image/MTT 1 Title.jpg';
import hereCover from '@assets/H Image/H 3.jpg';

export default function Landing() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-book-cream via-book-cream to-amber-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-book-blue" />
            <h1 className="text-2xl font-bold text-book-text">Story Time</h1>
          </div>
          <Button
            onClick={handleLogin}
            className="bg-book-blue hover:bg-book-blue/90 text-white"
            data-testid="button-login"
          >
            Log In
          </Button>
        </header>

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-book-text mb-6">
            Interactive Books for Kids
          </h2>
          <p className="text-xl md:text-2xl text-book-text/80 mb-8">
            Bring stories to life with dual audio narration, beautiful illustrations, and engaging page-turning animations.
          </p>
          <Button
            onClick={handleLogin}
            size="lg"
            className="bg-book-accent hover:bg-book-accent/90 text-white text-lg px-12 py-6 h-auto"
            data-testid="button-login-hero"
          >
            Get Started
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          <div className="bg-white/60 backdrop-blur rounded-lg p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-book-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Volume2 className="w-8 h-8 text-book-blue" />
            </div>
            <h3 className="text-xl font-semibold text-book-text mb-2">
              Dual Audio Narration
            </h3>
            <p className="text-book-text/70">
              Professional narration synchronized with page animations for an immersive reading experience.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur rounded-lg p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-book-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Library className="w-8 h-8 text-book-accent" />
            </div>
            <h3 className="text-xl font-semibold text-book-text mb-2">
              Beautiful Library
            </h3>
            <p className="text-book-text/70">
              Access a growing collection of carefully curated children's books with stunning illustrations.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur rounded-lg p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-semibold text-book-text mb-2">
              Interactive Reading
            </h3>
            <p className="text-book-text/70">
              Touch gestures, page flips, and customizable reading settings make every story engaging.
            </p>
          </div>
        </div>

        {/* Featured Books */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-book-text text-center mb-8">
            Featured Books
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/60 backdrop-blur rounded-lg overflow-hidden shadow-sm">
              <img
                src={gtgCover}
                alt="Good to Go book cover"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-book-text mb-1">Good to Go</h4>
                <p className="text-sm text-book-text/70">Ages 2-6</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur rounded-lg overflow-hidden shadow-sm">
              <img
                src={mttCover}
                alt="My Tiny Tiger book cover"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-book-text mb-1">My Tiny Tiger</h4>
                <p className="text-sm text-book-text/70">Ages 3-7</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur rounded-lg overflow-hidden shadow-sm">
              <img
                src={hereCover}
                alt="Here book cover"
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-book-text mb-1">Here</h4>
                <p className="text-sm text-book-text/70">Ages 3-8</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <p className="text-xl text-book-text/80 mb-4">
            One-time purchase of $9.99 for unlimited access to all books
          </p>
          <Button
            onClick={handleLogin}
            size="lg"
            className="bg-book-accent hover:bg-book-accent/90 text-white text-lg px-12 py-6 h-auto"
            data-testid="button-login-footer"
          >
            Log In to Subscribe
          </Button>
        </div>
      </div>
    </div>
  );
}
