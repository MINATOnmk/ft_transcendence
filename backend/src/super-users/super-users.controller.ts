import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { SuperUsersService } from './super-users.service.js';
import { CreateSuperUserDto } from './dto/create-super-user.dto.js';
import { User } from '../users/entities/user.entity.js';
import { SuperUser } from './entities/super-user.entity.js';
import { UpdateSuperUserDto } from './dto/update-super-user.dto.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { UserRole } from '@/common/enums/role.enum.js';
import { imageUpload } from '@/common/upload/image-upload.js';
import { unlink } from 'fs/promises';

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
    @UseInterceptors(imageUpload("picture", "profiles/super-users"))
    async updateSuperUser(
        @Req() req : any,
        @Body() updateSuperUserDto : UpdateSuperUserDto,
        @UploadedFile() picture?: Express.Multer.File
    ) {
        try {
            if (picture) updateSuperUserDto.photo_url = `/public/assets/profiles/super-users/${picture.filename}`;
            return await this.superUsersService.updateSuperUser(updateSuperUserDto, req.user.userId);
        } catch (error) {
            if (picture) await unlink(picture.path).catch(() => undefined);
            throw error;
        }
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

}
