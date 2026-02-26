import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import { grey, red } from "@mui/material/colors";
import { useEffect } from "react";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../context/auth.jsx';
import { Popover, List, ListItemButton, ListItemText } from "@mui/material";



export default function ComplexCard({ recipe }) {
  const { baseApi, isAuthenticated } = useContext(AuthContext);
  let [collections, setCollections] = isAuthenticated ? useState((JSON.parse(localStorage.getItem("collections")))) : useState([]);
  const [saveFavourite, setSaveFavorite] = useState({});
  
  const [favourite, setFavourite] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);


  const open = Boolean(anchorEl);

   const navigate = useNavigate();

  const handleProfile = () => {
    navigate(`/profile/${recipe?.user?.id}`);
  };

  const handleFavouriteClick = (event) => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }
    if (favourite) {

      alert("already favourite in " + saveFavourite.name);
      return;
    }
    setAnchorEl(event.currentTarget);
    console.log(collections);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleAddToCollection = async (id) => {

    try {
      handleClose();
      if (favourite) {

        alert("already favourite in " + saveFavourite.name);
        return;
      }

      let res = await baseApi.post("favourite/" + id, { recipeId: recipe.id }, {
        headers: {
          token: localStorage.getItem("token"),
          logged: isAuthenticated
        }
      });
      if (res.status != 200) {
        alert(res.data.message);
        return;
      }

      collections.forEach((e) => {
        if (e["id"] == id) {
          e.favourites.push(recipe.id)
        }
      });
      localStorage.setItem("collections", JSON.stringify(collections));
      setFavourite(true);


      collections[id].favourites.push(recipe.id);
      localStorage.setItem("collections", JSON.stringify(collections));
      setCollections(collections);

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    
    collections.forEach(element => {
      element.favourites.forEach(f => {
        if (f == recipe.id) {
          let data = { id: element.id, name: element.name }
          setSaveFavorite(data);

          setFavourite(true);

          return;
        }
      })
    });
    return (() => {
      setCollections(JSON.parse(localStorage.getItem("collections")) || []);
    })
  }, []);
 
  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 900,
        margin: "auto",
        borderRadius: 4,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": {
          boxShadow: 8,
        },
      }}
    >
      {/* Header */}
      <CardHeader
        avatar={
          <IconButton onClick={handleProfile} sx={{ p: 0 }}>
            <Avatar
              src={recipe?.user?.ProfileImage || ""}
              sx={{ bgcolor: red[500], cursor: "pointer" }}
            >
              {!recipe?.user?.ProfileImage &&
                (recipe?.user?.name?.[0]?.toUpperCase() || "U")}
            </Avatar>
          </IconButton>
        }
        action={
          <IconButton>
            <MoreVertIcon />
          </IconButton>
        }
        title={
          <Typography variant="h6" fontWeight="bold">
            {recipe?.title}
          </Typography>
        }
        subheader={
          recipe?.createdAt
            ? new Date(recipe.createdAt).toLocaleDateString()
            : ""
        }
      />

      {/* Image */}
      <CardMedia
        component="img"


        image={recipe.image}
        alt={recipe?.title}
        sx={{
          objectFit: "cover",
          width: '20rem',
          height: "20rem",
          margin: 'auto'
        }}
      />

      {/* Content */}
      <CardContent>
        <Typography variant="body1" color="text.secondary" mb={2}>
          {recipe?.description}
        </Typography>

        {/* Extra Info Chips */}
        <Stack direction="row" spacing={2} flexWrap="wrap">
          {recipe?.cookingTime && (
            <Chip
              icon={<AccessTimeIcon />}
              label={`${recipe.cookingTime} mins`}
              color="primary"
              variant="outlined"
            />
          )}

          {recipe?.servings && (
            <Chip
              icon={<RestaurantIcon />}
              label={`${recipe.servings} servings`}
              color="secondary"
              variant="outlined"
            />
          )}

          {recipe?.category && (
            <Chip label={recipe.category} color="success" />
          )}

          {recipe?.difficulty && (
            <Chip label={recipe.difficulty} color="warning" />
          )}
        </Stack>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ justifyContent: "space-between", px: 2 }}>
        <Stack direction="row" spacing={1}>
          <IconButton onClick={(e) => handleFavouriteClick(e)}>
            <FavoriteIcon sx={{ color: favourite ? "red" : null }} />
          </IconButton>
          <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
          >
            <List sx={{ minWidth: 200 }}>
              {collections.length === 0 ? (
                <ListItemText sx={{ p: 2 }} primary="No Collections" />
              ) : (
                collections.map((col) => (
                  <ListItemButton
                    sx={{ ":hover": { background: "grey" } }}
                    key={col.id}
                    onClick={() => handleAddToCollection(col.id)}
                  >
                    <ListItemText primary={col.name} />
                  </ListItemButton>
                ))
              )}
            </List>
          </Popover>
          <IconButton>
            <ShareIcon />
          </IconButton>
        </Stack>
      </CardActions>
    </Card>
  );
}