import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Projects from '@/components/Projects';

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
           
            <main className="pt-5">
                <Projects showTitle={true} showViewAll={false} />
            </main>
            <Footer />
        </div>
    );
}
