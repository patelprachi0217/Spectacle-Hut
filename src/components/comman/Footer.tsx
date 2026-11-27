import logo from "../../assets/logo2.png"
import {
    FiInstagram,
    FiFacebook,
    FiMapPin,
    FiPhone,
    FiClock
} from "react-icons/fi"

import { NAV } from "../../data/nav"

function Footer() {
    return (
        <footer className="bg-[#111315] text-[#F7F4EC]">
            <div className="max-w-360 mx-auto px-6 md:px-10 lg:px-12">
                {/* MAIN FOOTER */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr] gap-12 lg:gap-16 py-14 lg:py-16">
                    {/* BRAND SECTION */}
                    <div>
                        <img
                            src={logo}
                            alt="Spectacle Hut"
                            className="w-52 h-auto object-contain"
                        />
                        <p className="text-sm font-['Montserrat'] text-[#AAA49A] leading-7 mt-6 max-w-xs">
                            From everyday essentials to high-performance eyewear, we have something for every vision.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3 mt-7">
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full border border-[#494949] flex items-center justify-center hover:bg-[#B88943] hover:border-[#B88943] transition-all duration-300"
                            >
                                <FiInstagram size={17} />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full border border-[#494949] flex items-center justify-center hover:bg-[#B88943] hover:border-[#B88943] transition-all duration-300"
                            >
                                <FiFacebook size={17} />
                            </a>
                        </div>
                    </div>

                    {/*LINKS */}
                    <div>
                        <h3 className="text-sm font-['Montserrat'] tracking-[2px] font-semibold text-[#B88943] mb-7">
                            EXPLORE
                        </h3>

                        <div className="mt-5">
                            {NAV.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.href}
                                    className="mt-5 group flex items-center gap-1 font-['Montserrat'] text-sm text-[#C8C5BE] hover:text-[#B88943] transition-colors duration-300"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* LOCATION SECTION */}
                    <div>
                        <h3 className="text-sm font-['Montserrat'] tracking-[2px] font-semibold text-[#B88943] mb-7">
                            VISIT OUR STORES
                        </h3>

                        {/* First Location */}
                        <div className="mb-7">
                            <h4 className="font-['Montserrat'] text-xl flex items-center gap-2 mb-3">
                                <FiMapPin className="text-[#B88943]" size={17} />
                                Sindhu Bhavan
                            </h4>
                            <p className="text-sm font-['Montserrat'] text-[#AAA49A] leading-6 pl-6">
                                Shop No. G-02, Arista Business Space,
                                Sindhu Bhavan Marg, Opposite Stellar,
                                Bodakdev, Ahmedabad - 380054
                            </p>
                            <div className="flex font-['Montserrat'] items-center gap-2 pl-6 mt-3 text-sm text-[#C8C5BE]">
                                <FiPhone className="text-[#B88943]" />
                                +91 80002 82282
                            </div>
                        </div>

                        {/* Second Location */}
                        <div>
                            <h4 className="font-['Montserrat'] text-xl flex items-center gap-2 mb-3">
                                <FiMapPin className="text-[#B88943]" size={17} />
                                Science City
                            </h4>

                            <p className="text-sm font-['Montserrat'] text-[#AAA49A] leading-6 pl-6">
                                Shop No. G-04, Royal Square,
                                Science City Rd, Sola,
                                Ahmedabad, Gujarat - 380060
                            </p>

                            <div className="flex font-['Montserrat'] items-center gap-2 pl-6 mt-3 text-sm text-[#C8C5BE]">
                                <FiPhone className="text-[#B88943]" />
                                +91 80002 82282
                            </div>
                        </div>

                        {/* Opening Hours */}
                        <div className="flex items-center gap-2 mt-6 pt-5 border-t border-[#383838] text-sm text-[#B88943]">
                            <FiClock size={16} />
                            <span className="font-['Montserrat']">
                                10:30 AM - 9:00 PM (All 7 Days)
                            </span>
                        </div>
                    </div>
                </div>

                {/* BOTTOM FOOTER */}
                <div className="border-t border-[#383838] py-6 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-xs font-['Montserrat'] text-[#AAA49A] text-center">
                        © 2026 Spectacle Hut. All rights reserved.
                        Ahmedabad, Gujarat.
                    </p>

                    <p className="text-xs font-['Montserrat'] text-[#B88943]">
                        Sindhu Bhavan • Science City
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
