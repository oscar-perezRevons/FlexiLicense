import { Button } from "@mui/material";
import { useState } from "react";
export default function WalletConnector() {
  const [account, setAccount] = useState("");
  async function connectWallet() {
    if (!window.ethereum) return alert("Instala MetaMask");
    const [addr] = await window.ethereum.request({ method: "eth_requestAccounts" });
    setAccount(addr);
  }
  if(account) return <div>Wallet conectada: {account.slice(0,8)}...</div>;
  return <Button variant="outlined" onClick={connectWallet}>Conectar Wallet</Button>;
}