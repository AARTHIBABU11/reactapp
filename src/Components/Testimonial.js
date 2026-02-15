import React from "react";
import ProfilePic from "../Assets/aarthi.jpeg";
import { AiFillStar } from "react-icons/ai";

const Testimonial = () => {
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Testimonial</p>
        <h1 className="primary-heading">What They Are Saying</h1>
        <p className="primary-text">
          <p>⭐ Trusted by hundreds of users across different industries.
  🚀 Built with performance, speed, and simplicity in mind.
  💬 Real feedback from real people who use our product daily.
  📈 Helping startups grow with modern, scalable solutions.</p>
        </p>
      </div>
      <div className="testimonial-section-bottom">
        <img src={ProfilePic} alt="" />
        <p>⭐ Trusted by hundreds of users across different industries.
  🚀 Built with performance, speed, and simplicity in mind.
  💬 Real feedback from real people who use our product daily.
  📈 Helping startups grow with modern, scalable solutions.</p>
        <div className="testimonials-stars-container">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
        </div>
        <h2>Aarthi Babu</h2>
      </div>
    </div>
  );
};

export default Testimonial;