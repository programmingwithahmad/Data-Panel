'use client'
import React from "react";
import { Typography, Box, Container } from "@mui/material";
import dynamic from "next/dynamic";

const SimpleTable = dynamic(() => import("@/components/simpleTable"), {
  ssr: false, // Disables SSR for the SimpleTable
  loading: () => <div>Loading table...</div>, // Loading fallback
});

const Home: React.FC = () => {
  
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Title Section */}
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" component="h1"sx={{ fontWeight: "bold", color: "primary.main" }}>
          Next.js + TanStack React-Table + Material UI
        </Typography>
        <Typography variant="subtitle1" sx={{ color: "text.secondary" }}>
          A modern implementation of a data table with powerful features.
        </Typography>
      </Box>

      {/* Table Section */}
      <SimpleTable />
    </Container>
  );
};

export default Home;
