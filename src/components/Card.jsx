import ItemCard from "./ItemCard";

const Card = ({arrayColoresProps, borrarColorProps }) => {
  return (
    <div className="d-flex flex-row m-3 ">
      {
        arrayColoresProps.map((textoColor, indice)=> <ItemCard key={indice} textoColorProps={textoColor} deleteColorProps={borrarColorProps}></ItemCard> )
      }
      
  
 </div>
  );
};

export default Card;
