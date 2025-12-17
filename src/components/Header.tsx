import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-md">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-700 rounded-lg flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AgroTransport</h1>
              <p className="text-xs text-green-600 font-medium">Soluții Logistice</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Acasă</Link>
            <Link to="/about" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Despre Noi</Link>
            <Link to="/services" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Servicii</Link>
            <Link to="/contact" className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 font-medium">
              Contactează-ne
            </Link>
          </div>

          <button
            className="md:hidden text-gray-700 hover:text-green-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
            <Link to="/" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium" onClick={() => setIsMenuOpen(false)}>Acasă</Link>
            <Link to="/about" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium" onClick={() => setIsMenuOpen(false)}>Despre Noi</Link>
            <Link to="/services" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium" onClick={() => setIsMenuOpen(false)}>Servicii</Link>
            <Link to="/contact" className="block px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg text-center font-medium" onClick={() => setIsMenuOpen(false)}>
              Contactează-ne
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

