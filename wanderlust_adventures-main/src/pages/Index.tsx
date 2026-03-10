
import React from 'react';
import Layout from '@/components/layout/Layout';
import InteractiveHero from '@/components/home/InteractiveHero';
import FeaturedDestinations from '@/components/home/FeaturedDestinations';
import AboutIndia from '@/components/home/AboutIndia';
import TravelBlogs from '@/components/home/TravelBlogs';
import ContactSection from '@/components/home/ContactSection';
import MainSearch from '@/components/home/MainSearch';
import Categories from '@/components/home/Categories';
import Testimonials from '@/components/home/Testimonials';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const Index = () => {
  return (
    <Layout hideNavbar={true}>

      {/* 1. Hero Section */}
      <InteractiveHero />

      {/* 2. Main Booking Search pulled upwards slightly to overlap the Hero */}
      <div className="bg-black py-4 border-t border-white/10 relative z-20 -mt-16 pb-12">
        <MainSearch />
      </div>

      {/* 3. Categories (Destinations/Trips) */}
      <Categories />

      {/* 4. About & Featured */}
      <AboutIndia />
      <FeaturedDestinations />

      {/* Booking CTA */}
      <div className="bg-black py-16 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Plan Your Perfect Adventure</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto mb-8">
              Discover amazing tours and trips curated just for you. Explore our featured destinations and book your next unforgettable journey today!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/destination">
                <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6 transition-transform hover:scale-105">
                  View All Tours
                  <ChevronRight size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Proof & Community */}
      <Testimonials />
      <TravelBlogs />

      {/* 6. Contact */}
      <ContactSection />

    </Layout>
  );
};

export default Index;
