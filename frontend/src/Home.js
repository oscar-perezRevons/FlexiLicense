import { Typography, Paper, Box } from "@mui/material";
import SportsCarIcon from "@mui/icons-material/TimeToLeave";

export default function Home() {
  return (
    <Paper elevation={10} sx={{
        p:4, maxWidth: 630, mx:"auto", mt:6,
        background: "linear-gradient(120deg, #1B1B1B 80%, #FFC30033 130%)",
        border: "3px solid #FFC300",
        color: "#FFFDE4"
    }}>
      <Box sx={{display:"flex",alignItems:"center",mb:2}}>
        <SportsCarIcon fontSize="large" sx={{color:"#FFC300",mr:1}}/>
        <Typography variant="h4" fontWeight={900}>
          Bienvenido al NFT Marketplace
        </Typography>
      </Box>
      <Typography variant="body1" fontSize={18} mb={2}>
        Vive el lujo digital. Compra, vende, transfiere y presume tus licencias NFT con la energía y exclusividad del mundo.
      </Typography>
      <Box sx={{
        mt:3, p:3, border: "2px dashed #FFC300bb", borderRadius: 4, color: "#FFC300", fontStyle:"italic", textAlign:"center", background: "#15151577"
      }}>
        Descentralizado, seguro y <span style={{color:"#3DDC97"}}>ultra moderno</span>.
      </Box>
    </Paper>
  );
}