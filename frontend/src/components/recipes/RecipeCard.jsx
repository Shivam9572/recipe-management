import { Paper, Typography, Grid, Rating, Button } from "@mui/material";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth";

export default function RecipeCard({ item,owner,onDelete  }) {
  const {isAuthenticated,baseApi,handleShare}=useContext(AuthContext);
  const navigate=useNavigate();
  const deleteHandle=async()=>{
      try {
         let res=await baseApi.delete("recipe/"+item.id,{
          headers:{
            token:localStorage.getItem("token"),
            logged:isAuthenticated
          }
         });
         if(res.status==200){
          onDelete(item.id);
          
         }
      } catch (error) {
        console.log(error);
      }
  }
  const editHandle=()=>{
    try {
         localStorage.setItem("recipe",JSON.stringify(item));
         navigate("/recipe-edit");
      } catch (error) {
        console.log(error);
      }
  }
  return (
    <Paper
      sx={{
        bgcolor: "#1e1e1e",
        p: 2,
        borderRadius: 3,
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
              width: "100%",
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
          {owner?(<><Button variant="contained" sx={{background:"red", margin:"0.5rem"}} onClick={editHandle}>Edit</Button><Button variant="contained" sx={{background:"red"}} onClick={()=>deleteHandle()}>Delete</Button></>):null}
        </Grid>
        <Grid>
          <><Button onClick={()=>handleShare(item.id,item.title,item.description)}>Share</Button><Button onClick={()=>navigate("/recipe/"+item.id)}>More details</Button></>
        </Grid>
        </Grid>
        
      </Grid>
    </Paper>
  );
}