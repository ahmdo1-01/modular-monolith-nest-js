import { Module } from '@nestjs/common';
import { AuthController } from './internal/auth.controller';
import { AuthService } from './internal/auth.service';
import { JwtModule } from '@nestjs/jwt' 
import { JwtAuthGuard } from './internal/guards/jwt-auth.guard';

@Module({
  imports: [
    JwtModule.register({
        global: true,
        secret: process.env.JWT_SECRET,
        signOptions: {'expiresIn': '1h'}
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard],
  exports: []
})

export class AuthModule {}