import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10)
  const userPassword = await bcrypt.hash('user123', 10)

  await prisma.user.upsert({
    where: { email: 'admin@shop.dev' },
    update: {},
    create: {
      email: 'admin@shop.dev',
      name: 'Admin',
      passwordHash: adminPassword,
      role: 'ADMIN',
    },
  })

  await prisma.user.upsert({
    where: { email: 'user@shop.dev' },
    update: {},
    create: {
      email: 'user@shop.dev',
      name: 'Demo User',
      passwordHash: userPassword,
      role: 'USER',
    },
  })

  const products = [
    { name: 'TypeScript 深入理解', description: '前端转后端必读', price: 89.0, stock: 100 },
    { name: 'NestJS 实战', description: 'Node.js 企业级框架', price: 99.0, stock: 50 },
    { name: 'DDIA 中文版', description: '数据系统圣经', price: 128.0, stock: 30 },
  ]

  for (const p of products) {
    await prisma.product.upsert({
      where: { id: `seed-${p.name}` },
      update: {},
      create: { id: `seed-${p.name}`, ...p },
    })
  }

  console.log('Seed completed:')
  console.log('  Admin: admin@shop.dev / admin123')
  console.log('  User:  user@shop.dev / user123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })