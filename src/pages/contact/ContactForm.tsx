import { useState } from "react"
import ContactFormFields from "./ContactFormFields"
import ContactSubmitted from "./ContactSubmitted"
import FadeIn from "../../components/comman/FadeIn"

function ContactForm() {

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        inquiry: "",
        message: ""
    })

    const [submitted, setSubmitted] = useState(false)

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <FadeIn className="rounded-2xl bg-white p-7 shadow-sm md:p-9">

            {submitted ? (

                <ContactSubmitted />

            ) : (

                <ContactFormFields
                    formData={formData}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                />

            )}

        </FadeIn>
    )
}

export default ContactForm
