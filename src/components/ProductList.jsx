import { Link } from 'react-router-dom'
import React, { useContext } from 'react'
import { Context } from './context'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';


const ProductList = ({ sweets, toggleCart,filterSweets }) => {
    const { cart } = useContext(Context)
    return (
        <div>
            <Grid container spacing={3}>
                    {filterSweets.length>0?(filterSweets.map((sweet) => {
                        const isInCart = cart.some((item) => item.id === sweet.id)
                       
                        return (
                        <Grid  item key={sweet.id} size={{ xs: 6, md: 4, lg: 2, sm:6}}>
                            <Card  sx={{ marginTop: 10 }}>
                                <CardMedia
                                    sx={{    height:140 }}
                                    image={sweet.img}

                                    />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        {sweet.name}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        {sweet.price}
                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button size="small" component={Link} to={`/product/${sweet.id}`}>View Details</Button>
                                    <Button size="small" onClick={() => toggleCart(sweet)} sx={{ width: 100 }}>{isInCart ? 'Remove' : 'Add to cart'}</Button>
                                </CardActions>
                            </Card>

                    </Grid>
)})):(<p>No Match Found</p>)}
            </Grid>

           
        </div >
    )
}

export default ProductList