import PropTypes from "prop-types";


function  Item({marca_modelo, ano_lancamento, valor, memoria }){
return(
    <>
         <p>CELULARES</p>
        <li>{marca_modelo} - {ano_lancamento} - {valor} - {memoria}</li>
            
    </>

)
}Item.propTypes ={
    marca_modelo: PropTypes.string,
    ano_lancamento: PropTypes.number,
    valor: PropTypes.string,
    memoria: PropTypes.string,
}



export default Item;