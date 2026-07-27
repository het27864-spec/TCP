import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';

export function Contact() {
  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl text-charcoal mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-charcoal/60 text-sm uppercase tracking-widest"
          >
            We would love to hear from you
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/3"
          >
            <h2 className="font-serif text-2xl text-charcoal mb-6">Get In Touch</h2>
            <div className="space-y-6 text-sm text-charcoal/70">
              <div>
                <h3 className="font-semibold text-charcoal uppercase tracking-widest mb-1">Customer Service</h3>
                <p>support@theclothingplanet.com</p>
                <p>+91 98765 43210</p>
                <p className="mt-2 text-xs">Mon-Sat, 9am - 7pm IST</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-charcoal uppercase tracking-widest mb-1">Headquarters</h3>
                <p>123 Fashion Street, Bandra West</p>
                <p>Mumbai, Maharashtra 400050</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-charcoal uppercase tracking-widest mb-1">Press & Media</h3>
                <p>pr@theclothingplanet.com</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:w-2/3"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs uppercase tracking-widest text-charcoal mb-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full bg-transparent border-b border-charcoal/20 pb-2 outline-none focus:border-gold transition-colors text-charcoal placeholder:text-charcoal/30"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs uppercase tracking-widest text-charcoal mb-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full bg-transparent border-b border-charcoal/20 pb-2 outline-none focus:border-gold transition-colors text-charcoal placeholder:text-charcoal/30"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-widest text-charcoal mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-transparent border-b border-charcoal/20 pb-2 outline-none focus:border-gold transition-colors text-charcoal placeholder:text-charcoal/30"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-charcoal mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-transparent border-b border-charcoal/20 pb-2 outline-none focus:border-gold transition-colors text-charcoal placeholder:text-charcoal/30 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full md:w-auto">Send Message</Button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
