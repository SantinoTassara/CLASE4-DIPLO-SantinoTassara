import React from "react";
import "./tarjeta.css";

const Tarjeta = (props) => {
    const info = {
        nombre: props.nombre,
        profesion: props.profesion,
        imagen: props.imagen,
        descripcion: props.descripcion
    }
    return (
        <div className="tarjeta">
            <img src={info.imagen} alt="Imagen de la tarjeta" />
            <h2>{info.nombre}</h2>
            <h3>{info.profesion}</h3>
            <p>{info.descripcion}</p>
        </div>
    );
}
export default Tarjeta