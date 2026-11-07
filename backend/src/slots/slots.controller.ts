import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SlotsService } from './slots.service.js';
import { SlotRequestDto } from './dto/slot-request.dto.js';


@Controller('slots')
export class SlotsController {
  constructor(private readonly slotsService: SlotsService) {}

  @Get('availability')
  create(@Body() slotRequestDto: SlotRequestDto) :boolean {
    
    return true;
  }

  @Get()
  findAll() {
    // return this.slotsService.findAll();
  }

  
  
}
