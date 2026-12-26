import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  // GET /api/health
  // Checks that the API is running and that it can reach the PostgreSQL database.
  @Get()
  async check() {
    let database: 'up' | 'down' = 'up';
    try {
      // Smallest possible query: if this works, the database connection works.
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      database = 'down';
    }

    return {
      status: database === 'up' ? 'ok' : 'degraded',
      service: 'bracketly-api',
      database,
      time: new Date().toISOString(),
    };
  }
}
