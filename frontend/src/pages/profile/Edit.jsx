import { useState, useEffect,useContext } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Avatar,
  Typography,
  Paper,
  Grid
} from "@mui/material";
import {AuthContext} from "../../context/auth.jsx";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const storedProfile = JSON.parse(localStorage.getItem("profile"));
    const navigate=useNavigate();
    const {baseApi} =useContext(AuthContext);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
    image: ""
  });

  const [preview, setPreview] = useState("");

  useEffect(() => {
    
    if (storedProfile) {
      setProfile(storedProfile);
      setPreview(storedProfile.ProfileImage);
    }
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 Image Preview Logic
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
      setProfile({ ...profile, image: file });
    }
  };

  const handleSubmit = async() => {
    
    // Yaha FormData bana ke axios.put laga sakte ho
    if(profile["name"]=="" || profile["bio"]=="" ){
        alert("Field must be not empty");
        return;
    }
    let object=new Object(profile);
    try {
       let res= await baseApi.put("user/profile",object,{
          headers:{
            token:localStorage.getItem("token"),
            logged:true,
            "Content-Type": "multipart/form-data"
          },
        });
        const storedProfile = JSON.parse(localStorage.getItem("profile"));
        if(res.data.imageUrl){
            storedProfile.ProfileImage=res.data.imageUrl;
        }
        storedProfile.name=profile.name,
        storedProfile.bio=profile.bio;
        localStorage.setItem("profile",JSON.stringify(storedProfile));
        navigate("/profile/"+storedProfile.id);
        
    } catch (error) {
        console.log(error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center"
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: 5,
            borderRadius: 4,
            backdropFilter: "blur(15px)",
            background: "#e8bba5",
            border: "1px solid #d42c72",
            color: "black"
          }}
        >
          <Typography variant="h4" fontWeight="bold" mb={4}>
            Edit Profile
          </Typography>

          <Grid container spacing={4}>
            {/* Profile Image */}
            <Grid item xs={12} md={4} textAlign="center">
              <Avatar
                src={preview}
                sx={{
                  width: 160,
                  height: 160,
                  margin: "auto",
                  border: "4px solid white"
                }}
              />

              <Button
                variant="contained"
                component="label"
                sx={{
                  mt: 3,
                  background: "#ffffff",
                  color: "#764ba2",
                  fontWeight: "bold",
                  "&:hover": {
                    background: "#eee"
                  }
                }}
              >
                Change Photo
                <input
                  hidden
                  accept="image/*"
                  type="file"
                  onChange={handleImageChange}
                />
              </Button>
            </Grid>

            {/* Form Section */}
            <Grid item xs={12} md={8}>
              <Box display="flex" flexDirection="column" gap={3}>
                <TextField
                  label="Name"
                  name="name"
                  fullWidth
                  value={profile.name}
                  onChange={handleChange}
                  sx={{
                    input: { color: "black" },
                    label: { color: "black" },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "black" }
                    }
                  }}
                />

                <TextField
                  label="Email"
                  fullWidth
                  value={profile.email}
                  disabled
                  sx={{
                    input: { color: "#fff" },
                    label: { color: "#fff" }
                  }}
                />

                <TextField
                  label="Bio"
                  name="bio"
                  multiline
                  rows={4}
                  fullWidth
                  value={profile.bio}
                  onChange={handleChange}
                  sx={{
                    textarea: { color: "#fff" },
                    label: { color: "#fff" },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#fff" }
                    }
                  }}
                />

                <Button
                  variant="contained"
                  size="large"
                  onClick={handleSubmit}
                  sx={{
                    mt: 2,
                    background: "#ffffff",
                    color: "#764ba2",
                    fontWeight: "bold",
                    borderRadius: 3,
                    "&:hover": {
                      background: "#ddd"
                    }
                  }}
                >
                  Save Changes
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}