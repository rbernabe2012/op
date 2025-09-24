import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Server, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-cyan-600/20" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Open Revolution
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto font-medium">
            Especialistas en <span className="font-bold text-blue-600">soluciones open source</span> para empresas.
            Transformamos tu infraestructura tecnológica con herramientas libres de alta calidad.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              to="/productos"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-200 flex items-center space-x-2 group shadow-lg"
            >
              <span>Explorar Soluciones</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/nosotros"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-200 bg-white/90 backdrop-blur-sm"
            >
              Ver Casos de Éxito
            </Link>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 shadow-md">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Center</h3>
            <p className="text-gray-600">Plataformas completas de call center con automatización avanzada</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 shadow-md">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Server className="w-6 h-6 text-cyan-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Infraestructura IT</h3>
            <p className="text-gray-600">Administración y configuración de equipos de red empresariales</p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 shadow-md">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Seguridad & Monitoreo</h3>
            <p className="text-gray-600">Soluciones de monitoreo y seguridad con tecnología open source</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
