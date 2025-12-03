import { useEffect, useState, useRef } from "react"

interface Location {
    id: number,
    name: string,
    type: string,
    dimension: string,
    residents: string[],
    url: string,
    created: string
}

const Locations = () => {
const [locations, setLocations] = useState<Location[]>([])
const [currentLocation, setCurrentLocation] = useState<number>(0);
const locationSelectRef = useRef<HTMLSelectElement | null>(null);



useEffect(() => {
    const fetchLocation = async () => {
        const firstResponse = await fetch('https://rickandmortyapi.com/api/location')
        const firstData = await firstResponse.json();
        setLocations(firstData.results)
        for(let page = 2; page < firstData.info.pages; page++){
            const response = await fetch(`https://rickandmortyapi.com/api/location?page=${page}`);
            const data = await response.json();
            setLocations(prev => [...prev, ...data.results])

        }
    }
    fetchLocation()
}, [])



const handleNext = () => {
    if(currentLocation == 825){
        setCurrentLocation(0);
}else
    setCurrentLocation(currentLocation => currentLocation + 1)
}
const handlePrev = () => {
    if(currentLocation == 0){
        setCurrentLocation(824);
}else
    setCurrentLocation(currentLocation => currentLocation - 1)
}


const handleSelect = () => {
 
    const value = locationSelectRef.current?.value;
    console.log(value)
    setCurrentLocation(Number(value) - 1)


}

return(
    <>
    <button onClick={handlePrev}>previous</button>
    <button onClick={handleNext}>next</button>
    <select name="character" id="characterSelect" ref={locationSelectRef}>
        {locations.map(element => (
            <option key={element.id} value={element.id}>{element.id} - {element.name}</option>
))}
    </select>
    <button onClick={handleSelect}>Select</button>

        {locations.length > 0 && locations[currentLocation] && (
            <div key={locations[currentLocation].id}>
            <h2>{locations[currentLocation].name}</h2>
            <p>{locations[currentLocation].type}</p>
            <p>{locations[currentLocation].dimension}</p>
            <p>{locations[currentLocation].residents}</p>
            </div>
        )}    

    </>
)

}
export default Locations