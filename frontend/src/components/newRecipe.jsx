import { useState, useContext,useEffect } from "react";
import { AuthContext } from "../context/auth.jsx";
import { useNavigate } from "react-router-dom";
import {
    Grid,
    TextField,
    Button,
    MenuItem,
    Paper,
    IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
export default function AddRecipe() {
    const navigate = useNavigate();
    const { isAuthenticated,baseApi } = useContext(AuthContext);

    const [recipe, setRecipe] = useState({
        title: "",
        description: "",
        cookingTime: "",
        servings: "",
        category: "",
        difficulty: "",
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [ingredientKey, setIngredientKey] = useState("");
    const [ingredientValue, setIngredientValue] = useState("");
    const [ingredients, setIngredients] = useState({});

    const [instruction, setInstruction] = useState("");
    const [instructions, setInstructions] = useState([]);



    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleAddIngredient = () => {
        if (!ingredientKey || !ingredientValue) return;
        setIngredients({
            ...ingredients,
            [ingredientKey]: ingredientValue,
        });
        setIngredientKey("");
        setIngredientValue("");
    };

    const handleDeleteIngredient = (key) => {
        const updated = { ...ingredients };
        delete updated[key];
        setIngredients(updated);
    };

    const handleAddInstruction = () => {
        if (!instruction) return;
        setInstructions([...instructions, instruction]);
        setInstruction("");
    };

    const handleDeleteInstruction = (index) => {
        setInstructions(instructions.filter((_, i) => i !== index));
    };

    const handleEditInstruction = (index) => {
        setInstruction(instructions[index]);
        handleDeleteInstruction(index);
    };
    const handleSubmit = async () => {
       
     
   
        try {
            const formData = new FormData();

            // Basic Fields
            formData.append("title", recipe.title);
            formData.append("description", recipe.description);
            formData.append("cookingTime", recipe.cookingTime);
            formData.append("servings", recipe.servings);
            formData.append("category", recipe.category);
            formData.append("difficulty", recipe.difficulty);

            // Ingredients Object → Convert to JSON String
            formData.append("ingredients", JSON.stringify(ingredients));

            // Instructions Array → Convert to JSON String
            formData.append("instructions", JSON.stringify(instructions));

            // Image
            if (image) {
                formData.append("image", image);
            }

            const res = await baseApi.post(
                "recipe",
                formData,
                {
                    headers: {
                        logged:true,
                        token: localStorage.getItem("token"),
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            alert("successfully Post")
            navigate("/");
            

        } catch (error) {
            console.error("Error:", error.response?.data || error.message);
        }
    };
   useEffect(()=>{
    if (!isAuthenticated) {
        navigate("/auth");
        
    }
   },[])

    return (
        <Grid
            container
            justifyContent="center"
            className="bg-gray-100 min-h-screen p-4"
        >
            <Paper className="w-full max-w-3xl p-6 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-center mb-6">
                    Add New Recipe
                </h1>

                {/* Basic Info */}
                <div className="grid gap-4">
                    <TextField
                        label="Title"
                        fullWidth
                        value={recipe.title}
                        onChange={(e) =>
                            setRecipe({ ...recipe, title: e.target.value })
                        }
                    />

                    <TextField
                        label="Description"
                        multiline
                        rows={3}
                        fullWidth
                        value={recipe.description}
                        onChange={(e) =>
                            setRecipe({ ...recipe, description: e.target.value })
                        }
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                        <TextField
                            label="Cooking Time (min)"
                            type="number"
                            value={recipe.cookingTime}
                            onChange={(e) =>
                                setRecipe({ ...recipe, cookingTime: e.target.value })
                            }
                        />
                        <TextField
                            label="Servings"
                            type="number"
                            value={recipe.servings}
                            onChange={(e) =>
                                setRecipe({ ...recipe, servings: e.target.value })
                            }
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <TextField
                            select
                            label="Category"
                            value={recipe.category}
                            onChange={(e) =>
                                setRecipe({ ...recipe, category: e.target.value })
                            }
                        >
                            <MenuItem value="veg">Veg</MenuItem>
                            <MenuItem value="non-veg">Non-Veg</MenuItem>
                            <MenuItem value="vegan">Vegan</MenuItem>
                            <MenuItem value="gluten-free">Gluten Free</MenuItem>
                        </TextField>

                        <TextField
                            select
                            label="Difficulty"
                            value={recipe.difficulty}
                            onChange={(e) =>
                                setRecipe({ ...recipe, difficulty: e.target.value })
                            }
                        >
                            <MenuItem value="easy">Easy</MenuItem>
                            <MenuItem value="medium">Medium</MenuItem>
                            <MenuItem value="hard">Hard</MenuItem>
                        </TextField>
                    </div>
                </div>

                {/* Ingredients Section */}
                <div className="mt-6">
                    <h2 className="font-semibold mb-2">Ingredients</h2>

                    <div className="flex gap-2 flex-wrap">
                        <TextField
                            label="Ingredient"
                            value={ingredientKey}
                            onChange={(e) => setIngredientKey(e.target.value)}
                        />
                        <TextField
                            label="Quantity"
                            value={ingredientValue}
                            onChange={(e) => setIngredientValue(e.target.value)}
                        />
                        <Button
                            variant="contained"
                            onClick={handleAddIngredient}
                        >
                            Add
                        </Button>
                    </div>

                    {/* Ingredient List */}
                    <div className="mt-4 space-y-2">
                        {Object.entries(ingredients).map(([key, value]) => (
                            <div
                                key={key}
                                className="flex justify-between items-center bg-gray-200 p-2 rounded"
                            >
                                <span>{key} : {value}</span>
                                <IconButton
                                    onClick={() => handleDeleteIngredient(key)}
                                >
                                    <DeleteIcon color="error" />
                                </IconButton>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Instructions Section */}
                <div className="mt-6">
                    <h2 className="font-semibold mb-2">Instructions</h2>

                    <div className="flex gap-2 flex-wrap">
                        <TextField
                            label="Instruction"
                            fullWidth
                            value={instruction}
                            onChange={(e) => setInstruction(e.target.value)}
                        />
                        <Button
                            variant="contained"
                            onClick={handleAddInstruction}
                        >
                            Add
                        </Button>
                    </div>

                    <div className="mt-4 space-y-2">
                        {instructions.map((inst, index) => (
                            <div
                                key={index}
                                className="flex justify-between items-center bg-gray-200 p-2 rounded"
                            >
                                <span>{index + 1}. {inst}</span>
                                <div>
                                    <IconButton
                                        onClick={() => handleEditInstruction(index)}
                                    >
                                        <EditIcon color="primary" />
                                    </IconButton>
                                    <IconButton
                                        onClick={() => handleDeleteInstruction(index)}
                                    >
                                        <DeleteIcon color="error" />
                                    </IconButton>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 text-start">
                    <Button
                        variant="contained"
                        component="label"
                        sx={{ mt: 2 }}
                    >
                        Upload Image
                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </Button>

                    {/* Preview */}
                    {preview && (
                        <img
                            src={preview}
                            alt="Preview"
                            style={{
                                width: "100%",
                                marginTop: "15px",
                                borderRadius: "8px"
                            }}
                        />
                    )}
                </div>

                {/* Submit */}
                <div className="mt-6 text-center">
                    <Button variant="contained" color="success" onClick={()=>handleSubmit()}>
                        Submit Recipe
                    </Button>
                </div>
            </Paper>
        </Grid>
    );
}