import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CEO, InnovateTech",
      content: "Tech AI Ops transformed our manual processes into a seamless automated workflow. Their billing software alone saved us countless hours.",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Marketing Director",
      content: "The Facebook marketing campaigns designed by AJ and his team yielded a 300% ROI in the first quarter. Truly exceptional service.",
      rating: 5
    },
    {
      name: "Aminul Islam",
      role: "E-commerce Founder",
      content: "From domain hosting to building a stunning UI, they handled everything. It feels like working with a high-end Silicon Valley agency.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Client Success
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-foreground"
          >
            Trusted by Leaders
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="flex gap-1 mb-6 text-accent">
                {Array.from({ length: test.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 italic">"{test.content}"</p>
              <div>
                <h4 className="font-bold text-foreground">{test.name}</h4>
                <p className="text-sm text-muted-foreground">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
