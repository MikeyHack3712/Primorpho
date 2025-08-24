import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Sun, Moon, Sunrise, Sunset, Coffee, Star } from "lucide-react";

interface TimeOfDay {
  period: 'early-morning' | 'morning' | 'afternoon' | 'evening' | 'night' | 'late-night';
  greeting: string;
  message: string;
  icon: React.ComponentType<any>;
  gradientFrom: string;
  gradientTo: string;
  accent: string;
}

export default function PersonalizedGreeting() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    // Check for stored user name
    const storedName = localStorage.getItem('primorpho_user_name');
    if (storedName) {
      setUserName(storedName);
    }

    return () => clearInterval(timer);
  }, []);

  const getTimeOfDay = (date: Date): TimeOfDay => {
    const hour = date.getHours();
    
    if (hour >= 5 && hour < 7) {
      return {
        period: 'early-morning',
        greeting: 'Good Early Morning',
        message: 'The world is waking up. Perfect time to start something amazing.',
        icon: Sunrise,
        gradientFrom: 'from-orange-400/20',
        gradientTo: 'to-pink-500/20',
        accent: 'text-orange-400'
      };
    } else if (hour >= 7 && hour < 12) {
      return {
        period: 'morning',
        greeting: 'Good Morning',
        message: 'Ready to build something incredible today?',
        icon: Coffee,
        gradientFrom: 'from-yellow-400/20',
        gradientTo: 'to-orange-400/20',
        accent: 'text-yellow-400'
      };
    } else if (hour >= 12 && hour < 17) {
      return {
        period: 'afternoon',
        greeting: 'Good Afternoon',
        message: 'The day is in full swing. Let\'s make progress on your vision.',
        icon: Sun,
        gradientFrom: 'from-blue-400/20',
        gradientTo: 'to-cyan-400/20',
        accent: 'text-cyan-400'
      };
    } else if (hour >= 17 && hour < 20) {
      return {
        period: 'evening',
        greeting: 'Good Evening',
        message: 'Winding down? Great time to plan your next digital move.',
        icon: Sunset,
        gradientFrom: 'from-purple-400/20',
        gradientTo: 'to-pink-400/20',
        accent: 'text-purple-400'
      };
    } else if (hour >= 20 && hour < 24) {
      return {
        period: 'night',
        greeting: 'Good Evening',
        message: 'Working late? Let\'s discuss how we can streamline your business.',
        icon: Moon,
        gradientFrom: 'from-indigo-500/20',
        gradientTo: 'to-purple-600/20',
        accent: 'text-indigo-400'
      };
    } else {
      return {
        period: 'late-night',
        greeting: 'Working Late',
        message: 'Burning the midnight oil? We appreciate dedicated entrepreneurs.',
        icon: Star,
        gradientFrom: 'from-gray-600/20',
        gradientTo: 'to-blue-800/20',
        accent: 'text-blue-300'
      };
    }
  };

  const timeOfDay = getTimeOfDay(currentTime);
  const Icon = timeOfDay.icon;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const handleNameSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    if (name.trim()) {
      setUserName(name.trim());
      localStorage.setItem('primorpho_user_name', name.trim());
    }
  };

  return (
    <Card className={`backdrop-blur-sm bg-gradient-to-r ${timeOfDay.gradientFrom} ${timeOfDay.gradientTo} border-gray-700/30 p-6 mb-6 relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/10 animate-pulse"></div>
        <div className="absolute bottom-6 left-6 w-16 h-16 rounded-full bg-white/5 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-12 h-12 rounded-full bg-white/10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20`}>
              <Icon className={`w-6 h-6 ${timeOfDay.accent}`} />
            </div>
            <div>
              <h2 className={`text-xl font-bold ${timeOfDay.accent}`}>
                {timeOfDay.greeting}{userName ? `, ${userName}` : ''}!
              </h2>
              <p className="text-gray-300 text-sm">
                {formatTime(currentTime)} • {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>

          {!userName && (
            <form onSubmit={handleNameSubmit} className="flex gap-2">
              <input
                name="name"
                type="text"
                placeholder="Your name?"
                className="px-3 py-1 bg-white/10 border border-white/20 rounded text-white placeholder-white/60 text-sm focus:outline-none focus:border-white/40"
                maxLength={20}
              />
              <button
                type="submit"
                className={`px-3 py-1 ${timeOfDay.accent} bg-white/10 border border-white/20 rounded text-sm hover:bg-white/20 transition-colors`}
              >
                Save
              </button>
            </form>
          )}

          {userName && (
            <button
              onClick={() => {
                setUserName(null);
                localStorage.removeItem('primorpho_user_name');
              }}
              className="px-3 py-1 text-gray-400 bg-white/10 border border-white/20 rounded text-sm hover:bg-white/20 transition-colors"
            >
              Change Name
            </button>
          )}
        </div>

        <p className="text-gray-300 leading-relaxed">
          {timeOfDay.message}
        </p>

        {/* Quick actions based on time of day */}
        <div className="mt-4 flex gap-3 text-sm">
          {timeOfDay.period === 'morning' && (
            <span className={`px-3 py-1 ${timeOfDay.accent} bg-white/10 rounded-full`}>
              ☕ Perfect time to plan your project
            </span>
          )}
          {(timeOfDay.period === 'afternoon' || timeOfDay.period === 'evening') && (
            <span className={`px-3 py-1 ${timeOfDay.accent} bg-white/10 rounded-full`}>
              💼 Business hours - let's talk strategy
            </span>
          )}
          {(timeOfDay.period === 'night' || timeOfDay.period === 'late-night') && (
            <span className={`px-3 py-1 ${timeOfDay.accent} bg-white/10 rounded-full`}>
              🌙 Dedicated work hours - we appreciate that
            </span>
          )}
          {timeOfDay.period === 'early-morning' && (
            <span className={`px-3 py-1 ${timeOfDay.accent} bg-white/10 rounded-full`}>
              🌅 Early bird - great time for fresh ideas
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}