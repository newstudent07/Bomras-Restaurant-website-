import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-serif text-gold tracking-wider mb-6">BOMRAS</h2>
            <p className="text-cream/60 font-light leading-relaxed text-sm">
              A premium Burmese dining experience located on a hidden terrace in Anjuna, Goa.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gold mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-4 text-cream/70 font-light text-sm">
              <li>1152, opp. Our Lady Of Health Chapel,</li>
              <li>Mazal Waddo, Anjuna, Goa 403509</li>
              <li><a href="tel:09503298712" className="hover:text-gold transition-colors">09503298712</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gold mb-6 uppercase tracking-widest text-sm">Hours</h4>
            <ul className="space-y-4 text-cream/70 font-light text-sm">
              <li>Daily</li>
              <li>12:30 PM – 11:00 PM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gold mb-6 uppercase tracking-widest text-sm">Explore</h4>
            <ul className="space-y-4 text-cream/70 font-light text-sm">
              <li><a href="#about" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-gold transition-colors">Menu</a></li>
              <li><a href="#reservation" className="hover:text-gold transition-colors">Reservations</a></li>
            </ul>
            
            <div className="mt-8 flex space-x-4">
              <a href="#" className="text-cream/50 hover:text-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-cream/50 hover:text-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-cream/50 hover:text-gold transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-cream/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Bomras Restaurant. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
