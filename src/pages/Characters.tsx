import { useEffect, useRef, useState } from "react"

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
const characterSelectRef = useRef<HTMLSelectElement | null>(null);

useEffect(() => {
    const fetchCharacters = async () => {
        const firstResponse = await fetch('https://rickandmortyapi.com/api/character')
        const firstData = await firstResponse.json();
        setCharacters(firstData.results)
        for(let page = 2; page < firstData.info.pages; page++){
            const response = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
            const data = await response.json();
            setCharacters(prev => [...prev, ...data.results])

        }
    }
    fetchCharacters()
}, [])



const handleNext = () => {
    if(currentCharacter == 825){
        setCurrentCharacter(0);
}else
    setCurrentCharacter(currentCharacter => currentCharacter + 1)
}
const handlePrev = () => {
    if(currentCharacter == 0){
        setCurrentCharacter(824);
}else
    setCurrentCharacter(currentCharacter => currentCharacter - 1)
}

const handleSelect = () => {
 
    const value = characterSelectRef.current?.value;
    console.log(value)
    setCurrentCharacter(Number(value) - 1)


}


return (
    <>
    <button onClick={handlePrev}>previous</button>
    <button onClick={handleNext}>next</button>
    <select name="character" id="characterSelect" ref={characterSelectRef}>
        {characters.map(element => (
            <option key={element.id} value={element.id}>{element.id} - {element.name}</option>
))}
    </select>
    <button onClick={handleSelect}>Select</button>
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