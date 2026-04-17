import { useState } from "react";
import ListaTarea from "./ListaTarea";
import ItemTarea from "./ItemTarea";


const FormTarea = () => {
 
 const [arrayTareas, setArrayTareas] = useState ([])
 const [tarea,setTarea]= useState('')
 
 
 const handleSubmit =(e)=> {
    e.preventDefault()
  // valido las tareas si no se repiten y sin espacios
    const tareaBuscada = arrayTareas.find((ItemTarea)=> ItemTarea.toLowerCase() == tarea.toLowerCase().trim() )
    console.log(tareaBuscada)
    if(tareaBuscada){
        return alert('La tarea ya existe')

    }
    //agregar las "tarea "dentro del arrayTareas
    setArrayTareas([...arrayTareas, tarea.trim()])
    // copia todo el array tarea y despues el agrega la nueva "tarea"

    setTarea('')
    // para limpiar el imput 
    // renderizo de nuevo el state
    // mirar value={tarea}


 }

 const borrarTarea =(nombreTarea) => {
const arrayFiltrado= arrayTareas.filter((itemTarea)=>itemTarea !== nombreTarea )
//actializar el State
setArrayTareas(arrayFiltrado)
 }
    return (
    <section>
      <form onSubmit={handleSubmit} className="m-5" >
        <div className="mb-3 d-flex">
          <input
            type="text"
            className="form-control"
            id="tarea"
            placeholder="Ingresa un tarea"
            onChange={(e)=> setTarea(e.target.value)}
            value={tarea}
          />
          <button className="btn btn-primary">Cargar</button>
        </div>
      </form>
       <ListaTarea arrayTareasProps={arrayTareas} BorrarTareaProps={borrarTarea}/>
    </section>
  );
};

export default FormTarea;
