import {
    FiMapPin,
    FiPhone,
    FiMail,
    FiClock
} from "react-icons/fi"

const contactDetails = [
    {
        icon: FiMapPin,
        title: "Visit Our Store",
        description: "Find your perfect pair of glasses at our store.",
        value: "Sindhu Bhavan , Science City"
    },
    {
        icon: FiPhone,
        title: "Call Us",
        description: "We're happy to help with your queries.",
        value: "+91 8000282282 , +91 9824002852"
    },
    {
        icon: FiMail,
        title: "Email Us",
        description: "Drop us an email and we'll get back to you.",
        value: "spectaclehut@example.com"
    },
    {
        icon: FiClock,
        title: "Working Hours",
        description: "Visit us during our store hours.",
        value: "10:30 AM - 9:00 PM (All 7 Days)"
    }
]

function ContactInfo() {

    return (
        <div className="flex flex-col gap-5">

            {contactDetails.map((item, index) => {

                const Icon = item.icon

                return (
                    <div key={index} className=" flex items-start gap-5 rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md " >

                        {/* Icon */}
                        <div className=" flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f7f3eb] text-[#b4894a] ">
                            <Icon size={25} />
                        </div>

                        {/* Content */}
                        <div>
                            <h3 className="mb-1 text-base font-semibold text-[#14213D]">
                                {item.title}
                            </h3>

                            <p className="mb-2 text-sm text-gray-500">
                                {item.description}
                            </p>

                            <p className="text-sm font-semibold text-gray-800">
                                {item.value}
                            </p>
                        </div>

                    </div>
                )
            })}

        </div>
    )
}

export default ContactInfo
