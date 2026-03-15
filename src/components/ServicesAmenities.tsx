import { motion } from 'motion/react';
import { Wifi, Martini, Accessibility, Baby, Dog, UtensilsCrossed, Car, ShoppingBag } from 'lucide-react';

export default function ServicesAmenities() {
  const services = [
    { icon: <UtensilsCrossed size={24} />, name: 'Dine-in' },
    { icon: <ShoppingBag size={24} />, name: 'Takeaway' },
    { icon: <Car size={24} />, name: 'Drive-through' },
    { icon: <ShoppingBag size={24} />, name: 'Delivery' },
    { icon: <ShoppingBag size={24} />, name: 'No-contact delivery' },
  ];

  const amenities = [
    { icon: <Wifi size={24} />, name: 'Free Wi-Fi' },
    { icon: <Martini size={24} />, name: 'Bar on site' },
    { icon: <Accessibility size={24} />, name: 'Wheelchair accessible' },
    { icon: <Baby size={24} />, name: 'Family friendly' },
    { icon: <Baby size={24} />, name: 'Kids menu & high chairs' },
    { icon: <Dog size={24} />, name: 'Dogs allowed' },
  ];

  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-serif text-deep-green mb-8 border-b border-charcoal/10 pb-4">Services</h3>
            <ul className="space-y-6">
              {services.map((service, index) => (
                <li key={index} className="flex items-center space-x-4 text-charcoal/80">
                  <span className="text-gold">{service.icon}</span>
                  <span className="font-light text-lg">{service.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-3xl font-serif text-deep-green mb-8 border-b border-charcoal/10 pb-4">Amenities</h3>
            <ul className="space-y-6">
              {amenities.map((amenity, index) => (
                <li key={index} className="flex items-center space-x-4 text-charcoal/80">
                  <span className="text-gold">{amenity.icon}</span>
                  <span className="font-light text-lg">{amenity.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
