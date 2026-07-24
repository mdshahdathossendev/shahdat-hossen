import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Technologies from '@/components/Technologies';
import Qualification from '@/components/Qualification';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import React from 'react';
import Services from '@/components/Services';

const page = () => {
    return (
        <>
            <Hero />
            <About />
            <Skills />
            <Technologies />
            <Qualification />
            <Experience />
            <Projects limit={3} showViewAll={true} />
            <Services/>
            <Contact />
            <Footer />
        </>
    );
};

export default page;
