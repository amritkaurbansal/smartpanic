const { Client } = require("pg");

const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "testdb",
  password: "yourpassword",
  port: 5432,
});

async function testDB() {
  try {
    await client.connect();
    console.log("📌 PostgreSQL Connected Successfully!");

    const res = await client.query("SELECT NOW()");
    console.log("⏰ Server time:", res.rows[0]);

    await client.end();
  } catch (err) {
    console.error("❌ PostgreSQL Error:", err.message);
  }
}

testDB();
