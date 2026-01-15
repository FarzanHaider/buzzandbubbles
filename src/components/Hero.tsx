import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import bobaLatte from "@/assets/boba-latte.png";

const Hero = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen pt-20 md:pt-24 pb-20 md:pb-24 relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30">
      {/* Enhanced Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-mustard/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 md:w-[500px] md:h-[500px] bg-primary/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[600px] md:h-[600px] bg-secondary/10 rounded-full blur-3xl" />
      
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0YzAtMS4xLS45LTItMi0ySDI2Yy0xLjEgMC0yIC45LTIgMnY2YzAgMS4xLjkgMiAyIDJoOGMxLjEgMCAyLS45IDItMnYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          {/* Text content with enhanced padding - appears first */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 space-y-6 md:space-y-8 w-full lg:order-1"
          >
            {/* Badge with better styling */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-secondary/15 backdrop-blur-sm border border-secondary/20 text-secondary px-4 py-2 md:px-5 md:py-2.5 rounded-full font-body text-xs md:text-sm font-semibold mb-2 shadow-sm"
            >
              <span className="text-base">✨</span>
              <span>Now serving happiness</span>
            </motion.span>

            {/* Heading with better spacing */}
            <div className="space-y-2 md:space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
                <motion.span
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="block"
                >
                  Sip the
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="block text-gradient"
                >
                  Good Vibes
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="block wavy-underline"
                >
                  Daily
                </motion.span>
              </h1>
            </div>

            {/* Description with better styling */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-2"
            >
              <p className="font-body text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Handcrafted boba lattes, specialty coffees, and cold brews that make your day just a little bit sweeter.
              </p>
            </motion.div>

            {/* Buttons for desktop - inside text content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="hidden lg:flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToMenu}
                className="group relative bg-primary text-primary-foreground px-8 py-4 md:px-10 md:py-5 rounded-full font-body font-semibold text-base md:text-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 w-full sm:w-auto overflow-hidden"
              >
                <span className="relative z-10">Explore Menu</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
              <Link to="/locations" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative border-2 border-foreground/20 hover:border-foreground text-foreground bg-background/50 backdrop-blur-sm px-8 py-4 md:px-10 md:py-5 rounded-full font-body font-semibold text-base md:text-lg hover:bg-foreground/5 transition-all duration-300 w-full sm:w-auto shadow-sm hover:shadow-md"
                >
                  Find Us
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats or additional info - hidden on mobile, shown on desktop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="hidden lg:flex flex-wrap gap-6 md:gap-8 pt-4 border-t border-border/50"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="font-body text-sm md:text-base text-muted-foreground">Fresh Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <span className="font-body text-sm md:text-base text-muted-foreground">Premium Quality</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero image with enhanced styling - appears second on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:order-2 mt-0 lg:mt-0 flex items-center justify-center w-full"
          >
            {/* Enhanced decorative background shapes */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] md:w-[90%] aspect-square bg-gradient-to-br from-mustard/30 to-mustard/20 rounded-[50px] md:rounded-[80px] -rotate-12 blur-sm"
              animate={{ rotate: [-12, -8, -12] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] md:w-[80%] aspect-square bg-gradient-to-br from-secondary/25 to-secondary/15 rounded-[40px] md:rounded-[60px] rotate-6 blur-sm"
              animate={{ rotate: [6, 10, 6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] md:w-[70%] aspect-square bg-primary/15 rounded-[30px] md:rounded-[50px] -rotate-3 blur-sm"
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Image container with padding and glow */}
            <div className="relative z-10 p-4 md:p-8">
              <div className="relative">
                <motion.img
                  src={bobaLatte}
                  alt="Cold Boba Latte"
                  className="w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto drop-shadow-2xl relative z-10"
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Glow effect */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10 scale-110"></div>
              </div>
            </div>

            {/* Floating decorative elements */}
            <motion.div
              className="absolute -top-4 -right-4 md:-top-8 md:-right-8 w-16 h-16 md:w-24 md:h-24 bg-secondary/20 rounded-full flex items-center justify-center text-2xl md:text-4xl backdrop-blur-sm border border-secondary/30"
              animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              🧋
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 md:-bottom-8 md:-left-8 w-12 h-12 md:w-20 md:h-20 bg-mustard/30 rounded-full flex items-center justify-center text-xl md:text-3xl backdrop-blur-sm border border-mustard/40"
              animate={{ y: [0, 15, 0], rotate: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              ☕
            </motion.div>
          </motion.div>

          {/* Buttons with enhanced styling - appears third on mobile only */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 w-full lg:hidden"
          >
            <motion.button
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToMenu}
              className="group relative bg-primary text-primary-foreground px-8 py-4 md:px-10 md:py-5 rounded-full font-body font-semibold text-base md:text-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 w-full sm:w-auto overflow-hidden"
            >
              <span className="relative z-10">Explore Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
            <Link to="/locations" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative border-2 border-foreground/20 hover:border-foreground text-foreground bg-background/50 backdrop-blur-sm px-8 py-4 md:px-10 md:py-5 rounded-full font-body font-semibold text-base md:text-lg hover:bg-foreground/5 transition-all duration-300 w-full sm:w-auto shadow-sm hover:shadow-md"
              >
                Find Us
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-primary via-primary to-secondary py-3 md:py-4 overflow-hidden border-t-2 border-primary/20 shadow-lg">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-primary-foreground font-body font-semibold mx-6 md:mx-10 text-xs md:text-sm lg:text-base flex items-center gap-2">
              <span>☕</span>
              <span>COLD BREW</span>
              <span>•</span>
              <span>🧋</span>
              <span>BOBA LATTE</span>
              <span>•</span>
              <span>🍵</span>
              <span>MATCHA</span>
              <span>•</span>
              <span>✨</span>
              <span>ESPRESSO</span>
              <span>•</span>
              <span>🥛</span>
              <span>OAT MILK</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
