/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureExperience from './components/SignatureExperience';
import DiningOptions from './components/DiningOptions';
import DetailedMenu from './components/DetailedMenu';
import ServicesAmenities from './components/ServicesAmenities';
import Reviews from './components/Reviews';
import ReservationCTA from './components/ReservationCTA';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-sans text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <SignatureExperience />
        <DiningOptions />
        <DetailedMenu />
        <ServicesAmenities />
        <Reviews />
        <ReservationCTA />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
