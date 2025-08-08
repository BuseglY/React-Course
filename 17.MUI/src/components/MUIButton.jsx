import { Button } from '@mui/material'
import React from 'react'
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DoneOutlineIcon from '@mui/icons-material/DoneOutline';

function MUIButton() {
    return (
        <div>
            <div style={{ marginBottom: '50px' }}>
                <Button variant='text'>KAYDOL</Button>
                <Button variant='contained'>KAYDOL</Button>
                <Button variant='outlined'>KAYDOL</Button>
            </div>
            <div style={{ marginBottom: '50px' }}>
                <Button color='primary'>Giriş Yap</Button>
                <Button color='error'>Giriş Yap</Button>
                <Button color='info'>Giriş Yap</Button>
                <Button color='secondary'>Giriş Yap</Button>
                <Button color='success' variant='contained'>Giriş Yap</Button>
                <Button size='small' variant='contained' color='warning'>Geri Dön</Button>
                <Button size='medium' variant='contained' color='warning'>Geri Dön</Button>
            </div>
            <div style={{ marginBottom: '50px' }}>
                <Button size='large' variant='contained' color='error' startIcon={<AddCircleIcon />}>ADD</Button>
                <Button size='large' variant='contained' color='error' endIcon={<DoneOutlineIcon />}
                    onClick={() => alert('Process completed!')}>FINISH</Button>
            </div>
        </div>
    )
}

export default MUIButton