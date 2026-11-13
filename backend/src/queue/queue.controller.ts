import { Controller, Get, Param } from "@nestjs/common";
import { QueueService } from "./queue.service.js";

@Controller("queue")
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Get("patient/:patientId")
  getPatientQueue(@Param("patientId") patientId: string) {
    return this.queueService.getPatientQueue(patientId);
  }
}
