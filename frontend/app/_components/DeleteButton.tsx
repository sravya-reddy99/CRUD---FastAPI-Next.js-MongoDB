"use client"
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteBooK } from '../api/books';
import { useRouter } from 'next/navigation';

export default function DeleteButton(props: {id: string | undefined}) {
    const router = useRouter()
    const handleClick = async () => {
        const confirmed = confirm("Are you sure?")
        if (confirmed) {
            await deleteBooK(props.id)
            router.refresh()
        }
    }
    return (
        <Button variant="outlined" startIcon={<DeleteIcon />} onClick = {handleClick}>
             Delete
        </Button>
    )
}