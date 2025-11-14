import React from "react";
import footerLogo from "../../assets/logo.png";
import Banner from "../../assets/website/footer-pattern.jpg";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
  FaEnvelope,
  FaTwitter,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "Blog",
    link: "/#blog",
  },
];

const QuickLinks = [
  {
    title: "Privacy Policy",
    link: "/#privacy",
  },
  {
    title: "Terms & Conditions",
    link: "/#terms",
  },
  {
    title: "Support",
    link: "/#support",
  },
  {
    title: "FAQs",
    link: "/#faqs",
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0" style={BannerImg}>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-950/95"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="pt-16 pb-12">
            <div
              data-aos="fade-up"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              {/* Company Details - Takes more space */}
              <div className="lg:col-span-4" data-aos="fade-up" data-aos-delay="100">
                <div className="space-y-6">
                  {/* Logo and Brand */}
                  <div className="flex items-center gap-3 group">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-all duration-300"></div>
                      <img
                        src={footerLogo}
                        alt="Shopsy Logo"
                        className="relative w-12 h-12 sm:w-14 sm:h-14 object-contain transform group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      Shopify
                    </h1>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base max-w-md">
                    Elevating your shopping experience with quality products and
                    exceptional service. Your satisfaction is our priority.
                  </p>

                  {/* Newsletter */}
                  <div className="space-y-3">
                    <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
                      Subscribe to Newsletter
                    </h3>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent backdrop-blur-sm transition-all duration-300"
                      />
                      <button className="px-4 py-2.5 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary rounded-lg text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 active:scale-95">
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Links */}
              <div className="lg:col-span-2" data-aos="fade-up" data-aos-delay="200">
                <div className="space-y-5">
                  <h2 className="text-lg sm:text-xl font-bold text-white relative inline-block">
                    Quick Links
                    <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"></span>
                  </h2>
                  <ul className="space-y-3">
                    {FooterLinks.map((link, index) => (
                      <li key={link.title}>
                        <a
                          href={link.link}
                          className="group flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-300"
                        >
                          <span className="w-0 group-hover:w-2 h-0.5 bg-primary transition-all duration-300"></span>
                          <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                            {link.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Additional Links */}
              <div className="lg:col-span-2" data-aos="fade-up" data-aos-delay="300">
                <div className="space-y-5">
                  <h2 className="text-lg sm:text-xl font-bold text-white relative inline-block">
                    Resources
                    <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"></span>
                  </h2>
                  <ul className="space-y-3">
                    {QuickLinks.map((link, index) => (
                      <li key={link.title}>
                        <a
                          href={link.link}
                          className="group flex items-center gap-2 text-gray-300 hover:text-white transition-all duration-300"
                        >
                          <span className="w-0 group-hover:w-2 h-0.5 bg-primary transition-all duration-300"></span>
                          <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                            {link.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Contact & Social */}
              <div className="lg:col-span-4" data-aos="fade-up" data-aos-delay="400">
                <div className="space-y-6">
                  <h2 className="text-lg sm:text-xl font-bold text-white relative inline-block">
                    Get in Touch
                    <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"></span>
                  </h2>

                  {/* Contact Info */}
                  <div className="space-y-4">
                    <a
                      href="#"
                      className="flex items-center gap-3 text-gray-300 hover:text-white group transition-colors duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 border border-white/10">
                        <FaLocationArrow className="text-primary" />
                      </div>
                      <span className="text-sm sm:text-base">Colombo, Sri Lanka</span>
                    </a>

                    <a
                      href="tel:+91123456789"
                      className="flex items-center gap-3 text-gray-300 hover:text-white group transition-colors duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 border border-white/10">
                        <FaMobileAlt className="text-primary" />
                      </div>
                      <span className="text-sm sm:text-base">+91 123456789</span>
                    </a>

                    <a
                      href="mailto:info@shopsy.com"
                      className="flex items-center gap-3 text-gray-300 hover:text-white group transition-colors duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 border border-white/10">
                        <FaEnvelope className="text-primary" />
                      </div>
                      <span className="text-sm sm:text-base">info@shopify.com</span>
                    </a>
                  </div>

                  {/* Social Links */}
                  <div className="space-y-3">
                    <h3 className="text-white font-semibold text-sm">Follow Us</h3>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { icon: FaInstagram, color: "hover:bg-pink-500" },
                        { icon: FaFacebook, color: "hover:bg-blue-600" },
                        { icon: FaLinkedin, color: "hover:bg-blue-500" },
                        { icon: FaTwitter, color: "hover:bg-sky-400" },
                        { icon: FaYoutube, color: "hover:bg-red-600" },
                      ].map((social, index) => (
                        <a
                          key={index}
                          href="#"
                          className={`group relative w-11 h-11 rounded-lg bg-white/5 backdrop-blur-sm flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-transparent ${social.color} hover:-translate-y-1 hover:shadow-lg`}
                        >
                          <social.icon className="text-lg text-white" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10"></div>

          {/* Bottom Bar */}
          <div className="py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-gray-400 text-sm text-center sm:text-left">
                © {new Date().getFullYear()} Shopify. All rights reserved.
              </p>
              <p className="text-gray-400 text-sm text-center sm:text-right">
                Designed & Developed by{" "}
                <span className="text-primary font-semibold hover:text-primary/80 transition-colors duration-300 cursor-pointer">
                  Gihantha Deshabi
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
    </footer>
  );
};

export default Footer;