import { motion } from 'motion/react';

export default function DiningOptions() {
  const menuCategories = [
    { name: 'Brunch', description: 'A relaxed start to your day with vibrant flavors.' },
    { name: 'Lunch', description: 'Light, refreshing, and authentic Burmese dishes.' },
    { name: 'Dinner', description: 'An upscale, romantic evening under the stars.' },
    { name: 'Small Plates', description: 'Perfect for sharing and tasting a variety of flavors.' },
    { name: 'Vegetarian & Organic', description: 'Thoughtfully sourced, plant-based delights.' },
    { name: 'Desserts', description: 'Sweet endings inspired by Southeast Asian traditions.' },
  ];

  const drinks = ['Wine', 'Cocktails', 'Beer', 'Coffee', 'Tea'];

  return (
    <section id="menu" className="py-24 md:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold-dark font-medium tracking-[0.2em] uppercase text-sm mb-4">The Menu</span>
            <h2 className="text-4xl md:text-5xl font-serif text-deep-green leading-tight mb-8">
              A Journey Through <br />
              <span className="italic text-gold-dark">Burmese Cuisine</span>
            </h2>
            
            <p className="text-charcoal/80 font-light leading-relaxed text-lg mb-12">
              Our menu is a carefully curated selection of traditional Burmese recipes elevated with modern techniques and premium ingredients. From vibrant salads to rich curries, every dish is designed to transport you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {menuCategories.map((category, index) => (
                <div key={index} className="border-l-2 border-gold pl-4">
                  <h3 className="font-serif text-xl text-deep-green mb-2">{category.name}</h3>
                  <p className="text-sm text-charcoal/60 font-light">{category.description}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-serif text-2xl text-deep-green mb-4">Drinks & Beverages</h3>
              <div className="flex flex-wrap gap-3">
                {drinks.map((drink, index) => (
                  <span key={index} className="px-4 py-2 border border-charcoal/10 rounded-full text-sm tracking-wider uppercase text-charcoal/80 bg-cream">
                    {drink}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-12">
              <a href="#detailed-menu" className="inline-block border-b border-gold text-gold-dark uppercase tracking-widest text-sm pb-1 hover:text-deep-green hover:border-deep-green transition-colors">
                View Full Menu
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-full min-h-[500px] flex items-center justify-center"
          >
            <div className="relative w-2/3 max-w-sm aspect-[3/4]">
              <div className="absolute inset-0 bg-gold/20 translate-x-4 translate-y-4 rounded-sm"></div>
              <img
                src="https://lh3.googleusercontent.com/p/AF1QipPoIkacszJDqwBC_LErZAP4W69wiUcx18ZzIo0Z=s1200"
                alt="Bomras Signature Dish"
                className="absolute inset-0 w-full h-full object-cover rounded-sm shadow-xl z-10"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
