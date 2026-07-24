import About from '@/components/About';
import Footer from '@/components/Footer';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <main className="pt-24 pb-16">
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
