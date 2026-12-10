import { useState, type FormEvent } from "react";
import { ArrowRight, Clock, LogIn, Mail, MapPin, Menu, Send, X } from "lucide-react";
import esmLogo from "../assets/esm-logo.png";
import heroSupportImg from "../assets/images/hero-support.jpg";
import serviceHardwareImg from "../assets/images/service-hardware.jpg";
import serviceNetworkImg from "../assets/images/service-network.jpg";
import servicePrinterImg from "../assets/images/service-printer.jpg";

interface HomePageProps {
  onOpenLogin: () => void;
}

const SERVICES = [
  {
    title: "Mantenimiento de Computadores",
    description:
      "Diagnóstico de hardware y software, limpieza térmica, actualización SSD/RAM y soporte preventivo para equipos de trabajo.",
    image: serviceHardwareImg,
    alt: "Equipo portátil en revisión y mantenimiento técnico",
  },
  {
    title: "Soporte de Impresoras Corporativas",
    description:
      "Reparación de fusores, rodillos y cabezales para equipos multifuncionales de oficina y alto flujo de impresión.",
    image: servicePrinterImg,
    alt: "Impresora multifuncional corporativa en oficina",
  },
  {
    title: "Redes e Infraestructura TI",
    description:
      "Cableado estructurado, configuración de switches, puntos de acceso y asesoría tecnológica para empresas.",
    image: serviceNetworkImg,
    alt: "Rack de comunicaciones con switches Ethernet y cableado",
  },
];

const PRINCIPLES = [
  {
    name: "Calidad técnica",
    detail: "Intervenciones documentadas y pruebas funcionales antes de cada entrega.",
  },
  {
    name: "Trazabilidad real",
    detail: "Seguimiento claro de diagnósticos, repuestos y costos estimados.",
  },
  {
    name: "Compromiso",
    detail: "Respuesta oportuna orientada a la continuidad de tu operación.",
  },
  {
    name: "Sostenibilidad",
    detail: "Extendemos la vida útil de tus equipos reduciendo desperdicio electrónico.",
  },
];

const TEAM = [
  {
    initials: "JM",
    name: "John Edisson Mateus",
    role: "CEO & Dirección Estratégica",
  },
  {
    initials: "ES",
    name: "Edgar José Salas",
    role: "Director de Operaciones",
  },
  {
    initials: "SM",
    name: "Sebastián Mesa Galeano",
    role: "Gerente de Proyectos",
  },
];

