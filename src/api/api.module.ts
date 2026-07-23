import { Module } from '@nestjs/common';
import { ApiController } from './api.controller';
import { ApiService } from './api.service';
import { MonitorTask } from './monitor.task';

@Module({
  imports: [],
  controllers: [ApiController],
  providers: [ApiService, MonitorTask],
})
export class ApiModule {}