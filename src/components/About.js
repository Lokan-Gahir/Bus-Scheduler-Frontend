// src/components/About.js
import React from "react";

const About = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} id="about" className="p-8 about-section">
      <h2 className="section-title">About Us</h2>
      <p className="section-text">
        Hello User !!
      </p>
    </section>
  );
});

export default About;
