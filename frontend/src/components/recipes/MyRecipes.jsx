import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/auth.jsx";
import { Grid, Stack, CircularProgress } from "@mui/material";
import RecipeCard from "./RecipeCard.jsx";
import { useParams } from "react-router-dom";

export default function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [owner, setOwner] = useState(false);
  const { isAuthenticated, baseApi } = useContext(AuthContext);
  const { id } = useParams();

  let getRecipe = async () => {

    let res = await baseApi.get('user/profile/recipe', {
      headers: {
        token: localStorage.getItem("token"),
        logged: isAuthenticated,
        userid: id
      }
    });
    setOwner(res.data.owner);
    setRecipes(res.data.recipes);
    setLoading(false);
  }
  useEffect(() => {
    getRecipe();
  }, [id])
  return (
    <Grid sx={{ height: '100%' }}>
      {loading ? <CircularProgress /> : <Stack spacing={3}>
        {recipes.map((item) => (
          <RecipeCard key={item.id} item={item} owner={owner} onDelete={(id) =>
            setRecipes(prev => prev.filter(r => r.id !== id))
          } />
        ))}
      </Stack>}
    </Grid>
  );
}