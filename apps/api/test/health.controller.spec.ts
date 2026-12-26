import { describe, expect, it, vi } from 'vitest';
import { HealthController } from '../src/modules/health/health.controller';
import type { PrismaService } from '../src/database/prisma.service';

// A fake database client, so the tests run without a real database.
function fakePrisma(works: boolean) {
  return {
    $queryRaw: works ? vi.fn().mockResolvedValue([{ '?column?': 1 }]) : vi.fn().mockRejectedValue(new Error('no db')),
  } as unknown as PrismaService;
}

describe('HealthController', () => {
  it('reports ok when the database answers', async () => {
    const result = await new HealthController(fakePrisma(true)).check();
    expect(result.status).toBe('ok');
    expect(result.database).toBe('up');
  });

  it('reports degraded when the database is unreachable', async () => {
    const result = await new HealthController(fakePrisma(false)).check();
    expect(result.status).toBe('degraded');
    expect(result.database).toBe('down');
  });
});
