import React from 'react';
import { Package, ShoppingBag } from 'lucide-react';

const SinglePurchase = () => {
  const products = [
    {
      name: 'Cartela com 15 ovos',
      price: 'R$ 11,00',
      image: 'https://i.ibb.co/7tZYYwCW/15-ovos.png',
      whatsappMessage: 'Olá! Gostaria de comprar 1 cartela com 15 ovos (R$11,00).',
      icon: Package
    },
    {
      name: 'Cartela com 30 ovos',
      price: 'R$ 22,00',
      image: 'https://i.ibb.co/fYSY2FML/30-ovos.png',
      whatsappMessage: 'Olá! Gostaria de comprar 1 cartela com 30 ovos (R$22,00).',
      icon: ShoppingBag
    }
  ];

  return (
    <section id="compra-unica" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Prefere comprar sem assinatura?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Faça sua compra única e receba ovos frescos na sua casa sem compromisso de assinatura.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent size={28} />
                  </div>
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-48 h-48 object-cover rounded-lg mx-auto mb-6 shadow-md"
                  />
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <div className="text-3xl font-bold text-primary mb-6">{product.price}</div>
                  
                  <div className="space-y-2 mb-8 text-gray-600">
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Ovos frescos do dia</span>
                    </p>
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Entrega rápida</span>
                    </p>
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Qualidade garantida</span>
                    </p>
                  </div>
                  
                  <a
                    href={`https://wa.me/84999153631?text=${encodeURIComponent(product.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-primary text-white py-4 rounded-full font-semibold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    COMPRAR AGORA
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12 bg-secondary rounded-2xl p-8 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">💡 Dica Especial</h3>
          <p className="text-gray-700 mb-4">
            Comprando regularmente? Considere nossos planos de assinatura e economize ainda mais!
          </p>
          <button
            onClick={() => document.getElementById('assinaturas')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors"
          >
            Ver Planos de Assinatura
          </button>
        </div>
      </div>
    </section>
  );
};

export default SinglePurchase;