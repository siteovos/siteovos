import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="https://i.ibb.co/bjqtxXGx/logo-site.png" 
              alt="Recanto do Agostinho" 
              className="h-16 md:h-12 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('assinaturas')} className="text-gray-700 hover:text-primary transition-colors">Assinaturas</button>
            <button onClick={() => scrollToSection('compra-unica')} className="text-gray-700 hover:text-primary transition-colors">Comprar</button>
            <button onClick={() => scrollToSection('quem-somos')} className="text-gray-700 hover:text-primary transition-colors">Quem Somos</button>
            <a 
              href="https://wa.me/84999153631?text=Olá! Quero fazer um pedido de ovos do Recanto do Agostinho!" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors flex items-center space-x-2"
            >
              <Phone size={16} />
              <span>Contato</span>
            </a>
          </nav>

          {/* Mobile Contact Button and Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <a 
              href="https://wa.me/84999153631?text=Olá! Quero fazer um pedido de ovos do Recanto do Agostinho!" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-white px-3 py-2 rounded-full hover:bg-orange-600 transition-colors flex items-center space-x-1 text-sm"
            >
              <Phone size={14} />
              <span>Contato</span>
            </a>
            <button 
              className="text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-primary transition-colors text-left">Home</button>
              <button onClick={() => scrollToSection('assinaturas')} className="text-gray-700 hover:text-primary transition-colors text-left">Assinaturas</button>
              <button onClick={() => scrollToSection('compra-unica')} className="text-gray-700 hover:text-primary transition-colors text-left">Comprar</button>
              <button onClick={() => scrollToSection('quem-somos')} className="text-gray-700 hover:text-primary transition-colors text-left">Quem Somos</button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;