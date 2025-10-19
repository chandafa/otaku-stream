import { prisma } from "@/lib/prisma"

async function main() {
  console.log("[v0] Starting database initialization...")

  try {
    // Test database connection
    await prisma.$queryRaw`SELECT 1`
    console.log("[v0] Database connection successful!")

    // Create a test user if none exists
    const userCount = await prisma.user.count()
    console.log(`[v0] Total users in database: ${userCount}`)

    console.log("[v0] Database initialization complete!")
  } catch (error) {
    console.error("[v0] Database initialization failed:", error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
