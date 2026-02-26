import { useState,useContext } from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Stack
} from "@mui/material";
import {AuthContext} from "../../context/auth.jsx";

export default function CreateCollectionForm({ onAdd }) {
  const [name, setName] = useState("");
  const {baseApi,isAuthenticated} =useContext(AuthContext);
  const handleSubmit = async() => {
    if (!name.trim()) return;
    let res=await baseApi.post("/collection",{name},
      {headers:{
      token:localStorage.getItem("token"),
      logged:isAuthenticated
    }});
     if(res.status !== 200){
      
      alert(res.data.message);
    return;
   }
    const newCollection = {
      id: res.data.collection.id,
      name,
      favourites: []
    };
    let collections=JSON.parse(localStorage.getItem("collections"));
    collections.push(newCollection);
    console.log(collections);
    localStorage.setItem("collections",JSON.stringify(collections));
    onAdd(newCollection);
    setName("");
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, marginBottom:"1rem"}}>
      <Stack direction="row" spacing={2}>
        <TextField
          fullWidth
          label="Collection Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button variant="contained" onClick={handleSubmit}>
          Create
        </Button>
      </Stack>
    </Paper>
  );
}