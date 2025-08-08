import React from 'react'
import dog from '../image/dog.jpeg'
import { Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material'

function MUICard() {
    return (
        <div>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    component='img'
                    alt='2 Dog'
                    height='200'
                    image={dog}
                >
                </CardMedia>
                <CardContent>
                    <Typography gutterBottom variant='h5' component='div'>Labrador</Typography>
                    <Typography variant='body2' color='text.secondary'>
                        Two Yellow Labrador Retriever Puppies
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum, unde tempore ut excepturi quia laboriosam blanditiis quos placeat cum, ratione amet beatae magni accusantium debitis impedit eum molestias voluptate minus.
                    </Typography>
                </CardContent>
                <CardActions>
                    <Button size='small'>Satın Al</Button>
                    <Button size='small'>İletişim</Button>
                </CardActions>
            </Card>
        </div>
    )
}

export default MUICard