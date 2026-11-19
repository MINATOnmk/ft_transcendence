import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  Query,
  ParseUUIDPipe,
} from "@nestjs/common";
import { BookingService } from "./booking.service.js";
import { CreateBookingDto } from "./dto/create-booking.dto.js";
import { UpdateBookingDto } from "./dto/update-booking.dto.js";
import { RolesGuard } from "../auth/guards/roles.guard.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import { FilterBookingDto } from "./dto/filter-booking.dto.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("booking")
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  create(@Body() createBookingDto: CreateBookingDto, @Req() req: any) {
    return this.bookingService.create(createBookingDto, req.user.userId);
  }

  @Get()
  findAll(@Query() filter: FilterBookingDto) {
    return this.bookingService.findAll(filter);
  }

  // * ##########################################################
  @Get("history/:clinic")
  findHistory(@Param("clinic", ParseUUIDPipe) id: string) {
    return this.bookingService.findHistory(id);
  }

  @Get("me")
  getMyBookings(@Req() req: { user: { userId: string } }) {
    return this.bookingService.getBookingsByUserId(req.user.userId);
  }
  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.bookingService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    return this.bookingService.update(id, updateBookingDto);
  }

  @Delete(":id")
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.bookingService.remove(id);
  }
}
