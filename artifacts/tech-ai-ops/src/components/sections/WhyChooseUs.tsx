import { motion } from "framer-motion";
import { Zap, Headphones, PiggyBank, Cpu, ShieldCheck, Palette } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    { title: "Modern Technology", icon: <Zap className="w-5 h-5" />, desc: "Built with the latest robust tech stacks." },
    { title: "Fast Support", icon: <Headphones className="w-5 h-5" />, desc: "24/7 dedicated assistance when you need it." },
    { title: "Affordable Solutions", icon: <PiggyBank className="w-5 h-5" />, desc: "Premium quality without the premium price tag." },
    { title: "AI Automation", icon: <Cpu className="w-5 h-5" />, desc: "Smart systems that handle the heavy lifting." },
    { title: "Reliable Service", icon: <ShieldCheck className="w-5 h-5" />, desc: "99.9% uptime and secure infrastructure." },
    { title: "Professional Design", icon: <Palette className="w-5 h-5" />, desc: "Interfaces that captivate and convert." },
  ];

  return (
    <section className="py-24 bg-foreground text-white relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Why Tech AI Ops
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            The Advantage You Need
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex gap-4 hover:bg-white/10 transition-colors"
            >
              <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                {feat.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">{feat.title}</h4>
                <p className="text-white/70 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
