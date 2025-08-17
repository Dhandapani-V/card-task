"use client";
import { Card, CardContent, CardMedia, Typography, IconButton, Box } from "@mui/material";
import Image from "next/image";
import { DeleteIcon } from "../assets/delete"

export default function ItemCard({ item, onDelete }) {
  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: 3,
        border: "1px solid #e0e0e0",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        backgroundColor: "#fff",
      }}
    >
      {/* Delete Button in top-right corner */}
      <IconButton
        onClick={onDelete}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          backgroundColor: "rgba(255,255,255,0.8)",
          "&:hover": { backgroundColor: "rgba(255,0,0,0.1)" },
        }}
      >
        {/* Using SVG delete icon from assets */}
        {/* <Image src="/delete.svg" alt="Delete" width={20} height={20} /> */}
        <DeleteIcon />
      </IconButton>

{item.image ? (
  <CardMedia
    component="img"
    height="200px"
    image={item.image}
    alt={item.title}
    sx={{ borderBottom: "1px solid #f0f0f0" , height:"200px" }}
  />
) : (
  <Box
    sx={{
      height: "200px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderBottom: "1px solid #f0f0f0",
      backgroundColor: "#fafafa",
    }}
  >
    <Typography variant="body2" color="text.secondary">
      No Image
    </Typography>
  </Box>
)}


      {/* Card Content */}
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom noWrap>
          {item.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {item.description || "No description provided"}
        </Typography>
      </CardContent>
    </Card>
  );
}
