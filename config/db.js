import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASSWORD,
  database: "hospital",
});

try {
  await db.getConnection();
  console.log("Database connected successfully");
} catch (error) {
  console.error("Database connection failed:", error);
}
