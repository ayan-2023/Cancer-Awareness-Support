import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import './ContactForm.css';

export default function ContactForm() {
 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);

 
  const handleSubmit = (e) => {
    e.preventDefault(); 

    
    console.log("Form Submitted!");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    setIsSubmitted(true);

    
    setTimeout(() => {
      setIsSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-layout">
          
          <div>
            <h2 className="title">Get in Touch</h2>
            <p className="subtitle">
              Have questions or need support? We are here to help. Send us a message and we'll get back to you as soon as possible.
            </p>
            <div className="contact-info-cards">
              <div className="contact-info-card">
                <div className="contact-info-label">Email</div>
                <div className="contact-info-value">support@canceraware.org</div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-label">Phone</div>
                <div className="contact-info-value">1-800-SUPPORT</div>
              </div>
            </div>
          </div>

          <div className="card">
            {isSubmitted ? (
              <div className="contact-success">
                <CheckCircle size={64} className="contact-success-icon" />
                <h3>Thank you!</h3>
                <p className="contact-success-text">We have received your message.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="label">Name</label>
                  <input 
                    type="text" 
                    className="input" 
                    placeholder="Jane Doe"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Email</label>
                  <input 
                    type="email" 
                    className="input" 
                    placeholder="jane@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Message</label>
                  <textarea 
                    className="textarea" 
                    placeholder="How can we help you?"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Send Message <Send size={18} style={{ marginLeft: '0.5rem' }} />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
