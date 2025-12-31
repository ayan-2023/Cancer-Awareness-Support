import React from 'react';
import { HeartHandshake, ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
    return (
        <section className="section hero-section">
            <div className="container hero-container">
                <div className="animate-fade-in">
                    <div className="hero-pill">
                        <HeartHandshake size={16} />
                        <span>Community & Support</span>
                    </div>

                    <h1 className="title hero-title">
                        Standing Together <br />
                        <span className="highlight">Against Cancer</span>
                    </h1>

                    <p className="subtitle hero-subtitle">
                        Empowering patients, survivors, and families with resources, hope, and a supportive community. You are not alone in this journey.
                    </p>

                    <div className="hero-buttons">
                        <button className="btn btn-primary">
                            Join the Community
                            <ArrowRight size={18} className="btn-icon" />
                        </button>
                        <button className="btn btn-secondary">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
