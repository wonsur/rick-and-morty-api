
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
// import Characters from './pages/Characters.tsx'
// import Locations from './pages/Locations.tsx'
import CharactersTable from './CharactersTable.tsx'


createRoot(document.getElementById('root')!).render(

<>
<CharactersTable></CharactersTable>
</>,
)
