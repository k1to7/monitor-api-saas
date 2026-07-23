import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../services/prisma.service';

@Injectable()
export class MonitorTask {
  private readonly logger = new Logger(MonitorTask.name);

  constructor(private prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    this.logger.debug('Executando verificação de saúde das APIs...');

    const apis = await this.prisma.apiMonitor.findMany();

    for (const api of apis) {
      const startTime = Date.now();

      try {
        const response = await fetch(api.url, { 
          method: 'GET', 
          signal: AbortSignal.timeout(5000) 
        });
        const responseTime = Date.now() - startTime;

        const newStatus = response.ok ? 'UP' : 'DOWN';
        const isUp = newStatus === 'UP';

        // 1. Detectar se a API Caiu (Estava UP e agora ficou DOWN)
        if (api.status === 'UP' && newStatus === 'DOWN') {
          await this.enviarAlerta(api.name, api.url, 'CAIU', responseTime);
        }

        // 2. Detectar se a API Voltou (Estava DOWN e agora recuperou)
        if (api.status === 'DOWN' && newStatus === 'UP') {
          await this.enviarAlerta(api.name, api.url, 'RECUPEROU', responseTime);
        }

        // Atualiza no banco com o status real e incrementa o Uptime
        await this.prisma.apiMonitor.update({
          where: { id: api.id },
          data: {
            status: newStatus,
            responseTime: responseTime,
            totalChecks: { increment: 1 },
            successfulChecks: isUp ? { increment: 1 } : undefined,
          },
        });

        this.logger.log(`API ${api.name} -> Status: ${newStatus} (${responseTime}ms)`);
      } catch (error: any) {
        const responseTime = Date.now() - startTime;

        // Se estava UP antes e gerou exceção/timeout, ela caiu
        if (api.status === 'UP') {
          await this.enviarAlerta(api.name, api.url, 'CAIU', responseTime);
        }

        // Atualiza no banco como DOWN, incrementa o total mas NÃO o successfulChecks
        await this.prisma.apiMonitor.update({
          where: { id: api.id },
          data: {
            status: 'DOWN',
            responseTime: responseTime,
            totalChecks: { increment: 1 },
          },
        });

        this.logger.warn(`API ${api.name} está FORA DO AR! Erro: ${error?.message}`);
      }
    }
  }

  // Método responsável por disparar o webhook real de notificação
  // Método responsável por disparar o webhook real de notificação
  private async enviarAlerta(nomeApi: string, urlApi: string, evento: 'CAIU' | 'RECUPEROU', responseTime: number) {
    this.logger.warn(`🚨 ALERTA DE MONITORAMENTO: A API [${nomeApi}] (${urlApi}) ${evento}!` );

    const webhookUrl = 'https://discord.com/api/webhooks/1529619567108947978/dE62_gEwISUuZh_eEaE0repTI09VMb1T9tWDwM_rBYVmONKh0opL9LpPDWXgHKfzG_gl';

    if (!webhookUrl) {
      return;
    }

    try {
      const corMensagem = evento === 'CAIU' ? 15158332 : 3066993; 
      const icone = evento === 'CAIU' ? '🔴' : '🟢';

      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: `${icone} Alerta de Status: ${evento}`,
              description: `A API **${nomeApi}** sofreu uma alteração de estado.`,
              color: corMensagem,
              fields: [
                { name: 'URL', value: urlApi, inline: false },
                { name: 'Status', value: evento === 'CAIU' ? 'FORA DO AR (DOWN)' : 'RECUPERADA (UP)', inline: true },
                { name: 'Tempo de Resposta', value: `${responseTime}ms`, inline: true },
              ]
            }
          ]
        }),
      });
    } catch (err) {
      this.logger.error(`Falha ao enviar webhook de alerta: ${err}`);
    }
  }
}