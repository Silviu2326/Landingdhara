import React, { useState } from 'react';
import { 
  Search, 
  Calendar, 
  MessageCircle, 
  Heart, 
  FileText, 
  Book, 
  Star, 
  CreditCard, 
  Bell, 
  User, 
  Settings, 
  HelpCircle,
  Shield,
  ChevronRight,
  Download,
  Play,
  CheckCircle,
  Users,
  Clock,
  Award,
  Smartphone,
  Laptop,
  Tablet,
  ChevronDown,
  ChevronUp,
  Quote,
  MapPin,
  Phone,
  Mail,
  Menu,
  X
} from 'lucide-react';
import logoImage from './WhatsApp_Image_2025-08-15_at_13.59.22__1_-removebg-preview.png';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Search,
      title: "Explorar Terapeutas",
      description: "Encuentra profesionales según especialidad, ubicación o disponibilidad",
      details: "Filtros avanzados por especialidad, experiencia, idiomas, modalidad de terapia y disponibilidad horaria."
    },
    {
      icon: Calendar,
      title: "Mis Citas",
      description: "Agenda personal con opción de reprogramar o cancelar",
      details: "Gestión completa de citas con recordatorios automáticos y sincronización con tu calendario personal."
    },
    {
      icon: MessageCircle,
      title: "Chat Seguro",
      description: "Mensajería directa y privada con tu terapeuta",
      details: "Comunicación encriptada end-to-end con historial de conversaciones y compartir archivos seguros."
    },
    {
      icon: Heart,
      title: "Favoritos",
      description: "Guarda terapeutas para un acceso rápido",
      details: "Lista personalizada de terapeutas preferidos con notificaciones de disponibilidad."
    },
    {
      icon: FileText,
      title: "Documentos",
      description: "Archivos y materiales compartidos por el terapeuta",
      details: "Biblioteca personal de recursos terapéuticos, ejercicios y materiales de apoyo organizados por sesión."
    },
    {
      icon: Book,
      title: "Diccionario",
      description: "Glosario de términos de terapia y bienestar",
      details: "Base de conocimiento completa con definiciones, técnicas terapéuticas y recursos educativos."
    }
  ];

  const additionalFeatures = [
    { icon: Star, title: "Reseñas", description: "Opiniones verificadas de otros clientes", color: "#D58E6E" },
    { icon: CreditCard, title: "Historial de Pagos", description: "Registro detallado de transacciones", color: "#C9A2A6" },
    { icon: Bell, title: "Notificaciones", description: "Avisos importantes y recordatorios", color: "#8CA48F" },
    { icon: User, title: "Mi Perfil", description: "Información personal y contacto", color: "#A2B2C2" },
    { icon: Settings, title: "Configuración", description: "Preferencias y ajustes de cuenta", color: "#D58E6E" },
    { icon: HelpCircle, title: "Centro de Ayuda", description: "Soporte técnico y FAQ", color: "#C9A2A6" },
    { icon: Shield, title: "Privacidad", description: "Gestión de permisos y datos", color: "#8CA48F" }
  ];

  const stats = [
    { number: "10,000+", label: "Usuarios Activos", icon: Users },
    { number: "500+", label: "Terapeutas Certificados", icon: Award },
    { number: "50,000+", label: "Sesiones Completadas", icon: CheckCircle },
    { number: "24/7", label: "Soporte Disponible", icon: Clock }
  ];

  const testimonials = [
    {
      name: "María González",
      role: "Paciente desde 2023",
      content: "Dhara cambió mi vida. Encontré a la terapeuta perfecta en minutos y la plataforma hace que todo sea muy fácil de gestionar.",
      rating: 5,
      avatar: "MG"
    },
    {
      name: "Dr. Carlos Ruiz",
      role: "Psicólogo Clínico",
      content: "Como terapeuta, Dhara me permite enfocarme en lo que más importa: ayudar a mis pacientes. La plataforma es intuitiva y segura.",
      rating: 5,
      avatar: "CR"
    },
    {
      name: "Ana Martínez",
      role: "Paciente desde 2022",
      content: "La función de chat seguro me da mucha tranquilidad. Puedo comunicarme con mi terapeuta cuando lo necesito.",
      rating: 5,
      avatar: "AM"
    }
  ];

  const faqs = [
    {
      question: "¿Cómo funciona Dhara?",
      answer: "Dhara es una plataforma que conecta pacientes con terapeutas certificados. Puedes buscar profesionales, agendar citas, comunicarte de forma segura y gestionar tu proceso terapéutico desde una sola aplicación."
    },
    {
      question: "¿Todos los terapeutas están certificados?",
      answer: "Sí, todos nuestros terapeutas pasan por un riguroso proceso de verificación que incluye validación de credenciales, experiencia profesional y referencias. Solo trabajamos con profesionales licenciados."
    },
    {
      question: "¿Es segura la comunicación en la plataforma?",
      answer: "Absolutamente. Utilizamos encriptación end-to-end para todas las comunicaciones, cumplimos con HIPAA y otras regulaciones de privacidad médica. Tus datos están completamente protegidos."
    },
    {
      question: "¿Puedo cambiar de terapeuta si no me siento cómodo?",
      answer: "Por supuesto. Entendemos que la conexión terapéutica es fundamental. Puedes cambiar de terapeuta en cualquier momento sin penalizaciones y te ayudamos a encontrar el profesional adecuado."
    },
    {
      question: "¿Qué métodos de pago aceptan?",
      answer: "Aceptamos tarjetas de crédito, débito, PayPal y transferencias bancarias. También trabajamos con muchos seguros de salud mental. Consulta la cobertura con tu proveedor."
    },
    {
      question: "¿Ofrecen terapia en diferentes idiomas?",
      answer: "Sí, tenemos terapeutas que hablan español, inglés, francés, portugués y otros idiomas. Puedes filtrar por idioma al buscar profesionales."
    }
  ];

  const platforms = [
    { name: "iOS", icon: Smartphone, available: true },
    { name: "Android", icon: Smartphone, available: true },
    { name: "Web", icon: Laptop, available: true },
    { name: "Tablet", icon: Tablet, available: true }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F3EEE9', color: '#2D3A4A' }}>
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-sm" style={{ backgroundColor: 'rgba(243, 238, 233, 0.95)' }}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img 
                src={logoImage} 
                alt="Dhara Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="text-2xl font-bold">Dhara</span>
            </div>
            
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#features" className="text-sm font-medium hover:opacity-70 transition-opacity">
                Funcionalidades
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:opacity-70 transition-opacity">
                Testimonios
              </a>
              <a href="#pricing" className="text-sm font-medium hover:opacity-70 transition-opacity">
                Precios
              </a>
              <a href="#faq" className="text-sm font-medium hover:opacity-70 transition-opacity">
                FAQ
              </a>
              <a href="#contact" className="text-sm font-medium hover:opacity-70 transition-opacity">
                Contacto
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="hidden sm:block px-6 py-2 rounded-full text-sm font-medium transition-all hover:opacity-70"
                      style={{ color: '#8CA48F' }}>
                Iniciar Sesión
              </button>
              <button className="px-6 py-2 rounded-full text-white text-sm font-medium transition-all hover:opacity-90 hover:shadow-lg"
                      style={{ backgroundColor: '#8CA48F' }}>
                Descargar App
              </button>
              
              <button 
                className="lg:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t" style={{ borderColor: 'rgba(45, 58, 74, 0.1)' }}>
              <div className="flex flex-col space-y-4 pt-4">
                <a href="#features" className="text-sm font-medium hover:opacity-70 transition-opacity">
                  Funcionalidades
                </a>
                <a href="#testimonials" className="text-sm font-medium hover:opacity-70 transition-opacity">
                  Testimonios
                </a>
                <a href="#pricing" className="text-sm font-medium hover:opacity-70 transition-opacity">
                  Precios
                </a>
                <a href="#faq" className="text-sm font-medium hover:opacity-70 transition-opacity">
                  FAQ
                </a>
                <a href="#contact" className="text-sm font-medium hover:opacity-70 transition-opacity">
                  Contacto
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8"
                 style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)', color: '#8CA48F' }}>
              <CheckCircle size={16} className="mr-2" />
              Más de 10,000 usuarios confían en nosotros
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-8">
              Tu bienestar mental
              <span className="block mt-2" style={{ color: '#8CA48F' }}>
                en buenas manos
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl mb-10 opacity-80 leading-relaxed">
              Conecta con terapeutas certificados, gestiona tus citas y lleva un seguimiento 
              completo de tu proceso terapéutico desde una sola plataforma segura.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
              <button className="flex items-center px-8 py-4 rounded-full text-white font-medium transition-all hover:opacity-90 hover:shadow-xl hover:scale-105"
                      style={{ backgroundColor: '#8CA48F' }}>
                <Download size={20} className="mr-2" />
                Comenzar Gratis
              </button>
              
              <button className="flex items-center px-8 py-4 rounded-full font-medium transition-all hover:opacity-70"
                      style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)', color: '#8CA48F' }}>
                <Play size={20} className="mr-2" />
                Ver Demo (2 min)
              </button>
            </div>

            <div className="flex items-center space-x-8 text-sm opacity-60">
              <div className="flex items-center">
                <CheckCircle size={16} className="mr-2" style={{ color: '#8CA48F' }} />
                Sin compromisos
              </div>
              <div className="flex items-center">
                <CheckCircle size={16} className="mr-2" style={{ color: '#8CA48F' }} />
                Datos protegidos
              </div>
              <div className="flex items-center">
                <CheckCircle size={16} className="mr-2" style={{ color: '#8CA48F' }} />
                Soporte 24/7
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl shadow-2xl overflow-hidden"
                 style={{ backgroundColor: 'rgba(162, 178, 194, 0.1)' }}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: '#8CA48F' }}>
                    <MessageCircle size={40} className="text-white" />
                  </div>
                  <p className="text-lg opacity-60">Vista previa de la aplicación</p>
                  <p className="text-sm opacity-40 mt-2">Interfaz intuitiva y segura</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                 style={{ backgroundColor: '#D58E6E' }}>
              <Heart size={24} className="text-white" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl flex items-center justify-center shadow-lg"
                 style={{ backgroundColor: '#C9A2A6' }}>
              <Calendar size={20} className="text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20" style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                     style={{ backgroundColor: index % 2 === 0 ? '#8CA48F' : '#D58E6E' }}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <div className="text-3xl font-bold mb-2" style={{ color: '#2D3A4A' }}>
                  {stat.number}
                </div>
                <div className="text-sm opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Todo lo que necesitas para tu 
              <span style={{ color: '#8CA48F' }}> bienestar mental</span>
            </h2>
            <p className="text-xl opacity-70 max-w-3xl mx-auto leading-relaxed">
              Dhara incluye todas las herramientas necesarias para una experiencia 
              de terapia completa, segura y profesional
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {features.map((feature, index) => (
              <div key={index} 
                   className="group p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
                   style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                       style={{ backgroundColor: '#8CA48F' }}>
                    <feature.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="opacity-70 mb-4 leading-relaxed">{feature.description}</p>
                    <p className="text-sm opacity-60 leading-relaxed">{feature.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} 
                   className="p-6 rounded-2xl transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
                   style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
                <feature.icon size={24} className="mb-4" style={{ color: feature.color }} />
                <h4 className="font-semibold mb-2">{feature.title}</h4>
                <p className="text-sm opacity-60 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Cómo funciona 
              <span style={{ color: '#8CA48F' }}>Dhara</span>
            </h2>
            <p className="text-xl opacity-70 max-w-2xl mx-auto">
              Comenzar tu journey de bienestar mental es más fácil de lo que piensas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                   style={{ backgroundColor: '#8CA48F' }}>
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Explora y Elige</h3>
              <p className="opacity-70 leading-relaxed">
                Busca entre cientos de terapeutas certificados usando nuestros filtros avanzados. 
                Lee reseñas y encuentra el profesional perfecto para ti.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                   style={{ backgroundColor: '#D58E6E' }}>
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Agenda tu Cita</h3>
              <p className="opacity-70 leading-relaxed">
                Reserva tu primera sesión en minutos. Elige el horario que mejor se adapte 
                a tu rutina y recibe confirmación inmediata.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                   style={{ backgroundColor: '#C9A2A6' }}>
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Comienza tu Terapia</h3>
              <p className="opacity-70 leading-relaxed">
                Conecta con tu terapeuta a través de nuestra plataforma segura. 
                Gestiona todo tu proceso desde una sola aplicación.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Lo que dicen nuestros 
              <span style={{ color: '#8CA48F' }}>usuarios</span>
            </h2>
            <p className="text-xl opacity-70 max-w-2xl mx-auto">
              Miles de personas han transformado su bienestar mental con Dhara
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} 
                   className="p-8 rounded-3xl transition-all duration-300 hover:shadow-lg"
                   style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-current" style={{ color: '#D58E6E' }} />
                  ))}
                </div>
                
                <Quote size={24} className="mb-4 opacity-30" />
                
                <p className="mb-6 leading-relaxed opacity-80">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold mr-4"
                       style={{ backgroundColor: '#A2B2C2' }}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm opacity-60">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Planes que se adaptan a 
              <span style={{ color: '#8CA48F' }}>tus necesidades</span>
            </h2>
            <p className="text-xl opacity-70 max-w-2xl mx-auto">
              Elige el plan perfecto para tu journey de bienestar mental
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="p-8 rounded-3xl transition-all duration-300 hover:shadow-lg"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
              <h3 className="text-2xl font-bold mb-2">Básico</h3>
              <p className="opacity-70 mb-6">Perfecto para comenzar</p>
              <div className="text-4xl font-bold mb-6">
                Gratis
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Explorar terapeutas</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">1 cita por mes</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Chat básico</span>
                </li>
              </ul>
              <button className="w-full py-3 rounded-full font-medium transition-all hover:opacity-70"
                      style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)', color: '#8CA48F' }}>
                Comenzar Gratis
              </button>
            </div>

            {/* Premium Plan */}
            <div className="p-8 rounded-3xl transition-all duration-300 hover:shadow-lg relative"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.6)' }}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full text-white text-sm font-medium"
                   style={{ backgroundColor: '#8CA48F' }}>
                Más Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <p className="opacity-70 mb-6">Para uso regular</p>
              <div className="text-4xl font-bold mb-6">
                $29<span className="text-lg opacity-60">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Citas ilimitadas</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Chat avanzado</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Documentos compartidos</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Soporte prioritario</span>
                </li>
              </ul>
              <button className="w-full py-3 rounded-full text-white font-medium transition-all hover:opacity-90"
                      style={{ backgroundColor: '#8CA48F' }}>
                Elegir Premium
              </button>
            </div>

            {/* Professional Plan */}
            <div className="p-8 rounded-3xl transition-all duration-300 hover:shadow-lg"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
              <h3 className="text-2xl font-bold mb-2">Profesional</h3>
              <p className="opacity-70 mb-6">Para terapeutas</p>
              <div className="text-4xl font-bold mb-6">
                $99<span className="text-lg opacity-60">/mes</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Panel de terapeuta</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Gestión de pacientes</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Facturación automática</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle size={16} className="mr-3" style={{ color: '#8CA48F' }} />
                  <span className="text-sm">Analytics avanzados</span>
                </li>
              </ul>
              <button className="w-full py-3 rounded-full font-medium transition-all hover:opacity-70"
                      style={{ backgroundColor: 'rgba(213, 142, 110, 0.1)', color: '#D58E6E' }}>
                Soy Terapeuta
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Disponible en todas las 
            <span style={{ color: '#8CA48F' }}>plataformas</span>
          </h2>
          <p className="text-xl opacity-70 mb-12 max-w-2xl mx-auto">
            Accede a Dhara desde cualquier dispositivo, en cualquier momento
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {platforms.map((platform, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                     style={{ backgroundColor: platform.available ? '#8CA48F' : '#A2B2C2' }}>
                  <platform.icon size={24} className="text-white" />
                </div>
                <h3 className="font-semibold mb-2">{platform.name}</h3>
                <span className={`text-sm px-3 py-1 rounded-full ${
                  platform.available 
                    ? 'text-white' 
                    : 'opacity-60'
                }`}
                style={{ 
                  backgroundColor: platform.available ? '#8CA48F' : 'rgba(162, 178, 194, 0.2)' 
                }}>
                  {platform.available ? 'Disponible' : 'Próximamente'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Preguntas 
              <span style={{ color: '#8CA48F' }}>frecuentes</span>
            </h2>
            <p className="text-xl opacity-70">
              Resolvemos las dudas más comunes sobre Dhara
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} 
                   className="rounded-2xl overflow-hidden transition-all duration-300"
                   style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
                <button
                  className="w-full p-6 text-left flex items-center justify-between hover:opacity-80 transition-opacity"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold pr-4">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp size={20} style={{ color: '#8CA48F' }} />
                  ) : (
                    <ChevronDown size={20} style={{ color: '#8CA48F' }} />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="opacity-70 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Tu bienestar mental no puede 
            <span style={{ color: '#8CA48F' }}> esperar más</span>
          </h2>
          
          <p className="text-xl opacity-70 mb-12 max-w-3xl mx-auto leading-relaxed">
            Únete a más de 10,000 personas que han encontrado el apoyo profesional 
            que necesitan con Dhara. Comienza tu journey hoy mismo.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button className="flex items-center px-10 py-4 rounded-full text-white font-medium text-lg transition-all hover:opacity-90 hover:shadow-xl hover:scale-105"
                    style={{ backgroundColor: '#8CA48F' }}>
              <Download size={20} className="mr-2" />
              Descargar Gratis
            </button>
            <button className="flex items-center px-10 py-4 rounded-full font-medium text-lg transition-all hover:opacity-70"
                    style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)', color: '#8CA48F' }}>
              Hablar con Ventas
              <ChevronRight size={20} className="ml-2" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-60">
            <div className="flex items-center">
              <CheckCircle size={16} className="mr-2" style={{ color: '#8CA48F' }} />
              Descarga gratuita
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="mr-2" style={{ color: '#8CA48F' }} />
              Sin compromisos
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="mr-2" style={{ color: '#8CA48F' }} />
              Cancela cuando quieras
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20" style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              ¿Necesitas ayuda? 
              <span style={{ color: '#8CA48F' }}>Estamos aquí</span>
            </h2>
            <p className="text-xl opacity-70 max-w-2xl mx-auto">
              Nuestro equipo está disponible 24/7 para resolver cualquier duda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-8 rounded-2xl"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                   style={{ backgroundColor: '#8CA48F' }}>
                <Mail size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="opacity-70 mb-4">Respuesta en menos de 2 horas</p>
              <a href="mailto:hola@dhara.app" className="font-medium" style={{ color: '#8CA48F' }}>
                hola@dhara.app
              </a>
            </div>

            <div className="text-center p-8 rounded-2xl"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                   style={{ backgroundColor: '#D58E6E' }}>
                <Phone size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2">Teléfono</h3>
              <p className="opacity-70 mb-4">Lunes a Viernes 9AM - 6PM</p>
              <a href="tel:+1234567890" className="font-medium" style={{ color: '#D58E6E' }}>
                +1 (234) 567-890
              </a>
            </div>

            <div className="text-center p-8 rounded-2xl"
                 style={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                   style={{ backgroundColor: '#C9A2A6' }}>
                <MessageCircle size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-2">Chat en Vivo</h3>
              <p className="opacity-70 mb-4">Disponible 24/7</p>
              <button className="font-medium" style={{ color: '#C9A2A6' }}>
                Iniciar Chat
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t" style={{ borderColor: 'rgba(45, 58, 74, 0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl"
                     style={{ backgroundColor: '#8CA48F' }}>
                  D
                </div>
                <span className="text-2xl font-bold">Dhara</span>
              </div>
              <p className="opacity-70 text-sm leading-relaxed mb-6 max-w-md">
                Dhara es la plataforma líder que conecta personas con terapeutas certificados 
                para un bienestar mental óptimo. Tu salud mental es nuestra prioridad.
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:opacity-70"
                     style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)' }}>
                  <span className="text-sm font-bold" style={{ color: '#8CA48F' }}>f</span>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:opacity-70"
                     style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)' }}>
                  <span className="text-sm font-bold" style={{ color: '#8CA48F' }}>t</span>
                </div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:opacity-70"
                     style={{ backgroundColor: 'rgba(140, 164, 143, 0.1)' }}>
                  <span className="text-sm font-bold" style={{ color: '#8CA48F' }}>in</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Producto</h3>
              <ul className="space-y-3 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Funcionalidades</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Precios</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Terapeutas</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Seguridad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">API</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Soporte</h3>
              <ul className="space-y-3 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Contacto</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Estado del Sistema</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Comunidad</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-3 text-sm opacity-70">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Términos</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Cookies</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">HIPAA</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Licencias</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between text-sm opacity-60"
               style={{ borderColor: 'rgba(45, 58, 74, 0.1)' }}>
            <p>&copy; 2024 Dhara. Todos los derechos reservados.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span>Hecho con ❤️ para tu bienestar</span>
              <div className="flex items-center space-x-2">
                <MapPin size={14} />
                <span>México</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;