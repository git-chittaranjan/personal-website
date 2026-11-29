import ResumeDownloadButton from "./ResumeDownloadButton";
import ImageSlider from "./ImageSlider";
import { keySkills } from "../../data/home";

const Home = () => {
    return (
        <div className="bg-black pt-20 md:pt-15">
            <div className="min-h-[85vh] flex items-center justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-8xl w-full">

                    {/* Home Page Left: Animated Image Section */}
                    <ImageSlider />


                    {/* Right: Text Content Section */}
                    <article className="flex flex-col justify-center text-gray-300 lg:p-6">
                        <h1 className="text-3xl font-bold mb-4">Welcome to my Portfolio!</h1>

                        <p className="text-sm md:text-lg text-gray-300 leading-relaxed mb-4">
                            Experienced Full Stack Developer with a strong background in designing and developing scalable web applications across front-end and back-end technologies.
                            <br />
                            Design-focused and detail-oriented software engineer with a passion for crafting elegant code and intuitive user experiences.
                        </p>

                        <div>
                            <h2 className="font-semibold mb-2">Key Skills:</h2>
                            <ul className="text-sm list-disc list-inside space-y-1">
                                {keySkills.map((skill) => (
                                    <li key={skill.label}><strong>{skill.label}:</strong> {skill.value}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex items-center justify-center pt-14">
                            <ResumeDownloadButton />
                        </div>
                    </article>

                </div>
            </div>
        </div>
    );
};

export default Home;
