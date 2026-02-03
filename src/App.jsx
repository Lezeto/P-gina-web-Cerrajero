import { useState } from 'react'
import './App.css'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const services = [
    {
      id: 1,
      icon: '🔐',
      title: 'Apertura de Puertas',
      description: 'Apertura rápida y segura de puertas sin daños'
    },
    {
      id: 2,
      icon: '🔑',
      title: 'Duplicado de Llaves',
      description: 'Duplicamos cualquier tipo de llave en minutos'
    },
    {
      id: 3,
      icon: '🛡️',
      title: 'Cambio de Cerraduras',
      description: 'Instalación y cambio de sistemas de seguridad'
    },
    {
      id: 4,
      icon: '🚪',
      title: 'Cerraduras de Seguridad',
      description: 'Sistemas avanzados para máxima protección'
    },
    {
      id: 5,
      icon: '🔧',
      title: 'Reparaciones',
      description: 'Reparación de cerraduras dañadas o atoradas'
    },
    {
      id: 6,
      icon: '⏰',
      title: 'Servicio 24/7',
      description: 'Disponible las 24 horas, todos los días'
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Juan García',
      text: 'Excelente servicio, muy profesional y rápido. Recomendado 100%',
      rating: 5
    },
    {
      id: 2,
      name: 'María López',
      text: 'Me sacó de un apuro a las 2 de la mañana. Muy confiable.',
      rating: 5
    },
    {
      id: 3,
      name: 'Carlos Rodríguez',
      text: 'Precios justos y trabajo garantizado. Volveré a utilizar.',
      rating: 5
    }
  ]

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="logo">
              <span className="logo-icon">🔐</span>
              <span>CerrajeríaPro</span>
            </div>
            
            <button 
              className={`menu-toggle ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#ventajas">Ventajas</a></li>
              <li><a href="#testimonios">Testimonios</a></li>
              <li><a href="#contacto" className="btn-contact">Contactar</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Tu cerrajero de confianza</h1>
            <p>Servicios profesionales 24/7 • Rápido • Seguro • Confiable</p>
            <button className="btn-primary">Solicitar Servicio</button>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="servicios">
        <div className="container">
          <h2>Nuestros Servicios</h2>
          <p className="section-subtitle">Ofrecemos soluciones completas para todas tus necesidades</p>
          
          <div className="servicios-grid">
            {services.map(service => (
              <div key={service.id} className="servicio-card">
                <div className="servicio-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ventajas */}
      <section id="ventajas" className="ventajas">
        <div className="container">
          <h2>¿Por qué elegirnos?</h2>
          
          <div className="ventajas-grid">
            <div className="ventaja-item">
              <div className="ventaja-number">01</div>
              <h3>Personal Certificado</h3>
              <p>Profesionales capacitados y con experiencia en el rubro</p>
            </div>

            <div className="ventaja-item">
              <div className="ventaja-number">02</div>
              <h3>Respuesta Rápida</h3>
              <p>Llegamos en menos de 30 minutos en la mayoría de casos</p>
            </div>

            <div className="ventaja-item">
              <div className="ventaja-number">03</div>
              <h3>Precios Competitivos</h3>
              <p>Las mejores tarifas del mercado sin comprometer calidad</p>
            </div>

            <div className="ventaja-item">
              <div className="ventaja-number">04</div>
              <h3>Trabajo Garantizado</h3>
              <p>Garantizamos nuestro trabajo con total responsabilidad</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonio */}
      <section id="testimonios" className="testimonios">
        <div className="container">
          <h2>Lo que dicen nuestros clientes</h2>
          
          <div className="testimonios-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonio-card">
                <div className="stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonio-text">"{testimonial.text}"</p>
                <p className="testimonio-author">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>¿Necesitas ayuda ahora?</h2>
          <p>Llamamos en menos de 5 minutos. Disponible 24/7</p>
          <a href="tel:+56912345678" className="btn-primary btn-large">📞 +56 9 1234 5678</a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h4>Contacto</h4>
              <p>📞 +56 9 1234 5678</p>
              <p>📧 info@cerrajeríapro.cl</p>
              <p>📍 Santiago, Chile</p>
            </div>

            <div className="footer-section">
              <h4>Horarios</h4>
              <p>Lunes - Viernes: 08:00 - 22:00</p>
              <p>Sábado: 09:00 - 20:00</p>
              <p>Domingo: 10:00 - 18:00</p>
              <p><strong>Emergencias: 24/7</strong></p>
            </div>

            <div className="footer-section">
              <h4>Servicios</h4>
              <ul>
                <li><a href="#servicios">Apertura de puertas</a></li>
                <li><a href="#servicios">Duplicado de llaves</a></li>
                <li><a href="#servicios">Cambio de cerraduras</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Síguenos</h4>
              <div className="social-links">
                <a href="#">Facebook</a>
                <a href="#">WhatsApp</a>
                <a href="#">Instagram</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 CerrajeríaPro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
