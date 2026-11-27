
import { useState } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"

import logo from "../../assets/logo.png"

import {
    FiSearch,
    FiInstagram,
    FiFacebook,
    FiMenu,
    FiX
} from "react-icons/fi"

import { NAV } from "../../data/nav"
import MobileMenu from "./MobileMenu"

function Navbar() {

    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => {
        setIsOpen(false)
    }

    return (
        <nav className="sticky top-0 left-0 z-50 w-full bg-[#F7F4EC] border-b border-[#DEDCD4]">

            <div className="h-20 px-5 md:px-8 lg:px-12 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center shrink-0">
                    <Link to="/" onClick={closeMenu}>
                        <img
                            src={logo}
                            alt="Spectacle Hut"
                            className="w-40 sm:w-48 lg:w-57.5 h-auto object-contain"
                        />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-5 xl:gap-7 text-[#142D30] text-[15px] font-medium">

                    {NAV.map((item, index) => (
                        <div
                            key={index}
                            className="relative group h-20 font-['Montserrat'] flex items-center"
                        >
                            <Link
                                to={item.href}
                                className="flex items-center gap-1.5 hover:text-[#B88943] transition-colors duration-300"
                            >
                                {item.label}
                            </Link>
                        </div>
                    ))}

                </div>

                {/* Desktop Social Icons */}
                <div className="hidden lg:flex items-center gap-2.5 text-[#142D30] shrink-0">

                    <button
                        type="button"
                        aria-label="Search"
                        className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center hover:bg-[#142D30] hover:text-white transition-all duration-300"
                    >
                        <FiSearch size={17} />
                    </button>

                    <button
                        type="button"
                        aria-label="Instagram"
                        className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center hover:bg-[#142D30] hover:text-white transition-all duration-300"
                    >
                        <FiInstagram size={17} />
                    </button>

                    <button
                        type="button"
                        aria-label="Facebook"
                        className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center hover:bg-[#142D30] hover:text-white transition-all duration-300"
                    >
                        <FiFacebook size={17} />
                    </button>

                </div>

                {/* Mobile Actions */}
                <div className="flex lg:hidden items-center gap-3 text-[#142D30]">

                    <button
                        type="button"
                        aria-label="Search"
                        className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center"
                    >
                        <FiSearch size={18} />
                    </button>

                    {/* Animated Menu Button */}
                    <button
                        type="button"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center"
                    >

                        <AnimatePresence mode="wait" initial={false}>

                            {isOpen ? (

                                <motion.span
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <FiX size={21} />
                                </motion.span>

                            ) : (

                                <motion.span
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <FiMenu size={21} />
                                </motion.span>

                            )}

                        </AnimatePresence>

                    </button>

                </div>

            </div>

            {/* Mobile Menu Component */}
            <MobileMenu
                isOpen={isOpen}
                closeMenu={closeMenu}
            />

        </nav>
    )
}

export default Navbar
