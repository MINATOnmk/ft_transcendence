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
import { UserRole } from "@/common/enums/role.enum.js";
import { Roles } from "@/common/decorators/roles.decorator.js";
import { ClinicAccessService } from "@/common/access/clinic-access.service.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("booking")
export class BookingController {
  constructor(private readonly bookingService: BookingService,
    private readonly access: ClinicAccessService
  ) {}

  @Post()
  create(@Body() createBookingDto: CreateBookingDto, @Req() req: any) {
    return this.bookingService.create(createBookingDto, req.user.userId);
  }

  @Get()
  findAll(
    @Query() filter: FilterBookingDto,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.bookingService.findAll(filter, req.user);
  }

  // * ##########################################################
  @Get("history/:clinic")
  @Roles(UserRole.CLINIC_ADMIN)
  async findHistory(@Param("clinic", ParseUUIDPipe) id: string, @Req() req: any) {
    await this.access.assertClinic(req.user, id);
    return this.bookingService.findHistory(id);
  }

  @Get("me")
  getMyBookings(@Req() req: { user: { userId: string } }) {
    return this.bookingService.getBookingsByUserId(req.user.userId);
  }
  @Get(":id")
  findOne(
    @Param("id", ParseUUIDPipe) id: string,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.bookingService.findOne(id, req.user);
  }

  @Patch(":id")
  @Roles(UserRole.PATIENT, UserRole.DOCTOR, UserRole.RECEPTION_EMPLOYEE)
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() updateBookingDto: UpdateBookingDto,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.bookingService.update(id, updateBookingDto, req.user);
  }

  @Delete(":id")
  @Roles(UserRole.CLINIC_ADMIN)
  remove(
    @Param("id", ParseUUIDPipe) id: string,
    @Req() req: { user: { userId: string; role: UserRole } },
  ) {
    return this.bookingService.remove(id, req.user);
  }
}
