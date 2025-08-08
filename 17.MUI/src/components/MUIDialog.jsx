import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'
import React, { useState } from 'react'

function MUIDialog() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const type = {
        YES: "YES",
        NO: "NO"
    }
    const result = (typeParam) => {
        console.log("Kullanıcı sonucu", typeParam)
        if (typeParam == type.YES) {
            console.log('Kullanıcı Evet girdi.')
        }
        else {
            console.log('Kullanıcı Hayır girdi.')
        }
        setDialogOpen(false);
    }
    return (
        <div>
            <Button onClick={() => setDialogOpen(true)}>Dialog</Button>
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                <DialogTitle>Soru</DialogTitle>
                <DialogContent>
                    <DialogContentText>Enes Bayramın eğitimleri başarılı mı?</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => result(type.YES)}>Evet</Button>
                    <Button onClick={() => result(type.NO)}>Hayır</Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}

export default MUIDialog