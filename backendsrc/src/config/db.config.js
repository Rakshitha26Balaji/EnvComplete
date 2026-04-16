// import db from "../models";

// module.exports = {
//     HOST: "192.168.0.20",
//     USER: "postgres",
//     PASSWORD: "bel123",
//     DB: "MROT",
//     dialect: "postgres",
//     pool: {
//       max: 5,
//       min: 0,
//       acquire: 30000,
//       idle: 10000
//     }
//   };

// DB: "MROT_EON",
export const dbConfig = {
  HOST: "127.0.0.1",
  USER: "postgres",
  PASSWORD: "bel123",
  DB: "MarketingPortal",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};
//   user: "postgres",
//   host: "192.168.0.20",
//   database: "MROT",
//   password: "bel123",
//   port: 5432,

console.log("Data Base connected with Updated Server", dbConfig.DB);
