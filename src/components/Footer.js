// src/components/Footer.js

export default function Footer() {
    const currentYear = new Date().getFullYear(); // Saal apne aap update ho jayega
  
    return (
      <footer className="mt-auto w-full bg-gray-800 text-white">
        <div className="mx-auto max-w-5xl p-4 text-center text-gray-400">
          <p>&copy; {currentYear} Digital Groups. All Rights Reserved.</p>
          <p className="mt-1 text-sm">Made with ❤️ in India</p>
        </div>
      </footer>
    );
  }
  