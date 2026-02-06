"use client"

import { Mail, Phone, ArrowRight, Send, CheckCircle, XCircle } from "lucide-react"
import { useState, FormEvent } from "react"
import { motion } from "framer-motion"
import emailjs from '@emailjs/browser'

export function Contact() {
  const [hovered, setHovered] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // EmailJS credentials from environment variables
  const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || ''
  const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || ''
  const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Pshyco Lab Team', // Your company name
        },
        PUBLIC_KEY
      )
      
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again or contact us directly.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-white dark:bg-black transition-colors duration-500">
      
      {/* Simple Grid Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] dark:bg-[size:14px_24px]">
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        
        {/* Header - Clean Typography */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>Contact Us</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Ready to <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Transform Your Ideas?
            </span>
          </h2>
          
          <p className="text-lg text-gray-500">
            We help ambitious companies build digital products that matter. Reach out and let&apos;s start the conversation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Info Cards (Modular Glass) */}
            <div className="lg:col-span-4 space-y-4">
                <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-[0_2px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg hover:border-blue-100 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                        <Mail className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Email Us</h3>
                    <p className="text-gray-500 text-sm mb-4">Direct line to our team</p>
                    <a href="mailto:hello@pshycolab.com" className="text-blue-600 font-semibold text-sm hover:underline flex items-center gap-1">
                        hello@pshycolab.com <ArrowRight className="w-3 h-3" />
                    </a>
                </div>

                <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-[0_2px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg hover:border-green-100 transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                        <Phone className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Call Us</h3>
                    <p className="text-gray-500 text-sm mb-4">Mon-Fri · 9am - 6pm</p>
                    <a href="tel:+94763107113" className="text-green-600 font-semibold text-sm hover:underline flex items-center gap-1">
                        +94 763 107 113 <ArrowRight className="w-3 h-3" />
                    </a>
                </div>
            </div>

            {/* Right: Clean Minimalist Form */}
            <div className="lg:col-span-8">
                <div className="bg-white rounded-3xl p-1 shadow-2xl shadow-blue-900/5 border border-gray-100">
                    <div className="bg-white rounded-[22px] p-8 md:p-12">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-900 uppercase tracking-wider ml-1">Full Name</label>
                                    <input 
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        disabled={status === 'loading'}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-sm font-medium placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-900 uppercase tracking-wider ml-1">Email Address</label>
                                    <input 
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        disabled={status === 'loading'}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-sm font-medium placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="name@company.com"
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-900 uppercase tracking-wider ml-1">Tell us about your project</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    disabled={status === 'loading'}
                                    className="w-full h-40 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 text-sm font-medium placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder="We need a new website that..."
                                />
                            </div>

                            {/* Success Message */}
                            {status === 'success' && (
                              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700">
                                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                                <p className="text-sm font-medium">Message sent successfully! We&apos;ll get back to you soon.</p>
                              </div>
                            )}

                            {/* Error Message */}
                            {status === 'error' && (
                              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                                <XCircle className="w-5 h-5 flex-shrink-0" />
                                <p className="text-sm font-medium">{errorMessage}</p>
                              </div>
                            )}

                            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
                                <p className="text-xs text-gray-400 text-center md:text-left order-2 md:order-1">
                                    We&apos;ll respond within 24 hours. Your information is secure.
                                </p>
                                <button 
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="order-1 md:order-2 w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black hover:scale-[1.02] transition-all duration-200 shadow-xl shadow-gray-900/10 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    onMouseEnter={() => setHovered(true)}
                                    onMouseLeave={() => setHovered(false)}
                                >
                                    <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                                    {status === 'loading' ? (
                                      <div className="ml-2 w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                      <Send className={`ml-2 w-4 h-4 transition-transform duration-300 ${hovered ? 'translate-x-1 -translate-y-1' : ''}`} />
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  )
}