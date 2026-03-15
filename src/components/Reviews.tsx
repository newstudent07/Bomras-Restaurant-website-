import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      text: "The food here is exceptional. Every dish is a burst of authentic Burmese flavors. The tea leaf salad is a must-try!",
      author: "Sarah J.",
      rating: 5,
    },
    {
      text: "A hidden gem in Anjuna. The open-air terrace surrounded by trees creates such a romantic and peaceful atmosphere.",
      author: "Michael T.",
      rating: 5,
    },
    {
      text: "Outstanding service and incredible food. The staff was so friendly and knowledgeable about the menu. Highly recommend for a special dinner.",
      author: "Priya R.",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="py-24 md:py-32 bg-deep-green text-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 -z-10 mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Guest Experiences</span>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-6">
            Words from Our <span className="italic text-gold">Guests</span>
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" className={i === 4 ? "opacity-50" : ""} />
              ))}
            </div>
            <span className="text-cream/80 text-lg tracking-widest uppercase ml-4">4.6 / 5.0</span>
          </div>
          <p className="text-cream/60 text-sm mt-2">Based on 3,969 reviews</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-cream/5 p-8 border border-cream/10 relative"
            >
              <Quote className="absolute top-6 right-6 text-gold/20" size={48} />
              <div className="flex text-gold mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-cream/80 font-light leading-relaxed mb-8 italic">
                "{review.text}"
              </p>
              <p className="text-gold font-serif tracking-wider uppercase text-sm">
                — {review.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
