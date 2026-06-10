import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, ThumbsUp, Sparkles } from 'lucide-react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [experience, setExperience] = useState('Beginner');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill out all contact fields appropriately.');
      return;
    }

    setIsSubmitting(true);
    
    // Save contact message to local storage
    const newContactMessage = {
      id: `contact-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      experience: experience,
      message: message.trim(),
      date: new Date().toISOString().split('T')[0]
    };
    
    try {
      const rawContacts = localStorage.getItem('sa-academy-contacts');
      const contactsList = rawContacts ? JSON.parse(rawContacts) : [];
      if (Array.isArray(contactsList)) {
        contactsList.unshift(newContactMessage);
        localStorage.setItem('sa-academy-contacts', JSON.stringify(contactsList));
      } else {
        localStorage.setItem('sa-academy-contacts', JSON.stringify([newContactMessage]));
      }
      // Dispatch sync event so admin layout can see it
      window.dispatchEvent(new Event('user-sync'));
    } catch (err) {
      console.error('Error saving contact query to storage:', err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
      setExperience('Beginner');
      
      setTimeout(() => {
        setIsSuccess(false);
      }, 6000); // Dissolve success state after 6s
    }, 1200);
  };

  // Maps coordinates centering on Bangladesh (Dhaka) as the friendly localization
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14608.036982928545!2d90.41251810000001!3d23.74705005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85c340ee77d%3A0x7fae44ebf93b593!2sDhaka!5e0!3m2!1sen!2sbd!4v1716634000000!5m2!1sen!2sbd";

  return (
    <div id="contact-view" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      
      {/* SECTION TOP HEADER */}
      <div className="text-left max-w-3xl space-y-4 mb-12 col-span-1 border-l-4 border-emerald-500 pl-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">
          Contact Desk Inquiry
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Contact Our Team
        </h1>
        <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-sans text-sm sm:text-base">
          Having questions about our curriculums, membership plans, or live rooms? Reach out to our team below for clear, helpful answers.
        </p>
      </div>

      {/* THREE SECTION GRID: FORM (LHS), DETAILS (RHS TOP), MAPS (RHS BOT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start font-sans">
        
        {/* INTERACTIVE INQUIRY FORM (LHS) */}
        <div className="lg:col-span-6 p-8 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 text-left">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-[#10B981]" />
            <span>Send a Direct Message</span>
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            Our support and mentorship team answers queries within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Full Name</label>
              <input
                id="contact-name-input"
                required
                type="text"
                placeholder="e.g., Sayed Ahmed"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Email Address</label>
              <input
                id="contact-email-input"
                required
                type="email"
                placeholder="sayem@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Your Trading Experience</label>
              <div className="mt-2 grid grid-cols-3 gap-2 font-mono">
                {[
                  { id: 'Beginner', text: 'Beginner' },
                  { id: 'Intermediate', text: 'Intermediate' },
                  { id: 'Advanced', text: 'Advanced' }
                ].map((lvl) => (
                  <button
                    id={`contact-exp-lvl-${lvl.id.toLowerCase()}`}
                    key={lvl.id}
                    type="button"
                    onClick={() => setExperience(lvl.id)}
                    className={`cursor-pointer border py-2 rounded text-[10px] font-semibold text-center transition ${
                      experience === lvl.id 
                        ? 'bg-[#10B981] border-[#10B981] text-black font-bold' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-850'
                    }`}
                  >
                    {lvl.text}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Your Message</label>
              <textarea
                id="contact-message-input"
                required
                rows={4}
                placeholder="Describe your query or list the goals you want to accomplish in detail..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {isSuccess && (
              <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 text-xs text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900/40 dark:text-emerald-400 leading-relaxed flex items-start gap-2 animate-fade-in">
                <ThumbsUp className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Message Submitted Successfully!</span>
                  <p className="mt-0.5">Your message has been logged in our support CRM. We will reach back to your email inbox within 24 hours.</p>
                </div>
              </div>
            )}

            <button
              id="btn-contact-submit"
              type="submit"
              disabled={isSubmitting}
              className="w-full text-center py-3.5 bg-[#10B981] text-black rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#059669] transition active:scale-98 disabled:opacity-50 cursor-pointer animate-fade-in"
            >
              {isSubmitting ? 'Sending Request...' : 'Submit Message'}
            </button>
          </form>
        </div>

        {/* DETAILS DESK AND GOOGLE MAPS PANEL (RHS) */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* PRIMARY DETAILS WIDGET */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 text-left">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[#10B981]" />
              <span>SA Trading Support Center</span>
            </h3>
            
            <div className="mt-6 space-y-4 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-950 dark:text-white text-sm">Support Office</span>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">Dhaka, Bangladesh (Online Global Support Desk)</p>
                </div>
              </div>
              
              <div className="flex gap-3 items-start border-t border-slate-100 dark:border-slate-800 pt-4">
                <Mail className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-950 dark:text-white text-sm">Official Support Email</span>
                  <p className="text-[#10B981] mt-1 font-mono font-bold hover:underline cursor-pointer">support@satrading.academy</p>
                </div>
               </div>

              <div className="flex gap-3 items-start border-t border-slate-100 dark:border-slate-800 pt-4">
                <Phone className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-950 dark:text-white text-sm">VIP Student Support Helpline</span>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 font-mono">+880 17•• •••• (Reserved exclusively for enrolled students)</p>
                </div>
              </div>
            </div>
          </div>

          {/* REAL FUNCTIONING GOOGLE MAPS EMBED IFRAME */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-850 dark:bg-slate-900">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono p-3 text-left">
              SUPPORT LOCATION MAP
            </span>
            <div className="relative h-64 w-full overflow-hidden rounded-xl">
              <iframe
                id="canary-wharf-map"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title="SA Trading physical support coordinates Dhaka"
                className="grayscale dark:invert dark:opacity-85 transition-all duration-300"
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
