import AboutCard from './AboutCard';
import { profile } from '../../data/profile';
import { expertise } from '../../data/about';

const About = () => {
    return (
        <div className="pt-30 lg:pt-40 lg:pb-10">
            <div className="w-full max-w-8xl mx-auto flex flex-col md:flex-row items-center gap-10 lg:gap-30">

                {/* Left Side: Title and Description */}
                <div className="flex-1 px-6">
                    <div className="mb-8">
                        <h2 className="text-4xl font-bold text-gray-100">
                            Get to know me
                        </h2>
                        <div className="w-16 h-1 bg-amber-600 mt-3 rounded-full"></div>
                    </div>

                    <p className="text-xl md:text-2xl font-semibold text-gray-200">
                        Hello! I'm <span className="text-amber-400">{profile.name}</span>
                    </p>

                    <p className="mt-5 border-l-2 border-amber-600/60 pl-4 text-gray-300 text-base leading-relaxed">
                        I am a Software Engineer with two years of experience in Web Application Development at YES Bank Pvt. Ltd.
                        followed by three years as the Technology Owner for the Offer Management System at ICICI Bank. I have worked
                        extensively as a Full Stack Developer, contributing to end-to-end solution design, development, deployment,
                        and system enhancement.
                    </p>

                    <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                        Areas of Expertise
                    </p>

                    <p className="mt-5 border-l-2 border-amber-600/60 pl-4 text-gray-300 text-sm md:text-base leading-relaxed">
                        Over the years, I have also developed solid capabilities in team leadership, project coordination
                        and cross-functional collaboration. With experience in both development and product ownership roles, I focus on
                        building scalable and user-centric applications that meet business objectives while ensuring technical excellence.
                    </p>
                </div>

                {/* Right Side: Image */}
                <div className="flex-1 lg:pt-15 lg:pl-6 lg:pr-6 w-full block md:hidden lg:block">
                    <AboutCard />
                </div>
            </div>
        </div>
    );
};

export default About;
