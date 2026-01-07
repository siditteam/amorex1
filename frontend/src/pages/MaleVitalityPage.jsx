import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  ShieldCheck, 
  Award, 
  FlaskConical, 
  Star,
  Check,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { mockProducts, mockTestimonials, mockFeatures, mockFAQs } from '../mock';
import '../styles/MaleVitality.css';

const iconMap = {
  leaf: Leaf,
  'shield-check': ShieldCheck,
  award: Award,
  'flask-conical': FlaskConical
};

const MaleVitalityPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const product = mockProducts[0];

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fadeIn');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animated').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleInquiry = () => {
    // Mock inquiry handling
    alert('Thank you for your interest! This will connect to a backend inquiry system.');
  };

  return (
    <div className="male-vitality-page">
      {/* Header */}
      <header className="network-header">
        <div className="nav-wrapper">
          <a href="/" className="network-logo">VitaCore</a>
          
          {/* Desktop Navigation */}
          <nav className="network-nav desktop-nav">
            <a href="#benefits" className="network-nav-link">Benefits</a>
            <a href="#ingredients" className="network-nav-link">Ingredients</a>
            <a href="#testimonials" className="network-nav-link">Reviews</a>
            <a href="#faq" className="network-nav-link">FAQ</a>
            <Button className="btn-primary" onClick={handleInquiry}>Get Started</Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="network-nav mobile-nav">
            <a href="#benefits" className="network-nav-link" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
            <a href="#ingredients" className="network-nav-link" onClick={() => setMobileMenuOpen(false)}>Ingredients</a>
            <a href="#testimonials" className="network-nav-link" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
            <a href="#faq" className="network-nav-link" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <Button className="btn-primary" onClick={handleInquiry}>Get Started</Button>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content animated">
            <h1 className="display-large">Reclaim Your Vitality</h1>
            <p className="body-large hero-subtitle">
              Premium natural supplement designed for men 30-55 who demand more from life. 
              Scientifically formulated to support energy, stamina, and overall wellness.
            </p>
            <div className="hero-cta">
              <Button className="btn-cta" onClick={handleInquiry}>Start Your Journey</Button>
              <Button className="btn-secondary">Learn More</Button>
            </div>
            <div className="hero-trust-badges">
              <span className="trust-badge"><ShieldCheck size={20} /> GMP Certified</span>
              <span className="trust-badge"><Award size={20} /> Third-Party Tested</span>
              <span className="trust-badge"><Check size={20} /> 60-Day Guarantee</span>
            </div>
          </div>
          <div className="hero-image animated delay-200ms">
            <img 
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg" 
              alt="Confident mature man"
              className="rounded-image"
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="benefits-section">
        <div className="container">
          <h2 className="heading-1 section-title animated">Why Choose VitaCore Male Vitality?</h2>
          <div className="benefits-grid">
            {mockFeatures.map((feature, index) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <Card key={feature.id} className="network-card animated" style={{animationDelay: `${index * 100}ms`}}>
                  <CardContent className="feature-card-content">
                    <div className="feature-icon">
                      <IconComponent size={40} />
                    </div>
                    <h3 className="network-card-title">{feature.title}</h3>
                    <p className="network-card-content">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Benefits Section */}
      <section className="product-benefits-section">
        <div className="container">
          <div className="product-benefits-layout">
            <div className="product-image-section animated">
              <img 
                src="https://images.unsplash.com/photo-1734607402832-6d36e4170d22" 
                alt="Natural supplement"
                className="product-image"
              />
            </div>
            <div className="product-benefits-content animated delay-200ms">
              <h2 className="heading-1">Powerful Benefits You'll Experience</h2>
              <ul className="benefits-list">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="benefit-item">
                    <Check className="benefit-check" size={24} />
                    <span className="body-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="body-large" style={{marginTop: '24px'}}>
                <strong>Dosage:</strong> {product.dosage}
              </p>
              <Button className="btn-cta" onClick={handleInquiry} style={{marginTop: '32px'}}>Order Now</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section id="ingredients" className="ingredients-section">
        <div className="container">
          <h2 className="heading-1 section-title animated">Premium Natural Ingredients</h2>
          <p className="body-large section-subtitle animated">
            Every ingredient is carefully selected for its proven benefits and safety profile
          </p>
          <div className="ingredients-layout">
            <div className="ingredients-image animated">
              <img 
                src="https://images.pexels.com/photos/105028/pexels-photo-105028.jpeg" 
                alt="Natural herbs and ingredients"
                className="rounded-image"
              />
            </div>
            <div className="ingredients-list animated delay-200ms">
              {product.ingredients.map((ingredient, index) => (
                <div key={index} className="ingredient-card">
                  <Leaf className="ingredient-icon" size={24} />
                  <span className="body-medium">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <h2 className="heading-1 section-title animated">Real Results from Real Men</h2>
          <div className="testimonials-grid">
            {mockTestimonials.map((testimonial, index) => (
              <Card key={testimonial.id} className="testimonial-card network-card animated" style={{animationDelay: `${index * 100}ms`}}>
                <CardContent className="testimonial-content">
                  <div className="testimonial-stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="#D3FF62" color="#D3FF62" />
                    ))}
                  </div>
                  <p className="body-medium testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <p className="body-medium" style={{fontWeight: 600}}>{testimonial.name}, {testimonial.age}</p>
                    <p className="body-small">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section">
        <div className="container">
          <h2 className="heading-1 section-title animated">Frequently Asked Questions</h2>
          <div className="faq-container animated delay-200ms">
            <Accordion type="single" collapsible className="faq-accordion">
              {mockFAQs.map((faq) => (
                <AccordionItem key={faq.id} value={`item-${faq.id}`} className="faq-item">
                  <AccordionTrigger className="faq-question">
                    <span className="body-large" style={{fontWeight: 600}}>{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="faq-answer">
                    <p className="body-medium">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content animated">
            <h2 className="display-medium">Ready to Transform Your Health?</h2>
            <p className="body-large">
              Join thousands of men who have already discovered the VitaCore difference. 
              Try it risk-free with our 60-day money-back guarantee.
            </p>
            <Button className="btn-cta" onClick={handleInquiry}>Get Started Today</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="heading-3">VitaCore</h3>
              <p className="body-small">Premium designer supplements for health-conscious individuals.</p>
            </div>
            <div className="footer-section">
              <h4 className="body-large" style={{fontWeight: 600, marginBottom: '16px'}}>Products</h4>
              <ul className="footer-links">
                <li><a href="#" className="link-text">Male Vitality</a></li>
                <li><a href="#" className="link-text">Women's Health</a></li>
                <li><a href="#" className="link-text">Energy & Performance</a></li>
                <li><a href="#" className="link-text">Immunity Support</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="body-large" style={{fontWeight: 600, marginBottom: '16px'}}>Company</h4>
              <ul className="footer-links">
                <li><a href="#" className="link-text">About Us</a></li>
                <li><a href="#" className="link-text">Quality Standards</a></li>
                <li><a href="#" className="link-text">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="body-large" style={{fontWeight: 600, marginBottom: '16px'}}>Support</h4>
              <ul className="footer-links">
                <li><a href="#" className="link-text">FAQ</a></li>
                <li><a href="#" className="link-text">Shipping</a></li>
                <li><a href="#" className="link-text">Returns</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="body-small">© 2025 VitaCore. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#" className="body-small link-text">Privacy Policy</a>
              <a href="#" className="body-small link-text">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MaleVitalityPage;