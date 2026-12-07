import { prisma } from '../src/db'
import { Role } from '../src/generated/prisma/enums'
import { generateHash } from "../src/shared/lib/hasher.adapter.ts";

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...')

  const hashedPassword = await generateHash('123456')

  // 1. Usuarios
  const admin = await prisma.user.upsert({
    where: { email: 'admin@gventas.com' },
    update: {},
    create: {
      email: 'admin@gventas.com',
      name: 'Gisele Admin',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  })

  const seller = await prisma.user.upsert({
    where: { email: 'vendedor@gventas.com' },
    update: {},
    create: {
      email: 'vendedor@gventas.com',
      name: 'Juan Vendedor',
      password: hashedPassword,
      role: Role.SELLER,
    },
  })

  // 2. Categorías
  const catElectronica = await prisma.category.upsert({
    where: { name: 'Electrónica' },
    update: {},
    create: {
      name: 'Electrónica',
      description: 'Dispositivos, periféricos y accesorios',
    },
  })

  const catHogar = await prisma.category.upsert({
    where: { name: 'Hogar' },
    update: {},
    create: {
      name: 'Hogar',
      description: 'Artículos para el hogar y cocina',
    },
  })

  // 3. Productos
  const mouse = await prisma.product.upsert({
    where: { sku: 'ELEC-001' },
    update: {},
    create: {
      name: 'Mouse Inalámbrico Logitech',
      description: 'Mouse ergonómico 2.4GHz',
      sku: 'ELEC-001',
      price: 25500.00,
      stock: 30,
      categoryId: catElectronica.id,
    },
  })

  const teclado = await prisma.product.upsert({
    where: { sku: 'ELEC-002' },
    update: {},
    create: {
      name: 'Teclado Mecánico RGB',
      description: 'Switches red, formato TKL',
      sku: 'ELEC-002',
      price: 68000.00,
      stock: 15,
      categoryId: catElectronica.id,
    },
  })

  // 4. Venta de ejemplo
  const existingSales = await prisma.sale.count()
  if (existingSales === 0) {
    await prisma.sale.create({
      data: {
        sellerId: seller.id,
        total: 93500.00,
        items: {
          create: [
            {
              productId: mouse.id,
              quantity: 1,
              unitPrice: 25500.00,
              subtotal: 25500.00,
            },
            {
              productId: teclado.id,
              quantity: 1,
              unitPrice: 68000.00,
              subtotal: 68000.00,
            },
          ],
        },
      },
    })
  }

  console.log('✅ Seed completado con éxito:', { admin: admin.email, seller: seller.email })
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
