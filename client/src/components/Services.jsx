import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const servicesData = [
    {
      title: "Core Fitness",
      description: "One-on-one personal training, HIIT, and strength zones designed for all fitness levels.",
      items: ["Personal Training", "Group Classes", "Weight Zone", "Functional Training"]
    },
    {
      title: "Diet & Wellness",
      description: "Fuel your body with custom meal plans and deep body composition analysis.",
      items: ["Nutrition Planning", "BMI Tracking", "Physiotherapy", "Fitness Assessment"]
    },
    {
      title: "Special Programs",
      description: "Dedicated tracks for transformation, women-focused classes, and teen fitness.",
      items: ["Weight Loss Pro", "Muscle Building", "Senior Fitness", "Women Focused"]
    },
    {
      title: "Digital & Recovery",
      description: "24/7 access to online coaching, virtual sessions, and dedicated recovery zones.",
      items: ["Yoga & Meditation", "Online Coaching", "Virtual Training", "Recovery Zone"]
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <h2 className="services-title">OUR <span>SERVICES</span></h2>
        
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="card-top">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <ul className="service-list">
                {service.items.map((item, i) => (
                  <li key={i}><span>✓</span> {item}</li>
                ))}
              </ul>
              <button className="card-btn">Explore More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;