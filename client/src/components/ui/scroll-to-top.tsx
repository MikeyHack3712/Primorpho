import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { Button } from './button';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <Button
      onClick={scrollToTop}
      className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 shadow-lg hover:shadow-xl hover:shadow-cyan-400/30 transition-all duration-300 group ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      aria-label="Scroll to top"
    >
      {/* Neural grid background */}
      <div className="absolute inset-0 opacity-20 rounded-full overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.1)_75%,rgba(255,255,255,0.1)_76%,transparent_77%,transparent),linear-gradient(rgba(255,255,255,0.1)_24%,transparent_25%,transparent_26%,rgba(255,255,255,0.1)_27%,rgba(255,255,255,0.1)_74%,transparent_75%,transparent_76%,rgba(255,255,255,0.1)_77%,rgba(255,255,255,0.1))] bg-[size:8px_8px]"></div>
      </div>
      
      {/* Arrow icon */}
      <ChevronUp className="w-5 h-5 text-white relative z-10 group-hover:animate-bounce" />
      
      {/* Scanning line effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-[scan_2s_ease-in-out_infinite] opacity-0 group-hover:opacity-100 rounded-full"></div>
    </Button>
  );
}