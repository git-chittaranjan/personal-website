import { FaCode, FaReact, FaJsSquare, FaGithub, FaGitAlt, FaProjectDiagram, FaUsersCog, FaWordpress, FaCloud } from "react-icons/fa";
import { SiTailwindcss, SiDotnet, SiVercel, SiPostman, SiJirasoftware, SiDbeaver, SiPostgresql } from "react-icons/si";
import { MdApi } from "react-icons/md";
import { BsDatabase } from "react-icons/bs";
import { TbBrandVscode } from "react-icons/tb";

export const leftSkills = [
    {
        category: "Backend",
        skills: [
            { name: "C#", icon: FaCode },
            { name: "MVC", icon: SiDotnet },
            { name: "Web APIs", icon: MdApi },
            { name: "ADO.NET", icon: BsDatabase },
        ],
    },
    {
        category: "Database",
        skills: [
            { name: "SQL Server", icon: BsDatabase },
            { name: "PostgreSQL", icon: SiPostgresql },
        ],
    },
    {
        category: "Tools",
        skills: [
            { name: "VS & VS Code", icon: TbBrandVscode },
            { name: "SSRS", icon: BsDatabase },
            { name: "DBeaver", icon: SiDbeaver },
            { name: "Postman", icon: SiPostman },
        ],
    },
];

export const rightSkills = [
    {
        category: "Frontend",
        skills: [
            { name: "React", icon: FaReact },
            { name: "JavaScript", icon: FaJsSquare },
            { name: "Tailwind", icon: SiTailwindcss },
            { name: "jQuery", icon: MdApi },
        ],
    },
    {
        category: "DevOps Tools",
        skills: [
            { name: "Git", icon: FaGitAlt },
            { name: "GitHub", icon: FaGithub },
            { name: "Azure Cloud", icon: FaCloud },
            { name: "Vercel", icon: SiVercel },
        ],
    },
    {
        category: "Others",
        skills: [
            { name: "Project Management", icon: SiJirasoftware },
            { name: "WordPress", icon: FaWordpress },
            { name: "Agile (Scrum)", icon: FaUsersCog },
            { name: "Problem Solving", icon: FaProjectDiagram },
        ],
    },
];
