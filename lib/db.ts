// MySQL Database Connection for Hostinger
// This file provides database utilities compatible with Hostinger MySQL

import mysql from "mysql2/promise";

// Database configuration from environment variables
const dbConfig = {
  host: process.env.MYSQL_HOST || "localhost",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "fleuriste",
  port: parseInt(process.env.MYSQL_PORT || "3306"),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Create connection pool
let pool: mysql.Pool | null = null;

export function getPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool(dbConfig);
  }
  return pool;
}

// Execute a query with parameters
export async function query<T>(sql: string, params: unknown[] = []): Promise<T> {
  const connection = getPool();
  const [rows] = await connection.execute(sql, params);
  return rows as T;
}

// Get a single row
export async function queryOne<T>(sql: string, params: unknown[] = []): Promise<T | null> {
  const rows = await query<T[]>(sql, params);
  return rows[0] || null;
}

// Insert and return the inserted ID
export async function insert(sql: string, params: unknown[] = []): Promise<number> {
  const connection = getPool();
  const [result] = await connection.execute(sql, params);
  return (result as mysql.ResultSetHeader).insertId;
}

// Update/Delete and return affected rows
export async function execute(sql: string, params: unknown[] = []): Promise<number> {
  const connection = getPool();
  const [result] = await connection.execute(sql, params);
  return (result as mysql.ResultSetHeader).affectedRows;
}

// Transaction helper
export async function transaction<T>(
  callback: (connection: mysql.PoolConnection) => Promise<T>
): Promise<T> {
  const pool = getPool();
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

// Types matching the MySQL schema
export interface DBCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  icon: string;
  created_at: Date;
  updated_at: Date;
}

export interface DBProduct {
  id: number;
  category_id: number | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  old_price: number | null;
  image: string | null;
  images: string | null; // JSON array of image URLs
  stock: number;
  featured: number;
  active: number;
  created_at: Date;
  updated_at: Date;
}

export interface DBOrder {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  delivery_city: string;
  delivery_date: Date | null;
  delivery_time: string | null;
  message: string | null;
  card_message: string | null;
  total_amount: number;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  created_at: Date;
  updated_at: Date;
}

export interface DBOrderItem {
  id: number;
  order_id: number;
  product_id: number | null;
  product_name: string;
  quantity: number;
  price: number;
}

export interface DBService {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface DBAdmin {
  id: number;
  username: string;
  email: string;
  password: string;
  created_at: Date;
  updated_at: Date;
}
