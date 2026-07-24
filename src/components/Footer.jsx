export default function Footer() {
  return (
    <footer className="py-8 px-4 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white transition-colors duration-300">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-500 dark:text-gray-400">
          &copy; {new Date().getFullYear()} Shahdat Hossen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
