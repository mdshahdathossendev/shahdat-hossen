import Skills from '@/components/Skills';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import React from 'react';

const page = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <main className="pt-24">
        <Skills />
      </main>
    </div>
  );
};

export default page;
