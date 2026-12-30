const express = require("express");
const helmet = require("helmet");
const { Pool } = require("pg");
const path = require("path");
const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());
const pool = process.env.DATABASE_URL ? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
}) : null;
app.get("/api/health", async (_req, res) => {
  if (!pool) return res.status(200).json({ ok:true, database:"not_configured" });
  try { await pool.query("SELECT 1"); res.status(200).json({ ok:true, database:"connected" }); }
  catch (e) { res.status(200).json({ ok:true, database:"unavailable" }); }
});
app.get("/api/products", async (_req,res) => {
  if (!pool) return res.status(503).json({error:"Database connection is not configured"});
  try { const r=await pool.query("SELECT id,name,unit,price,stock FROM products ORDER BY id DESC"); res.json(r.rows); }
  catch(e) { res.status(500).json({error:"Could not load products"}); }
});
app.post("/api/products", async (req,res) => {
  if (!pool) return res.status(503).json({error:"Database connection is not configured"});
  const {name,unit="পিস",price=0,stock=0}=req.body||{};
  if (!name || !String(name).trim()) return res.status(400).json({error:"পণ্যের নাম দিন"});
  try {
    const r=await pool.query("INSERT INTO products(name,unit,price,stock) VALUES($1,$2,$3,$4) RETURNING *",[String(name).trim(),unit,Number(price)||0,Number(stock)||0]);
    res.status(201).json(r.rows[0]);
  } catch(e) { res.status(500).json({error:"পণ্য সংরক্ষণ করা যায়নি"}); }
});
app.get("/", (_req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.use(express.static(path.join(__dirname,"public")));
const port=process.env.PORT||10000;
app.listen(port,()=>console.log("Paikari Dokan listening on "+port));