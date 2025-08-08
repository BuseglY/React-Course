import React from 'react'
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import { Badge } from '@mui/material';

function MUIBadge() {
    return (
        <div style={{ marginTop: '100px', marginLeft: '100px' }}>
            <Badge badgeContent={15} color='error' max={9} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
                <MarkEmailReadIcon />
            </Badge>
        </div>
    )
}

export default MUIBadge