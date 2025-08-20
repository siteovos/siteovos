import React from 'react';

const Hero = () => {
  return (
    <div>
      <section 
        id="hero-banner" 
        className="w-full py-4 relative"
      >
        <img
          src="https://i.ibb.co/bMycnL7F/agora-sim-banner.png"
          alt="Recanto do Agostinho - Banner Principal"
          className="w-full h-auto object-contain md:object-cover object-center"
          style={{ aspectRatio: '1920/700', minHeight: '300px' }}
          loading="eager"
          fetchPriority="high"
        />
        
        {/* Botão de contato mobile - posicionado no canto superior direito */}
        <div className="absolute top-4 right-4 md:hidden">
          <a 
            href="https://wa.me/84999153631?text=Olá! Quero fazer um pedido de ovos do Recanto do Agostinho!" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-primary text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors flex items-center space-x-2 shadow-lg text-sm font-medium"
          >
            <span>Contato</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Hero;