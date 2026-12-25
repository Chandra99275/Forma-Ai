
import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";

// ==========================================
// Server Configuration
// ==========================================

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

// ==========================================
// Environment Validation
// ==========================================

const validateEnvironment = () => {
  const missingVariables = [];

  if (!process.env.GEMINI_API_KEY) {
    missingVariables.push("GEMINI_API_KEY");
  }

  if (!process.env.MONGO_URI && !process.env.MONGODB_URI) {
    missingVariables.push("MONGO_URI or MONGODB_URI");
  }

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing environment variables: ${missingVariables.join(", ")}`
    );
  }
};

// ==========================================
// Start Server
// ==========================================

const startServer = async () => {
  try {
    console.log("====================================");
    console.log("Starting Forma AI Backend...");
    console.log(`Environment: ${NODE_ENV}`);
    console.log("====================================");

    validateEnvironment();

    // Connect to MongoDB
    await connectDB();

    console.log("MongoDB connected successfully");

    // Start Express server
    app.listen(PORT, "0.0.0.0", () => {
      console.log("====================================");
      console.log("Forma AI Backend Started");
      console.log("====================================");
      console.log(`Port: ${PORT}`);
      console.log(`Environment: ${NODE_ENV}`);
      console.log(`API: http://localhost:${PORT}/api`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log("====================================");
    });
  } catch (error) {
    console.error("Failed to start Forma AI Backend:");
    console.error(error.message);

    process.exit(1);
  }
};

// ==========================================
// Initialize
// ==========================================

startServer();
