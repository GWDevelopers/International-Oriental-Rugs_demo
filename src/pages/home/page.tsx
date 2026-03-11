import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredRugs, testimonials, services, whyChooseUs } from '../../mocks/rugs';

export default function HomePage() {
  const [expandedCard, setExpandedCard] = useState(1);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <img 
                src="https://public.readdy.ai/ai/img_res/8146a9de-a82a-44c7-bfd3-c261d9aadfa4.png" 
                alt="International Oriental Rugs" 
                className="h-12 sm:h-16 w-auto object-contain"
              />
            </Link>
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link to="/" className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors whitespace-nowrap">Home</Link>
              <Link to="/about" className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors whitespace-nowrap">About Us</Link>
              <Link to="/services" className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors whitespace-nowrap">Services</Link>
              <a href="tel:6155748406" className="px-5 py-2.5 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors text-sm font-medium whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>(615) 574-8406
              </a>
            </div>
            {/* Mobile Hamburger */}
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl text-gray-900`}></i>
            </button>
          </div>
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-3 pb-3 border-t border-gray-100 flex flex-col gap-3 pt-3">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors">Home</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors">About Us</Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors">Services</Link>
              <a href="tel:6155748406" className="px-5 py-2.5 bg-red-800 text-white rounded-lg text-sm font-medium text-center whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>(615) 574-8406
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 sm:pt-20 md:pt-24 min-h-screen flex items-center">
        <div className="w-full">
          {/* Mobile: stacked layout, Desktop: side-by-side */}
          <div className="flex flex-col md:flex-row items-stretch">
            {/* Image */}
            <div className="w-full md:w-[55%] relative">
              <div className="h-64 sm:h-80 md:h-[calc(100vh-96px)] w-full overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=extreme%20close%20up%20detail%20of%20exquisite%20persian%20oriental%20rug%20showing%20intricate%20hand%20knotted%20patterns%20in%20deep%20crimson%20red%20against%20rich%20black%20and%20ivory%20accents%20with%20subtle%20vignette%20effect%20highlighting%20exceptional%20craftsmanship%20texture%20and%20traditional%20motifs%20on%20simple%20clean%20background&width=1200&height=1400&seq=hero1&orientation=portrait"
                  alt="Persian Rug Detail"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: 'brightness(0.95)' }}
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full md:w-[45%] bg-white relative flex items-center">
              <div className="absolute inset-0 opacity-5 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 10 L35 20 L45 20 L37 27 L40 37 L30 30 L20 37 L23 27 L15 20 L25 20 Z\' fill=\'%23000000\' fill-opacity=\'0.05\'/%3E%3C/svg%3E")' }}></div>
              
              <div className="relative z-10 px-6 sm:px-10 md:px-16 py-10 md:py-20 w-full">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs font-medium mb-6 md:mb-8">
                  <i className="ri-calendar-line"></i>
                  BY APPOINTMENT ONLY
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 md:mb-8" style={{ letterSpacing: '0.02em' }}>
                  PREMIUM<br />ORIENTAL<br />RUGS IN<br />NASHVILLE
                </h1>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 md:mb-12 max-w-md">
                  Discover beautiful handcrafted rugs and receive personalized guidance in selecting the perfect piece for your home.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <a 
                    href="#appointment" 
                    className="px-6 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-all text-sm sm:text-base font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    SCHEDULE APPOINTMENT
                    <i className="ri-arrow-right-line"></i>
                  </a>
                  <a 
                    href="tel:6155748406" 
                    className="px-6 py-4 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition-all text-sm sm:text-base font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <i className="ri-phone-line"></i>
                    CALL (615) 574-8406
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 md:-mt-16 relative z-20">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {[
                { icon: 'ri-hand-heart-line', text: 'Personalized Service' },
                { icon: 'ri-calendar-check-line', text: 'By Appointment' },
                { icon: 'ri-map-pin-line', text: 'Nashville Showroom' },
                { icon: 'ri-time-line', text: 'Mon-Sun 9AM-4PM' },
                { icon: 'ri-medal-line', text: 'Premium Quality' }
              ].map((feature, index) => (
                <div key={index} className="bg-gray-900 rounded-2xl p-4 sm:p-6 shadow-lg flex items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shrink-0">
                    <i className={`${feature.icon} text-white text-xl sm:text-2xl`}></i>
                  </div>
                  <span className="text-white text-xs sm:text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-16 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              CURATED RUG COLLECTION
            </h2>
          </div>

          {/* Mobile: vertical stack, Desktop: expandable cards */}
          <div className="hidden md:flex gap-6">
            {featuredRugs.map((rug, index) => (
              <div
                key={rug.id}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ${
                  expandedCard === index ? 'w-[45%]' : 'w-[27.5%]'
                }`}
                onMouseEnter={() => setExpandedCard(index)}
                style={{ aspectRatio: '3/4' }}
              >
                <div className="w-full h-full">
                  <img src={rug.image} alt={rug.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  {expandedCard === index && <div className="h-1 w-16 bg-red-600 mb-4"></div>}
                  <h3 className={`font-serif text-white font-bold mb-2 transition-all duration-300 ${expandedCard === index ? 'text-3xl' : 'text-2xl'}`}>
                    {rug.name}
                  </h3>
                  {expandedCard === index && (
                    <p className="text-white text-base leading-relaxed opacity-90">{rug.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile rug cards */}
          <div className="flex flex-col gap-6 md:hidden">
            {featuredRugs.map((rug) => (
              <div key={rug.id} className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <img src={rug.image} alt={rug.name} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="h-1 w-12 bg-red-600 mb-3"></div>
                  <h3 className="font-serif text-white text-2xl font-bold mb-2">{rug.name}</h3>
                  <p className="text-white text-sm leading-relaxed opacity-90">{rug.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="w-full md:w-[40%]">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[600px] w-full">
                <img 
                  src="https://readdy.ai/api/search-image?query=elegant%20oriental%20rug%20showroom%20interior%20with%20warm%20inviting%20lighting%20displaying%20beautiful%20handcrafted%20rugs%20on%20walls%20and%20floor%20sophisticated%20retail%20space%20with%20rich%20red%20and%20black%20accents%20professional%20atmosphere%20simple%20clean%20white%20walls&width=800&height=1000&seq=showroom1&orientation=portrait"
                  alt="Showroom Interior"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="w-full md:w-[60%] py-4 md:py-20 md:pr-8">
              <div className="text-xs uppercase text-gray-400 tracking-wider mb-4">(ABOUT US)</div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold mb-8 md:mb-12 leading-tight">
                NASHVILLE'S TRUSTED<br />
                <span className="text-gray-500">ORIENTAL RUG DESTINATION</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed mb-6 md:mb-8 max-w-xl">
                International Oriental Rugs provides customers in Nashville with carefully selected oriental rugs known for their craftsmanship, quality, and timeless design. Our goal is to help each customer find the perfect rug that complements their space.
              </p>
              <p className="text-base text-gray-700 leading-relaxed mb-8 md:mb-12 max-w-xl">
                Because each rug is unique, we offer private appointments to give customers a personalized and relaxed shopping experience. Visit our showroom and discover the beauty of authentic oriental rugs.
              </p>
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="h-px w-10 bg-gray-300"></div>
                <span className="text-sm font-bold text-gray-900">International Oriental Rugs</span>
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 text-red-800 font-medium hover:gap-4 transition-all cursor-pointer whitespace-nowrap">
                Learn More About Us
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-24 bg-[#F9F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-10 sm:mb-16">
            OUR SERVICES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <div className="w-16 h-16 flex items-center justify-center mb-6">
                  <i className={`${service.icon} text-red-800 text-5xl sm:text-6xl`}></i>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <i className="ri-arrow-right-line text-red-800 text-xl"></i>
              </div>
            ))}
          </div>
          <div className="text-center mt-10 sm:mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors font-medium whitespace-nowrap cursor-pointer">
              View All Services
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section id="appointment" className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://readdy.ai/api/search-image?query=luxurious%20elegant%20living%20room%20interior%20featuring%20magnificent%20large%20oriental%20rug%20with%20rich%20red%20and%20black%20patterns%20as%20centerpiece%20warm%20inviting%20ambient%20lighting%20sophisticated%20furniture%20simple%20clean%20white%20walls%20showcasing%20upscale%20home%20design&width=1920&height=1080&seq=cta1&orientation=landscape"
            alt="Luxury Room"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6 sm:mb-8 uppercase" style={{ letterSpacing: '0.05em' }}>
            SCHEDULE YOUR PRIVATE<br />SHOWROOM VISIT
          </h2>
          <p className="text-base sm:text-xl text-white mb-8 sm:mb-12 leading-relaxed">
            Experience personalized service and discover the perfect rug for your space
          </p>
          <a 
            href="#booking-form"
            className="inline-flex items-center bg-black rounded-full overflow-hidden hover:shadow-2xl transition-all cursor-pointer whitespace-nowrap"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 rounded-full flex items-center justify-center shrink-0">
              <i className="ri-calendar-line text-white text-lg sm:text-xl"></i>
            </div>
            <span className="px-5 sm:px-8 text-white font-bold uppercase tracking-wide text-sm sm:text-base">
              BOOK APPOINTMENT NOW
            </span>
            <div className="pr-4 sm:pr-6">
              <i className="ri-arrow-right-up-line text-white text-lg sm:text-xl"></i>
            </div>
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="w-full md:w-[40%]">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[500px] w-full">
                <img 
                  src={testimonials[currentTestimonial].image}
                  alt="Customer Experience"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <div className="w-full md:w-[60%] py-4 md:py-12">
              <div className="text-xs uppercase text-gray-400 tracking-wider mb-4">(CUSTOMER EXPERIENCE)</div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold mb-8 md:mb-14 leading-tight">
                EXCEPTIONAL QUALITY<br />
                <span className="text-gray-500">AND SERVICE</span>
              </h2>
              <div className="mb-6 md:mb-8">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed italic">
                  "{testimonials[currentTestimonial].quote}"
                </p>
              </div>
              <p className="text-base font-bold text-gray-900 mb-8 md:mb-12">
                — {testimonials[currentTestimonial].author}, {testimonials[currentTestimonial].location}
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <i className="ri-arrow-left-line text-xl"></i>
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-all cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <i className="ri-arrow-right-line text-xl"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-10 sm:mb-16">
            WHY INTERNATIONAL ORIENTAL RUGS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {whyChooseUs.map((item) => (
              <div 
                key={item.id}
                className="bg-[#FAF8F5] rounded-2xl p-8 sm:p-10 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 flex items-center justify-center mb-5">
                  <i className={`${item.icon} text-red-800 text-5xl`}></i>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section id="booking-form" className="py-16 sm:py-24 bg-[#F9F7F4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Book Your Appointment
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Schedule a private visit to our showroom and experience our collection firsthand
            </p>
          </div>

          <form 
            id="appointment-form"
            data-readdy-form
            action="https://readdy.ai/api/form/d6nmj3g5dsf7sr1n6rv0"
            method="POST"
            className="bg-white rounded-2xl p-6 sm:p-10 shadow-lg"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const formData = new FormData(form);
              const data = new URLSearchParams();
              formData.forEach((value, key) => { data.append(key, value.toString()); });
              fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: data.toString()
              })
              .then(response => {
                if (response.ok) {
                  alert('Thank you! Your appointment request has been submitted. We will contact you shortly to confirm.');
                  form.reset();
                } else {
                  alert('There was an error submitting your request. Please try calling us at (615) 574-8406.');
                }
              })
              .catch(() => {
                alert('There was an error submitting your request. Please try calling us at (615) 574-8406.');
              });
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
              <div>
                <label htmlFor="first-name" className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                <input type="text" id="first-name" name="first_name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all text-sm" />
              </div>
              <div>
                <label htmlFor="last-name" className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                <input type="text" id="last-name" name="last_name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input type="email" id="email" name="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all text-sm" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input type="tel" id="phone" name="phone" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
              <div>
                <label htmlFor="preferred-date" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                <input type="date" id="preferred-date" name="preferred_date" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all text-sm" />
              </div>
              <div>
                <label htmlFor="preferred-time" className="block text-sm font-medium text-gray-700 mb-2">Preferred Time *</label>
                <select id="preferred-time" name="preferred_time" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all text-sm">
                  <option value="">Select a time</option>
                  <option value="9:00 AM">9:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="3:00 PM">3:00 PM</option>
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
              <textarea id="message" name="message" rows={4} maxLength={500} placeholder="Tell us about your rug preferences or any questions you have..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition-all resize-none text-sm"></textarea>
              <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
            </div>
            <button type="submit" className="w-full px-8 py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-medium text-base sm:text-lg whitespace-nowrap cursor-pointer">
              Submit Appointment Request
            </button>
          </form>
        </div>
      </section>

      {/* Contact & Hours */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">VISIT OUR SHOWROOM</h3>
              <div className="space-y-5 sm:space-y-6">
                <div className="flex items-start gap-4">
                  <i className="ri-map-pin-line text-red-800 text-2xl mt-1 shrink-0"></i>
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed">1455 Lebanon Pike<br />Nashville, TN 37210</p>
                </div>
                <div className="flex items-center gap-4">
                  <i className="ri-phone-line text-red-800 text-2xl shrink-0"></i>
                  <div>
                    <a href="tel:6155748406" className="text-xl sm:text-2xl font-bold text-gray-900 hover:text-red-800 transition-colors cursor-pointer">(615) 574-8406</a>
                    <p className="text-sm text-red-800 font-medium">CALL NOW</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">SHOWROOM HOURS</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-base text-gray-700">
                  <span className="font-bold">Monday – Sunday</span>
                  <span>9 AM – 4 PM</span>
                </div>
                <div className="flex items-center gap-2 text-red-800 font-medium mt-4">
                  <i className="ri-calendar-line"></i>
                  <span>*By Appointment Only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 10 L35 20 L45 20 L37 27 L40 37 L30 30 L20 37 L23 27 L15 20 L25 20 Z\' fill=\'%23ffffff\' fill-opacity=\'0.03\'/%3E%3C/svg%3E")' }}></div>
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-12">
              <div className="col-span-2 md:col-span-4">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
                  International Oriental Rugs<span className="text-red-600">.</span>
                </h3>
                <p className="font-serif text-2xl sm:text-3xl leading-tight mb-6 sm:mb-8 text-gray-300">
                  DISCOVER<br />TIMELESS<br />ELEGANCE
                </p>
              </div>
              <div className="col-span-1 md:col-span-2">
                <h4 className="text-xs uppercase font-bold mb-4 tracking-wider">EXPLORE</h4>
                <ul className="space-y-3">
                  <li><Link to="/" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">Home</Link></li>
                  <li><Link to="/about" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">About Us</Link></li>
                  <li><Link to="/services" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">Services</Link></li>
                </ul>
              </div>
              <div className="col-span-1 md:col-span-3">
                <h4 className="text-xs uppercase font-bold mb-4 tracking-wider">VISIT</h4>
                <ul className="space-y-3 text-gray-300 text-sm">
                  <li>1455 Lebanon Pike</li>
                  <li>Nashville, TN 37210</li>
                  <li><a href="tel:6155748406" className="hover:text-red-600 transition-colors cursor-pointer">(615) 574-8406</a></li>
                  <li>Mon-Sun: 9 AM – 4 PM</li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1 md:col-span-3">
                <h4 className="text-xs uppercase font-bold mb-4 tracking-wider">CONNECT</h4>
                <ul className="space-y-3">
                  <li><a href="#appointment" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">Book Appointment</a></li>
                  <li><a href="tel:6155748406" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">Contact Us</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-gray-400 text-center sm:text-left">
                  © 2025 International Oriental Rugs. All rights reserved.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center hover:border-red-600 hover:text-red-600 transition-colors cursor-pointer" aria-label="Facebook">
                    <i className="ri-facebook-line"></i>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-lg border border-gray-700 flex items-center justify-center hover:border-red-600 hover:text-red-600 transition-colors cursor-pointer" aria-label="Instagram">
                    <i className="ri-instagram-line"></i>
                  </a>
                </div>
                <p className="text-xs text-gray-400 text-center sm:text-right">
                  <span className="hover:text-red-600 transition-colors cursor-pointer">Privacy Policy</span>
                  {' | '}
                  <span className="hover:text-red-600 transition-colors cursor-pointer">Terms of Service</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
