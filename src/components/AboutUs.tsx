import React from 'react';
import { Heart, Truck, Users, Award } from 'lucide-react';

const AboutUs = () => {
  const features = [
    {
      icon: Heart,
      title: 'Tradição Familiar',
      description: 'Uma empresa familiar com décadas de experiência na criação de galinhas e produção de ovos de alta qualidade.'
    },
    {
      icon: Truck,
      title: 'Entrega Rápida',
      description: 'Entregamos seus ovos frescos em até 24 horas, garantindo máximo frescor e qualidade.'
    },
    {
      icon: Users,
      title: 'Atendimento Personalizado',
      description: 'Nossa equipe está sempre disponível para atender suas necessidades e esclarecer dúvidas.'
    },
    {
      icon: Award,
      title: 'Qualidade Premium',
      description: 'Ovos de galinhas criadas livres, alimentadas com ração balanceada e cuidados especiais.'
    }
  ];

  return (
    <section id="quem-somos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Quem Somos
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              No <span className="font-semibold text-primary">Recanto do Agostinho</span> unimos tradição e qualidade 
              para levar até você ovos fresquinhos, direto do produtor para sua mesa. 
              Nosso compromisso é entregar saúde, sabor e confiança em cada cartela.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <IconComponent size={28} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-6">Nossa História</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  Fundado com o sonho de levar ovos frescos e de qualidade para as famílias brasileiras, 
                  o Recanto do Agostinho começou como um pequeno sítio familiar.
                </p>
                <p>
                  Hoje, somos referência em qualidade e frescor, mantendo sempre os valores familiares 
                  que nos trouxeram até aqui: honestidade, qualidade e cuidado com cada cliente.
                </p>
                <p>
                  Nossos ovos são produzidos com carinho e atenção aos detalhes, garantindo que chegem 
                  à sua mesa com todo o sabor e nutrição que sua família merece.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://i.ibb.co/yrNfQ72/imagem-nossa-historia.png"
                alt="Nossa história"
                className="rounded-xl shadow-lg w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-primary bg-opacity-20 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;