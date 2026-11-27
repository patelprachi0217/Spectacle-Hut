import { useState } from "react"
import { FiChevronDown } from "react-icons/fi"

interface ContactFormFieldsProps {
    formData: {
        name: string
        phone: string
        email: string
        inquiry: string
        message: string
    }
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}

function ContactFormFields({
    formData,
    handleChange,
    handleSubmit
}: ContactFormFieldsProps) {

    const [showDropdown, setShowDropdown] = useState(false)

    const inquiryOptions = [
        "Product Inquiry",
        "Order Related",
        "Prescription Eyewear",
        "Lens & Frame Information",
        "Return & Exchange",
        "Other"
    ]

    return (
        <>
            <h2 className="mb-7 text-xl font-semibold text-[#14213D]">
                Send Us an Inquiry
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Full Name */}
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        required
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-[#f7f7f6] px-4 py-3 text-sm outline-none focus:border-[#b4894a]"
                    />
                </div>

                {/* Phone and Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            required
                            placeholder="Enter phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 bg-[#f7f7f6] px-4 py-3 text-sm outline-none focus:border-[#b4894a]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 bg-[#f7f7f6] px-4 py-3 text-sm outline-none focus:border-[#b4894a]"
                        />
                    </div>

                </div>

                {/* Inquiry Dropdown */}
                <div className="relative">

                    <label className="mb-2 block text-sm font-medium">
                        Inquiry Type
                    </label>

                    <button
                        type="button"
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-[#f7f7f6] px-4 py-3 text-left text-sm outline-none focus:border-[#b4894a]"
                    >
                        <span className={formData.inquiry ? "text-black" : "text-gray-400"}>
                            {formData.inquiry || "Select your inquiry"}
                        </span>

                        <FiChevronDown />
                    </button>

                    {showDropdown && (
                        <ul className="absolute z-10 mt-2 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">

                            {inquiryOptions.map((item, index) => ( //item-current option index-position in array
                                <li
                                    key={index}
                                    onClick={() => {
                                        handleChange({
                                            target: {
                                                name: "inquiry",
                                                value: item
                                            }
                                        } as React.ChangeEvent<HTMLInputElement>)

                                        setShowDropdown(false)
                                    }}
                                    className="cursor-pointer px-4 py-3 text-sm transition hover:bg-[#f7f3eb] hover:text-[#b4894a]"
                                >
                                    {item}
                                </li>
                            ))}

                        </ul>
                    )}

                </div>

                {/* Message */}
                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Your Message
                    </label>

                    <textarea
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us how we can help you..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full resize-none rounded-lg border border-gray-300 bg-[#f7f7f6] px-4 py-3 text-sm outline-none focus:border-[#b4894a]"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full rounded-full bg-[#14213D] py-3.5 text-sm font-semibold text-white transition hover:bg-[#b4894a]"
                >
                    Send Message
                </button>

            </form>
        </>
    )
}

export default ContactFormFields
