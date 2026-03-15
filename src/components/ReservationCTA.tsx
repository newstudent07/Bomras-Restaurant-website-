import { motion } from 'motion/react';
import { Calendar, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function ReservationCTA() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="reservation" className="py-24 md:py-32 bg-cream-dark relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 md:p-16 shadow-2xl rounded-sm border border-charcoal/5 relative flex flex-col lg:flex-row gap-16"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gold"></div>
          
          {/* Left Column: Info */}
          <div className="lg:w-1/3 flex flex-col justify-between">
            <div>
              <span className="text-gold-dark font-medium tracking-[0.2em] uppercase text-sm mb-4 block">Join Us</span>
              <h2 className="text-4xl md:text-5xl font-serif text-deep-green leading-tight mb-6">
                Reserve Your Table <br />
                <span className="italic text-gold-dark">at Bomras</span>
              </h2>
              <p className="text-charcoal/70 font-light leading-relaxed text-lg mb-8">
                Experience the authentic flavors of Burma in our hidden sanctuary in Anjuna.
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start">
                  <Phone size={20} className="text-gold-dark mr-4 mt-1" />
                  <div>
                    <h4 className="font-serif text-deep-green text-lg mb-1">Direct Contact</h4>
                    <a href="tel:09503298712" className="text-charcoal/70 hover:text-gold-dark transition-colors font-light">09503298712</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <MessageCircle size={20} className="text-gold-dark mr-4 mt-1" />
                  <div>
                    <h4 className="font-serif text-deep-green text-lg mb-1">WhatsApp</h4>
                    <a href="https://wa.me/919503298712" target="_blank" rel="noopener noreferrer" className="text-charcoal/70 hover:text-gold-dark transition-colors font-light">
                      Message us to reserve
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin size={20} className="text-gold-dark mr-4 mt-1" />
                  <div>
                    <h4 className="font-serif text-deep-green text-lg mb-1">Location</h4>
                    <p className="text-charcoal/70 font-light">1145, Anjuna Mapusa Rd, Mazal Waddo, Anjuna, Goa 403509</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-cream rounded-sm border border-charcoal/5">
              <p className="text-sm text-charcoal/80 font-medium italic text-center">
                "Reservations are recommended for dinner and brunch hours."
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:w-2/3">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                  <Calendar size={32} className="text-gold-dark" />
                </div>
                <h3 className="text-3xl font-serif text-deep-green">Request Received</h3>
                <p className="text-charcoal/70 font-light text-lg max-w-md">
                  Thank you for choosing Bomras. Our team will contact you shortly to confirm your reservation.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 px-8 py-3 border border-deep-green text-deep-green font-medium uppercase tracking-widest hover:bg-deep-green/5 transition-colors text-sm"
                >
                  Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal placeholder:text-charcoal/30"
                      placeholder="Jane Doe"
                    />
                  </div>
                  
                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal placeholder:text-charcoal/30"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  {/* Email */}
                  <div className="space-y-2 md:col-span-2">
                    <label htmlFor="email" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal placeholder:text-charcoal/30"
                      placeholder="jane@example.com"
                    />
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Reservation Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        id="date" 
                        name="reservation-date"
                        required
                        className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal appearance-none"
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Time</label>
                    <div className="relative">
                      <input 
                        type="time" 
                        id="time" 
                        required
                        className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal appearance-none"
                      />
                    </div>
                  </div>

                  {/* Guests */}
                  <div className="space-y-2">
                    <label htmlFor="guests" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Number of Guests</label>
                    <select 
                      id="guests" 
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select guests</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "10+"].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>

                  {/* Seating Preference */}
                  <div className="space-y-2">
                    <label htmlFor="seating" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Seating Preference</label>
                    <select 
                      id="seating" 
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select preference</option>
                      <option value="indoor">Indoor</option>
                      <option value="outdoor">Outdoor Terrace</option>
                      <option value="no-preference">No Preference</option>
                    </select>
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-2 md:col-span-2">
                    <label htmlFor="requests" className="text-xs font-medium uppercase tracking-widest text-charcoal/60">Special Requests</label>
                    <textarea 
                      id="requests" 
                      rows={3}
                      className="w-full px-4 py-3 border-b border-charcoal/20 bg-transparent focus:outline-none focus:border-gold-dark transition-colors font-light text-charcoal placeholder:text-charcoal/30 resize-none"
                      placeholder="Dietary preferences, seating requests, etc."
                    ></textarea>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full px-8 py-4 bg-deep-green text-cream font-medium uppercase tracking-widest hover:bg-charcoal transition-colors flex items-center justify-center group"
                  >
                    Confirm Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
