import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./sylesInicio.module.css";
import Logo from "./Image/Logo.jpeg";
import { FaBars, FaTimes } from "react-icons/fa";
import FondoPrincipalImg from "./Image/Barcos.jpeg";
import TratoImg from "./Image/trato.png";
import DiscusionImg from "./Image/Discucion.webp";
import TratoConDiabloImg from "./Image/tratoP.webp";
import YateCarnevali from "./Image/yates/CarnevaliP.png";
import YateJeanneau from "./Image/yates/JeanneauP.png";
import YateSaxdor from "./Image/yates/Saxdor.webp";

// Imágenes lanchas y motos
import Lancha1 from "./Image/lanchas/Jeanneau.png";
import Lancha2 from "./Image/lanchas/Mareti.png";
import Lancha3 from "./Image/lanchas/Mareti2.png";
import Moto1 from "./Image/jetski/Jeski1.jpg";
import Moto2 from "./Image/jetski/Jeski2.png";
import Moto3 from "./Image/jetski/Jeski3.png";

import { useRef } from "react";

function useScrollAnimation() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add(styles.scrollVisible);
          el.classList.remove(styles.scrollHidden);
        }
      },
      { threshold: 0.2 }
    );

    el.classList.add(styles.scrollHidden);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return ref;
}



function Inicio() {

  const agenciaRef = useScrollAnimation();
  const yatesRef = useScrollAnimation();
  const lanchasRef = useScrollAnimation();
  const motosRef = useScrollAnimation();
  
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [capacidadFiltro, setCapacidadFiltro] = useState(null);



  const toggleMenu = () => setMenuAbierto(!menuAbierto);
 
  // Catálogo de yates
  const yates = [
    {
      id: 1,
      nombre: "Carnevali",
      capacidad: 8,
      descripcion: "Yate cómodo para paseos costeros, ideal para familias.",
      imagen: YateCarnevali,
    },
    {
      id: 2,
      nombre: "Saxdor",
      capacidad: 14,
      descripcion: "Amplio y equipado para eventos y celebraciones a bordo.",
      imagen: YateSaxdor,
    },
    {
      id: 3,
      nombre: "Brisa Marina",
      capacidad: 8,
      descripcion: "Perfecto para excursiones de día con amigos.",
      imagen: YateJeanneau,
    },
  ];
  
  // Solo esta declaración
  const yatesFiltrados = capacidadFiltro
    ? yates.filter((y) => y.capacidad === capacidadFiltro)
    : yates;
  

// Estado carrusel lanchas
const [touchStartX, setTouchStartX] = useState(null);
const [lanchaPaused, setLanchaPaused] = useState(false);
const [lanchaIndex, setLanchaIndex] = useState(0);
const [lanchaAnimKey, setLanchaAnimKey] = useState(0);
const [lanchaAnimDir, setLanchaAnimDir] = useState("right");

const lanchas = [
  {
    id: 1,
    nombre: "Lancha Rápida",
    capacidad: 6,
    descripcion: "Perfecta para recorridos veloces y divertidos en el mar.",
    imagen: Lancha1,
  },
  {
    id: 2,
    nombre: "Lancha Familiar",
    capacidad: 10,
    descripcion: "Cómoda y segura para paseos familiares cerca de la costa.",
    imagen: Lancha2,
  },
  {
    id: 3,
    nombre: "Lancha Deluxe",
    capacidad: 12,
    descripcion: "Equipada con todas las comodidades para un día completo.",
    imagen: Lancha3,
  },
];
const motos = [
  { id: 1, nombre: "Moto 1", capacidad: 2, imagen: Moto1 },
  { id: 2, nombre: "Moto 2", capacidad: 2, imagen: Moto2 },
  { id: 3, nombre: "Moto 3", capacidad: 3, imagen: Moto3 },
];

const handleTouchStart = (e) => {
  setTouchStartX(e.touches[0].clientX);
};

const handleTouchEnd = (e) => {
  if (touchStartX === null) return;

  const touchEndX = e.changedTouches[0].clientX;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > 50) { // umbral para evitar falsos toques
    if (diff > 0) {
      // swipe izquierda → siguiente
      setLanchaAnimDir("right");
      setLanchaIndex((prev) =>
        prev === lanchas.length - 1 ? 0 : prev + 1
      );
    } else {
      // swipe derecha → anterior
      setLanchaAnimDir("left");
      setLanchaIndex((prev) =>
        prev === 0 ? lanchas.length - 1 : prev - 1
      );
    }
    setLanchaAnimKey((k) => k + 1);
  }

  setTouchStartX(null);
};

useEffect(() => {
  if (lanchaPaused) return; // si está en pausa, no arranca el intervalo

  const interval = setInterval(() => {
    setLanchaAnimDir("right");
    setLanchaIndex((prev) => (prev === lanchas.length - 1 ? 0 : prev + 1));
    setLanchaAnimKey((k) => k + 1);
  }, 5000);

  return () => clearInterval(interval);
}, [lanchaPaused, lanchas.length]);

