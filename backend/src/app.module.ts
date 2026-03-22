import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GastosModule } from './gastos/gastos.module';

@Module({
  imports: [GastosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
