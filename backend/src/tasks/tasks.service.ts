import { BookingService } from "@/booking/booking.service.js";
import { Injectable } from "@nestjs/common";
import { Cron, CronExpression, Interval, Timeout } from "@nestjs/schedule";

@Injectable()
export class TasksService {
  constructor(private readonly bookingService: BookingService) {}
  @Cron(CronExpression.EVERY_SECOND, {
    waitForCompletion: true,
  })
  async markMissedAppointments() {
    await this.bookingService.markOverdueAsNoShow();
  }
}
