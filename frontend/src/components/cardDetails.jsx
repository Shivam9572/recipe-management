import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";

import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/auth.jsx";
import { useParams } from "react-router-dom";
import ComplexCard from "./complexCard.jsx";
import Review from "./review.jsx";

const labels = {
  0.5: "Useless",
  1: "Useless+",
  1.5: "Poor",
  2: "Poor+",
  2.5: "Ok",
  3: "Ok+",
  3.5: "Good",
  4: "Good+",
  4.5: "Excellent",
  5: "Excellent+",
};

export default function CardDetails() {
  let { id } = useParams();
  let [ratingvalue, setRatingValue] = useState(2.5);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recipe, setRecipe] = useState({});
  const { baseApi } = useContext(AuthContext);

  const getRecipe = async () => {
    try {
      const res = await baseApi.get(`recipe/${id}`, {
        headers: {
          token: `${localStorage.getItem("token")}`,
          logged: localStorage.getItem("token") ? true : false,
        },
      });

      if (res.status !== 200) throw new Error("Error fetching");

      const data = res.data;
      
      setRecipe(data.message);

      setRatingValue(data.message.averagerating || 0);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipe();
    
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" textAlign="center" mt={5}>
        {error}
      </Typography>
    );
  }

  return (
    <Box sx={{ maxWidth: 1100, margin: "auto", p: 3 }}>

      {/* Top Card */}
      <ComplexCard recipe={recipe} />

      <Divider sx={{ my: 4 }} />

      {/* Ingredients + Instructions */}
      <Grid container spacing={4}>

        {/* Ingredients */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h5" color="error" gutterBottom>
              Ingredients
            </Typography>

            <ul style={{ paddingLeft: "20px" }}>
              {recipe.ingredients &&
                Object.entries(recipe.ingredients).map(([item, quantity], index) => (
                  <li key={index} style={{ marginBottom: "8px" }}>
                    {item} - {quantity}
                  </li>
                ))}
            </ul>
          </Paper>
        </Grid>

        {/* Instructions */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h5" color="error" gutterBottom>
              Instructions
            </Typography>

            <ol style={{ paddingLeft: "20px" }}>
              {recipe.instructions &&
                recipe.instructions.map((step, index) => (
                  <li key={index} style={{ marginBottom: "10px" }}>
                    {step}
                  </li>
                ))}
            </ol>
          </Paper>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Rating Section */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h5" color="error" gutterBottom>
          Rating
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Rating
            value={ratingvalue}
            readOnly
            precision={0.5}
            emptyIcon={
              <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
            }
          />
          <Typography>{labels[ratingvalue]}</Typography>
        </Box>
      </Paper>

      <Divider sx={{ my: 4 }} />

      {/* Comments */}
      <Typography variant="h5" color="error" gutterBottom>
        Comments
      </Typography>

      <Review id={id} />

    </Box>
  );
}