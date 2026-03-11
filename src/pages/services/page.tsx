import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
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
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors whitespace-nowrap">Home</Link>
              <Link to="/about" className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors whitespace-nowrap">About Us</Link>
              <Link to="/services" className="text-base font-medium text-red-800 whitespace-nowrap">Services</Link>
              <a href="tel:6155748406" className="px-6 py-2.5 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors text-sm font-medium whitespace-nowrap">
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
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-red-800">Services</Link>
              <a href="tel:6155748406" className="px-5 py-2.5 bg-red-800 text-white rounded-lg text-sm font-medium text-center whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>(615) 574-8406
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-800/10 text-red-800 rounded-full text-xs font-medium mb-6">
              <i className="ri-service-line"></i>
              OUR SERVICES
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Exceptional Service for<br />Every Customer
            </h1>
            <p className="text-base sm:text-xl text-gray-600 leading-relaxed">
              From browsing our curated collection to personalized consultations, we're here to help you find the perfect oriental rug
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-16 sm:space-y-24">

            {/* Service 1 */}
            <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[500px] w-full">
                <img
                  src="https://readdy.ai/api/search-image?query=elegant%20oriental%20rug%20showroom%20displaying%20beautiful%20collection%20of%20handmade%20rugs%20with%20red%20and%20black%20patterns%20on%20walls%20and%20floor%20warm%20professional%20lighting%20sophisticated%20retail%20space%20simple%20clean%20white%20walls&width=900&height=700&seq=service1&orientation=landscape"
                  alt="Rug Sales"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mb-5 sm:mb-6">
                  <i className="ri-shopping-bag-3-line text-red-800 text-5xl sm:text-6xl"></i>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">Rug Sales</h2>
                <p className="text-sm sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                  Browse a curated collection of beautiful oriental rugs available for homes and businesses. Our selection features handmade rugs from renowned weaving regions, each piece carefully chosen for its exceptional quality and timeless design.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 sm:mb-8">
                  Whether you're looking for a traditional Persian rug, an antique Heriz, or a luxurious silk piece, our collection offers something for every taste and space.
                </p>
                <ul className="space-y-3">
                  {['Handmade Persian and Oriental rugs', 'Traditional and contemporary designs', 'Various sizes to fit any space', 'Authentic craftsmanship and materials', 'Investment-quality pieces'].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                      <i className="ri-check-line text-red-800 text-lg sm:text-xl flex-shrink-0"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              {/* On mobile, image goes below text; on desktop, text is left */}
              <div className="order-2 md:order-1">
                <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mb-5 sm:mb-6">
                  <i className="ri-user-heart-line text-red-800 text-5xl sm:text-6xl"></i>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">Personal Rug Consultation</h2>
                <p className="text-sm sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                  Get expert guidance to help choose the right size, style, and design for your space. Our knowledgeable team takes the time to understand your needs, preferences, and interior design goals.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 sm:mb-8">
                  During your consultation, we'll discuss room dimensions, color schemes, furniture placement, and lifestyle considerations to ensure you select a rug that perfectly complements your space.
                </p>
                <ul className="space-y-3">
                  {['One-on-one expert guidance', 'Size and placement recommendations', 'Style and design consultation', 'Color coordination advice', 'Care and maintenance tips'].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                      <i className="ri-check-line text-red-800 text-lg sm:text-xl flex-shrink-0"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-1 md:order-2 rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[500px] w-full">
                <img
                  src="https://readdy.ai/api/search-image?query=professional%20consultant%20helping%20customer%20select%20oriental%20rug%20in%20elegant%20showroom%20warm%20lighting%20personalized%20service%20atmosphere%20examining%20beautiful%20red%20and%20black%20rug%20patterns%20simple%20clean%20white%20walls&width=900&height=700&seq=service2&orientation=landscape"
                  alt="Personal Consultation"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Service 3 */}
            <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[500px] w-full">
                <img
                  src="https://readdy.ai/api/search-image?query=welcoming%20oriental%20rug%20showroom%20entrance%20with%20appointment%20schedule%20elegant%20interior%20warm%20professional%20lighting%20beautiful%20rugs%20displayed%20sophisticated%20retail%20atmosphere%20simple%20clean%20white%20walls&width=900&height=700&seq=service3&orientation=landscape"
                  alt="Showroom Appointments"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mb-5 sm:mb-6">
                  <i className="ri-calendar-check-line text-red-800 text-5xl sm:text-6xl"></i>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">Showroom Appointments</h2>
                <p className="text-sm sm:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                  Visit our Nashville showroom by scheduling a private appointment to view available rugs. Our appointment-based approach ensures you receive personalized attention in a relaxed, unhurried environment.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 sm:mb-8">
                  During your visit, you'll have exclusive access to our full collection, allowing you to examine rugs up close, see how they look in different lighting, and take your time making the perfect selection.
                </p>
                <ul className="space-y-3">
                  {['Private, personalized showroom visits', 'Flexible scheduling Monday-Sunday', 'Undivided attention from our team', 'Relaxed, pressure-free environment', 'Convenient Nashville location'].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                      <i className="ri-check-line text-red-800 text-lg sm:text-xl flex-shrink-0"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose International Oriental Rugs
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference of personalized service and exceptional quality
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {[
              { icon: 'ri-medal-line', title: 'High-Quality Selection', description: 'Carefully curated oriental rugs known for exceptional craftsmanship' },
              { icon: 'ri-hand-heart-line', title: 'Personalized Service', description: 'One-on-one attention to help you find the perfect rug' },
              { icon: 'ri-palette-line', title: 'Unique Designs', description: 'Distinctive pieces showcasing traditional artistry and quality' },
              { icon: 'ri-map-pin-line', title: 'Trusted Local Business', description: 'Serving Nashville with integrity and expertise' }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center mb-4 sm:mb-5">
                  <i className={`${item.icon} text-red-800 text-4xl sm:text-5xl`}></i>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">Ready to Get Started?</h2>
          <p className="text-base sm:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
            Schedule your private appointment today and discover the perfect oriental rug for your space
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/#appointment"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-medium whitespace-nowrap cursor-pointer"
            >
              <i className="ri-calendar-line"></i>Schedule Appointment
            </Link>
            <a
              href="tel:6155748406"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-all font-medium whitespace-nowrap cursor-pointer"
            >
              <i className="ri-phone-line"></i>Call (615) 574-8406
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 10 L35 20 L45 20 L37 27 L40 37 L30 30 L20 37 L23 27 L15 20 L25 20 Z\' fill=\'%23ffffff\' fill-opacity=\'0.03\'/%3E%3C/svg%3E")' }}></div>
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-12">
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
              <div className="col-span-2 md:col-span-3">
                <h4 className="text-xs uppercase font-bold mb-4 tracking-wider">CONNECT</h4>
                <ul className="space-y-3">
                  <li><Link to="/#appointment" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">Book Appointment</Link></li>
                  <li><a href="tel:6155748406" className="text-white hover:text-red-600 transition-colors cursor-pointer text-sm">Contact Us</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-gray-400 text-center sm:text-left">© 2025 International Oriental Rugs. All rights reserved.</p>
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
