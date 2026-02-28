require('dotenv').config()
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL
})

async function createCodes() {
  try {
    await prisma.inviteCode.create({
      data: { code: 'KV2024VIP', expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }
    })
    console.log('Created KV2024VIP')
  } catch (e) {
    console.log('KV2024VIP already exists')
  }

  try {
    await prisma.inviteCode.create({
      data: { code: 'EXCLUSIVE24', expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }
    })
    console.log('Created EXCLUSIVE24')
  } catch (e) {
    console.log('EXCLUSIVE24 already exists')
  }

  try {
    await prisma.inviteCode.create({
      data: { code: 'LUXURYKV24', expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }
    })
    console.log('Created LUXURYKV24')
  } catch (e) {
    console.log('LUXURYKV24 already exists')
  }

  await prisma.$disconnect()
  console.log('Done!')
}

createCodes()
