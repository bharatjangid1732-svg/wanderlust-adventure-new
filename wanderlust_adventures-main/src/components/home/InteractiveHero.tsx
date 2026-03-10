import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { destinations as allDestinations } from '@/constants/destinations';

// Select top 10 featured destinations for the hero
const heroDestinations = allDestinations.slice(0, 10).map(d => ({
    id: d.id,
    title: d.name,
    location: d.location,
    description: d.description,
    bgImage: d.image,
    cardImage: d.image,
    rating: d.rating
}));

const InteractiveHero = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeDestination = heroDestinations[activeIndex];
    const { user } = useAuth();
    const carouselRef = useRef<HTMLDivElement>(null);

    // Auto-scroll the slider to keep the active card visible
    useEffect(() => {
        const activeElement = document.getElementById(`hero-card-${activeIndex}`);
        if (activeElement && carouselRef.current) {
            // Wait a tick for render, then scroll to center the card
            setTimeout(() => {
                activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }, 50);
        }
    }, [activeIndex]);

    const handleNext = () => {
        setActiveIndex((prev) => (prev === heroDestinations.length - 1 ? 0 : prev + 1));
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? heroDestinations.length - 1 : prev - 1));
    };

    return (
        <div className="relative h-screen w-full overflow-hidden bg-black font-sans">
            {/* Background Image Slider with Gradient Overlay */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeDestination.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${activeDestination.bgImage})` }}
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

            {/* Transparent Navbar specifically designed for the Hero */}
            <header className="absolute top-0 left-0 right-0 z-50 py-6 px-8 md:px-16 flex justify-between items-center text-white">
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="Wanderlust Adventures" className="h-8 w-auto object-contain" />
                    <span className="text-xl font-bold tracking-wider">Wanderlust Adventures</span>
                </div>

                <nav className="hidden lg:flex gap-6 text-sm font-medium tracking-wide">
                    <Link to="/" className="text-white border-b-2 border-white pb-1">Home</Link>
                    <Link to="/about" className="text-white hover:text-white/70 transition-colors">About</Link>
                    <Link to="/featured" className="text-white hover:text-white/70 transition-colors">Featured</Link>
                    <Link to="/blog" className="text-white hover:text-white/70 transition-colors">Blog</Link>
                    <Link to="/faq" className="text-white hover:text-white/70 transition-colors">FAQ</Link>
                    <Link to="/gallery" className="text-white hover:text-white/70 transition-colors">Gallery</Link>
                    <Link to="/contact" className="text-white hover:text-white/70 transition-colors">Contact</Link>
                </nav>

                <div className="flex items-center gap-4">
                    {user && (
                        <>
                            <Link to="/my-bookings" className="text-sm font-medium hover:text-white/70 hidden sm:block">My Bookings</Link>
                            <span className="hidden sm:inline text-sm font-medium text-white/90">Hello, {user.name || 'Traveler'}!</span>
                        </>
                    )}
                </div>
            </header>

            {/* Main Content Area */}
            <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-8 md:px-16 flex flex-col justify-center">
                <div className="flex flex-col lg:flex-row items-center justify-between w-full mt-10">

                    {/* Left Column: Destination Info */}
                    <div className="w-full lg:w-1/2 lg:pr-8 text-white relative z-10 pointer-events-none">
                        <div className="overflow-hidden mb-2">
                            <motion.p
                                key={`loc-${activeDestination.id}`}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="text-sm md:text-md uppercase tracking-[0.3em] font-semibold text-white/70"
                            >
                                {activeDestination.location}
                            </motion.p>
                        </div>
                        <div className="overflow-hidden mb-6 py-2">
                            <motion.h1
                                key={`title-${activeDestination.id}`}
                                initial={{ y: 80, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                                className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none"
                            >
                                {activeDestination.title}
                            </motion.h1>
                        </div>

                        <motion.p
                            key={`desc-${activeDestination.id}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="max-w-md text-white/80 text-lg leading-relaxed mb-10 line-clamp-3"
                        >
                            {activeDestination.description}
                        </motion.p>

                        <motion.div
                            key={`btn-${activeDestination.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="pointer-events-auto inline-block"
                        >
                            <Link to={`/destination/${activeDestination.id}`}>
                                <button className="bg-white text-black px-8 py-4 rounded-full font-semibold flex items-center gap-3 hover:bg-white/90 transition-colors group">
                                    Explore
                                    <span className="bg-black text-white p-1 rounded-full group-hover:translate-x-1 transition-transform">
                                        <ChevronRight size={16} />
                                    </span>
                                </button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right Column: Interactive Carousel */}
                    <div ref={carouselRef} className="w-full lg:w-[50%] mt-12 lg:mt-0 pb-8 mx-auto lg:pb-0 overflow-x-auto snap-x snap-mandatory scroll-smooth custom-scrollbar relative z-30 ml-auto pointer-events-auto">
                        <div className="flex gap-6 items-center w-max px-8 lg:px-4 py-8">
                            {heroDestinations.map((dest, index) => {
                                const isActive = index === activeIndex;
                                return (
                                    <motion.div
                                        id={`hero-card-${index}`}
                                        key={dest.id}
                                        onClick={() => setActiveIndex(index)}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 + (index * 0.05) }}
                                        className={`relative cursor-pointer transition-all duration-500 ease-out flex-shrink-0 snap-center ${isActive
                                            ? 'w-[240px] h-[340px] scale-100 opacity-100 z-20 shadow-[0_0_30px_rgba(255,255,255,0.2)] border border-white/20'
                                            : 'w-[160px] h-[260px] scale-95 opacity-60 hover:opacity-100 z-10 hover:-translate-y-2'
                                            } rounded-3xl overflow-hidden`}
                                    >
                                        <img src={dest.cardImage} alt={dest.title} className="absolute inset-0 w-full h-full object-cover" />

                                        {/* Glassmorphism gradient overlay for text readability */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                                        {isActive && (
                                            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30">
                                                <Bookmark size={16} className="text-white fill-white" />
                                            </div>
                                        )}

                                        <div className="absolute bottom-6 left-6 right-6">
                                            <h3 className="text-white text-xl font-bold mb-1 tracking-wide uppercase">{dest.title}</h3>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} className={`w-3 h-3 ${i < Math.floor(dest.rating) ? 'text-yellow-400' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            {isActive && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    className="mt-3"
                                                >
                                                    <div className="text-xs text-white/80 font-medium">EXPLORE NOW</div>
                                                    <div className="h-[2px] w-8 bg-white mt-1" />
                                                </motion.div>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 z-40 px-8 md:px-16 py-8 flex justify-end items-center text-white pointer-events-none">

                <div className="flex items-center gap-8 pointer-events-auto">
                    {/* Navigation Arrows */}
                    <div className="flex gap-4">
                        <button
                            onClick={handlePrev}
                            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm bg-black/20"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={handleNext}
                            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm bg-black/20"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Progress Indicator */}
                    <div className="hidden sm:flex items-center gap-4 text-lg font-medium tracking-widest">
                        <span className="opacity-100 transition-all duration-300">
                            {activeIndex + 1 < 10 ? `0${activeIndex + 1}` : activeIndex + 1}
                        </span>
                        <div className="w-16 h-[2px] bg-white/30 relative">
                            <motion.div
                                className="absolute top-0 left-0 h-full bg-white"
                                animate={{ width: `${((activeIndex + 1) / heroDestinations.length) * 100}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                        <span className="opacity-50">
                            {heroDestinations.length < 10 ? `0${heroDestinations.length}` : heroDestinations.length}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InteractiveHero;
