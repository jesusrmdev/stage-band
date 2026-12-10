import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DIRECT_URL
const ca = process.env.SUPABASE_DB_CA_CERT?.replace(/\\n/g, '\n')

if (!ca) {
  throw new Error('SUPABASE_DB_CA_CERT must be set to the Supabase database CA certificate (PEM)')
}

const pool = new Pool({
  connectionString,
  ssl: { ca, rejectUnauthorized: true },
})
const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({ adapter })
