import React from 'react';
import { Phone, Mail, MapPin, Instagram, Clock, CheckCircle } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: 'home' },
    { name: 'Assinaturas', href: 'assinaturas' },
    { name: 'Comprar sem assinatura', href: 'compra-unica' },
    { name: 'Quem Somos', href: 'quem-somos' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img 
                src="https://i.ibb.co/bjqtxXGx/logo-site.png" 
                alt="Recanto do Agostinho" 
                className="h-16 w-auto mb-4"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Ovos frescos entregues direto na sua casa com a qualidade e tradição que você confia.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/Recanto_do_Agostinho"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contato</h4>
            <div className="space-y-4">
              <a
                href="https://wa.me/84999153631"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-primary transition-colors"
              >
                <Phone size={20} />
                <span>(84) 99915-3631</span>
              </a>
              <a
                href="mailto:contato@recantodoagostinho.com"
                className="flex items-center space-x-3 text-gray-300 hover:text-primary transition-colors"
              >
                <Mail size={20} />
                <span>contato@recantodoagostinho.com</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Serrinha dos pintos RN<br />Sitio Lajes 330<br />Zona rural</span>
              </div>
            </div>
          </div>

          {/* Business Hours & Features */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Atendimento</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-300">
                <Clock size={20} />
                <div>
                  <p className="font-medium">Segunda a Sexta</p>
                  <p className="text-sm">07:00 - 18:00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Clock size={20} />
                <div>
                  <p className="font-medium">Sábado</p>
                  <p className="text-sm">07:00 - 14:00</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 space-y-2">
              <div className="flex items-center space-x-2 text-green-400 text-sm">
                <CheckCircle size={16} />
                <span>Entrega em 24h</span>
              </div>
              <div className="flex items-center space-x-2 text-green-400 text-sm">
                <CheckCircle size={16} />
                <span>Ovos 100% frescos</span>
              </div>
              <div className="flex items-center space-x-2 text-green-400 text-sm">
                <CheckCircle size={16} />
                <span>Qualidade garantida</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-gray-800 pt-12 mt-12">
          <div className="bg-primary bg-opacity-10 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Pronto para experimentar nossos ovos frescos?</h3>
            <p className="text-gray-300 mb-6">Entre em contato agora e faça seu primeiro pedido!</p>
            <a
              href="https://wa.me/84999153631?text=Olá! Quero fazer um pedido de ovos do Recanto do Agostinho!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors"
            >
              Fazer Pedido pelo WhatsApp
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 mt-12 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Recanto do Agostinho – Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Desenvolvido com ❤️ para levar qualidade à sua mesa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;