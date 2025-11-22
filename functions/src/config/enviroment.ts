import dotenv from "dotenv";
dotenv.config();
type Env = {
  DB_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRATION: string;
};

function requireEnv(name: keyof NodeJS.ProcessEnv): string {
  const value = process.env[name];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}


const env: Env = {
  DB_URL: requireEnv("DB_URL"),
  JWT_EXPIRATION: requireEnv("JWT_EXPIRATION"),
  JWT_SECRET: requireEnv("JWT_SECRET"),
};

export default env;
