import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import axios from 'axios';

@Injectable()
export class ApiService {
  private prisma: PrismaClient;

  constructor() {
    const pool = new Pool({ 
      connectionString: "postgresql://postgres:@localhost:5432/monitor_saas?schema=public" 
    });
    const adapter = new PrismaPg(pool);
    this.prisma = new PrismaClient({ adapter });
  }

  async create(userId: string, body: { name: string; url: string }) {
    // 1. Salva a nova API no banco de dados
    const novaApi = await this.prisma.apiMonitor.create({
      data: {
        name: body.name,
        url: body.url,
        userId: userId,
        status: 'PENDING',
      },
    });

    // 2. Busca o usuário para verificar se ele tem webhook do Discord
    const usuario: any = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    // 3. Se tiver webhook, dispara a notificação no Discord
    if (usuario && usuario.discordWebhook) {
      try {
        await axios.post(usuario.discordWebhook, {
          content: `✅ **Nova API Integrada!** A API **${novaApi.name}** (\`${novaApi.url}\`) foi cadastrada com sucesso e já está sendo monitorada! 🚀`,
        });
      } catch (error: any) {
        console.error('Erro ao enviar webhook de integração para o Discord:', error.message);
      }
    }

    return novaApi;
  }

  async findAll(userId: string) {
    try {
      const apis: any[] = await this.prisma.apiMonitor.findMany({ where: { userId } });
      
      return apis.map(api => {
        let uptimePercentage = '100.0%';

        if (api.totalChecks && api.totalChecks > 0) {
          const porcentagem = (api.successfulChecks / api.totalChecks) * 100;
          uptimePercentage = `${porcentagem.toFixed(1)}%`;
        }

        return {
          ...api,
          responseTime: api.responseTime ?? 0,
          status: api.status ?? 'PENDING',
          uptimePercentage
        };
      });
    } catch (error) {
      console.error('Erro ao buscar APIs:', error);
      return [];
    }
  }

  async remove(userId: string, id: string) {
    return this.prisma.apiMonitor.delete({
      where: { id, userId },
    });
  }
}