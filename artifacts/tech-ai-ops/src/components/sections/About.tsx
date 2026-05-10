import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    "AI-Powered Solutions",
    "Strategic Marketing",
    "Premium Web Development",
    "Business Automation",
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 mix-blend-overlay z-10" />
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop" 
                alt="Tech Team" 
                className="object-cover w-full h-full"
              />
            </div>
            
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-white/20 backdrop-blur-md hidden md:block"
            >
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">10x</p>
              <p className="text-sm text-muted-foreground font-medium">Growth Potential</p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm">ABOUT US</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Architecting the Future of Business
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded and led by <strong className="text-foreground">AJ MD RS TALHA</strong>, Tech AI Ops is a premier digital solutions company based in Bangladesh. We don't just build software — we architect growth systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By combining cutting-edge artificial intelligence, strategic marketing, enterprise-grade software development, and reliable hosting infrastructure, we transform ambitious businesses into market leaders.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
