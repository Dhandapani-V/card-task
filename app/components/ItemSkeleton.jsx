"use client";
import { Card, Skeleton, CardContent } from "@mui/material";
import { motion } from "framer-motion";

export default function ItemSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card sx={{ borderRadius: 3, border: "1px solid #eee" }}>
        <Skeleton variant="rectangular" height={140} animation="wave" />
        <CardContent>
          <Skeleton variant="text" width="80%" animation="wave" />
          <Skeleton variant="text" width="60%" animation="wave" />
        </CardContent>
      </Card>
    </motion.div>
  );
}
