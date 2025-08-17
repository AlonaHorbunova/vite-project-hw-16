import React, { useState } from "react";
import "./App.css";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function App() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">SUPER FIRMA</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" style={{ marginTop: "2rem" }}>
        <Typography variant="h4" gutterBottom>
          Request a callback
        </Typography>
        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          call me back
        </Button>
      </Container>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Dialog box</DialogTitle>
        <DialogContent>
          <DialogContentText>
            We'll call you back so fast, you won't even have time to blink!
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            send button
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default App;
