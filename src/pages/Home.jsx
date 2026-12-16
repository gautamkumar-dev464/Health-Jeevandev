import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Stethoscope,
  Activity,
  CalendarCheck,
  ShieldCheck
} from "lucide-react";

import ServiceCard from "../components/serviceCard";

function Home() {

  const services = [
    {
      icon: <Stethoscope size={35} />,
      title: "Medical Consultation",
      description: "Get professional medical consultation."
    },
    {
      icon: <HeartPulse size={35} />,
      title: "Heart Care",
      description: "Quality care for your heart health."
    },
    {
      icon: <Activity size={35} />,
      title: "Health Checkup",
      description: "Regular health checkup for everyone."
    }
  ];
  const [openFAQ, setOpenFAQ] = useState(0);

const faqs = [
  {
    question: "How can I book an appointment?",
    answer: "You can contact our healthcare team to request an appointment."
  },
  {
    question: "What healthcare services are available?",
    answer: "You can explore the Services section to see the available healthcare services."
  },
  {
    question: "Can I contact JeevanDev for support?",
    answer: "Yes, you can visit the Contact page to find contact information."
  },
  {
    question: "Are appointments available every day?",
    answer: "Please contact the healthcare team to confirm appointment availability."
  }
];

  return (
    <div>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            Your Health, Our Priority
          </span>

          <h1>
            Take Care Of Your Health
            With <span>JeevanDev</span>
          </h1>

          <p>
            We provide quality healthcare services
            with care, trust and dedication.
          </p>

          <div className="hero-buttons">

            <Link to="/services" className="primary-btn">
              Explore Services
            </Link>

            <Link to="/contact" className="secondary-btn">
              Book Appointment
            </Link>

          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800"
            alt="Healthcare professional"
          />
        </div>

      </section>

      {/* Features Section */}
      <section className="features">

        <div className="feature">
          <ShieldCheck size={35} />
          <h3>Trusted Care</h3>
          <p>Patient-focused healthcare.</p>
        </div>

        <div className="feature">
          <Stethoscope size={35} />
          <h3>Expert Support</h3>
          <p>Professional medical support.</p>
        </div>

        <div className="feature">
          <CalendarCheck size={35} />
          <h3>Easy Appointment</h3>
          <p>Simple appointment process.</p>
        </div>

      </section>

      {/* Services Section */}
      <section className="services-section">

        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Healthcare Services For You</h2>
          <p>
            Explore our healthcare services
            designed for your wellbeing.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}

        </div>

      </section>


{/* WHY CHOOSE US SECTION */}

<section className="why-choose">

  <div className="section-heading">

    <span>WHY CHOOSE US</span>

    <h2>Why Choose JeevanDev?</h2>

    <p>
      We focus on your health, comfort
      and quality healthcare experience.
    </p>

  </div>

  <div className="why-grid">

    <div className="why-card">
      <h3>Trusted Healthcare</h3>
      <p>
        We focus on reliable and
        patient-friendly healthcare.
      </p>
    </div>

    <div className="why-card">
      <h3>Professional Support</h3>
      <p>
        Get guidance and support
        for your healthcare needs.
      </p>
    </div>

    <div className="why-card">
      <h3>Patient First</h3>
      <p>
        Your health and comfort
        are our priority.
      </p>
    </div>

  </div>

</section>

     {/* ACHIEVEMENTS SECTION */}
<section className="achievements">
  <div className="section-heading">
    <span>OUR ACHIEVEMENTS</span>
    <h2>Healthcare You Can Trust</h2>
    <p>Our commitment is to provide better healthcare experiences.</p>
  </div>

  <div className="achievement-grid">
    <div className="achievement-card">
      <h2>10+</h2>
      <p>Healthcare Services</p>
    </div>

    <div className="achievement-card">
      <h2>24/7</h2>
      <p>Patient Support</p>
    </div>

    <div className="achievement-card">
      <h2>100%</h2>
      <p>Patient Care Focus</p>
    </div>

    <div className="achievement-card">
      <h2>5+</h2>
      <p>Years of Commitment</p>
    </div>
  </div>
</section>
{/* OUR DOCTORS SECTION */}
<section className="doctors">
  <div className="section-heading">
    <span>OUR TEAM</span>
    <h2>Meet Our Doctors</h2>
    <p>Professional care for a healthier life.</p>
  </div>

  <div className="doctor-grid">

    <div className="doctor-card">
      <img
        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400"
        alt="Doctor"
      />
      <h3>Dr. Rahul Sharma</h3>
      <p>Cardiologist</p>
      <span>10+ Years Experience</span>
    </div>

    <div className="doctor-card">
      <img
        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400"
        alt="Doctor"
      />
      <h3>Dr. Priya Verma</h3>
      <p>General Physician</p>
      <span>8+ Years Experience</span>
    </div>

    <div className="doctor-card">
      <img
        src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400"
        alt="Doctor"
      />
      <h3>Dr. Amit Kumar</h3>
      <p>Neurologist</p>
      <span>12+ Years Experience</span>
    </div>

  </div>
</section>
{/* HOW IT WORKS SECTION */}
<section className="how-it-works">

  <div className="section-heading">
    <span>HOW IT WORKS</span>
    <h2>Get Healthcare in 4 Easy Steps</h2>
    <p>Simple steps to connect with healthcare services.</p>
  </div>

  <div className="steps-grid">

    <div className="step-card">
      <div className="step-number">01</div>
      <h3>Choose a Service</h3>
      <p>Select the healthcare service you need.</p>
    </div>

    <div className="step-card">
      <div className="step-number">02</div>
      <h3>Book Appointment</h3>
      <p>Choose a suitable appointment time.</p>
    </div>

    <div className="step-card">
      <div className="step-number">03</div>
      <h3>Consult Doctor</h3>
      <p>Connect with a healthcare professional.</p>
    </div>

    <div className="step-card">
      <div className="step-number">04</div>
      <h3>Get Care</h3>
      <p>Receive guidance for your healthcare needs.</p>
    </div>

  </div>
</section>
{/* PATIENT TESTIMONIALS SECTION */}
<section className="testimonials">

  <div className="section-heading">
    <span>TESTIMONIALS</span>
    <h2>What Our Patients Say</h2>
    <p>Experiences that inspire us to provide better care.</p>
  </div>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p>
        "The healthcare support was helpful and the overall
        experience was very comfortable."
      </p>
      <h3>Rahul Kumar</h3>
      <span>Patient</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p>
        "The information was easy to understand and the
        service experience was smooth."
      </p>
      <h3>Priya Sharma</h3>
      <span>Patient</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">★★★★★</div>
      <p>
        "I found the healthcare information useful.
        The website is simple to navigate."
      </p>
      <h3>Amit Verma</h3>
      <span>Patient</span>
    </div>

  </div>

</section>
{/* FAQ SECTION */}
<section className="faq-section">

  <div className="section-heading">
    <span>FAQ</span>
    <h2>Frequently Asked Questions</h2>
    <p>Find answers to common healthcare questions.</p>
  </div>

  <div className="faq-container">

    {faqs.map((faq, index) => (
      <div className="faq-item" key={index}>

        <div
          className="faq-question"
          onClick={() =>
            setOpenFAQ(openFAQ === index ? -1 : index)
          }
        >
          <h3>{faq.question}</h3>
          <span>{openFAQ === index ? "−" : "+"}</span>
        </div>

        {openFAQ === index && (
          <p className="faq-answer">{faq.answer}</p>
        )}

      </div>
    ))}

  </div>

</section>


      {/* About Section */}
      <section className="home-about">

        <div>
          <span>ABOUT JEEVANDEV</span>

          <h2>
            Your Health Is Our First Priority
          </h2>

          <p>
            We believe everyone deserves access
            to reliable healthcare information
            and quality medical support.
          </p>

          <Link to="/about" className="primary-btn">
            Learn More
          </Link>
        </div>

      </section>

      {/* Appointment Section */}
      <section className="appointment">

        <h2>Need Medical Assistance?</h2>

        <p>
          Connect with us for healthcare support.
        </p>

        <Link to="/contact" className="primary-btn">
          Contact Us
        </Link>

      </section>

    </div>
  );
}

export default Home;
