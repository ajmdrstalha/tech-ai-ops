import { motion } from "framer-motion";
import { Mail, Phone, Globe, MapPin } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-foreground rounded-[3rem] overflow-hidden shadow-2xl relative">
          
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          </div>

          <div className="flex flex-col md:flex-row relative z-10">
            {/* Contact Info */}
            <div className="w-full md:w-1/2 p-12 lg:p-16 text-white border-r border-white/10">
              <h2 className="text-3xl font-bold mb-8">Get in touch</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-lg">01608-033821</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-lg">techaiops1@gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="text-lg">www.techaiops.online</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="text-lg">Bangladesh</span>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="https://wa.me/8801608033821" target="_blank" rel="noreferrer">
                  <Button className="bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full h-12 px-6">
                    <SiWhatsapp className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Button>
                </a>
                <a href="https://www.facebook.com/share/1CPQ1iAS78/" target="_blank" rel="noreferrer">
                  <Button className="bg-[#1877F2] hover:bg-[#166fe5] text-white rounded-full h-12 px-6">
                    <FaFacebook className="w-5 h-5 mr-2" />
                    Facebook
                  </Button>
                </a>
              </div>
            </div>

            {/* Quick Form (Visual) */}
            <div className="w-full md:w-1/2 p-12 lg:p-16 bg-white/5">
              <h3 className="text-2xl font-bold text-white mb-6">Send a message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input type="text" placeholder="Your Name" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <input type="email" placeholder="Your Email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <textarea placeholder="How can we help?" rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
                </div>
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white rounded-xl h-12 text-lg">
                  Submit Request
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
