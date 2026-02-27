import { useState, useEffect } from "react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Grid,
  TextField,
  Button,
  Typography,
  Paper,
  IconButton,
  Box,
  MenuItem,
  CardMedia
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { motion } from "framer-motion";
import {AuthContext} from "../../context/auth.jsx";

export default function EditRecipe() {
   const navigate=useNavigate();
    const {baseApi}=useContext(AuthContext);
  const [formData, setFormData] = useState({});
  const [ingredients, setIngredients] = useState([]);
  const [instructions, setInstructions] = useState([]);
  const [preview, setPreview] = useState("");

  const [newIngredient, setNewIngredient] = useState({ item: "", quantity: "" });
  const [newStep, setNewStep] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("recipe"));
    if (stored) {
      setFormData(stored);
      setPreview(stored.image);

      const ingArray = Object.entries(stored.ingredients || {}).map(
        ([key, value]) => ({ item: key, quantity: value })
      );

      setIngredients(ingArray);
      setInstructions(stored.instructions || []);
    }
  }, []);

  // -------- CATEGORY / DIFFICULTY / TIME --------
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // -------- INGREDIENT --------
  const addIngredient = () => {
    if (!newIngredient.item || !newIngredient.quantity) return;
    setIngredients([...ingredients, newIngredient]);
    setNewIngredient({ item: "", quantity: "" });
  };

  const deleteIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const updateIngredient = (index, field, value) => {
    const updated = [...ingredients];
    updated[index][field] = value;
    setIngredients(updated);
  };

  // -------- INSTRUCTION --------
  const addStep = () => {
    if (!newStep) return;
    setInstructions([...instructions, newStep]);
    setNewStep("");
  };

  const deleteStep = (index) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const updateStep = (index, value) => {
    const updated = [...instructions];
    updated[index] = value;
    setInstructions(updated);
  };

  // -------- IMAGE --------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFormData({ ...formData, image: file });
    }
  };

  // -------- SUBMIT --------
  const handleSubmit = async() => {
    const ingredientObject = {};
    ingredients.forEach((ing) => {
      ingredientObject[ing.item] = ing.quantity;
    });

    let finalData = {
      ...formData,
      ingredients: ingredientObject,
      instructions
    };
    
     delete finalData["createdAt"];
      delete finalData["updatedAt"];
      delete finalData["userId"];
       delete finalData["averagerating"];
       
    finalData=new Object(finalData);
   
     try {
       let res= await baseApi.put("/recipe/"+finalData.id,finalData,{
            headers:{
                token:localStorage.getItem("token"),
                logged:true,
                "Content-Type":"multipart/form-data"
            }
        });
        localStorage.removeItem("recipe");
        if(res.status==200){
           let profile=JSON.parse(localStorage.getItem("profile"));
            navigate("/profile/"+profile/id);
            return;
        }
     } catch (error) {
        console.log(error);
     }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }} elevation={3}>
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Edit Recipe
        </Typography>

        <Grid container spacing={3}>

          {/* IMAGE */}
          <Grid item xs={12}>
            <CardMedia
              component="img"
              image={preview}
              sx={{ height: 300, objectFit: "cover", borderRadius: 2 }}
            />
            <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
              Change Image
              <input hidden type="file" onChange={handleImageChange} />
            </Button>
          </Grid>

          {/* CATEGORY / DIFFICULTY / TIME */}
          <Grid item xs={12} md={4}>
            <TextField
              select
              label="Category"
              name="category"
              value={formData.category || ""}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="veg">Veg</MenuItem>
              <MenuItem value="non-veg">Non-Veg</MenuItem>
              <MenuItem value="vegan">Vegan</MenuItem>
              <MenuItem value="gluten-free">Gluten-Free</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              label="Difficulty"
              name="difficulty"
              value={formData.difficulty || ""}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="easy">Easy</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="hard">Hard</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              label="Cooking Time (mins)"
              name="cookingTime"
              type="number"
              value={formData.cookingTime || ""}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          {/* INGREDIENT LIST */}
          <Grid item xs={12}>
            <Typography variant="h6">Ingredients</Typography>

            {ingredients.map((ing, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box display="flex" gap={2} mt={2}>
                  <TextField
                    label="Item"
                    value={ing.item}
                    onChange={(e) =>
                      updateIngredient(index, "item", e.target.value)
                    }
                    fullWidth
                  />
                  <TextField
                    label="Quantity"
                    value={ing.quantity}
                    onChange={(e) =>
                      updateIngredient(index, "quantity", e.target.value)
                    }
                    fullWidth
                  />
                  <IconButton onClick={() => deleteIngredient(index)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </motion.div>
            ))}

            <Box display="flex" gap={2} mt={3}>
              <TextField
                label="Item"
                value={newIngredient.item}
                onChange={(e) =>
                  setNewIngredient({ ...newIngredient, item: e.target.value })
                }
                fullWidth
              />
              <TextField
                label="Quantity"
                value={newIngredient.quantity}
                onChange={(e) =>
                  setNewIngredient({ ...newIngredient, quantity: e.target.value })
                }
                fullWidth
              />
              <Button variant="contained" onClick={addIngredient}>
                Add
              </Button>
            </Box>
          </Grid>

          {/* INSTRUCTIONS */}
          <Grid item xs={12}>
            <Typography variant="h6">Instructions</Typography>

            {instructions.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box display="flex" gap={2} mt={2}>
                  <TextField
                    label={`Step ${index + 1}`}
                    value={step}
                    onChange={(e) => updateStep(index, e.target.value)}
                    fullWidth
                  />
                  <IconButton onClick={() => deleteStep(index)}>
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </motion.div>
            ))}

            <Box display="flex" gap={2} mt={3}>
              <TextField
                label="New Step"
                value={newStep}
                onChange={(e) => setNewStep(e.target.value)}
                fullWidth
              />
              <Button variant="contained" onClick={addStep}>
                Add
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={handleSubmit}
            >
              Update Recipe
            </Button>
          </Grid>

        </Grid>
      </Paper>
    </Container>
  );
}