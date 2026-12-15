import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EmailModule } from './common/email/email.module';
import { CentersModule } from './modules/centers/centers.module';
import { CreatorsModule } from './modules/creators/creators.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true}),
    EmailModule,
    CentersModule,
    CreatorsModule
  ],
  
})
export class AppModule {}
