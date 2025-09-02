import { useState } from "react";
import styles from "./sylesInicio.module.css"
import Logo from "./Image/Logo.jpeg"
import { FaWhatsapp } from "react-icons/fa";

function Inicio (){
  
    return (
      <>
        <div className={styles.container}>
          {" "}
          {/* Contenedor principal*/}
          <div className={styles.header}>
            <div className={styles.ContLogo}>
              <img src={Logo} alt="Logo" className={styles.Logo} />
            </div>
            <div className={styles.title}>
              <h1>CieloMar</h1>
            </div>
          </div>
          <nav>
            <ul>
              <li>
                <a href="#">Incio</a>
              </li>
              <li>
                <a href="#">Yantes</a>
              </li>
              <li>
                <a href="#">Lanchas</a>
              </li>
              <li>
                <a href="#">Motos Acuaticas</a>
              </li>
              <li>
                <a href="#">Acerca de nosotos</a>
              </li>
              <li>
                <a href="#">Terminos y politicas</a>
              </li>
            </ul>
            <div>
              <FaWhatsapp />
              <button>Iniciar Sesion</button>
            </div>
          </nav>
          <div>
            <h1>Bienvenido a CieloMar</h1>
            <p>
              Descubre increíbles experiencias turísticas y encuentra el barco
              perfecto para tu aventura.
            </p>
          </div>
          <div>
            <button>Ver Productos</button>
          </div>
          <div>
            <button>Donde nos Encontramos</button>
          </div>
        </div>
      </>
    );
}

export default Inicio;