import Item from "./Item"



function Lista (){
return(
    <>
     
            <ul>
                 <Item marca_modelo="Samsung" ano_lancamento={2025} valor="R$999,99" memoria="1TB"/>
                 <Item marca_modelo="Motorola"ano_lancamento={2022} valor="R$1000,00" memoria="500GB"/>
                 <Item marca_modelo="Iphone"ano_lancamento={2025} valor="R$5000,00" memoria="2TB"/>
                 <Item marca_modelo="XIAOMI"ano_lancamento={2024} valor="R$3000,00" memoria="1TB"/>
                 <Item marca_modelo="LG"ano_lancamento={2024} valor="R$900,00" memoria="250GB"/>
                 <Item marca_modelo="Huawei"ano_lancamento={2023} valor="R$1900,00" memoria="500GB"/>
                 <Item marca_modelo="Asus"ano_lancamento={2025} valor="R$1500,00" memoria="1TB"/>
                 <Item marca_modelo="Honor"ano_lancamento={2024} valor="R$3500,00" memoria="2TB"/>
                 <Item marca_modelo="VIVO"ano_lancamento={2024} valor="R$1500,00" memoria="250GB"/>
                 <Item marca_modelo="Sony"ano_lancamento={2025} valor="R$3500,00" memoria="1TB"/>
            </ul>
    </>

)

}

export default Lista;