import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EmailModule } from './common/email/email.module';
import { CentersModule } from './modules/centers/centers.module';
import { CreatorsModule } from './modules/creators/creators.module';
import { PrismaService } from './core/database/prisma.service';
import { PrismaModule } from './core/database/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { RedisModule } from './common/redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true}),
    PrismaModule,
    EmailModule,
    CentersModule,
    CreatorsModule,
    AuthModule,
    RedisModule
  ],
  
})
export class AppModule {}
