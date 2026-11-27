import { FiCheckCircle } from "react-icons/fi"

function ContactSubmitted() {

    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">

            <FiCheckCircle size={55} className="mb-5 text-[#b4894a]" />

            <h2 className="mb-3 text-2xl font-semibold text-[#14213D]">
                Thank You!
            </h2>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
                Your inquiry has been submitted successfully.
                Thank you for contacting Spectacle Hut.
                We'll get back to you soon!
            </p>

        </div>
    )
}

export default ContactSubmitted
