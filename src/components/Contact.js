// src/components/Contact.js
import React from "react";

const Contact = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} id="contact" className="p-8 contact-section">
      <h2 className="section-title">Contact Us</h2>
      <p className="section-text">
        Again hello , this is a contact section.
      </p>
    </section>
  );
});

export default Contact;
