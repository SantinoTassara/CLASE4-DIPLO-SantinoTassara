import React from 'react'
import Tarjeta from './components/tarjeta/Tarjeta.jsx';
import "./style.css"

function App() {
  return (
    <>
      <header>
        <h1>Tarea 4</h1>
      </header>
      <div className='tarjetas-container'>
        <Tarjeta
          nombre="Santi"
          descripcion="Buenas mi nombre es Santino y tengo 21 años"
          profesion="Tecnico en Programacion y Tecnico en Redes"
          imagen="./public/fotoperfil.png"
        />
        <Tarjeta
          nombre="Chicho"
          descripcion="Chicho es un perro"
          profesion="Compañero y Amigo"
          imagen="./public/perro.jpg"
        />
        <Tarjeta
          nombre="Pepe"
          descripcion="Yo tengo un sapo que se llama pepe"
          profesion="Pepe"
          imagen="./public/pepe.jpg"
        />
      </div>
    </>
  )
}

export default App
