"use client";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
} from "@mui/material";
import { useState } from "react";
import useItemsStore from "../../store/useItemStore";

export default function AddItemDialog({ open, onClose }) {
  const { addItem } = useItemsStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null); // base64 image
  const [error, setError] = useState("");

  // Convert uploaded file → base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); // base64 string
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    addItem({
      id: Date.now(),
      title,
      description,
      image, // base64 string OR null
    });

    // Reset form
    setTitle("");
    setDescription("");
    setImage(null);
    setError("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Card</DialogTitle>
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <TextField
            label="Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={!!error}
            helperText={error}
            fullWidth
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
          />

          {/* Image Upload */}
          <Box>
            <Typography variant="body2" mb={1}>
              Upload Image (optional)
            </Typography>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {image && (
              <Box mt={2}>
                <img
                  src={image}
                  alt="Preview"
                  style={{ maxWidth: "100%", borderRadius: "8px" }}
                />
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}
