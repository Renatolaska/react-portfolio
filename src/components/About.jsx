import { useState } from "react";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about">
      <h2>About Me</h2>

      <img src="/images/profile.jpg" alt="Headshot of Renato Laska" />

      <p>
        I am an Automation Technician and Web Development student learning React, JavaScript, and modern web technologies.
      </p>

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Show More"}
      </button>

      {showMore && (
        <p>
          I combine industrial automation experience with software development skills to build practical systems and applications.
        </p>
      )}
    </section>
  );
}

export default About;