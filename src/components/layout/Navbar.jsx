import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import AvatarButton from './AvatarButton';
import useTypewriter from '../../hooks/useTypewriter';
import { navLinks, loginLink } from '../../data/navigation';
import { profile } from '../../data/profile';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);
    const typedName = useTypewriter(profile.name);

    return (
        <header className="w-full bg-black border-b-2 border-white fixed top-0 left-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

                {/* Left - Mobile Toggle and Name */}
                <div className="flex items-center gap-x-2">
                    <button
                        type="button"
                        onClick={toggleMenu}
                        className="md:hidden text-white hover:text-gray-400 focus:outline-none"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <span
                        className="inline-block font-mono sm:text-xl md:text-2xl font-bold text-white min-w-[18ch] whitespace-nowrap"
                        aria-label={profile.name}
                    >
                        <span aria-hidden="true">{typedName}</span>
                        <span aria-hidden="true" className="inline-block w-[3px] h-[1em] ml-1 bg-white align-middle animate-pulse" />
                    </span>
                </div>


                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6 text-sm font-bold text-white">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-black hover:bg-gray-200 px-2 py-1 rounded">
                            {link.label}
                        </a>
                    ))}
                </nav>


                <div className="flex items-center space-x-4 md:space-x-8 text-sm font-bold">
                    <a href={loginLink} className="text-white bg-gray-800 hover:text-black hover:bg-gray-200 px-2 py-1 rounded">
                        Login
                    </a>

                    <AvatarButton />
                </div>
            </div>


            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden px-4 pb-4 space-y-2 text-sm font-medium text-white">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={closeMenu} className="block px-4 text-white hover:text-orange-500 active:bg-gray-600 rounded-2xl">
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Navbar;
