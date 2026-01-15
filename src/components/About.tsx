import { motion } from "framer-motion";
import { Heart, Leaf, Sparkles } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every drink is handcrafted by our passionate baristas who care about quality.",
    color: "bg-secondary/20 text-secondary",
  },
  {
    icon: Leaf,
    title: "Sustainably Sourced",
    description: "We partner with local farms and ethical suppliers for the freshest ingredients.",
    color: "bg-primary/20 text-primary",
  },
  {
    icon: Sparkles,
    title: "Always Fresh",
    description: "Our boba pearls are made fresh daily. No exceptions, no shortcuts.",
    color: "bg-mustard/30 text-foreground",
  },
];

const About = () => {
  return (
    <section id="about" className="py-12 md:py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-primary/20 text-primary px-3 py-1.5 md:px-4 md:py-2 rounded-full font-body text-xs md:text-sm font-medium mb-4 md:mb-6">
              Our Story
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4 md:mb-6">
              Where Coffee
              <br />
              <span className="text-primary">Meets</span> Craft
            </h2>
            <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Born from a love of Asian tea culture and specialty coffee, Cold Boba Latte is your neighborhood spot for drinks that spark joy. We believe every sip should be an experience worth savoring.
            </p>

            <div className="space-y-4 md:space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className={`p-2.5 md:p-3 rounded-xl ${feature.color} flex-shrink-0`}>
                    <feature.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-bold mb-1">{feature.title}</h3>
                    <p className="font-body text-muted-foreground text-sm md:text-base">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <motion.div
                className="bg-primary rounded-2xl md:rounded-3xl p-4 md:p-8 text-primary-foreground"
                whileHover={{ scale: 1.02, rotate: -2 }}
              >
                <div className="text-3xl md:text-5xl lg:text-6xl font-display font-black mb-1 md:mb-2">5+</div>
                <p className="font-body text-xs md:text-base">Years of brewing happiness</p>
              </motion.div>
              
              <motion.div
                className="bg-secondary rounded-2xl md:rounded-3xl p-4 md:p-8 text-secondary-foreground row-span-2"
                whileHover={{ scale: 1.02, rotate: 2 }}
              >
                <div className="text-3xl md:text-5xl lg:text-6xl font-display font-black mb-1 md:mb-2">50K</div>
                <p className="font-body text-xs md:text-base">Happy customers served</p>
              </motion.div>
              
              <motion.div
                className="bg-mustard rounded-2xl md:rounded-3xl p-4 md:p-8 text-foreground"
                whileHover={{ scale: 1.02, rotate: 1 }}
              >
                <div className="text-3xl md:text-5xl lg:text-6xl font-display font-black mb-1 md:mb-2">24</div>
                <p className="font-body text-xs md:text-base">Signature drinks on menu</p>
              </motion.div>
            </div>

            {/* Floating decoration */}
            <motion.div
              className="absolute -top-4 -right-4 md:-top-8 md:-right-8 w-16 h-16 md:w-24 md:h-24 bg-pink rounded-full flex items-center justify-center text-2xl md:text-4xl"
              animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              🧋
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
