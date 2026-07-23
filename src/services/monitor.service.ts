import { Injectable, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class MonitorService {
  private prisma: PrismaClient;
  private readonly logger = new Logger(MonitorService.name);

  constructor() {
    const pool = new Pool({ 
      connectionString: "postgresql://postgres:@localhost:5432/monitor_saas?schema=public" 
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });
  }
  async checkApis() {
    this.logger.log('Iniciando verificação das APIs...');

    const apis = await this.prisma.apiMonitor.findMany();

    for (const api of apis) {
      const startTime = performance.now();
      let status = 'ONLINE';
      let responseTime = 0;

      try {
        const response = await fetch(api.url, {
          signal: AbortSignal.timeout(5000),
        });

        if (!response.ok) {
          status = 'OFFLINE';
        }
      } catch (error) {
        status = 'OFFLINE';
      }

      const endTime = performance.now();
      responseTime = Math.round(endTime - startTime);

      await this.prisma.apiMonitor.update({
        where: { id: api.id },
        data: { status, responseTime },
      });

      this.logger.log(`API [${api.name}] - Status: ${status} - ${responseTime}ms`);
    }
  }
}