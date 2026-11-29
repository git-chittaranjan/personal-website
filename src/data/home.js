import { FaCode, FaReact, FaJsSquare, FaGithub, FaGitAlt, FaCloud } from "react-icons/fa";
import { SiTailwindcss, SiDotnet, SiPostgresql, SiPostman } from "react-icons/si";
import { MdApi } from "react-icons/md";
import { BsDatabase } from "react-icons/bs";

export const slides = [
    "/assets/home-page-banners/personal-website.png",
    "/assets/home-page-banners/qr-code-generator.jpg",
    "/assets/home-page-banners/certificate-verification.jpg",
    "/assets/home-page-banners/od-sdk-offers.png",
    "/assets/home-page-banners/invoice-generator.jpg",
];

export const marqueeSkills = [
    { name: ".NET Core", icon: SiDotnet, color: "text-purple-400" },
    { name: "C#", icon: FaCode, color: "text-violet-400" },
    { name: "React", icon: FaReact, color: "text-cyan-400" },
    { name: "JavaScript", icon: FaJsSquare, color: "text-yellow-400" },
    { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400" },
    { name: "SQL Server", icon: BsDatabase, color: "text-red-400" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
    { name: "Web APIs", icon: MdApi, color: "text-emerald-400" },
    { name: "Azure", icon: FaCloud, color: "text-sky-500" },
    { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
    { name: "GitHub", icon: FaGithub, color: "text-gray-200" },
    { name: "Postman", icon: SiPostman, color: "text-orange-400" },
];

export const keySkills = [
    { label: "Backend", value: "C#, ASP.NET Core MVC, Web API, Entity Framework, ADO.NET" },
    { label: "Frontend", value: "React, JavaScript, Tailwind, Ajax, jQuery, HTML5, CSS3, WordPress" },
    { label: "Database", value: "Microsoft SQL Server, PostgreSQL" },
    { label: "DevOps & Cloud", value: "Git, GitHub, Vercel, Azure App Service, Azure Application Insights" },
    { label: "Architecture", value: "RESTful APIs, MVC, Clean Architecture" },
    { label: "Methodologies", value: "Agile (Scrum), SOLID principles, Design Patterns" },
    { label: "Tools", value: "VS Code, VS 2022, SSMS, SSRS, DBeaver, Postman, Chrome DevTools" },
    { label: "Architecture & Practices", value: "RESTful APIs, Clean Architecture, SOLID Principles" },
    { label: "Soft Skills", value: "Team Leadership, Agile (Scrum), Debugging, Problem Solving" },
];
