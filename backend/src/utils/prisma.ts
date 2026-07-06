import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'

const pool = new Pool({ connectionString: process.env.DIRECT_URL })
const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({ adapter })
