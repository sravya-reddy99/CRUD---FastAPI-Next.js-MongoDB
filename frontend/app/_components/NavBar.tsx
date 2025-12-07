import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';

export default function NavBar()  {
    return (
    <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
            <Toolbar className='flex justify-between'>
            <Link href={`/`}><Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Books
            </Typography></Link>
            <Link href={`/book/add`}>
            <Button color="inherit">Add Book</Button> </Link>
            </Toolbar>
        </AppBar>
    </Box>
    )
}