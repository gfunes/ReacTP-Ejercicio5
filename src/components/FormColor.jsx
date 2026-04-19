import { useState } from "react";
import Card from "./Card";


const FormColor = () => {
  const [arrayColores, setArrayColores] = useState([]);
  const [color, setColor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // valido las tareas si no se repiten y sin espacios
    const colorBuscado = arrayColores.find((ItemColor) => ItemColor.toLowerCase() === color.toLowerCase().trim());
    console.log(colorBuscado);
    if (colorBuscado) {
      return alert("El color ya existe");
    }
    //agregar las "tarea "dentro del arrayTareas
    setArrayColores([...arrayColores, color.trim()]);
    // copia todo el array tarea y despues el agrega la nueva "tarea"

    setColor("");
    // para limpiar el imput
    // renderizo de nuevo el state
    // mirar value={tarea}
  };

  const borrarColor = (nombreColor) => {
    const arrayFiltrado = arrayColores.filter(
      (itemColor) => itemColor !== nombreColor,
    );
    //actializar el State
    setArrayColores(arrayFiltrado);
  };
  return (
    <section>
      <form onSubmit={handleSubmit} >
        <div className="mb-3 d-flex">
          <input
            type="text"
            className="form-control"
            id="color"
            placeholder="Ingresa un color"
            onChange={(e) => setColor(e.target.value)}
            value={color}
          />
          <button className="btn btn-primary">Cargar</button>
        </div>
      </form>
      <div className="row">
         <Card arrayColoresProps={arrayColores} borrarColorProps={borrarColor}></Card>
      </div>
      </section>
  );
};

export default FormColor;
