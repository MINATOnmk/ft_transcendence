import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { SlotResponse, SlotsService } from './slots.service.js';
import { SlotRequestDto } from './dto/slot-request.dto.js';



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
