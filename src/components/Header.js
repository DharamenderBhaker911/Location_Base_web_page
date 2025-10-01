import Link from 'next/link';
import ThemeToggleButton from './ThemeToggleButton';

export default function Header() {
  return (
    <header className="w-full bg-white shadow-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-800">
          Digital Groups
        </Link>
        <div>
          <ThemeToggleButton />
          {/* Aap yahan future mein aur links daal sakte hain */}
          <a href="#" className="text-gray-600 hover:text-blue-600">Home</a>
        </div>
      </nav>
    </header>
  );
}