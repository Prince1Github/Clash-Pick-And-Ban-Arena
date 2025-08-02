import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, Dice6, Target } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-gaming-slate to-gaming-dark">
      {/* Navigation */}
      <nav className="bg-gaming-slate/50 border-b border-gaming-blue/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="text-gaming-cyan text-2xl mr-3" />
              <span className="font-gaming text-xl font-bold text-gaming-cyan">CPBA</span>
            </div>
            <Button
              className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold px-6 py-2 rounded-lg transition-all duration-300"
              onClick={() => window.location.href = '/api/login'}
            >
              Sign In
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,<svg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'><g fill='none' fill-rule='evenodd'><g fill='%233b82f6' fill-opacity='0.1'><polygon points='30,0 60,30 30,60 0,30'/></g></g></svg>")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-gaming text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gaming-cyan to-gaming-blue bg-clip-text text-transparent">
                CLASH PICK & BAN
              </span>
              <br />
              <span className="text-slate-100">ARENA</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Revolutionize your Clash of Clans strategy with randomized picks, bans, and epic challenges.
              Create chaos, master the meta, and dominate the battlefield!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                onClick={() => window.location.href = '/api/login'}
              >
                <Dice6 className="mr-2" />
                Start Your Journey
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-gaming-blue text-gaming-blue hover:bg-gaming-blue hover:text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300"
              >
                <Users className="mr-2" />
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gaming-slate/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-gaming text-3xl md:text-4xl font-bold text-center mb-12 text-gaming-cyan">
            Game Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🎲",
                title: "Random Generator",
                description: "Generate crazy pick & ban combinations for ultimate chaos"
              },
              {
                icon: "⚔️",
                title: "Game Modes",
                description: "Chaos, Themed, Hardcore, and Challenge Roulette modes"
              },
              {
                icon: "🏆",
                title: "Challenges",
                description: "Community challenges and achievement system"
              },
              {
                icon: "👥",
                title: "Multiplayer Draft",
                description: "Real-time draft rooms with friends and community"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gaming-dark border border-gaming-blue/30 hover:border-gaming-cyan transition-all card-hover">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">{feature.icon}</div>
                    <h3 className="font-gaming text-lg font-bold mb-3 text-gaming-cyan">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-gaming-dark border border-gaming-blue/30">
            <CardContent className="p-8">
              <h3 className="font-gaming text-2xl font-bold mb-4 text-gaming-cyan">
                Ready to Begin Your Arena Journey?
              </h3>
              <p className="text-slate-400 mb-6">
                Join thousands of players revolutionizing their Clash of Clans strategy
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-gaming-blue to-gaming-cyan hover:from-gaming-cyan hover:to-gaming-blue text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 animate-glow"
                onClick={() => window.location.href = '/api/login'}
              >
                <Target className="mr-2" />
                Enter the Arena
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gaming-slate border-t border-gaming-blue/20 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <Shield className="text-gaming-cyan text-2xl mr-3" />
            <span className="font-gaming text-xl font-bold text-gaming-cyan">CPBA</span>
          </div>
          <p className="text-slate-400 text-sm">
            Clash Pick & Ban Arena - Revolutionizing Clash of Clans Strategy
          </p>
        </div>
      </footer>
    </div>
  );
}