useEffect(() => {
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / docHeight;

    // valor entre 255 (blanco) y 0 (negro)
    const colorValue = Math.max(0, 255 - scrollFraction * 255);
    document.body.style.backgroundColor = `rgb(${colorValue}, ${colorValue}, ${colorValue})`;
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  const contactarWhatsApp = () => {
    const mensaje =
      "¡Hola! Me interesa conocer más sobre los servicios de CieloMar.";
    const numeroWhatsApp = "16892742316"; // Cambia por tu número real
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      mensaje
    )}`;
    window.open(url, "_blank");
  };
  
  const abrirWhatsApp = (item) => {
    const mensaje = `¡Hola! Me interesa reservar "${item.nombre}" con capacidad de ${item.capacidad} personas. ¿Podrían darme más información?`;
    const numeroWhatsApp = "16892742316"; // tu número en formato internacional
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  // Scroll nav
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(`.${styles.containerNav}`);
      if (nav) {
        if (window.scrollY > 50) nav.classList.add(styles.scrolled);
        else nav.classList.remove(styles.scrolled);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* HERO */}
      <div
        className={styles.BienvenidaConFondo}
        style={{ backgroundImage: `url(${FondoPrincipalImg})` }}
      >
        <div className={styles.containerNav}>
          <div className={styles.header}>
            <div className={styles.ContLogo}>
              <img src={Logo} alt="Logo" className={styles.Logo} />
            </div>
            <div className={styles.title}>
              <h1>CieloMar</h1>
            </div>
            {/* Icono menú móvil */}
            <div className={styles.mobileMenuIcon} onClick={toggleMenu}>
              {menuAbierto ? <FaTimes /> : <FaBars />}
            </div>
          </div>

          {/* Navbar */}
          <nav
            className={`${styles.Navbar} ${menuAbierto ? styles.abierto : ""}`}
          >
            <ul>
              <li>
                <a href="#">Inicio</a>
              </li>
              <li>
                <a href="#yates">Yates</a>
              </li>
              <li>
                <a href="#lanchas">Lanchas</a>
              </li>
              <li>
                <a href="#JestKi">Motos</a>
              </li>
              <li>
                <a href="#acerca">Acerca de nosotros</a>
              </li>

              {/* Botón móvil */}
              <li className={styles.BttcontantMobile}>
                <button
                  onClick={contactarWhatsApp}
                  className={styles.btnContacto}
                ><FaWhatsapp className={styles.iconoWhatsapp} />
                  Contáctanos
                </button>
              </li>
            </ul>
          </nav>

          {/* Botón escritorio */}
          <div className={styles.BttcontantDesktop}>
            <button onClick={contactarWhatsApp} className={styles.btnContacto}>
            <FaWhatsapp className={styles.iconoWhatsapp} />Contáctanos
            </button>
          </div>
        </div>
        <div className={styles.containerTittle}>
          <h1>Bienvenido a CieloMar</h1>
          <p>
            Descubre experiencias únicas y encuentra el barco perfecto para tu
            aventura.
          </p>
          <div className={styles.ContBtt2}>
            <button
              className={styles.btn1}
              onClick={() => {
                document
                  .getElementById("yates")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {" "}
              Ver Productos
            </button>
            <button className={styles.btn2}>Dónde estamos</button>
          </div>
        </div>
      </div>

      {/* AGENCIA */}
      <div ref={agenciaRef} className={styles.containerAgencia}>
        <h1>nuestra agencia proporciona el mejor trato a nuestros clientes</h1>
        <div className={styles.containerImg}>
          <div className={styles.imgtext}>
            <img src={TratoImg} alt="Trato" />
            <p className={styles.textoculto1}>Contacto</p>
          </div>
          <div className={styles.imgtext}>
            <img src={DiscusionImg} alt="Discusión" />
            <p className={styles.textoculto1}>Discusión</p>
          </div>
          <div className={styles.imgtext}>
            <img src={TratoConDiabloImg} alt="Trato con el diablo" />
            <p className={styles.textoculto1}>Trato</p>
          </div>
        </div>
      </div>

      {/* CATÁLOGO YATES */}
      <section ref={yatesRef} id="yates" className={styles.catalogoContainer}>
        <h1>Yates disponibles</h1>
        <form className={styles.filtros} onSubmit={(e) => e.preventDefault()}>
          <label>Capacidad de personas:</label>
          <div className={styles.opcionesCapacidad}>
            <label>
              <input
                type="radio"
                name="capacidad"
                value="todos"
                checked={capacidadFiltro === null}
                onChange={() => setCapacidadFiltro(null)}
              />
              Todos
            </label>
            <label>
              <input
                type="radio"
                name="capacidad"
                value="8"
                checked={capacidadFiltro === 8}
                onChange={() => setCapacidadFiltro(8)}
              />
              8 personas
            </label>
            <label>
              <input
                type="radio"
                name="capacidad"
                value="14"
                checked={capacidadFiltro === 14}
                onChange={() => setCapacidadFiltro(14)}
              />
              14 personas
            </label>
          </div>
        </form>

        <div className={styles.gridCards}>
          {yatesFiltrados.map((yate) => (
            <article key={yate.id} className={styles.cardYate}>
              <div className={styles.cardImg}>
                <img src={yate.imagen} alt={yate.nombre} />
                <span className={styles.badgeCapacidad}>
                  {yate.capacidad} Pas
                </span>
              </div>
              <div className={styles.cardBody}>
                <h3>{yate.nombre}</h3>
                <p>{yate.descripcion}</p>
                <button
                  className={styles.btn1}
                  onClick={() => abrirWhatsApp(yate)}
                >
                  Reservar
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LANCHAS - CARRUSEL CON TEXTO */}
      <section
        ref={lanchasRef}
        id="lanchas"
        className={styles.catalogoContainer}
      >
        <div className={styles.lanchasLayout}>
          {/* Columna izquierda: carrusel */}
          <div
            className={styles.lanchaCarrusel}
            onMouseEnter={() => setLanchaPaused(true)}
            onMouseLeave={() => setLanchaPaused(false)}
            onTouchStart={(e) => {
              setLanchaPaused(true);
              handleTouchStart(e);
            }}
            onTouchEnd={(e) => {
              setLanchaPaused(false);
              handleTouchEnd(e);
            }}
          >
            <button
              className={styles.carruselBtn}
              onClick={() => {
                setLanchaAnimDir("left");
                setLanchaIndex((prev) =>
                  prev === 0 ? lanchas.length - 1 : prev - 1
                );
                setLanchaAnimKey((k) => k + 1);
              }}
            >
              ◀
            </button>

            <div
              key={lanchaAnimKey}
              className={`${styles.lanchaSlide} ${
                lanchaAnimDir === "right"
                  ? styles.fadeSlideRight
                  : styles.fadeSlideLeft
              }`}
            >
              <img
                src={lanchas[lanchaIndex].imagen}
                alt={lanchas[lanchaIndex].nombre}
              />
              <div className={styles.lanchaSlideInfo}>
                <h3>{lanchas[lanchaIndex].nombre}</h3>
                <p>{lanchas[lanchaIndex].descripcion}</p>
                <button
                  className={styles.btn1}
                  onClick={() => abrirWhatsApp(lanchas[lanchaIndex])}
                >
                  Reservar
                </button>
              </div>
            </div>

            <button
              className={styles.carruselBtn}
              onClick={() => {
                setLanchaAnimDir("right");
                setLanchaIndex((prev) =>
                  prev === lanchas.length - 1 ? 0 : prev + 1
                );
                setLanchaAnimKey((k) => k + 1);
              }}
            >
              ▶
            </button>

            {/* Indicadores (puntitos) */}
            <div className={styles.indicadores}>
              {lanchas.map((_, i) => (
                <span
                  key={i}
                  className={`${styles.indicador} ${
                    lanchaIndex === i ? styles.activo : ""
                  }`}
                  onClick={() => {
                    setLanchaAnimDir(i > lanchaIndex ? "right" : "left");
                    setLanchaIndex(i);
                    setLanchaAnimKey((k) => k + 1);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Columna derecha: texto */}
          <div className={styles.lanchasTexto}>
            <h2>Nuestras Lanchas</h2>
            <p>
              En CieloMar te ofrecemos una selección de lanchas seguras, rápidas
              y cómodas, ideales para excursiones familiares o aventuras con
              amigos.
            </p>
            <button onClick={contactarWhatsApp} className={styles.btn1}>
              Contáctanos
            </button>
          </div>
        </div>
      </section>

      {/* MOTOS ACUÁTICAS */}
      <section ref={motosRef} id="JestKi" className={styles.catalogoContainer}>
        <h1>Motos Acuáticas</h1>
        <div className={styles.gridCards}>
          {motos.map((moto) => (
            <article key={moto.id} className={styles.cardYate}>
              <div className={styles.cardImg}>
                <img src={moto.imagen} alt={moto.nombre} />
                <span className={styles.badgeCapacidad}>
                  {moto.capacidad} Pas
                </span>
              </div>
              <div className={styles.cardBody}>
                <h3>{moto.nombre}</h3>
                <p>{moto.descripcion}</p>
                <button
                  className={styles.btn1}
                  onClick={() => abrirWhatsApp(moto)}
                >
                  Reservar
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer} id="acerca">
        <h3>CieloMar</h3>
        <p>Tu aventura comienza en el mar.</p>
        <div className={styles.footerSocial}>
          <a href="https://wa.me/16892742316" target="_blank">
            WhatsApp
          </a>
          <a href="https://instagram.com">Instagram</a>
          <a href="mailto:info@cielomar.com">Email</a>
        </div>
        <p>© 2025 CieloMar. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}

export default Inicio;
