import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service'; // Ajuste o caminho se o service estiver em outro lugar

@Global() // Deixa o Prisma global para não precisar importar em todo lugar
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}