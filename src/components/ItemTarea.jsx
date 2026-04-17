const ItemTarea = ({textoTareaProps, deleteTareaProps}) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center me-4 ms-4 ">
      {textoTareaProps} <button className="btn btn-danger" onClick={()=>deleteTareaProps(textoTareaProps)}>Borrar Tarea</button>
    </li>
  );
};

export default ItemTarea;
