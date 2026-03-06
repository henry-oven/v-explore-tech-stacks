import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { BullModule } from '@nestjs/bullmq';
import { EmailModule } from './email/email.module';
import { NotificationModule } from './notification/notification.module';
import { AppConfigModule } from './config/config.module';
import { AppConfigService } from './config/config.service';

@Module({
  imports: [
    DatabaseModule, 
    UsersModule,
    BullModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (configService: AppConfigService) => ({
        connection: configService.getRedisConfig(),
      }),
      inject: [AppConfigService],
    }),
    EmailModule,
    NotificationModule,
    AppConfigModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
