import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Booking } from "@/booking/entities/booking.entity.js";
import { QueueGateway } from "./queue.gateway.js";
import { QueueService } from "./queue.service.js";
import { QueueController } from "./queue.controller.js";

@Module({
  imports: [TypeOrmModule.forFeature([Booking])],
  controllers: [QueueController],
  providers: [QueueGateway, QueueService],
  exports: [QueueService],
})
export class QueueModule {}
