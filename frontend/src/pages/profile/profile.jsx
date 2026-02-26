import { useState,useEffect } from "react";
import { Box, Grid } from "@mui/material";
import ProfileHeader from "./ProfielHeader.jsx";
import Body from "./body.jsx";
import {useParams} from "react-router-dom";
export default function Profile() {
  let {id}=useParams();
  const [owner,setOwner]=useState(false);
    
  useEffect(()=>{
    let ownerId=JSON.parse(localStorage.getItem("profile"))?.id||"";
    setOwner(ownerId===id);
   
  },[id]);
  return (
    <Box sx={{ bgcolor: "#121212", minHeight: "100vh", p: { xs: 2, md: 4 } ,border:"1px solid red" }}>
      
      <ProfileHeader />

      <Body  owner={owner}/>
    </Box>
  );
}