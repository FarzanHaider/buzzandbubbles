import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const WHATSAPP_NUMBER = "923004030556";

const Locations = () => {
  const [feedback, setFeedback] = useState({ name: "", email: "", message: "" });
  const { toast } = useToast();

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!feedback.name || !feedback.message) {
      toast({
        title: "Missing information",
        description: "Please fill in your name and message.",
        variant: "destructive",
      });
      return;
    }

    const message = `💬 *Feedback from ${feedback.name}*\n\n`;
    const messageContent = `Name: ${feedback.name}\n`;
    const emailContent = feedback.email ? `Email: ${feedback.email}\n` : "";
    const feedbackContent = `Message:\n${feedback.message}`;
    
    const fullMessage = message + messageContent + emailContent + feedbackContent;
    const encodedMessage = encodeURIComponent(fullMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast({
      title: "Feedback sent!",
      description: "Your feedback has been opened in WhatsApp.",
    });
    
    setFeedback({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 md:pt-24 pb-20 md:pb-0">
        {/* Hero Section */}
        <section className="py-8 md:py-16 bg-gradient-to-b from-muted/50 to-background">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8 md:mb-12"
            >
              <span className="inline-block bg-mustard/30 text-foreground px-3 py-1.5 md:px-4 md:py-2 rounded-full font-body text-xs md:text-sm font-medium mb-3 md:mb-4">
                Visit Us
              </span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 md:mb-4">
                Find Our <span className="text-secondary">Location</span>
              </h1>
              <p className="font-body text-muted-foreground max-w-2xl mx-auto text-sm md:text-base lg:text-lg px-4 md:px-0">
                Come visit us at Kohinoor City, Faisalabad. We're here to serve you the best boba and beverages!
              </p>
            </motion.div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section className="py-8 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-2 border-foreground/10"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1702.5193853099493!2d73.11603139165602!3d31.41305786881572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392268719ca1547d%3A0x6d137ff9f3401ab5!2sKohinoor%20City%2C%20Faisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1768419536214!5m2!1sen!2s"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full md:h-[450px]"
              />
            </motion.div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-8 md:py-16 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8">Get in Touch</h2>
                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="p-2.5 md:p-3 rounded-xl bg-primary/20 text-primary flex-shrink-0">
                      <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-base md:text-lg mb-1">Address</h3>
                      <p className="font-body text-muted-foreground text-sm md:text-base">
                        Kohinoor City<br />
                        Faisalabad, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="p-2.5 md:p-3 rounded-xl bg-secondary/20 text-secondary flex-shrink-0">
                      <Phone className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-base md:text-lg mb-1">Phone</h3>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-muted-foreground hover:text-primary transition-colors text-sm md:text-base"
                      >
                        +92 300 4030556
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="p-2.5 md:p-3 rounded-xl bg-mustard/30 text-foreground flex-shrink-0">
                      <Clock className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-base md:text-lg mb-1">Opening Hours</h3>
                      <p className="font-body text-muted-foreground text-sm md:text-base">
                        Monday - Sunday<br />
                        9:00 AM - 11:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Feedback Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-background rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 border-2 border-foreground/10"
              >
                <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                  <div className="p-2 md:p-3 rounded-xl bg-primary/20 text-primary flex-shrink-0">
                    <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold">Send Us Feedback</h2>
                </div>
                
                <form onSubmit={handleFeedbackSubmit} className="space-y-4 md:space-y-6">
                  <div>
                    <Label htmlFor="name" className="font-body font-medium mb-2 block text-sm md:text-base">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={feedback.name}
                      onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                      className="font-body text-sm md:text-base"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-body font-medium mb-2 block text-sm md:text-base">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={feedback.email}
                      onChange={(e) => setFeedback({ ...feedback, email: e.target.value })}
                      className="font-body text-sm md:text-base"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="font-body font-medium mb-2 block text-sm md:text-base">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Share your thoughts, suggestions, or feedback..."
                      value={feedback.message}
                      onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                      className="font-body min-h-[100px] md:min-h-[120px] text-sm md:text-base"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-4 md:py-6 text-base md:text-lg font-semibold"
                    size="lg"
                  >
                    <Send className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                    <span className="text-xs md:text-base">Send Feedback via WhatsApp</span>
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Locations;

