
import middleware from "@/middleware";
import * as admin from "firebase-admin";
import * as functions from "firebase-functions";


const app = middleware();
app.use("/", (req, res) => {
  res.send("Hello World!");
});

admin.initializeApp();

// create a function to handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
});

// create a function to handle unhandled rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

export const api = functions.https.onRequest(app);
