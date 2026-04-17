import ItemTarea from "./ItemTarea";

const ListaTarea = ({ arrayTareasProps, BorrarTareaProps }) => {
  return (
    <ul className="list-group">
      {arrayTareasProps.map((textoTarea, indice) => (
        <ItemTarea
          key={indice}
          textoTareaProps={textoTarea}
          deleteTareaProps={BorrarTareaProps}
        ></ItemTarea>
      ))}
    </ul>
  );
};

export default ListaTarea;
