import { CircularProgress, LinearProgress } from '@mui/material'
import React, { useEffect, useState } from 'react'

function MUIProgress() {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress === 100) {
                    return 0;
                }
                const plusValue = Math.floor(Math.random() * 100);
                return Math.min(oldProgress + plusValue, 100);
            })
        }, 500)
        return () => {
            clearInterval(timer);
        }
    }, [])

    return (
        <div>
            <CircularProgress></CircularProgress>
            <CircularProgress color='inherit' />
            <LinearProgress />
            <LinearProgress color='secondary' />
            <LinearProgress variant='determinate' value={15} />
            <br></br>
            <LinearProgress value={progress}></LinearProgress>
        </div>
    )
}

export default MUIProgress