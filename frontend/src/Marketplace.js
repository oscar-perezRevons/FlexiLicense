import { useEffect, useState } from "react";
import { ethers, formatEther } from "ethers";
import LicenseNFT from "./LicenseNFT.json";
import { Grid, Card, CardContent, Typography, CardActions, Button, Alert, Box } from "@mui/material";
import { Link } from "react-router-dom";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
const CONTRACT_ADDRESS = "TU_DIRECCION_CONTRATO"; 

export default function Marketplace() {
  const [nfts, setNfts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => { fetchAllNFTs(); }, []);

  async function fetchAllNFTs() {
    if (!window.ethereum) return setError("Conecta MetaMask");
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, provider);

    let temp = [];
    for(let i=0; i<20; i++) {
      try {
        const owner = await contract.ownerOf(i);
        const meta = await contract.getLicenseMeta(i);
        const price = await contract.price(i);
        temp.push({id:i, owner, meta, price: price.toString()});
      }catch{}
    }
    setNfts(temp);
  }

  async function buyNFT(id, price) {
    if (!window.ethereum) return alert("Conecta MetaMask");
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, signer);
      const tx = await contract.buy(id, { value: price });
      await tx.wait();
      alert("¡Compra exitosa!");
      fetchAllNFTs();
    } catch (e) {
      alert("Error: " + (e.reason || e.message));
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>NFT Marketplace</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Grid container spacing={3}>
        {nfts.map(nft => (
          <Grid item key={nft.id} xs={12} sm={6} md={4}>
            <Card sx={{
              background: "linear-gradient(135deg, #222 80%, #ffc30044 120%)",
              border: nft.price > 0 ? "3px solid #FFC300" : "2px solid #3DDC97",
              borderRadius: "28px",
              boxShadow: "0 8px 24px #000a",
              minHeight: 255
            }}>
              <CardContent>
                <Typography variant="h6" color="primary" gutterBottom>
                  <EmojiEventsIcon sx={{verticalAlign:"middle"}}/> Licencia #{nft.id}
                </Typography>
                <Typography color="text.secondary">Meta: {nft.meta}</Typography>
                {nft.price > 0 ?
                  <Typography sx={{color:"#FFC300", fontWeight:800, mt:1, fontSize:19 }}>
                    En venta: {formatEther(nft.price)} <span style={{color:"#3DDC97"}}>ETH</span>
                  </Typography>
                : 
                  <Typography color="gray" fontStyle="italic" fontSize={15}>No en venta</Typography>
                }
                <Typography fontSize={12} color="#dadad5" sx={{mt:1}}>Dueño: {nft.owner.slice(0,8)}...</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" component={Link} to={`/nft/${nft.id}`}>Detalle</Button>
                {nft.price>0 && 
                  <Button size="small" variant="contained" color="primary" sx={{ml:1, fontWeight:900, letterSpacing:1}}
                    onClick={()=>buyNFT(nft.id, nft.price)}>
                    Comprar
                  </Button>
                }
              </CardActions>
            </Card>
          </Grid>
        ))}
        {nfts.length===0 && !error && (
          <Typography sx={{mt:3, mx:"auto"}}>No hay licencias minteadas aún.</Typography>
        )}
      </Grid>
    </Box>
  );
}