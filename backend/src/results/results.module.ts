import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ResultsService } from "./results.service.js";
import { ResultsController } from "./results.controller.js";
import { ResultAttachmentsService } from "./result-attachments.service.js";
import { ResultAttachmentsController } from "./result-attachments.controller.js";
import { Result } from "./entities/result.entity.js";
import { ResultAttachment } from "./entities/result-attachment.entity.js";
import { BookingModule } from "@/booking/booking.module.js";
import { DoctorModule } from "@/doctor/doctor.module.js";
@Module({
  imports: [
    TypeOrmModule.forFeature([Result, ResultAttachment]),
    BookingModule,
    DoctorModule,
  ],
  controllers: [ResultsController, ResultAttachmentsController],
  providers: [ResultsService, ResultAttachmentsService],
  exports: [ResultsService],
})
export class ResultsModule {}
