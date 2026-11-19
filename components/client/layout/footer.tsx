import React from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import {
  Phone,
  Mail,
  MessageCircle,
  Heart,
  ArrowUpRight,
  Mountain,
  Sparkles,
} from "lucide-react";

import "./footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bhakti-footer">
      {/* Decorative background */}
      <div className="footer-decoration footer-decoration-one" />
      <div className="footer-decoration footer-decoration-two" />

      <div className="footer-container">
        {/* Organization information */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <span className="footer-logo-icon">
              <Mountain size={29} strokeWidth={1.7} />
            </span>

            <span className="footer-logo-text">
              <span className="footer-brand-name">
                भक्तियोग फाउण्डेशन नेपाल
              </span>
              <span className="footer-brand-country">नेपाल</span>
            </span>
          </Link>

          <p className="footer-description">
            सनातन वैदिक धर्म तथा भक्ति योगको प्रचार-प्रसार गर्दै, आध्यात्मिक
            चेतना फैलाउँदै, र भक्ति, ज्ञान तथा निःस्वार्थ सेवाद्वारा शान्तिपूर्ण
            संसारका लागि प्रेरणा दिँदै।
          </p>

          <div className="footer-mission">
            <Sparkles size={18} />
            <span>भक्ति। ज्ञान। विश्व कल्याण।</span>
          </div>

          <div className="footer-socials">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="footer-social-link"
            >
               <FaFacebookF size={18} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="footer-social-link"
            >
              <FaInstagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick navigation */}
        <div className="footer-column">
          <h3 className="footer-heading">अन्वेषण गर्नुहोस्</h3>

          <ul className="footer-links">
            <li>
              <Link href="/">
                गृहपृष्ठ
                <ArrowUpRight size={14} />
              </Link>
            </li>

            <li>
              <Link href="/about-us">
                हाम्रो बारेमा
                <ArrowUpRight size={14} />
              </Link>
            </li>

            <li>
              <Link href="/services">
                हाम्रा गतिविधिहरू
                <ArrowUpRight size={14} />
              </Link>
            </li>

            <li>
              <Link href="/contact-us">
                सम्पर्क
                <ArrowUpRight size={14} />
              </Link>
            </li>
          </ul>
        </div>

        {/* Work and mission */}
        <div className="footer-column footer-work">
          <h3 className="footer-heading">हाम्रो उद्देश्य</h3>

          <div className="footer-work-card">
            <span className="footer-work-icon">
              <Sparkles size={21} />
            </span>

            <div>
              <h4>आध्यात्मिक मार्गदर्शन</h4>
              <p>सनातन वैदिक धर्म र भक्ति योगका शिक्षाहरू बाँड्दै।</p>
            </div>
          </div>

          <div className="footer-work-card">
            <span className="footer-work-icon">
              <Heart size={21} />
            </span>

            <div>
              <h4>सार्वभौमिक कल्याण</h4>
              <p>सबैको कल्याणका लागि भक्ति, सद्भाव र करुणालाई प्रेरित गर्दै।</p>
            </div>
          </div>

          <div className="footer-preacher">
            <span className="footer-status-dot" />
            <span>डिसेम्बर १६, २०२२ देखि प्रवचन र सेवा गर्दै</span>
          </div>
        </div>

        {/* Contact information */}
        <div className="footer-column footer-contact">
          <h3 className="footer-heading">सम्पर्क गर्नुहोस्</h3>

          <p className="footer-contact-intro">
            आध्यात्मिक मार्गदर्शन र हाम्रा गतिविधिहरूबारे जानकारीको लागि हामीसँग
            जोडिनुहोस्।
          </p>

          <a href="tel:9844804563" className="footer-contact-item">
            <span className="footer-contact-icon">
              <Phone size={19} />
            </span>

            <span className="footer-contact-text">
              <span className="footer-contact-label">फोन</span>
              <span className="footer-contact-value">984-4804563</span>
            </span>
          </a>

          <a href="mailto:bhaktiyogf@gmail.com" className="footer-contact-item">
            <span className="footer-contact-icon">
              <Mail size={19} />
            </span>

            <span className="footer-contact-text">
              <span className="footer-contact-label">इमेल</span>
              <span className="footer-contact-value">bhaktiyogf@gmail.com</span>
            </span>
          </a>

          <a
            href="https://www.facebook.com/messages/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-item"

          >
            <span className="footer-contact-icon">
              <MessageCircle size={19} />
            </span>

            <span className="footer-contact-text">
              <span className="footer-contact-label">Messenger</span>
              <span className="footer-contact-value">
                भक्तियोग फाउण्डेशन नेपाल
              </span>
            </span>
          </a>

          <Link href="/contact-us" className="footer-contact-button">
            हाम्रो फाउन्डेसनलाई सम्पर्क गर्नुहोस्
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {currentYear} भक्तियोग फाउण्डेशन नेपाल। सर्वाधिकार सुरक्षित।</p>

          <p className="footer-blessing">
            Made with <Heart size={14} fill="currentColor" /> for spiritual
            harmony.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
