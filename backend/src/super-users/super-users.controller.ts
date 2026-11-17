import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { SuperUsersService } from './super-users.service.js';
import { CreateSuperUserDto } from './dto/create-super-user.dto.js';
import { User } from '../users/entities/user.entity.js';
import { SuperUser } from './entities/super-user.entity.js';
import { UpdateSuperUserDto } from './dto/update-super-user.dto.js';
import { Roles } from '../common/decorators/roles.decorator.js';
// import { UserRole } from '../auth/enums/role.enum.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { UserRole } from '@/common/enums/role.enum.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN)
@Controller('super-users')
export class SuperUsersController {

    constructor(private readonly superUsersService : SuperUsersService) {}


    // get all super users;
    @Get()
    getAllSuperUsers() {
        const superUsers = this.superUsersService.getAllSuperUsers();
        return superUsers;
    }
    
    @Get("me")
    getCurrentSuperUser(@Req() req : any) {
        return this.superUsersService.getCurrentUserByUserID(req.user.userId);
    }

    // get a super user by id
    @Get(":id")
    getSuperUserById(@Param('id', ParseUUIDPipe) id : string) {
        return this.superUsersService.getSuperUserById(id);
    }

    

    // create super user
    @Post()
    async  createSuperUser(@Body() dto: CreateSuperUserDto) {
        return await this.superUsersService.createSuperUser(dto);
    }
 
    // a super user update it's own profile
    @Patch('me')
    updateSuperUser(@Req() req : any, @Body() updateSuperUserDto : UpdateSuperUserDto) {
        return this.superUsersService.updateSuperUser(updateSuperUserDto, req.user.userId);
    }

    @Patch(":id")
    updateSuperUserById(@Body() dto : UpdateSuperUserDto, @Param('id', ParseUUIDPipe) id : string) {
        return this.superUsersService.updateSuperUserById(dto, id);
    }

    // delete a super user by id
    @Delete(":id")
    async deleteSuperUserById(@Param('id', ParseUUIDPipe) id : string) {
        await this.superUsersService.deleteSuperUserById(id);
        return {message : "deleted successfully"}
    }


    // // just for test
    @Post(":id")
    test(@Param('id') id : string) {
        console.log(`id --> ${id}`);
        this.superUsersService.test(id);
    }
}
