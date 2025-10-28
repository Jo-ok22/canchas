import style from "./Inicio.module.css";

const Inicio = () => {
  return (
    <div className={style.homeContainer}>
      <div className={style.homeCard}>
        <h1 className={style.homeTitle}>¡Bienvenido!</h1>
        <p>Alquila tu cancha, fácil y rápido</p>

        <div className={style.homeButtons}>
          <button className={style.homeButton}>Iniciar sesión</button>
          <button className={style.homeButton}>Registrarse</button>
        </div>
      </div>
    </div>
  );
};

export default Inicio;





// import style from "./Inicio.module.css";

// const Inicio = () => {
//   return (
//     <div className={style.homeContainer}>
//       <div className={style.overlay}>
//         <div className={style.card}>
//           <h1 className={style.title}>¡Bienvenido!</h1>
//           <p className={style.subtitle}>Alquila tu cancha, fácil y rápido</p>
//           <div className={style.buttons}>
//             <button className={style.button}>Iniciar sesión</button>
//             <button className={style.button}>Registrarse</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Inicio;
