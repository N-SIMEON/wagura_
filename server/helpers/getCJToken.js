const axios = require("axios");
const CJTokenModel = require("../models/CJToken");

const getCJToken = async () => {
  try {
    const existing = await CJTokenModel.findOne();

    if (existing && new Date(existing.expiresAt) > new Date()) {
      return existing.accessToken;
    }

    console.log("Requesting new CJ token...",process.env.CJ_API_KEY);

    const response = await axios.post(
      "https://developers.cjdropshipping.com/api2.0/v1/authentication/getAccessToken",
      {
        apiKey: process.env.CJ_API_KEY
      },
      { timeout: 20000 }
    );
    const { accessToken, accessTokenExpiryDate } = response.data.data;

    await CJTokenModel.findOneAndUpdate(
      {},
      { accessToken, expiresAt: new Date(accessTokenExpiryDate) },
      { upsert: true }
    );

    return accessToken;

  } catch (err) {
    console.error("CJ TOKEN ERROR:", err.response?.data || err.message);
    throw new Error("Failed to get CJ Access Token");
  }
};

module.exports = getCJToken;
