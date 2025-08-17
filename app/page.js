"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
} from "@mui/material";

import ItemCard from "./components/ItemCard";
import ItemSkeleton from "./components/ItemSkeleton";
import AddItemDialog from "./components/AddItemForm";
import DeleteConfirmDialog from "./components/DeleteConfirmDialog";
import useItemsStore from "../store/useItemStore";

export default function HomePage() {
  const { items, loading, fetchItems, deleteItem } = useItemsStore();
  const [openDialog, setOpenDialog] = useState(false);

  // For delete confirmation
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return (
    <Box sx={{ p: 3 ,backgroundColor:'#fff' }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} sx={{borderBottom:'1px solid #EAEAEA' ,pb:'16px'}}>
        <Typography variant="h4" fontWeight="bold" sx={{color:'black'}}>
          Card List
        </Typography>
        <Button variant="contained" onClick={() => setOpenDialog(true)}>
          + Add Card
        </Button>
      </Box>

      {/* Add Dialog */}
      <AddItemDialog open={openDialog} onClose={() => setOpenDialog(false)} />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={deleteItem}
        item={selectedItem}
      />

      {/* Scrollable Card Section */}
      <Box
        sx={{
          maxHeight: "70vh",
          overflowY: "auto",
          pr: 1,
        }}
      >
        {loading ? (
          <Grid
            container
            spacing={2}
            justifyContent="center"
            wrap="wrap"
          >
            {Array.from(new Array(6)).map((_, idx) => (
              <Grid
                item
                key={idx}
                sx={{
                  width: "300px",
                }}
              >
                <ItemSkeleton />
              </Grid>
            ))}
          </Grid>
        ) : (
          <motion.div layout>
            <Grid
              container
              spacing={2}
              justifyContent="center"
              wrap="wrap"
            >
              <AnimatePresence>
                {items.map((item) => (
                  <Grid
                    key={item.id}
                    item
                    sx={{
                      width: "300px", // 👈 fixed width
                    }}
                  >
                    <ItemCard
                      item={item}
                      onDelete={() => {
                        setSelectedItem(item);
                        setDeleteDialogOpen(true);
                      }}
                    />
                  </Grid>
                ))}
              </AnimatePresence>
            </Grid>
          </motion.div>
        )}
      </Box>
    </Box>
  );
}
