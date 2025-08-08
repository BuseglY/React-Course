import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';

function MUITooltip() {
    return (
        <div style={{ margin: '200px' }}>
            <Tooltip title="silmek için tıklayınız" placement='right-end'>
                <IconButton>
                    <DeleteIcon />
                </IconButton>
            </Tooltip>
        </div>

    )
}

export default MUITooltip