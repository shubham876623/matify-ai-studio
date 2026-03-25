import React, { useState } from 'react';
import { Mail, User, Phone, MessageSquare, Building, Send, MapPin, Twitter, Linkedin, GitBranch, Instagram, Facebook, Youtube } from 'lucide-react';
import Footer from 'common/Footer';

const elegantContactStyles = `
  .contact-page {
    position: relative;
    overflow: hidden;
  }

  .background-dots {
    background-size: 2rem 2rem;
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0) rotate(0deg);
    }
    33% {
      transform: translate(25px, -25px) rotate(120deg);
    }
    66% {
      transform: translate(-25px, 25px) rotate(240deg);
    }
  }

  .floating-particles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
  }

  .particle {
    position: absolute;
    width: 3px;
    height: 3px;
    background: #FF2F92;
    border-radius: 50%;
    animation: float 8s ease-in-out infinite;
    opacity: 0.5;
  }

  .particle:nth-child(1) { top: 15%; left: 10%; animation-delay: 0s; }
  .particle:nth-child(2) { top: 55%; left: 25%; animation-delay: 1.5s; }
  .particle:nth-child(3) { top: 35%; left: 75%; animation-delay: 2.5s; }
  .particle:nth-child(4) { top: 85%; left: 65%; animation-delay: 3.5s; }
  .particle:nth-child(5) { top: 25%; left: 45%; animation-delay: 4.5s; }
`;

