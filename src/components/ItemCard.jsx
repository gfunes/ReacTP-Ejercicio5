import { useState } from "react";

const ItemCard = ({ textoColorProps, deleteColorProps }) => {
  const nombreColor = textoColorProps.toUpperCase();
  //const colores = ['red', 'blue', 'green', 'yellow','rojo','azul','verde',];
  //const [busqueda,setbusqueda]= useState('')
  //co
  
  return (
    //<li className="list-group-item d-flex justify-content-between align-items-center">

    <div className="card m-2 p-3" style={{backgroundColor: nombreColor}}>
      <h5 className="card-title"> </h5>
      <p className="card-text" id="TextoColor">
        Es color es : 
      </p>
      <p className=".fw-bold" >{nombreColor}</p>
      <button className="btn btn-danger" onClick={()=> deleteColorProps(textoColorProps)}>
       Eliminar Color
      </button>
    </div>

    //</li>
  );
};

export default ItemCard;
