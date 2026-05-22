import './App.css';
import freeCodeCamp from './img/freecodecamp-logo.png';
// import Tarea from './components/Tarea.jsx';
// import TareaFormulario from './components/TareaFormulario.jsx';
import ListaDeTareas from './components/ListaDeTareas.jsx';

function App() {
  return (
    <div className='aplicacion-tareas'>

      <div className='freecodecamp-logo-contenedor'>
        <img src={freeCodeCamp} 
        className='freecodecamp-logo' 
        alt='Logo de freeCodeCamp'/>
      </div>

      <div className='tareas-lista-principal'>
        <h1>Mis Tareas</h1>
        <ListaDeTareas />
      </div>

    </div>
  );
}

export default App;
