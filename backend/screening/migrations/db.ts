import { SQLDatabase } from "encore.dev/storage/sqldb";

export const screeningDB = new SQLDatabase("screening", {
  migrations: "./migrations",
});
