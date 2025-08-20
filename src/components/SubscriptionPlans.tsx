import React from 'react';
import { Calendar, ShoppingCart, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const SubscriptionPlans = () => {
  const plans = [
    {
      name: 'Plano Mensal',
      frequency: '1 entrega/mês',
      quantity: '30 ovos',
      price: 'R$ 22,00',
      whatsappMessage: 'Olá! Gostaria de assinar o Plano Mensal de 30 ovos (R$22,00).',
      icon: Calendar,
      popular: false,
      benefits: ['Entrega mensal garantida', 'Ovos sempre frescos', 'Economia no frete']
    },
    {
      name: 'Plano Quinzenal',
      frequency: '2 entregas/mês',
      quantity: '60 ovos',
      price: 'R$ 44,00',
      whatsappMessage: 'Olá! Gostaria de assinar o Plano Quinzenal de 60 ovos (R$44,00).',
      icon: Clock,
      popular: true,
      benefits: ['2 entregas por mês', 'Maior economia', 'Sempre com estoque']
    },
    {
      name: 'Plano Semanal',
      frequency: '4 entregas/mês',
      quantity: '120 ovos',
      price: 'R$ 88,00',
      whatsappMessage: 'Olá! Gostaria de assinar o Plano Semanal de 120 ovos (R$88,00).',
      icon: ShoppingCart,
      popular: false,
      benefits: ['Entrega semanal', 'Máximo frescor', 'Melhor custo-benefício']
    }
  ];

  return (
    <section id="assinaturas" className="pt-4 pb-8 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Escolha seu Plano de Assinatura
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Receba ovos fresquinhos toda semana, quinzenalmente ou mensalmente. 
            Cancele ou altere seu plano a qualquer momento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  plan.popular ? 'ring-4 ring-primary ring-opacity-50 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                      MAIS POPULAR
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                      plan.popular ? 'bg-primary text-white' : 'bg-secondary text-primary'
                    }`}>
                      <IconComponent size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                    <p className="text-gray-600">{plan.frequency}</p>
                  </div>

                  <div className="text-center mb-6">
                    <img
                      src="https://i.ibb.co/fYSY2FML/30-ovos.png"
                      alt="Ovos frescos"
                      className="w-32 h-32 object-cover rounded-lg mx-auto mb-4 shadow-md"
                    />
                    <p className="text-lg text-gray-700 mb-2">{plan.quantity}</p>
                    <div className="text-3xl font-bold text-primary mb-4">{plan.price}</div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-gray-700">
                        <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/84999153631?text=${encodeURIComponent(plan.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-center py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                      plan.popular
                        ? 'bg-primary text-white hover:bg-orange-600 shadow-lg'
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}
                  >
                    ASSINE AGORA
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Dúvidas sobre os planos de assinatura?</p>
          <a
            href="https://wa.me/84999153631?text=Olá! Gostaria de saber mais sobre os planos de assinatura."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-primary hover:text-orange-600 font-medium transition-colors"
          >
            <span>Fale conosco no WhatsApp</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SubscriptionPlans;