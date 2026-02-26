import * as React from 'react';
import { AuthContext } from '../context/auth';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import {Rating} from "@mui/material";
import axios from 'axios';




export default function FormDialog({id}) {
  const [open, setOpen] = React.useState(false);
  const { isAuthenticated,baseApi } = React.useContext(AuthContext);
  const [value,setValue]=React.useState(2);
  
  const navigate = useNavigate();
  const handleClickOpen = () => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async(event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const comment = formJson.comment;
    let res=await baseApi.post(`recipe/${id}/review`,{token:localStorage.getItem("token"),
      comment,rating:value
    },{
      headers:{
        token: `${localStorage.getItem("token")}`,
        logged:true
      }
    });
    if(res.status != 200){
      alert(res.data.message);
    }
    handleClose();
  };

  return (
    <React.Fragment>
      <Button variant="contained" onClick={handleClickOpen}>
        Feedback
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Submit</DialogTitle>
        <DialogContent>
          <DialogContentText>
            <Rating
              name="simple-controlled"
              value={value}
              onChange={(event, newValue) => {
                setValue(newValue);
              }}
            />
          </DialogContentText>
          <DialogContentText>
            Please Enter your Feedback
          </DialogContentText>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="comment"
              label="Comment"
              type="text"
              fullWidth
              variant="standard"
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="subscription-form">
            Comments
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}