import { Controller, Post, Put, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() body: { email: string; password: string }) {
    return this.authService.register(body);
  }

  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body);
  }

  @UseGuards(JwtAuthGuard)
  @Put('webhook')
  async atualizarWebhook(@Req() req, @Body('discordWebhook') discordWebhook: string) {
    const userId = req.user.userId; // Ou req.user.id conforme o payload do seu JWT
    return this.authService.atualizarWebhook(userId, discordWebhook);
  }
}