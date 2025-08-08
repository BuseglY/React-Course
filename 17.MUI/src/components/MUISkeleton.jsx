import { Skeleton } from '@mui/material'
import dog from '../image/dog.jpeg'
import React, { useEffect, useState } from 'react'

function MUISkeleton() {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 2500)
    }, [])
    return (
        <div>
            {
                loading ? <Skeleton width={150} height={50} variant='rounded' animation='wave'></Skeleton>
                    : <img src={dog} width={150} height={50} />
            }

        </div>
    )
}

export default MUISkeleton