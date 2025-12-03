import { useEffect, useRef, useState } from "react"
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import type { FC } from "react";
import type { SelectChangeEvent } from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
// import { createTheme } from '@mui/material/styles';
type Props = {
    data: Character[]
}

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

// interface Theme {
//     palette: {
//     ochre: {    
//         main: string,
//         light: string,
//         dark: string,
//         contrastText: string
//     }
//     }
// }

// const theme: Theme = createTheme({
//   palette: {
//     ochre: {
//       main: '#E3D026',
//       light: '#E9DB5D',
//       dark: '#A29415',
//       contrastText: '#242105',
//     },
//   },
// });


const Characters: FC<Props> = () => {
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


  const handleSelectChange = (event: SelectChangeEvent) => {
    setCurrentCharacter(Number(event.target.value) - 1);
  };


return (
    <>
    <Button variant="outlined" onClick={handlePrev}>previous</Button>
    <Button variant="outlined" onClick={handleNext}>next</Button>
    <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
    <InputLabel id="demo-simple-select-standard-label">Character</InputLabel>
    <Select
    className="select"
    label="Character"
    labelId="demo-simple-select-standard-label"
    name="character"
    id="characterSelect" 
    onChange={handleSelectChange}
    ref={characterSelectRef}>
        {characters.map(element => (
            <MenuItem key={element.id} value={element.id}>{element.id} - {element.name}</MenuItem>
        ))}
    </Select>
    </FormControl>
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