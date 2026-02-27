import { Card } from '@mui/material';
import ShareIcon from '@mui/icons-material/Share';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Navigate, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/auth';




export default function ResponsiveGrid({ title, description, id, image }) {
    const navigate = useNavigate();
    const {handleShare}=useContext(AuthContext);
    return (

        <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                component="img"
                alt="green iguana"

                sx={{ margin: "auto", width: "20rem", height: "20rem" }}
                image={image}
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {description}
                </Typography>
            </CardContent>
            <CardActions>
                <Button
                    size="small"
                    startIcon={<ShareIcon />}
                    onClick={()=>handleShare(id,title,description)}
                >
                    Share
                </Button>
                <Button size="small" onClick={() => navigate(`/recipe/${id}`)}>Learn More</Button>
            </CardActions>
        </Card>

    );
}