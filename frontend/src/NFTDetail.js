import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ethers, formatEther, parseEther } from "ethers";
import LicenseNFT from "./LicenseNFT.json";
import { Paper, Typography, Box, Button, TextField, Alert, Divider } from "@mui/material";
import SportsCarIcon from "@mui/icons-material/TimeToLeave";
const CONTRACT_ADDRESS = "TU_DIRECCION_CONTRATO";

export default function NFTDetail() {
  const { id } = useParams();
  const [info, setInfo] = useState(null);
  const [account, setAccount] = useState("");
  const [listPrice, setListPrice] = useState("");

  useEffect(() => {
    fetchNFT();
    getAccount();
  }, [id]);

  async function getAccount(){
    if (!window.ethereum) return;
    const [acc] = await window.ethereum.request({method:"eth_requestAccounts"});
    setAccount(acc);
  }
  async function fetchNFT() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, provider);
    try {
      const owner = await contract.ownerOf(id);
      const meta = await contract.getLicenseMeta(id);
      const price = await contract.price(id);
      setInfo({ owner, meta, price: price.toString() });
    } catch { setInfo("NO_EXISTE"); }
  }

  async function buyNFT() {
    if (!window.ethereum) return alert("Conecta MetaMask");
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, signer);
      const tx = await contract.buy(id, { value: info.price });
      await tx.wait();
      alert("¡Compra exitosa!");
      fetchNFT();
    } catch (e) {
      alert("Error: " + (e.reason || e.message));
    }
  }

  async function listForSale() {
    if (!window.ethereum) return alert("Conecta MetaMask");
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, signer);
      const tx = await contract.listForSale(id, parseEther(listPrice));
      await tx.wait();
      alert("¡Tu NFT ahora está en venta!");
      fetchNFT();
      setListPrice("");
    } catch (e) {
      alert("Error: " + (e.reason || e.message));
    }
  }

  async function removeFromSale() {
    if (!window.ethereum) return alert("Conecta MetaMask");
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, signer);
      const tx = await contract.removeFromSale(id);
      await tx.wait();
      alert("Se quitó de la venta.");
      fetchNFT();
    } catch (e) {
      alert("Error: " + (e.reason || e.message));
    }
  }

  async function transferNFT() {
    const to = prompt("Dirección destino (0x...)");
    if (!to) return;
    if (!window.ethereum) return alert("Conecta MetaMask");
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LicenseNFT.abi, signer);
      const tx = await contract["safeTransferFrom(address,address,uint256)"](account, to, id);
      await tx.wait();
      alert("¡Transferencia exitosa!");
      fetchNFT();
    } catch (e) {
      alert("Error: " + (e.reason || e.message));
    }
  }

  if(info==="NO_EXISTE") return (
    <Alert severity="warning" sx={{mt:4, background:"#7c2300"}}>NFT no existe</Alert>
  );
  if(!info) return <div>Cargando...</div>;
  return (
    <Paper sx={{
      maxWidth:420, p:4, mx:"auto", mt:4, 
      background: "linear-gradient(100deg,#1B1B1B 80%,#FFC30020 120%)",
      border: "3px double #FFC300",
      color:"#fff"
    }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        <SportsCarIcon sx={{verticalAlign:"bottom", color:"#FFC300"}}/> Licencia NFT #{id}
      </Typography>
      <Typography variant="subtitle1" sx={{mb:1}}>Dueño: <span style={{color:"#3DDC97"}}>{info.owner.slice(0,12)}...</span></Typography>
      <Divider sx={{mb:2}} />
      <Typography variant="body1" sx={{mb:2}}>Metadatos: <b>{info.meta}</b></Typography>
      {info.price > 0 ? (
        <Typography color="gold" sx={{mb:2, fontWeight:900, fontSize:20}}>En venta a: {formatEther(info.price)} ETH</Typography>
      ) : (
        <Typography color="gray" sx={{mb:2}}>No está en venta</Typography>
      )}

      {account.toLowerCase() === info.owner.toLowerCase() ? (
        <Box>
          <TextField label="Precio en ETH" value={listPrice}
            onChange={e=>setListPrice(e.target.value)} size="small" sx={{mb:1}} />
          <Button
            variant="contained" color="primary"
            onClick={listForSale} sx={{mr:1, mb:1}}
            disabled={!listPrice}
          >
            Listar en venta
          </Button>
          <Button
            variant="outlined"
            color="warning"
            onClick={removeFromSale}
            sx={{mb:1, ml:1}}
          >
            Quitar de venta
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={transferNFT}
            sx={{ml:1, mb:1}}
          >
            Transferir
          </Button>
        </Box>
      ) : (
        <Box>
          {info.price > 0 && (
            <Button variant="contained" color="primary" fullWidth sx={{
              mt:1, fontWeight:900, background:"linear-gradient(90deg,#FFC300 50%,#FFD600 100%)"
            }} onClick={buyNFT}>Comprar</Button>
          )}
        </Box>
      )}
    </Paper>
  );
}