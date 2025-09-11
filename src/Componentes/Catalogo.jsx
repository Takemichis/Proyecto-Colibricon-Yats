import { useState } from "react";
import styles from "./sylesInicio.module.css";
import Logo from "./Image/Logo.jpeg";
import { FaWhatsapp } from "react-icons/fa";
import FondoPrincipalImg from "./Image/BarcosyPutas.jpeg";
import TratoImg from "./Image/trato.png";
import DiscusionImg from "./Image/Discutaconeldiablo.webp";
import TratoConDiabloImg from "./Image/tratoconeldiablo.webp";
import YateFondo from "./Image/BarcosyPutas.jpeg";
import YateAereo from "./Image/las-olas-del-mar-vista-aerea_3840x2160_xtrafondos.com.jpg";

function Catalogo() {
  const [capacidadFiltro, setCapacidadFiltro] = useState(8);

  const abrirWhatsApp = (yate) => {
    const mensaje = `¡Hola! Me interesa reservar el yate "${yate.nombre}" para ${yate.capacidad} personas. ¿Podrían darme más información sobre disponibilidad y precios?`;
    const numeroWhatsApp = "1234567890"; // Cambia por tu número real
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  const contactarWhatsApp = () => {
    const mensaje = "¡Hola! Me interesa conocer más sobre los servicios de CieloMar. ¿Podrían darme información sobre disponibilidad y precios?";
    const numeroWhatsApp = "1234567890"; // Cambia por tu número real
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  const yates = [
    {
      id: 1,
      nombre: "Cielo Azul",
      capacidad: 8,
      descripcion: "Yate cómodo para paseos costeros, ideal para familias.",
      imagen: YateFondo,
    },
    {
      id: 2,
      nombre: "Mar Eterno",
      capacidad: 14,
      descripcion: "Amplio y equipado para eventos y celebraciones a bordo.",
      imagen: YateAereo,
    },
    {
      id: 3,
      nombre: "Brisa Marina",
      capacidad: 8,
      descripcion: "Perfecto para excursiones de día con amigos.",
      imagen: YateAereo,
    },
  ];

  const yatesFiltrados = yates.filter((y) => y.capacidad === capacidadFiltro);

  return (
    <>
      <div className={styles.BienvenidaConFondo} style={{ backgroundImage: `url(${FondoPrincipalImg})` }}>
        <div className={styles.containerNav}>
          <div className={styles.header}>
            <div className={styles.ContLogo}>
              <img src={Logo} alt="Logo" className={styles.Logo} />
            </div>
            <div className={styles.title}>
              <h1>CieloMar</h1>
            </div>
          </div>
          <nav className={styles.Navbar}>
            <ul>
              <li>
                <a href="#">Incio</a>
              </li>
              <li>
                <a href="#">Yates</a>
              </li>
              <li>
                <a href="#">Lanchas</a>
              </li>
              <li>
                <a href="#">Motos</a>
              </li>
              <li>
                <a href="#">Acerca de nosotos</a>
              </li>
              <li>
                <a href="#">Terminos y politicas</a>
              </li>
            </ul>
            {/* Esto es el boton de redirrecion del Nav */}
            <div className={styles.Bttcontant}>
              <FaWhatsapp className={styles.Whatsapp} />
              <button onClick={contactarWhatsApp}>Contactanos</button>
            </div>
          </nav>
        </div>
        {/* esto es la parte de Bienvenida */}
        <div className={styles.containerTittle}>
          <h1>Bienvenido a CieloMar</h1>
          <p>
            Descubre increíbles experiencias turísticas y encuentra el barco
            perfecto para tus Aventura.
          </p>
          <div className={styles.ContBtt2}>
            <button className={styles.btn1}>Ver Productos</button>
            <button className={styles.btn2}>Donde nos Encontramos</button>
          </div>
        </div>
      </div>
      {/* esto es la parte de Contato */}
      <div className={styles.containerAgencia}>
        <h1>nuestra agencia proporciona el mejor trato a nuestros clientes</h1>
        <div className={styles.containerImg}>
          <div className={styles.imgtext}>
            <img src={TratoImg} alt="Trato" />
            <p className={styles.textoculto1}>Contacto</p>
          </div>
          <div className={styles.imgtext}>
            <img src={DiscusionImg} alt="Discusión" />
            <p className={styles.textoculto1}>discusión</p>
          </div>
          <div className={styles.imgtext}>
            <img src={TratoConDiabloImg} alt="Trato con el diablo" />
            <p className={styles.textoculto1}>trato</p>
          </div>
        </div>
      </div>

      {/* Catálogo de Yates */}
      <section className={styles.catalogoContainer}>
        <h1>Yates disponibles</h1>
        <form className={styles.filtros} onSubmit={(e) => e.preventDefault()}>
          <label>Capacidad de personas:</label>
          <div className={styles.opcionesCapacidad}>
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
                <span className={styles.badgeCapacidad}>{yate.capacidad} pax</span>
              </div>
              <div className={styles.cardBody}>
                <h3>{yate.nombre}</h3>
                <p>{yate.descripcion}</p>
                <button className={styles.btn1} onClick={() => abrirWhatsApp(yate)}>Reservar</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div>
        <h1>
          comprar con nosotros es mucho mas facil que nunca,Contactanos por
          nuestros medios como:
        </h1>
      </div>
      <p className="direccion">
        743 Washington AveMiami Beach, FL 33139 Estados Unidos
      </p>
    </>
  );
}

export default Catalogo;