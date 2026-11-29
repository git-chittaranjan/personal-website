import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SkillsMarquee from "./SkillsMarquee";
import { slides } from "../../data/home";

const SLIDE_INTERVAL = 4000;

const arrowClass = "absolute top-1/2 -translate-y-1/2 px-4 py-2 bg-black/70 text-white text-lg font-bold rounded-full shadow-lg hover:bg-black hover:scale-105 transition-all duration-300";

const getNextIndex = (prev) => (prev + 1) % slides.length;
const getPrevIndex = (prev) => (prev - 1 + slides.length) % slides.length;

const ImageSlider = () => {
    const [index, setIndex] = useState(0);

    const nextSlide = () => setIndex(getNextIndex);
    const prevSlide = () => setIndex(getPrevIndex);

    useEffect(() => {
        const interval = setInterval(() => setIndex(getNextIndex), SLIDE_INTERVAL);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[300px] md:h-[600px] lg:h-[700px] overflow-hidden pt-8 md:pt-12 lg:pt-24 lg:pr-12">

            {/* Slider Container */}
            <div className="relative w-full h-[50%] mt-4 rounded-2xl overflow-hidden shadow-xl border-2 border-gray-300">
                {slides.map((src, i) => (
                    <motion.img
                        key={src}
                        src={src}
                        alt={`Project screenshot ${i + 1}`}
                        className="absolute w-full h-full object-cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: i === index ? 1 : 0 }}
                        transition={{ duration: 1.5 }}
                    />
                ))}


                {/* Arrows */}
                <button type="button" onClick={prevSlide} aria-label="Previous slide" className={`left-4 ${arrowClass}`}>
                    ←
                </button>

                <button type="button" onClick={nextSlide} aria-label="Next slide" className={`right-4 ${arrowClass}`}>
                    →
                </button>


                {/* Dots */}
                <div className="absolute bottom-4 w-full flex justify-center gap-2">
                    {slides.map((src, i) => (
                        <div
                            key={src}
                            className={`w-3 h-3 rounded-full transition-all ${i === index ? "bg-white" : "bg-white/30"}`}
                        ></div>
                    ))}
                </div>
            </div>


            {/* Below the Slider - Scrolling Tech Marquee */}
            <SkillsMarquee />

        </div>
    );
};

export default ImageSlider;
