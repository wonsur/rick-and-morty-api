import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useEffect, useState } from "react";
import { TablePagination } from '@mui/material';
import type { ReactNode } from 'react';

// function createData(
//   name: string,
//   calories: number,
//   fat: number,
//   carbs: number,
//   protein: number,
// ) {
//   return { name, calories, fat, carbs, protein };
// }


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

interface Column {
  id: 'image' | 'name' | 'status' | 'type' | 'species' | 'gender' | 'origin';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
    {id: "image", label: "Image"},
    {id: "name", label: "Name"},
    {id: "status", label: "Status"},
    {id: "type", label: "Type"},
    {id: "species", label: "Species"},
    {id: "gender", label: "Gender"},
    {id: "origin", label: "Origin"}
]



// const rows = [
//   createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
//   createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
//   createData('Eclair', 262, 16.0, 24, 6.0),
//   createData('Cupcake', 305, 3.7, 67, 4.3),
//   createData('Gingerbread', 356, 16.0, 49, 3.9),
// ];

export default function CharactersTable() {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [characters, setCharacters] = useState<Character[]>([])
    const [dataCount, setDataCount] = useState(0);
    const [pageCount, setPageCount] = useState(0);
    // const [currentCharacter, setCurrentCharacter] = useState<number>(0);
    
    useEffect(() => {
        const fetchCharacters = async () => {
            const firstResponse = await fetch('https://rickandmortyapi.com/api/character')
            const firstData = await firstResponse.json();
            setDataCount(firstData.info.count);
            setCharacters(firstData.results);
            setPageCount((prevState) => prevState += 1);
            
            // for(let page = 2; page < firstData.info.pages; page++){
            //     const response = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
            //     const data = await response.json();
            //     setCharacters(prev => [...prev, ...data.results])
    
            // }
        }
        fetchCharacters()
    }, [])

    console.log(pageCount);
      const handleChangePage = (event: unknown, newPage: number) => {
    // if(newPage>page){
                fetch(`https://rickandmortyapi.com/api/character?page=${newPage + 1}`)
                .then(response => response.json())
                .then((data) =>{
                    setCharacters(prev => [...prev, ...data.results])
                })
            // }
        setPage(newPage);


  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
    <TableContainer component={Paper}>
      <Table sx={{ width: 700 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>Image</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Status</TableCell>
            <TableCell align="right">Type</TableCell>
            <TableCell align="right">Species</TableCell>
            <TableCell align="right">Gender</TableCell>
            <TableCell align="right">Origin</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
        {characters
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row: Character) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                    {columns.map((column) => {
                    let value: ReactNode;

                    switch (column.id) {
                        case 'image':
                            value = (
                                <img src={row.image}
                                style={{width: 50, height: 50}} />
                            )
                            break;
                        case 'origin':
                            value = row.origin.name;
                            break;
                        default:
                            value = row[column.id];
                    }
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
        </TableBody>
        {/* <TableBody>
          {characters.map((row, index) => (
            <TableRow
              key={characters[index].id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{characters[index].name}</TableCell>
              <TableCell align="right">{characters[index].type}</TableCell>
              <TableCell align="right">{characters[index].species}</TableCell>
              <TableCell align="right">{characters[index].gender}</TableCell>
              <TableCell align="right">{characters[index].origin?.name}</TableCell>
            </TableRow>
          ))}
        </TableBody> */}
      </Table>
    </TableContainer>
    <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={dataCount}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      </Paper>
  );
}
