import AnimatedCard from "./AnimatedCard";
import { experiences } from "../../data/experiences";

const Experience = () => {
    return (
        <div className="pt-30">
            <div
                className="relative min-h-screen bg-cover bg-center"
                style={{ backgroundImage: "url('/assets/experience.jpg')" }}
            >
                {/* Overlay a semi-transparent layer above the background image but below the content. */}
                <div className="absolute inset-0 bg-black/70" />

                <div className="relative z-10 min-h-screen flex flex-col md:pb-20">

                    <div className="flex justify-center pt-15">
                        <div className="text-right">
                            <h2 className="text-3xl font-bold text-white pr-2">
                                Experiences
                            </h2>
                            <div className="w-45 h-1 bg-teal-700 mt-2 rounded ml-auto"></div>
                        </div>
                    </div>

                    <div>
                        <div>
                            <p className="text-gray-200 text-sm font-semibold mt-8 mb-8 text-center lg:px-60 pt-4 lg:pt-0">
                                Full Stack Developer with expertise in databases, .NET, React, and a wide range of tools and programming languages.
                                Skilled in team leadership and project management, with strong experience in debugging and error analysis.
                            </p>
                        </div>
                        {/* Arrow on Top of the Vertical Line */}
                        <div className="absolute top-68 md:top-58 left-1/2 transform -translate-x-1/2 z-10">
                            <div className="w-0 h-0 border-l-16 border-r-16 border-b-16 border-l-transparent border-r-transparent border-b-teal-600" />
                        </div>
                        {/* Vertical Timeline Line */}
                        <div
                            className="absolute md:top-60 left-1/2 transform -translate-x-1/2 w-1 bg-teal-600 z-0"
                            style={{ height: 'calc(100% - 24rem)' }}
                        />
                    </div>

                    <div className="flex flex-col space-y-8 pt-20 md:pt-25">
                        {experiences.map((exp) => {
                            const isLeft = exp.side === "left";

                            return (
                                <div
                                    key={exp.title}
                                    className={`relative flex flex-col md:flex-row items-center md:items-start ${isLeft ? "md:justify-start" : "md:justify-end"} w-full`}
                                >
                                    {/* Left Side (Desktop) */}
                                    {isLeft && (
                                        <div className="hidden md:flex w-1/2 justify-end pr-16 relative z-20">
                                            <AnimatedCard exp={exp} direction="left" />
                                        </div>
                                    )}

                                    {/* Timeline Dot */}
                                    <div className="w-5 h-5 rounded-full bg-teal-600 border-4 border-white z-20 shadow-yellow-300 shadow-[0_0_10px_4px_rgba(59,130,246,0.7)]" />

                                    {/* Right Side (Desktop) */}
                                    {!isLeft && (
                                        <div className="hidden md:flex w-1/2 justify-start pl-16 relative z-20">
                                            <AnimatedCard exp={exp} direction="right" />
                                        </div>
                                    )}

                                    {/* Mobile View - Full Width Card */}
                                    <div className="md:hidden w-full mt-4 relative z-20">
                                        <AnimatedCard exp={exp} direction="up" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Experience;
