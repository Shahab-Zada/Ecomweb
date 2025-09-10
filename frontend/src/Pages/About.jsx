import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FaLeaf,
  FaBullseye,
  FaHeart,
  FaCheckCircle,
 
} from 'react-icons/fa';


// Fade-in wrapper with scroll-trigger
const FadeInSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="py-5" style={{ backgroundColor: '#f0f2f5' }}>
      <div className="container">
        <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm">
          
          {/* Heading */}
          <FadeInSection>
            <h1 className="text-center fw-bold mb-4 text-success display-6 display-md-4">
              <FaLeaf className="me-2" /> About Dr. Fazal Herbiotics
            </h1>
          </FadeInSection>

          {/* Intro */}
          <FadeInSection delay={0.1}>
            <p className="text-center fs-5">
              <strong>Prof. Dr. Fazal Mabood</strong> founded Dr. Fazal Herbiotics in Swat, Pakistan. With decades of herbal medicine expertise, he blends traditional plant wisdom with cutting-edge science.
            </p>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <p className="text-center ">
            	<strong>Dr. Fazal Herbiotics</strong>, are committed to empowering health and vitality through the time-tested wisdom of traditional herbs, blended with modern scientific research. 
            </p>
          </FadeInSection>

          {/* Mission and Philosophy */}
          <div className="row  mt-4 g-4">
            <FadeInSection delay={0.2}>
              <div className="col-12 col-md-12">
                <div className="p-4 rounded-3 bg-light border-start border-success border-4 h-100">
                  <h4 className="text-success fw-bold mb-2">
                    <FaBullseye className="me-2" /> Mission
                  </h4>
                  <p >
                     To provide safe, effective, and high-quality herbal supplements that help people live healthier, more energetic lives—naturally.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <div className="col-12 col-md-12">
                <div className="p-4 rounded-3 bg-light border-start border-warning border-4 h-100">
                  <h4 className="text-warning fw-bold mb-2">
                    <FaHeart className="me-2" /> Our Philosophy
                  </h4>
                  <p >
                    <em>"Healing through Nature."</em>
We believe that nature provides everything the human body needs for balance, restoration, and strength. Our supplements are carefully crafted with premium herbal extracts, natural minerals, and bioactive compounds—free from harmful additives or synthetic chemicals.

                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* Quality */}
          <FadeInSection delay={0.4}>
            <div className="mt-4 p-4 bg-light rounded-3 border-start border-info border-4">
              <h4 className="text-info fw-bold mb-2">
                <FaCheckCircle className="me-2" /> Quality & Certification
              </h4>
              <p >
                All products meet <strong>DRAP</strong> standards and are manufactured under <strong>CGMP</strong> protocols using <strong>USP-verified</strong> ingredients—ensuring purity, safety, and consistent quality.
              </p>
            </div>
          </FadeInSection>

         
        </div>
      </div>
    </div>
  );
};

export default About;
