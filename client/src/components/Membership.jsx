import React from "react";
import "../styles/Membership.css";

const Membership = () => {
  const plans = [
    {
      name: "Starter",
      price: "1,999",
      duration: "Month",
      features: [
        "Gym Access (Off-peak)",
        "Free Trainer Assist",
        "Basic Locker Room",
        "1 Free Trial Session",
      ],
      button: "Join Starter",
      recommended: false,
    },
    {
      name: "Pro",
      price: "4,999",
      duration: "3 Months",
      features: [
        "24/7 Gym Access",
        "Personalized Diet Plan",
        "Zumba & Yoga Classes",
        "Monthly Progress Report",
      ],
      button: "Join Pro",
      recommended: true,
    },
    {
      name: "Elite",
      price: "14,999",
      duration: "Year",
      features: [
        "Personal Trainer (4 sessions/mo)",
        "Full Body Analysis",
        "Online Coaching Access",
        "Priority Support & Spa",
      ],
      button: "Join Elite",
      recommended: false,
    },
  ];

  return (
    <section className="membership" id="membership">
      <div className="membership-container">
        <h2 className="section-title">
          CHOOSE YOUR <span>PLAN</span>
        </h2>
        <p className="section-subtitle">
          Flexible plans designed to fit your goals and lifestyle.
        </p>

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div
              className={`plan-card ${plan.recommended ? "recommended" : ""}`}
              key={index}
            >
              {plan.recommended && <div className="badge">MOST POPULAR</div>}
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="currency">₹</span>
                <span className="amount">{plan.price}</span>
                <span className="duration">/{plan.duration}</span>
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <span className="check">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="plan-btn">{plan.button}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;
