import { motion } from 'motion/react';
import { MapPin, Clock, Car } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-4">Find Us</span>
            <h2 className="text-4xl md:text-5xl font-serif text-deep-green leading-tight mb-8">
              A Hidden Terrace in <br />
              <span className="italic text-gold-dark">Anjuna, Goa</span>
            </h2>
            
            <div className="space-y-8 text-charcoal/80 font-light leading-relaxed text-lg">
              <div className="flex items-start space-x-4">
                <MapPin className="text-gold mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-xl text-deep-green mb-2">Address</h4>
                  <p>1152, opp. Our Lady Of Health Chapel,<br />Mazal Waddo, Anjuna, Goa 403509</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="text-gold mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-xl text-deep-green mb-2">Hours</h4>
                  <p>Daily – 12:30 PM to 11:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Car className="text-gold mt-1 flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-xl text-deep-green mb-2">Parking</h4>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Free parking lot</li>
                    <li>Free street parking</li>
                    <li>On-site parking</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <a
                href="https://maps.google.com/?q=Bomras+Anjuna+Goa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-b border-gold text-gold-dark uppercase tracking-widest text-sm pb-1 hover:text-deep-green hover:border-deep-green transition-colors"
              >
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] w-full bg-gray-200 rounded-sm overflow-hidden shadow-xl border border-charcoal/10"
          >
            {/* Placeholder for Google Map - using an image that looks like a map for aesthetic purposes in this demo */}
            <iframe
              title="Bomras Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.664436576882!2d73.74411131485145!3d15.586666989182393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfea0b2f5b5b5b%3A0x1b5b5b5b5b5b5b5b!2sBomras!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
