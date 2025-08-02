import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, Menu } from "lucide-react";
import { useState } from "react";
import { type User } from "@shared/schema";

export default function Navbar() {
  const { user } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/randomizer", label: "Randomizer" },
    { path: "/multiplayer", label: "Multiplayer" },
    { path: "/deck-of-fate", label: "Deck of Fate" },
    { path: "/challenges", label: "Challenges" },
    { path: "/leaderboard", label: "Leaderboard" },
    { path: "/profile", label: "Profile" },
  ];

  return (
    <nav className="bg-gaming-slate border-b border-gaming-blue/20 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center">
              <Shield className="text-gaming-cyan text-2xl mr-3" />
              <span className="font-gaming text-xl font-bold text-gaming-cyan">CPBA</span>
            </Link>
            <div className="hidden md:flex space-x-6 ml-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`transition-colors ${
                    location === item.path
                      ? "text-gaming-cyan"
                      : "text-slate-300 hover:text-gaming-cyan"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              <span className="text-sm text-slate-400">Welcome back,</span>
              <span className="text-gaming-cyan font-semibold">
                {user?.firstName || "Player"}
              </span>
              {user?.profileImageUrl && (
                <img
                  src={user.profileImageUrl}
                  alt="User Avatar"
                  className="w-8 h-8 rounded-full object-cover border-2 border-gaming-cyan"
                />
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-slate-300 hover:text-gaming-cyan"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="text-xl" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hidden md:block border-gaming-blue text-gaming-blue hover:bg-gaming-blue hover:text-white"
              onClick={() => window.location.href = '/api/logout'}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gaming-slate border-t border-gaming-blue/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`block px-3 py-2 text-base font-medium transition-colors ${
                  location === item.path
                    ? "text-gaming-cyan bg-gaming-blue/10"
                    : "text-slate-300 hover:text-gaming-cyan hover:bg-gaming-blue/10"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-4 border-gaming-blue text-gaming-blue hover:bg-gaming-blue hover:text-white"
              onClick={() => window.location.href = '/api/logout'}
            >
              Logout
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
