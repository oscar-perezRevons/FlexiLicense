pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract LicenseNFT is ERC721, Ownable {
    uint256 public nextTokenId;
    mapping(uint256 => string) public licenseMeta;

    mapping(uint256 => uint256) public price; 

    event LicenseListed(uint256 indexed tokenId, uint256 price, address indexed seller);
    event LicenseBought(uint256 indexed tokenId, address indexed oldOwner, address indexed newOwner, uint256 price);

    constructor() ERC721("LicenseNFT", "LICNFT") Ownable(msg.sender) {}

    function mint(address to, string memory metadata) public onlyOwner {
        uint256 tokenId = nextTokenId;
        _mint(to, tokenId);
        licenseMeta[tokenId] = metadata;
        nextTokenId++;
    }

    function getLicenseMeta(uint256 tokenId) public view returns (string memory) {
        return licenseMeta[tokenId];
    }

    function listForSale(uint256 tokenId, uint256 _price) external {
        require(ownerOf(tokenId) == msg.sender, "Not owner");
        require(_price > 0, "Price must be > 0");
        price[tokenId] = _price;
        emit LicenseListed(tokenId, _price, msg.sender);
    }

    function removeFromSale(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "Not owner");
        price[tokenId] = 0;
    }

    function buy(uint256 tokenId) public payable {
        uint256 salePrice = price[tokenId];
        address owner = ownerOf(tokenId);
        require(salePrice > 0, "Not for sale");
        require(msg.value >= salePrice, "Offer too low");
        require(msg.sender != owner, "Already the owner");
        price[tokenId] = 0; 
        _transfer(owner, msg.sender, tokenId);
        payable(owner).transfer(salePrice);
        emit LicenseBought(tokenId, owner, msg.sender, salePrice);
    }

    function getPrices(uint256 from, uint256 to) external view returns (uint256[] memory) {
        uint256[] memory r = new uint256[](to-from+1);
        for(uint256 i=from; i<=to; i++){
            r[i-from] = price[i];
        }
        return r;
    }
}