const Contact = () => {
    // State to hold and manage form data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
    });

    // Handler to update state whenever a form field changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Handler for form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, you would send this data to your backend or an email service.
        console.log('Form data submitted:', formData);
        alert('Thank you for your message! We will be in touch soon.');
        // Clear the form fields after submission
        setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            message: '',
        });
    };

    return (
        <>
            <div className='h-10'>

            </div>
            <style>{elegantContactStyles}</style>
            <div className="text-white font-sans contact-page background-dots">
                <div className="floating-particles">
                    {[...Array(5)].map((_, i) => <div key={i} className="particle"></div>)}
                </div>
                <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
                    {/* Main Grid Layout */}
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-10">

                        {/* Column 1: Contact Information & Text */}
                        <div className="flex flex-col justify-center text-left space-y-8 pt-4">
                            <div className="space-y-4">

                                <h1 className={`font-grotesk text-h5 text-primary font-bold md:text-h1 animated-title fade-in-stagger`}>
                                    Get in Touch
                                </h1>
                                <p className="text-lg text-slate-400 max-w-lg">
                                    Have a project in mind, a question about our AI tools, or just want to say hello?
                                    We'd love to hear from you. Fill out the form or use the contact details below.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-slate-800 p-3 rounded-full">
                                            <Mail size={20} style={{ color: '#FF2F92' }} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white">Email Us</h3>
                                            <p className="text-slate-400">Our team is here to help.</p>
                                            <a href="mailto:contact@matify.com" style={{ color: '#FF2F92' }}>
                                                contact@matify.com
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-slate-800 p-3 rounded-full">
                                            <MapPin size={20} style={{ color: '#FF2F92' }} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-white">Our Office</h3>
                                            <p className="text-slate-400">123 Innovation Drive, Tech City, 12345</p>
                                        </div>
                                    </div>
                                </div>
                            </div>



                            {/* Social Media Links */}
                            <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                                <a href="#" className="text-slate-500 transition-colors duration-300" style={{ '--hover-color': '#FF2F92' }} onMouseOver={e => e.currentTarget.style.color = e.currentTarget.style.getPropertyValue('--hover-color')} onMouseOut={e => e.currentTarget.style.color = ''}><Twitter size={22} /></a>
                                <a href="#" className="text-slate-500 transition-colors duration-300" style={{ '--hover-color': '#FF2F92' }} onMouseOver={e => e.currentTarget.style.color = e.currentTarget.style.getPropertyValue('--hover-color')} onMouseOut={e => e.currentTarget.style.color = ''}><Linkedin size={22} /></a>
                                <a href="#" className="text-slate-500 transition-colors duration-300" style={{ '--hover-color': '#FF2F92' }} onMouseOver={e => e.currentTarget.style.color = e.currentTarget.style.getPropertyValue('--hover-color')} onMouseOut={e => e.currentTarget.style.color = ''}><GitBranch size={22} /></a>
                                <a href="#" className="text-slate-500 transition-colors duration-300" style={{ '--hover-color': '#FF2F92' }} onMouseOver={e => e.currentTarget.style.color = e.currentTarget.style.getPropertyValue('--hover-color')} onMouseOut={e => e.currentTarget.style.color = ''}><Instagram size={22} /></a>
                                <a href="#" className="text-slate-500 transition-colors duration-300" style={{ '--hover-color': '#FF2F92' }} onMouseOver={e => e.currentTarget.style.color = e.currentTarget.style.getPropertyValue('--hover-color')} onMouseOut={e => e.currentTarget.style.color = ''}><Facebook size={22} /></a>
                                <a href="#" className="text-slate-500 transition-colors duration-300" style={{ '--hover-color': '#FF2F92' }} onMouseOver={e => e.currentTarget.style.color = e.currentTarget.style.getPropertyValue('--hover-color')} onMouseOut={e => e.currentTarget.style.color = ''}><Youtube size={22} /></a>

                            </div>
                        </div>

                        {/* Column 2: The Contact Form */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-sm p-8 shadow-2xl shadow-slate-900/50">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name Input */}
                                <div className="relative">
                                    <User className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-500" size={20} />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Full Name"
                                        className="w-full bg-slate-900/70 border border-slate-700 rounded-sm py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300"
                                        style={{ '--focus-ring-color': '#FF2F92' }}
                                        onFocus={e => e.target.style.borderColor = e.target.style.getPropertyValue('--focus-ring-color')}
                                        onBlur={e => e.target.style.borderColor = ''}
                                        required
                                    />
                                </div>

                                {/* Email Input */}
                                <div className="relative">
                                    <Mail className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-500" size={20} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email Address"
                                        className="w-full bg-slate-900/70 border border-slate-700 rounded-sm py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300"
                                        style={{ '--focus-ring-color': '#FF2F92' }}
                                        onFocus={e => e.target.style.borderColor = e.target.style.getPropertyValue('--focus-ring-color')}
                                        onBlur={e => e.target.style.borderColor = ''}
                                        required
                                    />
                                </div>

                                {/* Phone Input */}
                                <div className="relative">
                                    <Phone className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-500" size={20} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Phone Number (Optional)"
                                        className="w-full bg-slate-900/70 border border-slate-700 rounded-sm py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300"
                                        style={{ '--focus-ring-color': '#FF2F92' }}
                                        onFocus={e => e.target.style.borderColor = e.target.style.getPropertyValue('--focus-ring-color')}
                                        onBlur={e => e.target.style.borderColor = ''}
                                    />
                                </div>

                                {/* Company Input */}
                                <div className="relative">
                                    <Building className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-500" size={20} />
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        placeholder="Company (Optional)"
                                        className="w-full bg-slate-900/70 border border-slate-700 rounded-sm py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300"
                                        style={{ '--focus-ring-color': '#FF2F92' }}
                                        onFocus={e => e.target.style.borderColor = e.target.style.getPropertyValue('--focus-ring-color')}
                                        onBlur={e => e.target.style.borderColor = ''}
                                    />
                                </div>

                                {/* Message Textarea */}
                                <div className="relative">
                                    <MessageSquare className="absolute top-5 left-4 text-slate-500" size={20} />
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="How can we help you?"
                                        rows="5"
                                        className="w-full bg-slate-900/70 border border-slate-700 rounded-sm py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300"
                                        style={{ '--focus-ring-color': '#FF2F92' }}
                                        onFocus={e => e.target.style.borderColor = e.target.style.getPropertyValue('--focus-ring-color')}
                                        onBlur={e => e.target.style.borderColor = ''}
                                        required
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full text-white font-bold py-3 px-6 rounded-sm flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
                                    style={{ backgroundColor: '#FF2F92', '--hover-bg-color': '#E62984' }}
                                    onMouseOver={e => e.currentTarget.style.backgroundColor = e.currentTarget.style.getPropertyValue('--hover-bg-color')}
                                    onMouseOut={e => e.currentTarget.style.backgroundColor = '#FF2F92'}
                                >
                                    <Send size={18} />
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
};

export default Contact;