import React, { useState } from 'react';
import { Check, Mail, MapPin, Clock } from 'lucide-react';
import { MEDIA } from '../data/media';
import { SafeEditorialImage } from '../components/ProductVesselVisual';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export const AboutContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product Guidance');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your inquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="bg-[#F3EFE5] text-[#292722]">
      <SeoHead
        title="About Sayan & Customer Care | Sayan Chaga"
        description="Learn about Sayan Chaga’s Siberian heritage, commitment to wild birch chaga provenance, and customer support contact channels."
        canonicalPath="/about"
      />

      {/* Brand Story Header */}
      <section className="bg-[#101B17] text-[#F3EFE5] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About & Contact' }]} />
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B5E]">
                The Botanical House
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
                The power of the wild. The wisdom of Siberia.
              </h1>
              <p className="text-[#D8CBB6]/85 leading-relaxed">
                Sayan Chaga exists to bring honest, single-origin Siberian birch chaga from the remote Sayan region to thoughtful daily rituals—honouring wild harvesting, unhurried drying, and pure extraction without fillers.
              </p>
            </div>
            <div className="lg:col-span-6 aspect-[16/10] border border-[#A58B5E]/25 overflow-hidden">
              <SafeEditorialImage
                src={MEDIA.winterBirch}
                alt="Snowy Siberian birch forest in winter morning mist"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Support Details + Contact Form */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#7B8063] mb-2">
                Customer Care
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#172820]">
                Speak with our team
              </h2>
              <p className="mt-3 text-sm text-[#292722]/80 leading-relaxed">
                Questions about preparation, raw chunk simmering, or wholesale partnerships? Write to us below.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#292722]/15 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#A58B5E] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#172820]">Customer Support (Demo Placeholder)</p>
                  <p className="text-[#292722]/75">support@sayanchaga-demo.example</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#A58B5E] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#172820]">Response Window</p>
                  <p className="text-[#292722]/75">Monday – Friday, 9:00 AM – 5:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#A58B5E] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#172820]">Harvest Origin</p>
                  <p className="text-[#292722]/75">Wild-harvested in the Sayan region of Siberia</p>
                </div>
              </div>
            </div>

            <div className="border border-[#292722]/15 bg-white/60 p-5 text-xs text-[#292722]/75 leading-relaxed">
              <strong className="block text-[#172820] uppercase tracking-[0.12em] mb-1">
                Redesign Prototype Architecture Note
              </strong>
              This frontend concept is architected with modular product, cart, and order interfaces ready for headless WooCommerce Storefront API connection.
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white/75 border border-[#292722]/15 p-7 sm:p-10 space-y-5"
            >
              <h3 className="font-serif text-3xl text-[#172820]">Send an Inquiry</h3>

              {submitted && (
                <div className="border border-[#7B8063] bg-[#172820] text-[#F3EFE5] p-4 text-sm flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#A58B5E] shrink-0" />
                  <span>
                    Prototype confirmation: your message was validated locally. Live email routing connects at deployment.
                  </span>
                </div>
              )}

              {error && (
                <p className="text-xs text-[#8b2e2e] font-medium">{error}</p>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs tracking-[0.12em] uppercase text-[#292722]/75 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#F3EFE5] border border-[#292722]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172820]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs tracking-[0.12em] uppercase text-[#292722]/75 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#F3EFE5] border border-[#292722]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172820]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs tracking-[0.12em] uppercase text-[#292722]/75 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#F3EFE5] border border-[#292722]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172820]"
                >
                  <option>Product Guidance</option>
                  <option>Sourcing &amp; Harvest Questions</option>
                  <option>Shipping &amp; Returns</option>
                  <option>Wholesale &amp; Press</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs tracking-[0.12em] uppercase text-[#292722]/75 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#F3EFE5] border border-[#292722]/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172820]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 bg-[#172820] text-[#F3EFE5] text-xs tracking-[0.16em] uppercase hover:bg-[#A58B5E] hover:text-[#101B17] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
