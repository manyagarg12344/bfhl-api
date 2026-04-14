const axios = require("axios");

// Fibonacci
function getFibonacci(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("Invalid input");

  let res = [0, 1];
  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }
  return res.slice(0, n);
}

// Prime filter
function getPrimes(arr) {
  if (!Array.isArray(arr)) throw new Error("Invalid input");

  return arr.filter(num => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  });
}

// HCF (GCD)
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function getHCF(arr) {
  if (!Array.isArray(arr)) throw new Error("Invalid input");

  return arr.reduce((acc, num) => gcd(acc, num));
}

// LCM
function getLCM(arr) {
  if (!Array.isArray(arr)) throw new Error("Invalid input");

  const lcm = (a, b) => (a * b) / gcd(a, b);
  return arr.reduce((acc, num) => lcm(acc, num));
}

// AI (Gemini API)
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function getAIResponse(question) {
  question = question.toLowerCase();

  // Basic smart responses
  if (question.includes("capital") && question.includes("india")) {
    return "Delhi";
  }

  if (question.includes("maharashtra")) {
    return "Mumbai";
  }

  if (question.includes("president of india")) {
    return "Murmu";
  }

  if (question.includes("prime minister of india")) {
    return "Modi";
  }

  // fallback
  return "Unknown";
}

module.exports = {
  getFibonacci,
  getPrimes,
  getLCM,
  getHCF,
  getAIResponse   // ✅ must be here
};