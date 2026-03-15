import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80"
                alt="Bomras Restaurant Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square border border-gold/30 -z-10"></div>
            <div className="absolute -top-8 -left-8 w-1/2 aspect-square bg-deep-green/5 -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-4">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-deep-green leading-tight mb-8">
              A hidden sanctuary of <br />
              <span className="italic text-gold-dark">Burmese flavors</span>
            </h2>
            
            <div className="space-y-6 text-charcoal/80 font-light leading-relaxed text-lg">
              <p>
                Nestled on a hidden terrace in Anjuna, Goa, Bomras offers an escape into the refined world of Burmese cuisine. Surrounded by lush trees, our outdoor setting provides a cozy, romantic, and upscale atmosphere.
              </p>
              <p>
                We believe in the harmony of flavors—sweet, sour, salty, and spicy—crafted with the freshest local ingredients and traditional techniques. Every dish tells a story of heritage, served with exceptional hospitality in a relaxed dining experience.
              </p>
            </div>

            <div className="mt-12 flex items-center space-x-8">
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-deep-green">4.6</span>
                <span className="text-sm text-charcoal/60 uppercase tracking-wider mt-1">Rating</span>
              </div>
              <div className="w-px h-12 bg-charcoal/20"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-deep-green">3.9k+</span>
                <span className="text-sm text-charcoal/60 uppercase tracking-wider mt-1">Happy Guests</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
