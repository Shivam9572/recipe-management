import { AuthProvider } from './context/auth.jsx';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/home.jsx';
import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import CardDetails from './components/cardDetails.jsx';
import Profile from "./pages/profile/profile.jsx";
import Auth from "./components/auth.jsx";
import NewRecipe from "./components/newRecipe.jsx";
import EditProfile from "./pages/profile/Edit.jsx";
import EditRecipe from "./components/recipes/Edit.jsx";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

function App() {


  return (
    <>
      <Router>
        <AuthProvider>
          <Header />
          

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recipe/:id" element={<CardDetails />} />
              <Route path="/auth" element={<Auth/>}/>
              
              <Route path='/newrecipe' element={<NewRecipe/>}/>
              <Route path='/profile/edit' element={<EditProfile/>}/>
              <Route path='/recipe-edit' element={<EditRecipe/>}/>
              <Route path="/profile/:id" element={<Profile/>}/>
            </Routes>
            
          
          <Grid container spacing={2}>
            <Footer />
          </Grid>
         
        </AuthProvider>
      </Router>
    </>
  )
}

export default App
