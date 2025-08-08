import React from 'react'
import TextField from '@mui/material/TextField';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { InputAdornment } from '@mui/material';

function MUITextField() {
    return (
        <div>
            <div>
                <TextField label='Name' variant='outlined' />
                <TextField label='Name' variant='filled' />
                <TextField label='Name' variant='standard' />
            </div>
            <div style={{ marginBottom: '30px' }}>
                <TextField label='Name' variant='filled' color='error' />
            </div>
            <div style={{ marginBottom: '30px' }}>
                <TextField label='Name' variant='filled' color='error' helperText='Enter name' />
                <TextField label='Surname' variant='filled' color='info' helperText='Enter surname' />
            </div>
            <div style={{ marginBottom: '30px' }}>
                <TextField inputProps={{ readOnly: true }} value='BUSE' variant='filled' color='error' />
                <TextField label='Personel' disabled='true' variant='filled' color='info' helperText='Do not write' />
            </div>
            <div style={{ marginBottom: '30px' }}>
                <TextField InputProps={{
                    startAdornment: <InputAdornment position='start'><AccountCircleIcon /></InputAdornment>
                }}
                    variant='outlined' />
            </div>
            <div style={{ marginBottom: '30px' }}>
                <TextField label='İsminizi giriniz' InputProps={{
                    endAdornment: <InputAdornment position='end'><AccountCircleIcon /></InputAdornment>
                }}
                    variant='outlined' />
            </div>
            <div style={{ marginBottom: '30px' }}>
                <TextField label='İsminizi giriniz' size='small'
                    variant='outlined' />
                <TextField label='İsminizi giriniz' size='medium'
                    variant='outlined' />
            </div>
        </div>
    )
}

export default MUITextField