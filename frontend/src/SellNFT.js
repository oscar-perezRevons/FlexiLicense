import { useParams } from "react-router-dom";
import { Typography, Paper, Alert } from "@mui/material";
export default function SellNFT() {
  const { id } = useParams();
  return (
    <Paper elevation={3} sx={{p:4,maxWidth:400,mx:"auto",mt:4}}>
      <Typography variant="h5" gutterBottom>Poner Licencia #{id} en venta</Typography>
      <Alert severity="info">Función de marketplace "en venta" pendiente de desarrollo.</Alert>
    </Paper>
  );
}