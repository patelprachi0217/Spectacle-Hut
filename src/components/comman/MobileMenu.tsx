
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import { FiInstagram, FiFacebook } from "react-icons/fi"
import { NAV } from "../../data/nav"

interface MobileMenuProps {
    isOpen: boolean
    closeMenu: () => void
}

function MobileMenu({ isOpen, closeMenu }: MobileMenuProps) {

    return (
        <AnimatePresence initial={false}>

            {isOpen && (

                <motion.div
                    key="mobile-menu"
                    initial={{
                        height: 0,
                        opacity: 0,
                    }}
                    animate={{
                        height: "auto",
                        opacity: 1,
                    }}
                    exit={{
                        height: 0,
                        opacity: 0,
                    }}
                    transition={{
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="lg:hidden overflow-hidden"
                >

                    <div className="px-6 pb-5 pt-2 border-t border-[#DEDCD4] flex flex-col text-[#142D30] font-['Montserrat']">

                        {/* Navigation Links */}
                        {NAV.map((item, index) => (

                            <motion.div
                                key={item.href}
                                initial={{
                                    opacity: 0,
                                    y: 15,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 0.3,
                                    delay: index * 0.07,
                                }}
                                className="border-b border-[#DEDCD4]"
                            >

                                <div className="flex items-center justify-between py-3">

                                    <Link
                                        to={item.href}
                                        onClick={closeMenu}
                                        className="text-sm font-medium hover:text-[#B88943] transition-colors"
                                    >
                                        {item.label}
                                    </Link>

                                </div>

                            </motion.div>

                        ))}

                        {/* Social Icons */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.3,
                                delay: NAV.length * 0.07,
                            }}
                            className="flex items-center gap-3 pt-5"
                        >

                            <button
                                type="button"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center"
                            >
                                <FiInstagram size={17} />
                            </button>

                            <button
                                type="button"
                                aria-label="Facebook"
                                className="w-10 h-10 rounded-full border border-[#D5D3CB] flex items-center justify-center"
                            >
                                <FiFacebook size={17} />
                            </button>

                        </motion.div>

                    </div>

                </motion.div>

            )}

        </AnimatePresence>
    )
}

export default MobileMenu
