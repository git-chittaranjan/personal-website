import { marqueeSkills } from "../../data/home";

const SkillsMarquee = () => {
    return (
        <div className="mt-10 md:mt-15 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
                    <div
                        key={`${skill.name}-${i}`}
                        aria-hidden={i >= marqueeSkills.length}
                        className="px-2 md:px-3 py-1"
                    >
                        <div className="flex items-center gap-2 rounded-full border border-gray-700 bg-[#242e1c]/70 px-4 py-2 text-sm font-semibold text-gray-300 whitespace-nowrap shadow-md transition-colors duration-300 hover:border-amber-500 hover:text-white">
                            <skill.icon className={`text-lg ${skill.color}`} />
                            {skill.name}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillsMarquee;
