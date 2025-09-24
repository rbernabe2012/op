import React from 'react';
import { Phone, Network, Monitor, TrendingUp, Settings, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Contact Center',
      description: 'Plataforma completa de call center para automatizar ventas y soporte telefónico con campañas entrantes y salientes, integración CRM y llamadas robotizadas.',
      features: ['Campañas Automáticas', 'Integración CRM', 'Llamadas Robot', 'Reportes Avanzados']
    },
    {
      icon: <Network className="w-8 h-8" />,
      title: 'Network Solutions',
      description: 'Administración y configuración especializada de equipos Cisco, Cisco Firepower, Mikrotik y switches. Integradores expertos en infraestructura de red.',
      features: ['Cisco & Firepower', 'Mikrotik', 'Switches HP/Cisco', 'Infraestructura']
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: 'Soluciones IT Open Source',
      description: 'Zabbix para monitoreo avanzado, sistemas helpdesk (GLPI, OTOBO), analizadores de tráfico y más. Ahorre en costosas licencias comerciales.',
      features: ['Zabbix Monitoring', 'GLPI Helpdesk', 'Análisis Tráfico', 'Sin Licencias']
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Ventas y Marketing',
      description: 'Sistemas CRM personalizados, aplicaciones SMS masivas, chatbots inteligentes y agentes virtuales cognitivos para potenciar sus ventas.',
      features: ['CRM Personalizado', 'SMS Masivo', 'Chatbots IA', 'Agente Virtual']
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Managed IT Services',
      description: 'Soporte completo de su red con automatización de procesos mediante herramientas open source. Déjenos gestionar su infraestructura tecnológica.',
      features: ['Soporte 24/7', 'Automatización', 'Gestión Remota', 'Mantenimiento']
    },
    {
      icon: <PhoneCall className="w-8 h-8" />,
      title: 'Telefonía IP',
      description: 'Centrales IP escalables y económicas sin ataduras comerciales. Soluciones basadas en Asterisk, Issabel, FreePBX y equipos Grandstream.',
      features: ['Asterisk/FreePBX', 'Issabel', 'Grandstream', 'On-Premise']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones tecnológicas integrales basadas en herramientas open source 
            para optimizar la infraestructura y procesos de su empresa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/contacto"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors duration-200 inline-block"
          >
            Solicitar Consulta Personalizada
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
