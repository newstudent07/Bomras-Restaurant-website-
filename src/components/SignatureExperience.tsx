import { motion } from 'motion/react';
import { Utensils, Wine, Heart, Leaf } from 'lucide-react';

export default function SignatureExperience() {
  const experiences = [
    {
      icon: <Utensils size={32} strokeWidth={1} />,
      title: 'Authentic Burmese Cuisine',
      description: 'Refined dishes balancing sweet, sour, salty, and spicy notes.',
    },
    {
      icon: <Leaf size={32} strokeWidth={1} />,
      title: 'Open-Air Terrace Dining',
      description: 'A serene, hidden outdoor setting surrounded by lush trees in Anjuna.',
    },
    {
      icon: <Wine size={32} strokeWidth={1} />,
      title: 'Premium Wine & Cocktails',
      description: 'Curated selections to perfectly complement the complex flavors of our menu.',
    },
    {
      icon: <Heart size={32} strokeWidth={1} />,
      title: 'Warm Hospitality',
      description: 'Exceptional service ensuring a relaxed and memorable dining experience.',
    },
  ];

  return (
    <section id="experience" className="py-24 md:py-32 bg-deep-green text-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-charcoal/30 -skew-x-12 transform origin-top-right -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-4 block">The Bomras Way</span>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight">
            Our Signature <span className="italic text-gold">Experience</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-deep-green transition-colors duration-500">
                {exp.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{exp.title}</h3>
              <p className="text-cream/70 font-light leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
