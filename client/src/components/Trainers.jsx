import React from 'react';
import '../styles/Trainers.css';

const Trainers = () => {
    const trainerList = [
        {
            name: 'Alex Reed',
            title: 'Strength Coach',
            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600',
        },
        {
            name: 'Sarah Jenkins',
            title: 'Cardio Specialist',
            image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=600',
        },
        {
            name: 'Marcus Thorne',
            title: 'Dietitian & MMA',
            image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600',
        }
    ];

    return (
        <section className="trainers" id="trainers">
            <div className="trainers-container">
                <h2 className="trainers-title">EXPERT <span>TRAINERS</span></h2>
                <div className="trainers-grid">
                    {trainerList.map((trainer, index) => (
                        <div key={index} className="trainer-card">
                            <div className="trainer-img-container">
                                <img src={trainer.image} alt={trainer.name} />
                                <div className="trainer-info-overlay">
                                    <h3>{trainer.name}</h3>
                                    <p>{trainer.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trainers;