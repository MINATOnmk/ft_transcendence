import { Module } from '@nestjs/common';
import { SuperUsersController } from './super-users.controller.js';
import { SuperUsersService } from './super-users.service.js';
import { SuperUser } from './entities/super-user.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports : [
    UsersModule,
    TypeOrmModule.forFeature([SuperUser])],
  controllers: [SuperUsersController],
  providers: [SuperUsersService]
})
export class SuperUsersModule {}

