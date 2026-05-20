import { Typography, Paper } from "@mui/material";

export default function Profile() {
  return (
    <Paper elevation={3} sx={{p:4,maxWidth:400,mx:"auto",mt:4}}>
      <Typography variant="h5" gutterBottom>Tu perfil</Typography>
      <Typography>Funcionalidad de perfil personalizada próximamente.</Typography>
    </Paper>
  );
}