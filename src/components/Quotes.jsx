import React, { useState, useEffect } from 'react';
import { Quote, RefreshCw } from 'lucide-react';
import './Quotes.css';

export default function Quotes() {
    const [data, setData] = useState(null); 
    const [isLoading, setIsLoading] = useState(true);

   
    async function loadQuote() {
        setIsLoading(true);

        try {
           
            const response = await fetch('https://dummyjson.com/quotes/random');
            const jsonData = await response.json();

            setData(jsonData);
            setIsLoading(false);

        } catch (error) {
            console.log("Error getting quote:", error);
           
            setData({
                quote: "Hope is the thing with feathers that perches in the soul.",
                author: "Emily Dickinson"
            });
            setIsLoading(false);
        }
    }

    
    useEffect(() => {
        loadQuote();

        
        const timer = setInterval(() => {
            loadQuote();
        }, 30000);

       
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="section">
            <div className="container">
                <div className="quotes-card">
                    {/* Decorative background circle */}
                    <div className="quotes-decoration" />

                    <div className="quotes-content">
                        <Quote size={48} className="quote-icon" />

                        {isLoading ? (
                            <div className="quote-loading">
                                <RefreshCw className="animate-spin" />
                            </div>
                        ) : (
                            <div className="animate-fade-in">
                                <p className="quote-text">
                                    "{data?.quote}"
                                </p>
                                <p className="quote-author">
                                    — {data?.author}
                                </p>
                            </div>
                        )}

                        <button
                            onClick={loadQuote}
                            className="quotes-refresh-btn"
                        >
                            <RefreshCw size={14} /> New Quote
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
