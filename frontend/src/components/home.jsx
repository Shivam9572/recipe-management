import { useEffect, useState } from "react";
import axios from "axios";
import Card from "./card";
import {
  Box,
  Grid,
  CircularProgress,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Paper,
  Typography
} from "@mui/material";

export default function Home() {

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    veg: false,
    nonVeg: false,
    easy: false,
    hard: false
  });

  const getRecipes = async (page = 1) => {
  try {
    setLoading(true);

    const res = await axios.get("http://localhost:5000/api/recipe", {
      params: {
        search,
        ...filters,
        page,
        limit: 20
      }
    });

    setRecipes(res.data.message);

  } catch (err) {
    console.log(err.message);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    getRecipes();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.checked
    });
    
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>

      {/* 🔎 Search Box Top Center */}
      <Box sx={{ mb: 4, display: "flex", justifyContent: "center" }}>
        <TextField
          label="Search Recipes..."
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: { xs: "100%", md: "50%" } }}
          
        />
        <Button variant="contained" sx={{background:"red" ,borderRadius:'1rem', marginInline:'3px'}} className="hover:bg-red-500" onClick={getRecipes}>Search</Button>
      </Box>
       <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 3,
              position: "sticky",
              top: 100
            }}
          >
            <Typography variant="h6" gutterBottom>
              Filters
            </Typography>

            <FormControlLabel
              control={<Checkbox name="veg" onChange={handleFilterChange} />}
              label="Veg"
            />
            <FormControlLabel
              control={<Checkbox name="nonVeg" onChange={handleFilterChange} />}
              label="Non-Veg"
            />
            <FormControlLabel
              control={<Checkbox name="easy" onChange={handleFilterChange} />}
              label="Easy"
            />
            <FormControlLabel
              control={<Checkbox name="hard" onChange={handleFilterChange} />}
              label="Hard"
            />

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              onClick={getRecipes}
            >
              Apply Filters
            </Button>
          </Paper>
        </Grid>
      <Grid container spacing={3}>

        {/* 🍽 Recipe Cards LEFT SIDE */}
        <Grid item xs={12} md={9} sx={{marginTop:"0.5rem"}}>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={3}>
              {recipes.map((recipe) => (
                <Grid item xs={12} sm={6} md={4} key={recipe.id}>
                  <Card
                    title={recipe.title}
                    description={recipe.description}
                    id={recipe.id}
                    image={recipe.image}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>

        {/* 🧾 Filters RIGHT SIDE */}
        

      </Grid>
    </Box>
  );
}