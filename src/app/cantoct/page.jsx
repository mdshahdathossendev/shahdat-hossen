import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import React from 'react';

const page = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">

      <main className="pt-24">
        <Contact />
      </main>
     
    </div>
  );
};

export default page;
