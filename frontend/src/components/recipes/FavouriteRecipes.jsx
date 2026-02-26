import { useEffect, useState, useContext } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Collapse,
  Stack
} from "@mui/material";
import CreateCollectionForm from "./createCollecction.jsx";
import CollectionCard from "./CollectionCard.jsx";

import { AuthContext } from "../../context/auth.jsx";

export default function CollectionPage({ }) {
  const [collections, setCollections] = useState([]);
  const { baseApi, isAuthenticated } = useContext(AuthContext);
  const [openCollection, setOpenCollection] = useState(null);

  const recipeDelete = async (recipeId,favouriteId,collectionId) => {
    try {
       
      let res = await baseApi.delete("favourite/"+favouriteId, {
        headers: {
          token: localStorage.getItem("token"),
          logged: isAuthenticated

        }
      });

      if (res.status === 200) {
        setCollections((prev) =>
          prev.map((c) => {
            if (c.id === collectionId) {
              return {
                ...c,
                favourites: c.favourites.filter(
                  (f) => f.recipe.id !== recipeId
                ),
              };
            }
            return c;
          })
        );
        localStorage.setItem("collections",JSON.stringify((JSON.parse(localStorage.getItem("collections"))).map(c=>{
          if(c.id===collectionId){
            return {...c,favourites:c.favourites.filter(r=>r!=recipeId)};
          }
          return c;
        })))
      }
    } catch (error) {
      console.log(error);
    }
  }
  const collectionDelete=async(collectionId)=>{
    try {
      let res=await baseApi.delete("collection/"+collectionId,{
        headers:{token:localStorage.getItem("token"),
        logged:isAuthenticated}
      })
       if(res.status===200){
        setCollections(prev=>{
         return prev.filter(c=>c.id!==collectionId);
       });
       localStorage.setItem("collections",JSON.stringify(((JSON.parse(localStorage.getItem("collections")))).filter(c=>c.id!==collectionId)));
       }
    } catch (error) {
      console.log(error);
    }
  }

  const handleToggle = (id) => {
    setOpenCollection(openCollection === id ? null : id);
  };
  const getFavourite = async () => {
    try {
      let res = await baseApi.get("favourite", {
        headers: {
          token: localStorage.getItem("token"),
          logged: true
        }
      });

      setCollections(res.data.collections)
    } catch (error) {
      console.log(error);
    }
  }
  const handleAddCollection = (newCollection) => {
    setCollections((prev) => [...prev, newCollection]);
  };
  useEffect(() => {
    getFavourite();
  }, [])

  return (
    <Box p={3}>
      <CreateCollectionForm onAdd={handleAddCollection} />



      <Stack spacing={3}>
        {collections.map((collection) => (
          <Card key={collection.id} sx={{
            borderRadius: 4, boxShadow: 3, transition: "0.3s",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 6
            }
          }}>
            <CardContent>

              {/* Header */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="h6" fontWeight="600">
                  {collection.name}
                </Typography>
                <Button sx={{ background: "red", marginLeft: "auto", }} variant="contained" onClick={()=>collectionDelete(collection.id)}>
                  Delete
                </Button>
                <Button
                  size="small"
                  onClick={() => handleToggle(collection.id)}
                >
                  {openCollection === collection.id
                    ? "View Less"
                    : "View More"}
                </Button>
              </Box>

              {/* Recipes Section */}
              <Collapse in={openCollection === collection.id}>
                <Box mt={2}>
                  {collection.favourites.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                      No recipes in this collection
                    </Typography>
                  ) : (
                    <Grid container spacing={2} >
                      {collection.favourites.map((fav) => (
                        <Grid item xs={12} sm={6} md={4} key={fav.id} sx={{ width: "100%" }}>
                          <CollectionCard item={fav.recipe} onDelete={() =>{ 
                            recipeDelete(fav.recipe.id,fav.id,collection.id)}} />
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </Box>
              </Collapse>

            </CardContent>
          </Card>
        ))}
      </Stack>

    </Box>
  );
}