import { Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material";
import LamboLogo from "./LamboLogo";
import Home from "./Home";
import Marketplace from "./Marketplace";
import MyNFTs from "./MyNFTs";
import MintLicense from "./MintLicense";
import NFTDetail from "./NFTDetail";

import "./App.css";

export default function App() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{
        background: "rgba(21,21,21,0.98)",
        borderBottom: "3px solid #FFC300",
        boxShadow: "0 8px 24px #000a"
      }}>
        <Toolbar sx={{display:"flex",justifyContent:"space-between"}}>
          <Box sx={{display:"flex",alignItems:"center"}}>
            <LamboLogo size={36} />
            <Typography variant="h5" sx={{
              flexGrow:1, ml:1, fontWeight:900, letterSpacing:2,
              background: "-webkit-linear-gradient(90deg,#FFC300,#FFFDE4 80%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              NFT Marketplace
            </Typography>
          </Box>
          <Box>
            <Button color="inherit" component={Link} to="/">Inicio</Button>
            <Button color="inherit" component={Link} to="/marketplace">Marketplace</Button>
            <Button color="inherit" component={Link} to="/my-nfts">Mis NFTs</Button>
            <Button color="inherit" component={Link} to="/mint">Mintear</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{mt:4}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/my-nfts" element={<MyNFTs />} />
          <Route path="/mint" element={<MintLicense />} />
          <Route path="/nft/:id" element={<NFTDetail />} />
        </Routes>
      </Container>
    </Box>
  );
}