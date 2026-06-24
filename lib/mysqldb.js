import mysql from "mysql2"

// creates the connection to mysql db from server
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    port: "3306",
    password: "",
    database: "company_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})


export const db = pool.promise()