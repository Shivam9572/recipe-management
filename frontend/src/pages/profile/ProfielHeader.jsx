import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../../context/auth.jsx";

import {
  Box,
  Grid,
  Avatar,
  Button,
  CircularProgress,
  Stack,
  Typography,
  Paper,
} from "@mui/material";

export default function Profile() {
  const navigate = useNavigate();
  const [following, setFollowing] = useState(false);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [followerCount,setFollowerCount]=useState(0);
  const [followingCount,setFollowingCount]=useState(0);
  const { isAuthenticated, baseApi } = useContext(AuthContext);
  const [owner, setOwner] = useState(false);
  const { id } = useParams();


  const getProfile = async () => {
    try {
      let res = await baseApi.get("user/profile", {
        headers: {
          logged: isAuthenticated,
          token: localStorage.getItem("token"),
          userid: id,

        },
      });
     
      setProfile(res.data.message);
      setOwner(res.data.owner);
      setFollowing(res.data.following);
      setFollowerCount(res.data.message.followersCount||0);
      setFollowingCount(res.data.message.followingCount||0)
      setLoading(false);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };
  const handleFollowToggle = async () => {
    if(!isAuthenticated){
      navigate("/auth");
      
    }
  try {
    let res = await baseApi.post(
      "follow",
      { userId: id,follow:!following },  // jis profile ko follow karna
      {
        headers: {
          token: localStorage.getItem("token"),
          logged:isAuthenticated
        },
      }
    );
    
    setFollowing(res.data.following);

    // count update (optional but professional)
    {res.data.following?setFollowerCount(followerCount+1):setFollowerCount(followerCount-1)}

  } catch (error) {
    console.log(error);
  }
};
  useEffect(() => {
    getProfile();

  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#121212",
        }}
      >
        <CircularProgress color="error" />
      </Box>
    );
  }

  return (

    <Box sx={{ maxWidth: 1100, margin: "auto" }}>

      {/* Profile Header */}
      <Paper
        sx={{
          bgcolor: "#1e1e1e",
          p: 4,
          borderRadius: 4,
          mb: 4,
        }}
      >
        <Grid container spacing={3} >

          <Grid item xs={12} sm={4} textAlign="center" >
            <Avatar
              src={profile.ProfileImage}
              sx={{
                width: 160,
                height: 160,
                margin: "auto",
                border: "4px solid white"
              }}
            />

            {owner && (
              <Button
                variant="contained"
                color="error"
                sx={{ mt: 2 }}
                onClick={() => navigate("/profile/edit")}
              >
                Edit Profile
              </Button>
            )}
          </Grid>

          <Grid item xs={12} sm={8} size={8} >
            <Typography variant="h4" fontWeight="bold" sx={{ color: "white" }}>
              {profile?.name}
            </Typography>



            <Stack direction="row" spacing={4} size={8} mt={3} justifyContent="center">
              <Stack alignItems="center">
                <Typography variant="h6" sx={{ color: "white" }}>
                  {followerCount}
                </Typography>
                <Typography sx={{ color: "white" }}>Followers</Typography>
              </Stack>

              <Stack alignItems="center">
                <Typography variant="h6" sx={{ color: "white" }}>
                  {followingCount}
                </Typography>
                <Typography sx={{ color: "white" }}>Following</Typography>
              </Stack>

              <Stack alignItems="center">
                <Typography variant="h6" sx={{ color: "white" }}>
                  {profile?.recipes?.length || 0}
                </Typography>
                <Typography color="gray" sx={{ color: "white" }}>Recipes</Typography>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={12}>
            <Typography sx={{ color: "red" }} className="text-start!">Bio</Typography>
            <Typography variant="body1" color="gray" mt={1} sx={{ color: "white" }} className="text-start!">
              {profile?.bio || "Loving food 🍔"}
            </Typography>
          </Grid>
          {!owner && (
            <Box mt={2}>
              <Button
                variant="contained"
                color={following ? "inherit" : "error"}
                onClick={handleFollowToggle}
                sx={{
                  borderRadius: 5,
                  px: 4,
                  fontWeight: "bold"
                }}
              >
                {following ? "Unfollow" : "Follow"}
              </Button>
            </Box>
          )}
        </Grid>
      </Paper>

      {/* Recipes Section */}
    </Box>

  );
}