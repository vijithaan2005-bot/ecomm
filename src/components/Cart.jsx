import React,{ useContext } from "react"
import { Context } from "./context"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';


const Cart=()=>{
    const {cart}=useContext(Context)
    return(
        <div >
            
            <h2>Cart</h2>
            {cart.length>0?(
                cart.map((item)=>
                <p key={item.id}><CardMedia
                                    sx={{    height:250,  width:250}}
                                    image={item.img}

                                    />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        {item.name}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        {item.price}
                                    </Typography>
                                </CardContent></p>)):(<p> Cart is empty</p>)
            }
            
            
        </div>
        
    )
}


export default Cart