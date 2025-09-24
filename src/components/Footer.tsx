import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Clock, Award } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Logo className="mb-4" showText={true} />
            <p className="text-gray-300 mb-4 max-w-md">
              Más de 20 años de experiencia transformando empresas con soluciones open source. 
              Especialistas en infraestructura tecnológica para el sector bancario, telecomunicaciones y servicios.
            </p>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2 text-blue-400">
                <Clock className="w-4 h-4" />
                <span className="text-sm">+20 años experiencia</span>
              </div>
              <div className="flex items-center space-x-2 text-green-400">
                <Award className="w-4 h-4" />
                <span className="text-sm">Calidad certificada</span>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Soluciones</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Network Solutions</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">IT Open Source</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Telefonía IP</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Managed Services</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-sm">info@open-revolution.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Horarios</h4>
              <p className="text-sm text-gray-400">Lun - Vie: 8:00 AM - 6:00 PM</p>
              <p className="text-sm text-gray-400">Sab: 9:00 AM - 2:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400">&copy; 2025 Open Revolution. Todos los derechos reservados.</p>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-400 transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Términos de Servicio</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Soporte Técnico</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
