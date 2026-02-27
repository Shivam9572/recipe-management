import { useState, useEffect,useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import List from '@mui/material/List';
import {ListItem} from '@mui/material';
import ReviewListComponent from "./reviewListComponent";
import CommentDilogbox from "./commentDialbox.jsx";
import {AuthContext} from '../context/auth.jsx';
import {Button} from "@mui/material";


export default function review({ id }) {
  const navigate=useNavigate();
  const api = `http://localhost:5000/api/recipe/${id}/review`;
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewed,setReviwed]=useState(true);
  const {isAuthenticated,baseApi} =useContext(AuthContext);

  async function getReviews() {
    try {

      let res = await baseApi.get(`recipe/${id}/review`,{
        
      headers:{
        params: {
          logged: false,
          offset: 0
        },
        token: localStorage.getItem("token"),
        logged:isAuthenticated?true:false
      }
      });

      
      if(res.data.reviwed){
        setReviwed(false);
      }
      setReviews(res.data.message);




    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);

    }

  }
  useEffect(() => {
    getReviews();
  }, []);
  
  return (<>
    <ListItem alignItems="flex-start" className="space-y-1">
    {reviewed?<CommentDilogbox id={id}/>:null}
    </ListItem>
     <List sx={{ width: '100%', maxWidth: 360 }}>
      {reviews.map(review => {
        return <ReviewListComponent key={review.id} data={review} />
      })}
    </List> 
  </>)

}