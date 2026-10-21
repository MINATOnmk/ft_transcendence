import { Module } from '@nestjs/common';
import { SessionService } from './session.service.js';
import { Session } from './entities/session.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports : [TypeOrmModule.forFeature([Session])],
  providers: [SessionService],
  exports : [SessionService]
})
export class SessionModule {}
