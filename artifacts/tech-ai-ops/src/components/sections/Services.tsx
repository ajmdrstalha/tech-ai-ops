import { motion } from "framer-motion";
import { LayoutTemplate, Server, Receipt, Bot, Share2, Cog } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Facebook Marketing",
      description: "Data-driven ad campaigns that maximize ROI and brand visibility.",
      icon: <Share2 className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Website Creation",
      description: "Stunning, high-performance web applications engineered for conversion.",
      icon: <LayoutTemplate className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Domain & Hosting",
      description: "Ultra-fast, secure, and reliable cloud infrastructure for your business.",
      icon: <Server className="w-6 h-6" />,
      color: "from-cyan-500 to-cyan-600"
    },
    {
      title: "Billing Software",
      description: "Custom invoicing and financial management dashboards to streamline operations.",
      icon: <Receipt className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600"
    },
    {
      title: "Business Automation",
      description: "Replace manual tasks with intelligent workflows that save time and money.",
      icon: <Cog className="w-6 h-6" />,
      color: "from-pink-500 to-pink-600"
    },
    {
      title: "AI Solutions",
      description: "Leverage machine learning to predict trends and automate customer interactions.",
      icon: <Bot className="w-6 h-6" />,
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 relative bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            Solutions that Drive Results
          </motion.h3>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={item}>
              <div className="group h-full p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${service.color}" />
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${service.color} mb-6 shadow-md`}>
                  {service.icon}
                </div>
                
                <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
