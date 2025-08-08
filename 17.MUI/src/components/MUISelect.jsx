import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import React, { useState } from 'react'

function MUISelect() {
    // const [currency, setCurrency] = useState('');
    const [currencies, setCurrencies] = useState([]);
    console.log(currencies)
    return (
        <div>
            {/* <FormControl sx={{ width: '150px' }}>
                <InputLabel>Para Birimi</InputLabel>
                <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                    <MenuItem value='TRY'>Türk Lirası</MenuItem>
                    <MenuItem value='USD'>Dolar</MenuItem>
                    <MenuItem value='EUR'>EURO</MenuItem>
                </Select>
            </FormControl> */}
            <TextField
                SelectProps={{ multiple: true }}
                sx={{ width: '150px' }} value={currencies} onChange={(e) => setCurrencies(e.target.value)} label='Para Birimi' select>
                <MenuItem value='TRY'>Türk Lirası</MenuItem>
                <MenuItem value='USD'>Dolar</MenuItem>
                <MenuItem value='EUR'>EURO</MenuItem>
            </TextField>
        </div>
    )
}

export default MUISelect