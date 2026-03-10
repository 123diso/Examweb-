import { useEffect, useState } from "react"
import { DigimonCard } from "./DigimonCard"

export const One = () => {
    const [results, setResults] = useState([])
    const [searchvalue, setSearchValue] = useState([])
    

    useEffect(()=>{
        fetch("https://digi-api.com/api/v1/digimon?pageSize=10")
        .then((res)=>res.json())
        .then((data)=>{setResults(data.content)})

         .catch((err)=> crossOriginIsolated.error(err));
    }, []);
   
   console.log(results)

    
     const borrar = (id) => {
        const nuevoArray = results.filter((bugo,_)=>bugo.id !== id)
        setResults(nuevoArray)

   }



    return (
        <>hola
        <div>
            <input
            type="test"
            placeholder=""
            value={searchvalue}
            onChange={(e)=> setSearchValue(e.target.value)}>
            </input>
        </div>
        <div>
            {results.map((character)=>(
                <><button onClick={()=>borrar(character.id)}>borrar</button>
                <DigimonCard key ={character.id} character = {character}  ></DigimonCard>
                </>
                ))}
            
        </div>
        
        </>
        
    )
}