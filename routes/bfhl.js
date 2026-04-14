const express = require("express");
const router = express.Router();

const {
  getFibonacci,
  getPrimes,
  getLCM,
  getHCF,
  getAIResponse
} = require("../utils/helpers");

const EMAIL = "manya0485@chitkara.edu.in";
    
// ✅ GET /health
router.get("/health", (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

// ✅ POST /bfhl
router.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    // Validation: Only one key allowed
    const keys = Object.keys(body);
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        error: "Exactly one key is required"
      });
    }

    const key = keys[0];
    let result;

    switch (key) {
      case "fibonacci":
        result = getFibonacci(body[key]);
        break;

      case "prime":
        result = getPrimes(body[key]);
        break;

      case "lcm":
        result = getLCM(body[key]);
        break;

      case "hcf":
        result = getHCF(body[key]);
        break;

      case "AI":
        result = await getAIResponse(body[key]);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          error: "Invalid key"
        });
    }

    return res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: result
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      error: err.message
    });
  }
});

module.exports = router;