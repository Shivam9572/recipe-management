import { Paper, Typography, Grid, Rating, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth";
import { useContext } from "react";



export default function RecipeCard({ item,onDelete }) {
  const navigate=useNavigate();
  const {handleShare}=useContext(AuthContext);
  
  return (
    <Paper
      sx={{
        bgcolor: "#1e1e1e",
        p: 2,
        borderRadius: 3,
        width:"100%",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6
        }
      }}
    >
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "180px",
              height: "180px",
              objectFit: "cover",
              borderRadius: "12px"
            }}
          />
        </Grid>

        <Grid item xs={12} sm={8}>
          <Typography variant="h6" color="#ff7043">
            {item.title}
          </Typography>

          <Typography color="gray" mt={1}>
            {item.description}
          </Typography>

          <Rating value={item.averagerating || 0} readOnly />
        <Grid>
          <><Button onClick={()=>handleShare(item.id,item.title,item.description)}>Share</Button><Button onClick={()=>navigate("/recipe/"+item.id)}>More details</Button></>
        </Grid>
        <Grid>
          <><Button variant="contained" sx={{background:"red"}} onClick={onDelete}>Delete</Button></>
        </Grid>
        </Grid>
        
      </Grid>
    </Paper>
  );
}