import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { FiGlobe } from "react-icons/fi";
import InfoCard from "../shared/InfoCard";
import { projects } from "../../data/projects";

const ProjectLink = ({ href, enabled, children }) => (
    <a
        href={enabled ? href : undefined}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 flex-1 font-bold py-2 px-4 rounded-xl text-center
        ${enabled
                ? "bg-amber-500 hover:bg-amber-600 text-black cursor-pointer"
                : "bg-gray-400 text-gray-700 cursor-not-allowed pointer-events-none"
            }`}
    >
        {children}
    </a>
);

const Projects = () => {
    return (
        <div className="pt-30 lg:pb-10">
            <div className="px-4 max-w-7xl mx-auto">
                <div className="flex justify-start lg:justify-end pr-4 pb-10 lg:pb-12">
                    <div className="text-left lg:text-right w-full max-w-xl">
                        <h2 className="text-3xl font-bold text-white pl-2 lg:pl-0 lg:pr-2">
                            Some of My Work
                        </h2>
                        <div className="w-67 h-1 bg-amber-600 mt-2 rounded ml-0 lg:ml-auto"></div>
                    </div>
                </div>


                <div className="flex justify-center mt-4 pb-16">
                    <div className="max-w-2xl w-full mx-auto">
                        <InfoCard>
                            <p className="text-sm md:text-base text-gray-200 text-center leading-relaxed">
                                Log in to explore the full project list, view source code, and access GitHub repositories.
                            </p>

                            <p className="text-sm md:text-base text-gray-400 text-center mt-2 leading-relaxed">
                                The{" "}
                                <span className="text-blue-400 font-semibold">"Visit"</span>{" "}
                                and{" "}
                                <span className="text-blue-400 font-semibold">"Code"</span>{" "}
                                actions will be enabled upon successful login.
                            </p>
                        </InfoCard>
                    </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="bg-black rounded-xl shadow-lg overflow-hidden flex flex-col border border-yellow-200"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.5 },
                            }}
                        >

                            <img
                                src={project.image}
                                alt={project.title}
                                className="h-48 w-full object-cover"
                            />
                            <div className="p-4 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xl text-yellow-400 font-semibold mb-2">{project.title}</h3>
                                    <p className="text-gray-200 mb-4 mt-3 pl-2">{project.description}</p>

                                    {/* Technologies */}
                                    <div className="pb-8">
                                        <div className="flex space-x-2 py-4 overflow-x-auto">
                                            {project.technologies.map((tech) => (
                                                <div
                                                    key={tech}
                                                    className="bg-yellow-400 text-black px-3 py-1 rounded-lg shadow-md whitespace-nowrap font-semibold"
                                                >
                                                    {tech}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                                <div className="flex space-x-4 mt-auto">
                                    <ProjectLink href={project.visitLink} enabled={project.enableVisit}>
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-black">
                                            <FiGlobe size={16} strokeWidth={2} className="text-white" />
                                        </span>
                                        Visit
                                    </ProjectLink>
                                    <ProjectLink href={project.codeLink} enabled={project.enableCode}>
                                        <div className="bg-black p-1 rounded-full">
                                            <Github strokeWidth={3} className="w-4 h-4 text-white font-bold" />
                                        </div>
                                        Code
                                    </ProjectLink>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
