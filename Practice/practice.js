import axios from "axios"
//axios.get("https://pokeapi.co/api/v2/pokemon/clarify/")
//.then(respone =>{


//console.log(response.data.height);

//})
function getname(stench){


axios.get("https://pokeapi.co/api/v2/ability/${stench}/")
    .then(response=> {
        console.log(response.data.name)
    
    

    
})}