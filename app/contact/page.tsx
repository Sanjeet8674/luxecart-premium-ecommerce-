"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Failed to submit form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-16">
        {/* Hero Section */}
        <section className="relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden bg-slate-900">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481437156560-3205f6a55735?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-80 contrast-125 saturate-150 brightness-110 mix-blend-luminosity dark:mix-blend-normal"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/10 via-slate-900/30 to-slate-50 dark:to-slate-950"></div>
          <div className="container-xl relative z-10 text-center max-w-3xl mx-auto px-4">
            <h2 className="text-sm font-bold text-purple-400 uppercase tracking-[0.2em] mb-4">Contact Us</h2>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              We're Here to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-300">Help</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed font-light">
              Whether you have a question about our exclusive products, need assistance with your order, or just want to say hello, our concierge team is at your service.
            </p>
          </div>
        </section>

        <div className="container-xl relative z-20 px-4 max-w-6xl mx-auto py-10 md:py-12">
          <div className="grid md:grid-cols-5 gap-10 md:gap-10">
            
            {/* Contact Info (Left Side - 2 cols) */}
            <div className="md:col-span-2 flex flex-col gap-10 h-full">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl shadow-purple-900/5 dark:shadow-black/40 border border-slate-100 dark:border-slate-800">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 font-serif">Contact Information</h3>
                
                <div className="space-y-6">
                  <a href="https://maps.google.com/?q=Cyber+City,Gurugram,Haryana,122002" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/20 transition-colors">
                      <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Our Headquarters</h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors">
                        Level 4, Cyber City<br />
                        Gurugram, Haryana 122002<br />
                        India
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/20 transition-colors">
                      <Mail className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex flex-col">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-1">Email Us</h4>
                      <a href="mailto:sanjeetkumar867496@gmail.com" className="text-slate-600 dark:text-slate-400 text-sm hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-0.5">sanjeetkumar867496@gmail.com</a>
                    </div>
                  </div>

                  <a href="tel:+918674964274" className="flex items-start gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/20 transition-colors">
                      <Phone className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Call Us</h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm font-medium group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors">+91 86749 64274</p>
                      <p className="text-xs text-slate-500 mt-1">Mon-Fri from 9am to 6pm IST</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Map Card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 shadow-xl shadow-purple-900/5 dark:shadow-black/40 border border-slate-100 dark:border-slate-800 flex-grow flex flex-col">
                <div className="w-full min-h-[250px] flex-grow rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112117.84278486518!2d76.95317926217646!3d28.42289659039294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5fe8e5c64b1e!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full grayscale contrast-125 opacity-90 dark:opacity-70 dark:invert transition-all hover:grayscale-0 hover:opacity-100 dark:hover:invert-0"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Contact Form (Right Side - 3 cols) */}
            <div className="md:col-span-3 h-full">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-10 shadow-xl shadow-purple-900/5 dark:shadow-black/40 border border-slate-100 dark:border-slate-800 h-full flex flex-col justify-center">
                {isSubmitted ? (
                  <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">Message Sent Successfully!</h3>
                    <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                      Thank you for reaching out. Our concierge team will get back to you within 24 hours.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 px-6 py-2 border border-slate-200 dark:border-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 font-serif">Send a Message</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block" htmlFor="firstName">First Name</label>
                        <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all dark:text-white placeholder:text-slate-400" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block" htmlFor="lastName">Last Name</label>
                        <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all dark:text-white placeholder:text-slate-400" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block" htmlFor="email">Email Address</label>
                      <input id="email" name="email" value={formData.email} onChange={handleChange} required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all dark:text-white placeholder:text-slate-400" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block" htmlFor="subject">Subject</label>
                      <select id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all dark:text-white">
                        <option value="" disabled>Select a topic</option>
                        <option value="order">Order Inquiry</option>
                        <option value="product">Product Information</option>
                        <option value="return">Returns & Exchanges</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 block" htmlFor="message">Message</label>
                      <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all dark:text-white resize-none placeholder:text-slate-400" />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* VIP Support Banner (Patti) */}
        <div className="mt-24 bg-slate-950 relative overflow-hidden py-16 md:py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/70 to-slate-900/30"></div>
          
          <div className="container-xl relative z-10 px-4 flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3 tracking-wide">Looking for <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Immediate</span> Assistance?</h3>
              <p className="text-slate-300 text-sm md:text-base font-light tracking-wide max-w-md">
                Our exclusive VIP concierge team is available around the clock to assist our premium members with any urgent requests.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 mt-6 md:mt-0 w-full md:w-auto">
              <a href="https://wa.me/918674964274" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all hover:-translate-y-1 hover:shadow-xl shadow-green-500/20 flex items-center justify-center gap-2 group">
                <svg className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp Us
              </a>
              <a href="tel:+918674964274" className="w-full sm:w-auto px-8 py-3.5 bg-white text-slate-900 font-semibold rounded-full transition-all hover:-translate-y-1 hover:shadow-xl shadow-white/10 flex items-center justify-center gap-2 group">
                <Phone className="w-5 h-5 text-purple-600 group-hover:animate-pulse" />
                Call Concierge
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
