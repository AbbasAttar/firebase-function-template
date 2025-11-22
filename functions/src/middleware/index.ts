// add default middleware to app passed in params and return it
import connectDB from "@/config/db.connect";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { Express } from "express";
import helmet from "helmet";
import morgan from "morgan";

const middleware = () => {
  const app: Express = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());
  app.use(helmet());
  app.use(morgan("dev"));
  app.use(compression());
  app.use(cookieParser());
  connectDB();

  return app;
};

export default middleware;
