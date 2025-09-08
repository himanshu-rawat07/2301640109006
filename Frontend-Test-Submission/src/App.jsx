import React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ShortenerPage from "./components/ShortenerPage";

export default function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h3" gutterBottom>URL Shortener</Typography>
      <ShortenerPage />
    </Container>
  );
}
