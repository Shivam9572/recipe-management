import { Paper, Typography, Stack } from "@mui/material";

export default function ProfileTabs({ activeTab, setActiveTab }) {
  return (
    <Paper sx={{ bgcolor: "#1e1e1e", p: 3, borderRadius: 3 }}>
      <Stack spacing={2}>
        <Typography
          sx={{
            cursor: "pointer",
            color: activeTab === "recipes" ? "#ff5722" : "white"
          }}
          onClick={() => setActiveTab("recipes")}
        >
          My Recipes
        </Typography>

        <Typography
          sx={{
            cursor: "pointer",
            color: activeTab === "favourites" ? "#ff5722" : "white"
          }}
          onClick={() => setActiveTab("favourites")}
        >
          Favourite Recipes
        </Typography>
      </Stack>
    </Paper>
  );
}