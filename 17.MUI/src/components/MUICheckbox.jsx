import { Button, Checkbox, FormControl, FormControlLabel, FormGroup, FormLabel } from '@mui/material'
import React, { useState } from 'react'

function MUICheckbox() {
    const [isConfirm, setIsConfirm] = useState(false);

    const submit = () => {
        if (!isConfirm) {
            alert('Sözleşmeyi onaylayınız')
        }
        else {
            alert('Başarıyla gönderildi')
        }
    }
    return (
        <div>
            {/* <FormControl>
                <FormLabel>Eğitim Durumu</FormLabel>
                <FormGroup >
                    <FormControlLabel
                        control={<Checkbox defaultChecked disabled />}
                        label='İlkokul'
                        labelPlacement='end'></FormControlLabel>
                    <FormControlLabel
                        control={<Checkbox />}
                        label='Lise'
                        labelPlacement='end'></FormControlLabel>
                    <FormControlLabel
                        control={<Checkbox />}
                        label='Üniversite'
                        labelPlacement='end'></FormControlLabel>
                </FormGroup>
            </FormControl> */}
            <FormControl component='fieldset'>
                <FormGroup >
                    <FormControlLabel
                        control={<Checkbox checked={isConfirm} onChange={(e) => setIsConfirm(e.target.checked)} />}
                        label='Kullanım koşullarını kabul ediyorum'
                        labelPlacement='end'></FormControlLabel>
                    <Button onClick={submit} variant='contained'>Formu Gönder</Button>
                </FormGroup>
            </FormControl>
        </div>
    )
}

export default MUICheckbox