import React from 'react';
import { ExternalLink, Star, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Products: React.FC = () => {
  const products = [
    {
      name: 'Contact Center Suite',
      description: 'Plataforma completa de call center con automatización de campañas, integración CRM y capacidades de llamadas robotizadas para ventas y soporte.',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Campañas Automáticas', 'CRM Integrado', 'Llamadas Robot', 'Reportes en Tiempo Real'],
      technologies: ['Asterisk', 'FreePBX', 'MySQL', 'PHP'],
      rating: 4.8,
      downloads: '2K+',
      link: '#'
    },
    {
      name: 'Network Management Pro',
      description: 'Suite completa para administración de equipos Cisco, Firepower, Mikrotik y switches con configuración automatizada y monitoreo.',
      image: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Config Cisco', 'Firepower Security', 'Mikrotik Admin', 'Switch Management'],
      technologies: ['SNMP', 'SSH', 'Telnet', 'API REST'],
      rating: 4.9,
      downloads: '1.5K+',
      link: '#'
    },
    {
      name: 'Zabbix Monitoring Suite',
      description: 'Solución completa de monitoreo con Zabbix, integración con Telegram, WhatsApp, SMS y dashboards personalizados para infraestructura IT.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Monitoreo 24/7', 'Alertas Móviles', 'Dashboards', 'API Integration'],
      technologies: ['Zabbix', 'PostgreSQL', 'Grafana', 'Python'],
      rating: 4.7,
      downloads: '3K+',
      link: '#'
    },
    {
      name: 'GLPI Helpdesk Enterprise',
      description: 'Sistema completo de gestión de tickets y casos con GLPI y OTOBO, ideal para departamentos de IT y soporte técnico empresarial.',
      image: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Gestión Tickets', 'Inventario TI', 'SLA Management', 'Reportes'],
      technologies: ['GLPI', 'OTOBO', 'Apache', 'MariaDB'],
      rating: 4.6,
      downloads: '2.5K+',
      link: '#'
    },
    {
      name: 'CRM & Marketing Suite',
      description: 'Plataforma integrada de CRM con capacidades de SMS masivo, chatbots inteligentes y agentes virtuales para potenciar ventas.',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['CRM Completo', 'SMS Masivo', 'Chatbots', 'IA Cognitiva'],
      technologies: ['SuiteCRM', 'Node.js', 'API WhatsApp', 'Python AI'],
      rating: 4.8,
      downloads: '1.8K+',
      link: '#'
    },
    {
      name: 'Asterisk IP-PBX Complete',
      description: 'Central telefónica IP completa basada en Asterisk/FreePBX con integración Grandstream y capacidades empresariales avanzadas.',
      image: 'https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Central IP', 'IVR Avanzado', 'Grabaciones', 'Reportes CDR'],
      technologies: ['Asterisk', 'FreePBX', 'Issabel', 'Grandstream'],
      rating: 4.9,
      downloads: '4K+',
      link: '#'
    },
    {
      name: 'Bots de Atención con IA',
      description: 'Ofrece soporte instantáneo, califica leads y optimiza la experiencia de tus clientes 24/7 con chatbots inteligentes diseñados a la medida de tu negocio.',
      image: 'https://plus.unsplash.com/premium_photo-1675793714917-dd0f7efc0165?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Soporte 24/7', 'Calificación de Leads', 'Diseño a Medida', 'IA Conversacional'],
      technologies: ['Dialogflow', 'Rasa', 'Python', 'Node.js'],
      rating: 4.9,
      downloads: '1.2K+',
      link: '#'
    },
    {
      name: 'Plataforma SaaS Multiagente',
      description: 'Gestiona todas tus conversaciones de WhatsApp, Instagram y Facebook Messenger desde una única bandeja de entrada colaborativa para tu equipo.',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Bandeja Unificada', 'Colaboración Equipo', 'WhatsApp & Instagram', 'Facebook Messenger'],
      technologies: ['React', 'Node.js', 'WebSocket', 'Meta API'],
      rating: 4.7,
      downloads: '900+',
      link: '#'
    },
    {
      name: 'Agentes de Voz con IA',
      description: 'Automatiza llamadas, gestiona campañas y ofrece una experiencia de voz humana y natural a escala. Transforma tu contact center y tus operaciones de marketing.',
      image: 'https://images.unsplash.com/photo-1583484963886-cfe2bff2945f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: ['Llamadas Automatizadas', 'Voz Natural', 'Gestión Campañas', 'Análisis Sentimiento'],
      technologies: ['Google Speech-to-Text', 'Amazon Polly', 'Twilio', 'Python'],
      rating: 4.8,
      downloads: '500+',
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestros <span className="text-blue-600">Productos</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre nuestra suite de soluciones open source especializadas, 
              diseñadas para transformar la infraestructura tecnológica de tu empresa
            </p>
          </div>
        </div>
      </div>

      {/* Products Grid - Updated to lg:grid-cols-3 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
              </div>

              {/* Product Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">{product.downloads}</span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed flex-grow">
                  {product.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Características principales:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Tecnologías:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-auto">
                  <Link
                    to="/contacto"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200 text-center"
                  >
                    Ver Demo
                  </Link>
                  <Link
                    to="/contacto"
                    className="flex items-center justify-center w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4 text-gray-600" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas implementación personalizada?
            </h2>
            <p className="text-gray-600 mb-6">
              Nuestro equipo especializado puede implementar y personalizar estas soluciones 
              específicamente para las necesidades tecnológicas de tu empresa.
            </p>
            <Link
              to="/contacto"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 inline-block"
            >
              Solicitar Implementación
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
