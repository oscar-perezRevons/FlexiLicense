import { useState } from "react";
import { ethers } from "ethers";
import LicenseNFT from "./LicenseNFT.json";
import { TextField, Button, Paper, Typography, Alert, Box } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
const CONTRACT_ADDRESS = "TU_DIRECCION_CONTRATO";

export default function MintLicense() {
  const [meta, setMeta] = useState("");
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  async function mintLicense() {
    setStatus("Enviando transacción...");
    setSuccess(false);
    try {
      if (!window.ethereum) return setStatus("Metamask no abierto");
      const [account] = await window.ethereum.request({method:"eth_requestAccounts"});
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, signer);
      const tx = await contract.mint(account, meta);
      await tx.wait();
      setStatus("¡Licencia NFT minteada!");
      setSuccess(true);
      setMeta("");
    } catch (e) {
      setStatus("Error: " + (e.reason || e.message));
    }
  }

  return (
    <Paper elevation={6} sx={{
      p:4, maxWidth:400, mx:"auto", mt:4,
      background:"linear-gradient(110deg,#222 85%,#FFC30055)",
      border: "2px solid #FFC300"
    }}>
      <Box sx={{textAlign:"center"}}>
        <EmojiEventsIcon sx={{fontSize:48, color:"primary.main"}} />
        <Typography variant="h5" gutterBottom fontWeight={900}>
          Mintear Nueva Licencia NFT
        </Typography>
      </Box>
      <TextField
        label="Metadatos/licencia"
        value={meta}
        onChange={e => setMeta(e.target.value)}
        fullWidth
        sx={{mb:2}}
        InputProps={{
          sx: {bgcolor: "#181818", color:"#FFF", borderRadius:"14px"}
        }}
      />
      <Button variant="contained" onClick={mintLicense}
        disabled={!meta}
        color="primary"
        fullWidth
        sx={{fontWeight:700, letterSpacing:1, fontSize:18, py:1.3, borderRadius: 4,
             background: "linear-gradient(90deg,#FFC300 70%,#FFD600 100%)"}}
      >
        Mintear NFT
      </Button>
      {status && <Alert sx={{mt:2}} severity={success ? "success" : "info"}>{status}</Alert>}
    </Paper>
  );
}