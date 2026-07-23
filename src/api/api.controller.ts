import { Controller, Get, Post, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ApiService } from './api.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('apis')
export class ApiController {
  constructor(private readonly apiService: ApiService) {}

  @Post()
  create(@Req() req, @Body() body: { name: string; url: string }) {
    const userId = req.user.userId;
    return this.apiService.create(userId, body);
  }

  @Get()
  findAll(@Req() req) {
    const userId = req.user.userId;
    return this.apiService.findAll(userId);
  }

  @Delete(':id')
  remove(@Req() req, @Param('id') id: string) {
    const userId = req.user.userId;
    return this.apiService.remove(userId, id);
  }
}