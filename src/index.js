/**
 * Assessment API Server
 * ---------------------
 * Objective:
 * - Create a new API endpoint
 * - Interact with a public blockchain smart contract / network
 * - Fetch data and print it to console
 *
 * Author: Shubham
 */

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { ethers } = require("ethers");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

/* =======================
   Middleware
======================= */
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/* =======================
   Health Check (Optional)
======================= */
app.get("/", (req, res) => {
  res.send("Assessment API is running");
});

/* =======================
   Assessment Endpoint
======================= */
/**
 * @route   GET /shubhamApiTest
 * @desc    Fetch ETH balance from Ethereum blockchain
 * @access  Public
 */
app.get("/shubhamApiTest", async (req, res) => {
  try {
    // Multiple public RPCs (fallback-safe)
    const rpcUrls = [
      "https://rpc.ankr.com/eth",
      "https://ethereum.publicnode.com",
      "https://cloudflare-eth.com"
    ];

    let provider;
    let balanceWei;

    // Try RPCs one by one
    for (const url of rpcUrls) {
      try {
        provider = new ethers.JsonRpcProvider(url);
        balanceWei = await provider.getBalance(
          "0x742d35Cc6634C0532925a3b844Bc454e4438f44e"
        );
        console.log(`RPC Success: ${url}`);
        break;
      } catch (err) {
        console.warn(`RPC Failed: ${url}`);
      }
    }

    if (!balanceWei) {
      throw new Error("All RPC providers failed");
    }

    const balanceEth = ethers.formatEther(balanceWei);

    // Mandatory console output
    console.log("Fetched ETH Balance:", balanceEth);

    res.json({
      success: true,
      address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
      balanceETH: balanceEth
    });
  } catch (error) {
    console.error("Blockchain fetch error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch blockchain data",
      error: error.message
    });
  }
});


/* =======================
   Start Server
======================= */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
