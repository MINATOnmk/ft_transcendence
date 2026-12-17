import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { SlotResponse, SlotsService } from './slots.service.js';
import { SlotRequestDto } from './dto/slot-request.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('slots')
export class SlotsController {
  constructor(private readonly slotsService: SlotsService) {}

  @Post('availability')
  getAvailability(@Body() dto: SlotRequestDto):Promise<SlotResponse[] | null> {
  return this.slotsService.getDailyAvailability(dto);
}

  @Get()
  findAll() {
    // return this.slotsService.findAll();
  }

  
  
}
