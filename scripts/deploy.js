async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const LicenseNFT = await ethers.getContractFactory("LicenseNFT");
  const contract = await LicenseNFT.deploy();
  await contract.waitForDeployment(); 
  console.log("LicenseNFT deployed to:", contract.target);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });