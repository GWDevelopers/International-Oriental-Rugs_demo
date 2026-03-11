import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reviewsRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      name: 'Jenny Ukaj',
      location: 'Nashville, TN',
      rating: 5,
      text: 'I couldn\'t be happier with this custom rug featuring my store\'s logo! The quality is top-notch—thick, & durable! The logo looks incredibly sharp and professional. It\'s added such a polished, welcoming touch to the entrance of my shop. Customers have already complimented it, and it really helps reinforce our brand identity. Super impressed with the craftsmanship and turnaround time. Highly recommend for any business looking to elevate their space!',
      rug: 'Custom Logo Rug'
    },
    {
      name: 'Pat Cooper',
      location: 'Nashville, TN',
      rating: 5,
      text: 'This place has a great variety of rugs and great prices. The young man whom I dealt with was so very nice and went out of his way to move furniture as needed, as well as bringing several rugs for me to pick from. So much easier to choose when you can see the rug in your own environment. I highly recommend them.',
      rug: 'Home Consultation'
    },
    {
      name: 'Jenna Love',
      location: 'Nashville, TN',
      rating: 5,
      text: 'Overall great experience & great product!! Awesome family owned business. I\'ve purchased 2 rugs so far, and they\'re awesome quality and just make the room come together! Highly recommend. They deliver too!',
      rug: 'Multiple Purchases'
    },
    {
      name: 'Elizabeth Wells',
      location: 'Downtown Nashville',
      rating: 5,
      text: 'I recently purchased a rug from International Oriental Rugs for my downtown apartment, and I couldn\'t be more thrilled with the entire experience. The rug is absolutely perfect—it fits the space beautifully and adds exactly the warmth and character I was looking for. A huge thank-you to salesman JB Potka, who helped me every step of the way. He was incredibly kind, attentive, and knowledgeable. On top of all that, delivery was free, which was such a nice bonus.',
      rug: 'Apartment Rug'
    },
    {
      name: 'Benita Muskollari',
      location: 'Nashville, TN',
      rating: 5,
      text: 'I was on the hunt for the perfect rug for my nursery for my first baby. It was a very hard decision and I looked around but nothing matched the quality and prices of International Oriental Rugs. The fact that the rugs were Lifetime warranty and scotch guard had me sold. JB Potka helped me find the nursery rug of my dreams for my first baby boy. A moment I will never forget. 100% recommend!!!',
      rug: 'Nursery Rug'
    },
    {
      name: 'Roman Jones',
      location: 'Nashville, TN',
      rating: 5,
      text: 'I can\'t recommend International Oriental Rugs enough. Seriously top-tier service and quality. The selection they\'ve got is insane… from classic and traditional to bold and unique, they\'ve got something for every vibe and space. You can tell these rugs are the real deal the craftsmanship and detail are next level. The staff knows their stuff too. Super friendly, helpful, and not pushy at all.',
      rug: 'Statement Piece'
    }
  ];

  const [activeReview, setActiveReview] = useState(0);

  const scrollToReview = (index: number) => {
    setActiveReview(index);
    if (reviewsRef.current) {
      const cards = reviewsRef.current.querySelectorAll('.review-card');
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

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
              <Link to="/about" className="text-base font-medium text-red-800 whitespace-nowrap">About Us</Link>
              <Link to="/services" className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors whitespace-nowrap">Services</Link>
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
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-red-800">About Us</Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium text-gray-900 hover:text-red-800 transition-colors">Services</Link>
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
              <i className="ri-building-line"></i>
              ABOUT INTERNATIONAL ORIENTAL RUGS
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Nashville's Premier<br />
              Oriental Rug Destination
            </h1>
            <p className="text-base sm:text-xl text-gray-600 leading-relaxed">
              Providing exceptional quality, personalized service, and timeless
              craftsmanship to customers throughout Nashville and beyond
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="w-full">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[600px] w-full">
                <img
                  src="https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/a8328ee11e7bd37c518e9699f3da21c5.png"
                  alt="International Oriental Rugs Store - 1455 Lebanon Pike, Nashville, TN"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div>
              <div className="text-xs uppercase text-gray-400 tracking-wider mb-4">(OUR STORY)</div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
                Dedicated to Quality<br />and Craftsmanship
              </h2>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>International Oriental Rugs provides customers in Nashville with carefully selected oriental rugs known for their craftsmanship, quality, and timeless design. Our goal is to help each customer find the perfect rug that complements their space.</p>
                <p>Because each rug is unique, we offer private appointments to give customers a personalized and relaxed shopping experience. This approach allows us to provide individual attention and expert guidance, ensuring you find exactly what you're looking for.</p>
                <p>Our collection features handmade oriental rugs from renowned weaving regions, each piece selected for its exceptional quality, authentic craftsmanship, and enduring beauty.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 sm:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at International Oriental Rugs
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
            {[
              { icon: 'ri-medal-line', title: 'Quality First', description: 'We curate only the finest handmade oriental rugs, ensuring each piece meets our high standards for craftsmanship and authenticity.' },
              { icon: 'ri-hand-heart-line', title: 'Personalized Service', description: 'Our appointment-based approach allows us to provide one-on-one attention, helping you find the perfect rug for your unique space.' },
              { icon: 'ri-shield-check-line', title: 'Trust & Integrity', description: 'We build lasting relationships with our customers through honest guidance, transparent pricing, and genuine care for your satisfaction.' },
              { icon: 'ri-palette-line', title: 'Timeless Design', description: 'Our collection features traditional patterns and designs that have stood the test of time, adding elegance to any interior.' },
              { icon: 'ri-user-heart-line', title: 'Expert Guidance', description: 'Our knowledgeable team helps you understand rug quality, care, and selection to make informed decisions with confidence.' },
              { icon: 'ri-map-pin-line', title: 'Local Commitment', description: "As a trusted Nashville business, we're dedicated to serving our community with excellence and building long-term relationships." },
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center mb-4 sm:mb-5">
                  <i className={`${value.icon} text-red-800 text-4xl sm:text-5xl`}></i>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <div className="text-xs uppercase text-gray-400 tracking-wider mb-4">(THE EXPERIENCE)</div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
                A Personalized<br />Shopping Journey
              </h2>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
                <p>At International Oriental Rugs, we believe that selecting the perfect rug should be an enjoyable and personalized experience. That's why we operate by appointment only, ensuring each customer receives our undivided attention.</p>
                <p>During your private showroom visit, you'll have the opportunity to explore our carefully curated collection at your own pace. Our knowledgeable team will guide you through different styles, sizes, and designs.</p>
                <p>We take the time to learn about your space, your style preferences, and your specific needs. Whether you're looking for a statement piece for your living room or a subtle accent for your office, we'll help you find the perfect match.</p>
              </div>
              <div className="mt-8 sm:mt-10">
                <Link to="/#appointment" className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors font-medium whitespace-nowrap cursor-pointer text-sm sm:text-base">
                  Schedule Your Visit
                  <i className="ri-arrow-right-line"></i>
                </Link>
              </div>
            </div>
            <div className="w-full">
              <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-[600px] w-full">
                <img
                  src="https://readdy.ai/api/search-image?query=close%20up%20of%20customer%20and%20consultant%20examining%20beautiful%20oriental%20rug%20with%20red%20and%20black%20patterns%20in%20elegant%20showroom%20warm%20professional%20lighting%20personalized%20service%20atmosphere%20simple%20clean%20white%20walls&width=900&height=1100&seq=about2&orientation=portrait"
                  alt="Personalized Service"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-12 sm:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <div className="text-xs uppercase text-gray-400 tracking-wider mb-4">(THE PEOPLE)</div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get to Know Our Team</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">The passionate expert behind International Oriental Rugs</p>
          </div>
          <div className="flex justify-center">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg max-w-sm w-full">
              <div className="h-72 sm:h-[480px] w-full overflow-hidden">
                <img
                  src="https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/b0f2e805bb48465ef672526406a079e7.png"
                  alt="CEO and Lead Salesman - International Oriental Rugs Nashville"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 bg-red-800"></div>
                  <span className="text-xs uppercase text-red-800 font-bold tracking-wider">CEO &amp; Lead Salesman</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-3">JB Potka</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 sm:mb-6">
                  With a deep passion for authentic craftsmanship and an eye for exceptional quality, JB personally curates every rug in our collection. He brings hands-on expertise and genuine care to every client interaction — ensuring you find a piece you'll treasure for generations.
                </p>
                <div className="flex flex-col gap-3">
                  <a href="tel:6155748406" className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-red-800 transition-colors cursor-pointer">
                    <i className="ri-phone-line text-red-800"></i>(615) 574-8406
                  </a>
                  <Link to="/#appointment" className="inline-flex items-center gap-2 px-6 py-3 bg-red-800 text-white rounded-lg hover:bg-red-900 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer">
                    <i className="ri-calendar-line"></i>Schedule a Visit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <div className="text-xs uppercase text-gray-400 tracking-wider mb-4">(WHAT CUSTOMERS SAY)</div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Trusted by Nashville Homeowners</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">Hear from customers who found their perfect rug at International Oriental Rugs</p>
          </div>

          {/* Desktop: 3-column grid */}
          <div className="hidden md:grid grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-[#FAF8F5] rounded-2xl p-8 flex flex-col hover:shadow-lg transition-all duration-300">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <i key={i} className="ri-star-fill text-red-700 text-base"></i>
                  ))}
                </div>
                <div className="w-8 h-8 flex items-center justify-center mb-4">
                  <i className="ri-double-quotes-l text-red-800/30 text-5xl"></i>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm flex-1 mb-6">{review.text}</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-800/10 text-red-800 rounded-full text-xs font-medium mb-5 self-start">
                  <i className="ri-price-tag-3-line text-xs"></i>{review.rug}
                </div>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-200">
                  <div className="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <i className="ri-map-pin-line text-red-700"></i>{review.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: horizontal scroll carousel */}
          <div className="md:hidden">
            <div
              ref={reviewsRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              onScroll={(e) => {
                const el = e.currentTarget;
                const cardWidth = el.scrollWidth / reviews.length;
                const newIndex = Math.round(el.scrollLeft / cardWidth);
                setActiveReview(newIndex);
              }}
            >
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="review-card flex-shrink-0 w-[85vw] snap-center bg-[#FAF8F5] rounded-2xl p-6 flex flex-col"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <i key={i} className="ri-star-fill text-red-700 text-sm"></i>
                    ))}
                  </div>
                  <div className="w-6 h-6 flex items-center justify-center mb-3">
                    <i className="ri-double-quotes-l text-red-800/30 text-4xl"></i>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm flex-1 mb-5">{review.text}</p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-800/10 text-red-800 rounded-full text-xs font-medium mb-4 self-start">
                    <i className="ri-price-tag-3-line text-xs"></i>{review.rug}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                    <div className="w-9 h-9 rounded-full bg-red-800 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <i className="ri-map-pin-line text-red-700"></i>{review.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Dot indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToReview(index)}
                  className={`rounded-full transition-all cursor-pointer ${activeReview === index ? 'w-6 h-2 bg-red-800' : 'w-2 h-2 bg-gray-300'}`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Overall rating bar */}
          <div className="mt-10 sm:mt-14 bg-[#FAF8F5] rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="text-center">
              <p className="font-serif text-5xl sm:text-7xl font-bold text-gray-900">5.0</p>
              <div className="flex gap-1 justify-center my-2">
                {[1,2,3,4,5].map(i => (
                  <i key={i} className="ri-star-fill text-red-700 text-lg sm:text-xl"></i>
                ))}
              </div>
              <p className="text-sm text-gray-500">Average Rating</p>
            </div>
            <div className="h-px w-full md:h-16 md:w-px bg-gray-200"></div>
            <div className="flex-1 max-w-md w-full space-y-3">
              {[
                { label: '5 Stars', pct: 100 },
                { label: '4 Stars', pct: 0 },
                { label: '3 Stars', pct: 0 },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-14 text-right">{row.label}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-red-700 rounded-full transition-all duration-700" style={{ width: `${row.pct}%` }}></div>
                  </div>
                  <span className="text-xs text-gray-500 w-8">{row.pct}%</span>
                </div>
              ))}
            </div>
            <div className="h-px w-full md:h-16 md:w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">100%</p>
              <p className="text-sm text-gray-500 mt-1">Would Recommend</p>
            </div>
            <div className="h-px w-full md:h-16 md:w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="font-serif text-4xl sm:text-5xl font-bold text-gray-900">100+</p>
              <p className="text-sm text-gray-500 mt-1">Happy Customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 10 L35 20 L45 20 L37 27 L40 37 L30 30 L20 37 L23 27 L15 20 L25 20 Z\' fill=\'%23ffffff\' fill-opacity=\'0.03\'/%3E%3C/svg%3E")' }}></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Ready to Find Your Perfect Rug?</h2>
          <p className="text-base sm:text-xl text-gray-300 mb-8 sm:mb-10 leading-relaxed">
            Schedule a private appointment to visit our Nashville showroom and experience our collection
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link to="/#appointment" className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium whitespace-nowrap cursor-pointer">
              <i className="ri-calendar-line"></i>Book Appointment
            </Link>
            <a href="tel:6155748406" className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-gray-900 transition-all font-medium whitespace-nowrap cursor-pointer">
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
