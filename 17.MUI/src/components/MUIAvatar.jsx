import { Avatar, Stack } from '@mui/material'
import me from '../image/BY-CV-PHOTO.png'
import React from 'react'

function MUIAvatar() {
    return (
        <Stack spacing={2}>
            <Avatar src={me} sx={{ width: 50, height: 50 }}></Avatar>
            <Avatar>B</Avatar>
            <Avatar sx={{ bgcolor: 'red' }}>Ö</Avatar>
            <Avatar sx={{ bgcolor: 'purple', width: 30, height: 30 }}>T</Avatar>
        </Stack>
    )
}

export default MUIAvatar