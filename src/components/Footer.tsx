import { motion } from "framer-motion";
import { Coffee, Instagram, Twitter, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <Coffee className="w-8 h-8 text-mustard" />
              <span className="font-display text-2xl font-bold">Cold Boba</span>
            </motion.div>
            <p className="font-body text-background/70 max-w-sm mb-6">
              Your neighborhood boba latte spot. Crafting happiness one cup at a time since 2020.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-mustard hover:text-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-mustard hover:text-foreground transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3 font-body">
              <li>
                <a href="#menu" className="text-background/70 hover:text-mustard transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="text-background/70 hover:text-mustard transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/locations" className="text-background/70 hover:text-mustard transition-colors">
                  Locations
                </a>
              </li>
              <li>
                <a href="/locations" className="text-background/70 hover:text-mustard transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div id="locations">
            <h4 className="font-display text-lg font-bold mb-4">Visit Us</h4>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-mustard flex-shrink-0 mt-1" />
              <p className="font-body text-background/70">
                Kohinoor City<br />
                Faisalabad, Pakistan<br />
                <span className="text-mustard">Open Daily 9am - 11pm</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-background/50 text-sm">
            © 2024 Cold Boba Latte. All rights reserved.
          </p>
          <p className="font-body text-background/50 text-sm">
            Made with ☕ and lots of 🧋
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
