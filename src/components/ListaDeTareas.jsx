import React, { useState } from "react";
import '../styles/ListaDeTareas.css';
import TareaFormulario from "./TareaFormulario.jsx";
import Tarea from "./Tarea.jsx";

function ListaDeTareas() {

  // Tareas es una variable que representa el estado.
  const [tareas, setTareas] = useState([]);

  const agregarTarea = tarea => {
    // Con este .trim() de abajo lo que buscamos es comprobar que la cadena no esté vacía
    if (tarea.texto.trim()) {
      tarea.texto = tarea.texto.trim();
      const tareasActualizadas = [tarea, ...tareas];
      setTareas(tareasActualizadas);
    }
  };

  const eliminarTarea = id => {
    const tareasActualizadas = tareas.filter(tarea => tarea.id !== id);
    setTareas(tareasActualizadas);
  };

  const completarTarea = id => {
    const tareasActualizadas = tareas.map(tarea => {
      if (tarea.id === id) {
        tarea.completada = !tarea.completada;
      }
      return tarea;
    });
    setTareas(tareasActualizadas);
  };

  return (
    <>
      <TareaFormulario onSubmit={agregarTarea} />
      <div className='tareas-lista-contenedor'>
        {
          // El parámetro tarea pasado a la función map() se lee como un objeto
          tareas.map((tarea) => 
            <Tarea 
            key={tarea.id}
            id={tarea.id}
            texto={tarea.texto}
            completada={tarea.completada}
            eliminarTarea={eliminarTarea}
            completarTarea={completarTarea} />
          )
        }
      </div>
    </>
  );
}

export default ListaDeTareas;
