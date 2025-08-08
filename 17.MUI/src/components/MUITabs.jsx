import { Box, Tab, Tabs } from '@mui/material'
import React, { useEffect, useState } from 'react'
import CustomTabPanel from './CustomTabPanel';

function MUITabs() {
    const [value, setValue] = useState(0);
    const handleChange = (event, newValue) => {
        setValue(newValue);
    }
    return (
        <Box sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Kişisel Bilgiler" />
                    <Tab label="Eğitim Bilgileri" />
                    <Tab label="İletişim" />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                Busegül Yılmaz
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                MAKÜ
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
                busegly@outlook.com
            </CustomTabPanel>
        </Box>
    )
}

export default MUITabs