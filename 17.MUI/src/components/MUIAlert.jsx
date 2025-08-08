import React from 'react'
import { Alert, AlertTitle } from '@mui/material';

function MUIAlert() {
    return (
        <div style={{ margin: '100px' }}>
            <Alert sx={{ width: '250px' }} severity='info'>Bilgilendirme mesajı!</Alert>
            <Alert sx={{ width: '250px' }} severity='warning'>UYARI!</Alert>
            <Alert sx={{ width: '250px' }} severity='error' variant='filled'>Hata mesajı</Alert>
            <Alert sx={{ width: '250px', marginTop: '5px' }} severity='success' variant='standard'>
                <AlertTitle sx={{ height: '15px' }}>ONAY</AlertTitle>
                Onay mesajı
            </Alert>
        </div>
    )
}

export default MUIAlert