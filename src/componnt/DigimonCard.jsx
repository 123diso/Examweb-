export function DigimonCard ({character,borrar}) {

    return (
        <div>
            <img src={character.image} alt={character.name}/>
            <h3>{character.name}</h3>
             
        </div>
    )
}