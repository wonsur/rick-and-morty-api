import { useEffect, useState } from "react"

interface Character {
    id: number,
    name: string,
    status: string,
    species: string,
    type: string,
    gender: string,
    origin: {
        name: string,
        url: string
    },
    location: {
        name: string,
        url: string
    },
    image: string,
    episode: string[],
    url: string,
    created: string
}

const Characters = () => {
const [characters, setCharacters] = useState<Character[]>([])
const [currentCharacter, setCurrentCharacter] = useState<number>(0);
useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
        .then((result) => result.json())
        .then((data) => {
            setCharacters(data.results);
        })
}, [])

const handleNext = () => {
    if(currentCharacter == 19){
        setCurrentCharacter(0);
}else
    setCurrentCharacter(currentCharacter => currentCharacter + 1)
}
const handlePrev = () => {
    if(currentCharacter == 0){
        setCurrentCharacter(19);
}else
    setCurrentCharacter(currentCharacter => currentCharacter - 1)
}


return (
    <>
    <button onClick={handlePrev}>previous</button>
    <button onClick={handleNext}>next</button>
        {characters.length > 0 && characters[currentCharacter] && (
            <div key={characters[currentCharacter].id}>
            <img src={characters[currentCharacter].image} />
            <h2>{characters[currentCharacter].name}</h2>
            <p>{characters[currentCharacter].status}</p>
            <p>{characters[currentCharacter].type}</p>
            <p>{characters[currentCharacter].gender}</p>
            <h2>Origin</h2>
            <p><a href={characters[currentCharacter].origin?.url}>{characters[currentCharacter].origin?.name}</a></p>
            </div>
        )}    

    </>
)

}

export default Characters