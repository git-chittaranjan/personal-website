import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../../config/emailjs';

const initialForm = { name: '', email: '', subject: '', message: '' };

const formFields = [
    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your name' },
    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'example@email.com' },
    { id: 'subject', label: 'Subject', type: 'text', placeholder: 'Subject of your message' },
    { id: 'message', label: 'Message', type: 'textarea', placeholder: 'Type your message here...' },
];

const labelClass = "block text-sm font-bold text-white";
const inputClass = "mt-1 w-full px-4 py-2 border-b-2 border-gray-300 bg-transparent focus:outline-none focus:ring-0 focus:border-blue-500 text-white";

const Contact = () => {
    const [form, setForm] = useState(initialForm);
    const [status, setStatus] = useState({ message: '', isError: false });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    user_name: form.name,
                    user_email: form.email,
                    subject: form.subject,
                    message: form.message
                },
                EMAILJS_PUBLIC_KEY
            );
            setStatus({ message: 'Thank you for reaching out to me...', isError: false });
            toast.success('Message sent successfully!');

            // Clear input fields on success
            setForm(initialForm);

        } catch (error) {
            console.error(error);
            setStatus({ message: 'Failed to send message. Please try again.', isError: true });
            toast.error('Failed to send message.');

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-30 pb-10 lg:pb-20">
            <div
                className="relative min-h-screen bg-cover bg-center"
                style={{ backgroundImage: "url('/assets/contact.jpg')" }}
            >
                {/* Overlay a semi-transparent layer above the background image but below the content. */}
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 min-h-screen flex flex-col items-center justify-center">
                    <div className="max-w-2xl w-full p-8">

                        <div>
                            <h2 className="text-3xl font-bold text-white text-center">
                                Get In Touch
                            </h2>
                            <div className="w-48 h-1 bg-cyan-500 mt-2 rounded mx-auto"></div>
                        </div>


                        <p className="text-gray-200 text-sm font-semibold mt-8 mb-8 text-center lg:px-16 pt-4 lg:pt-0">
                            Have a project in mind or simply wish to get in touch?
                            <br />
                            Feel free to send me a message! Whether it's a quick chat or a detailed discussion, I would love to hear from you.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {formFields.map((field) => {
                                const isTextarea = field.type === 'textarea';
                                const fieldProps = {
                                    id: field.id,
                                    name: field.id,
                                    value: form[field.id],
                                    onChange: handleChange,
                                    required: true,
                                    placeholder: field.placeholder,
                                    className: inputClass,
                                };

                                return (
                                    <div key={field.id} className={isTextarea ? 'pt-4 pb-4' : 'pt-4'}>
                                        <label htmlFor={field.id} className={labelClass}>{field.label} : </label>
                                        {isTextarea
                                            ? <textarea {...fieldProps} rows={4} />
                                            : <input {...fieldProps} type={field.type} />}
                                    </div>
                                );
                            })}

                            <div className="flex justify-center pt-6 md:pt-0">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="max-w-2xs w-full bg-transparent border-4 border-cyan-500 text-cyan-500 font-bold py-2 rounded-md shadow-md hover:bg-cyan-500 hover:text-white transition-colors duration-1000"
                                >
                                    {loading ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>

                            {status.message && (
                                <p className={`text-center text-sm mt-8 ${status.isError ? 'text-red-500' : 'text-green-600'}`}>
                                    {status.message}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
                <ToastContainer />
            </div>
        </div>
    );
};

export default Contact;
