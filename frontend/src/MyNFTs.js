import { useEffect, useState } from "react";
import { ethers } from "ethers";
import LicenseNFT from "./LicenseNFT.json";
import { Paper, Typography, List, ListItem, ListItemText, Alert, Box } from "@mui/material";
import { Link } from "react-router-dom";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
const CONTRACT_ADDRESS = "TU_DIRECCION_CONTRATO";

export default function MyNFTs() {
  const [account, setAccount] = useState("");
  const [nfts, setNfts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => { getAccount(); }, []);
  useEffect(() => { if (account) fetchNFTs(); }, [account]);

  async function getAccount() {
    if (!window.ethereum) return setError("MetaMask no detectado");
    const [addr] = await window.ethereum.request({method:"eth_requestAccounts"});
    setAccount(addr);
  }

  async function fetchNFTs() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, provider);
    let temp = [];
    for (let i = 0; i < 20; i++) {
      try {
        const owner = await contract.ownerOf(i);
        if (owner.toLowerCase() === account.toLowerCase()) {
          const meta = await contract.getLicenseMeta(i);
          temp.push({ id: i, meta });
        }
      } catch {}
    }
    setNfts(temp);
  }

  return (
    <Paper elevation={8} sx={{
      p:4, mt:4, background: "linear-gradient(120deg,#181818 80%,#FFC30033)", border: "2px solid #3DDC97"
    }}>
      <Typography variant="h5" gutterBottom>
        <EmojiEventsIcon sx={{color:"#FFC300", mb:"-6px"}}/> Mis Licencias NFT
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <List>
        {nfts.map(nft => 
          <ListItem key={nft.id} component={Link} to={`/nft/${nft.id}`} button={true} sx={{borderBottom:"1px dashed #FFC300"}}>
            <ListItemText
              primary={<span style={{color:"#FFC300"}}>Licencia #{nft.id}</span>}
              secondary={<span style={{color:"#dadad5"}}>Metadatos: {nft.meta}</span>}
            />
          </ListItem>
        )}
      </List>
      {nfts.length === 0 && !error && <Typography color="text.secondary">No tienes NFTs propios aún.</Typography>}
    </Paper>
  );
}