export function HomePage({ onOpenLogin }: HomePageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    setContactSent(true);
    setSenderName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <div className="m3-landing">
      <header className="m3-landing-nav">
        <div className="m3-landing-nav__inner">
          <a href="#inicio" className="m3-landing-nav__brand">
            <img
              src={esmLogo}
              alt="ESM Soluciones"
              className="m3-landing-nav__logo"
            />
          </a>

          <nav className="m3-landing-nav__links" aria-label="Secciones">
            <a href="#servicios" className="m3-landing-nav__link">
              Servicios
            </a>
            <a href="#nosotros" className="m3-landing-nav__link">
              Nosotros
            </a>
            <a href="#contacto" className="m3-landing-nav__link">
              Contacto
            </a>
          </nav>

          <div className="m3-landing-nav__actions">
            <button
              type="button"
              className="m3-btn m3-btn--outlined"
              onClick={onOpenLogin}
            >
              <LogIn size={16} />
              Portal Help Desk
            </button>

            <button
              type="button"
              className="m3-landing-nav__toggle"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="m3-mobile-menu" aria-label="Menú móvil">
            <a
              href="#servicios"
              className="m3-mobile-menu__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Servicios
            </a>
            <a
              href="#nosotros"
              className="m3-mobile-menu__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nosotros
            </a>
            <a
              href="#contacto"
              className="m3-mobile-menu__link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </a>
          </nav>
        )}
      </header>

      <main className="m3-landing__main" id="inicio">
        <section className="m3-hero">
          <div className="m3-hero__content">
            <p className="m3-hero__kicker">Bogotá D.C. · Soporte TI Empresarial</p>
            <h1 className="m3-hero__title">
              Infraestructura y mantenimiento tecnológico sin interrupciones
            </h1>
            <p className="m3-hero__desc">
              En <strong>ESM Soluciones</strong> mantenemos operativa la
              tecnología de tu empresa: soporte especializado en computadores,
              impresoras corporativas y redes estructuradas.
            </p>
            <div className="m3-hero__actions">
              <a href="#contacto" className="m3-btn m3-btn--filled">
                Solicitar diagnóstico
                <ArrowRight size={16} />
              </a>
              <a href="#servicios" className="m3-btn m3-btn--tonal">
                Explorar servicios
              </a>
            </div>
          </div>

          <div className="m3-hero__media">
            <img
              src={heroSupportImg}
              alt="Estación de trabajo corporativa atendida por ESM Soluciones"
              className="m3-hero__photo"
            />
          </div>
        </section>

        <section id="servicios">
          <div className="m3-section__head">
            <p className="m3-section__eyebrow">Portafolio</p>
            <h2 className="m3-section__title">Servicios Especializados</h2>
          </div>
          <div className="m3-media-grid">
            {SERVICES.map((service) => (
              <article className="m3-media-card" key={service.title}>
                <img
                  src={service.image}
                  alt={service.alt}
                  className="m3-media-card__img"
                />
                <div className="m3-media-card__body">
                  <h3 className="m3-feature-card__title">{service.title}</h3>
                  <p className="m3-feature-card__text">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="nosotros" className="m3-surface">
          <div className="m3-split">
            <div>
              <p className="m3-section__eyebrow">Nuestra trayectoria</p>
              <h2 className="m3-section__title">Sobre ESM Soluciones</h2>
              <p className="m3-hero__desc" style={{ marginTop: 10 }}>
                Nacimos con el propósito de acercar soporte técnico confiable y
                conectividad a empresas y comunidades, combinando rigor técnico
                con cercanía en el servicio.
              </p>

              <div className="m3-principles">
                {PRINCIPLES.map((item) => (
                  <div className="m3-principle" key={item.name}>
                    <h3 className="m3-principle__title">{item.name}</h3>
                    <p className="m3-principle__text">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="m3-section__eyebrow">Liderazgo</p>
              <h3 className="m3-section__title" style={{ marginBottom: 14 }}>
                Equipo Directivo
              </h3>
              <div className="m3-team-list">
                {TEAM.map((member) => (
                  <div className="m3-team-row" key={member.name}>
                    <div className="m3-avatar" aria-hidden="true">
                      {member.initials}
                    </div>
                    <div>
                      <h4 className="m3-feature-card__title">{member.name}</h4>
                      <p className="m3-feature-card__text">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="m3-surface">
          <div className="m3-split">
            <div>
              <p className="m3-section__eyebrow">Atención comercial</p>
              <h2 className="m3-section__title">Agenda una asesoría</h2>
              <p className="m3-hero__desc" style={{ marginTop: 8 }}>
                Cuéntanos qué equipos o infraestructura necesitas intervenir y te
                enviaremos una propuesta técnica a la medida.
              </p>
              <div className="m3-contact-info">
                <a
                  href="mailto:contacto@esmsoluciones.lat"
                  className="m3-contact-info__item m3-link"
                >
                  <Mail size={16} /> contacto@esmsoluciones.lat
                </a>
                <span className="m3-contact-info__item">
                  <MapPin size={16} /> Bogotá D.C., Colombia
                </span>
                <span className="m3-contact-info__item">
                  <Clock size={16} /> Lunes a Sábado · 8:00–18:00
                </span>
              </div>
            </div>

            <form className="m3-form" onSubmit={handleContactSubmit}>
              {contactSent && (
                <div className="m3-chip m3-chip--success" role="status">
                  Solicitud recibida. Te responderemos al correo registrado.
                </div>
              )}
              <div className="m3-form__row">
                <div className="m3-field">
                  <label className="m3-field__label" htmlFor="contact-name">
                    Nombre o empresa *
                  </label>
                  <input
                    id="contact-name"
                    className="m3-field__control"
                    required
                    placeholder="Ej. Clínica Norte S.A.S."
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                  />
                </div>
                <div className="m3-field">
                  <label className="m3-field__label" htmlFor="contact-email">
                    Correo de contacto *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="m3-field__control"
                    required
                    placeholder="nombre@empresa.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="m3-field">
                <label className="m3-field__label" htmlFor="contact-msg">
                  ¿En qué podemos ayudarte? *
                </label>
                <textarea
                  id="contact-msg"
                  className="m3-field__control m3-field__control--textarea"
                  required
                  placeholder="Describe brevemente los equipos o el servicio que requieres..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div>
                <button type="submit" className="m3-btn m3-btn--filled">
                  <Send size={15} />
                  Enviar solicitud
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="m3-footer">
        <div className="m3-footer__inner">
          <span>
            © {new Date().getFullYear()} ESM Soluciones · Bogotá D.C.
          </span>
          <div className="m3-footer__links">
            <a href="mailto:contacto@esmsoluciones.lat" className="m3-link">
              contacto@esmsoluciones.lat
            </a>
            <a href="#servicios" className="m3-link">
              Servicios
            </a>
            <a
              href="/portal"
              className="m3-link"
              onClick={(e) => {
                e.preventDefault();
                onOpenLogin();
              }}
            >
              Portal Help Desk
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
