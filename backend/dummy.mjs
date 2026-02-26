import Recipe from "./models/recipe.mjs";

const categories = ["veg", "non-veg", "vegan", "gluten-free"];
const difficulties = ["easy", "medium", "hard"];

function generateDummyRecipes(count = 20) {
  const recipes = [];

  for (let i = 1; i <= count; i++) {
    recipes.push({
      title: `Test Recipe ${i}`,
      description: `This is dummy description for recipe ${i}`,
      ingredients: [
        `Ingredient A${i}`,
        `Ingredient B${i}`,
        `Ingredient C${i}`
      ],
      instructions: [
        `Step 1 for recipe ${i}`,
        `Step 2 for recipe ${i}`,
        `Step 3 for recipe ${i}`
      ],
      cookingTime: Math.floor(Math.random() * 60) + 10,
      servings: Math.floor(Math.random() * 5) + 1,
      category: categories[Math.floor(Math.random() * categories.length)],
      difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
      image: `https://dummyimage.com/recipe${i}.jpg`,
      averagerating: 0,
      userId:"2e720688-8a44-4c71-85bb-2930c7742622"
    });
  }

  return recipes;
}

// Insert 100 recipes
export const insertDummyData = async () => {
  try {
    const data = generateDummyRecipes(100);
    await Recipe.bulkCreate(data);
    console.log("✅ 100 Dummy Recipes Inserted Successfully");
  } catch (error) {
    console.error("❌ Error inserting dummy data:", error);
  }
};


