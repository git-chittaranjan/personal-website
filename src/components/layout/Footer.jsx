import { socialLinks } from '../../data/socialLinks';

const Footer = () => {
    return (
        <footer className="bg-black text-white mt-20 pt-6 pb-8 border-t-2 border-t-gray-700">
            <div className="container mx-auto text-center space-y-2">

                {/* Copyright Section */}
                <div className="mx-auto text-center pb-2">
                    <p className="text-sm">
                        © {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>

                {/* Socail Links */}
                <div className="flex justify-center space-x-6 text-xl text-white">
                    {socialLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.label}
                            className={`transform transition duration-300 hover:scale-135 ${link.color}`}
                        >
                            <link.icon />
                        </a>
                    ))}
                </div>

            </div>
        </footer>
    );
};

export default Footer;
