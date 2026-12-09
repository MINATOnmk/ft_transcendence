import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
	OnApplicationBootstrap,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { SuperUser } from "./entities/super-user.entity.js";
import { Repository } from "typeorm";
import { CreateSuperUserDto } from "./dto/create-super-user.dto.js";
import { UpdateSuperUserDto } from "./dto/update-super-user.dto.js";
import { normalizeEmail, UsersService } from "../users/users.service.js";
// import { UserRole } from '../auth/enums/role.enum.js';
import * as argon2 from "argon2";
import { UserRole } from "@/common/enums/role.enum.js";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class SuperUsersService implements OnApplicationBootstrap{
  constructor(
    @InjectRepository(SuperUser)
    private readonly superUserRepo: Repository<SuperUser>,
    private readonly usersService: UsersService,
		private readonly configService: ConfigService,
  ) {}

  async onApplicationBootstrap() {
    const email = this.configService
      .get<string>('SUPER_ADMIN_EMAIL')
      ?.trim()
      .toLowerCase();

    const password = this.configService.get<string>('SUPER_ADMIN_PASSWORD');
    const firstName = this.configService.get<string>('SUPER_ADMIN_FIRST_NAME');
    const lastName = this.configService.get<string>('SUPER_ADMIN_LAST_NAME');

    if (!email || !password || !firstName || !lastName) {
      throw new Error('Super admin environment variables are missing');
    }

    const existingUser = await this.usersService.findByEmail(email);

    if (existingUser) {
      if (existingUser.role !== UserRole.SUPER_ADMIN) {
        throw new Error('The configured email belongs to another user role');
      }


      return;
    }

    const user = await this.usersService.create({
      email,
      password: await argon2.hash(password),
      role: UserRole.SUPER_ADMIN,
    });

    const superUser = this.superUserRepo.create({
      user,
      firstName,
      lastName,
    });

    await this.superUserRepo.save(superUser);
  }

	
  // get all super users
  async getAllSuperUsers() {
    return await this.superUserRepo.find();
  }
  // get a super user by id
  async getSuperUserById(id: string) {
    return await this.superUserRepo.findOneBy({ id });
  }
  // get current user
  async getCurrentUserByUserID(userID: string) {
    const res = await this.superUserRepo.findOne({
      where: { user: { id: userID } },
      relations: {
        user: true,
      },
    });
    console.log(res);
    return res;
    // return await this.superUserRepo.findOne({
    //   where: { user: { id: userID } },
    //   relations: ['user'],
    // });
  }

  // create a super user
  async createSuperUser(dto: CreateSuperUserDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new BadRequestException("Email already used");

    const user = await this.usersService.create({
      email: dto.email,
      password: await argon2.hash(dto.password),
      role: UserRole.SUPER_ADMIN,
    });

    const superUser = this.superUserRepo.create({
      user,
      firstName: dto.firstName,
      lastName: dto.lastName,
    });
    const savedSuperUser = await this.superUserRepo.save(superUser);
    return {
      id: savedSuperUser.id,
      firstName: savedSuperUser.firstName,
      lastName: savedSuperUser.lastName,
      email: user.email,
    };
  }

  // update super user
  async updateSuperUser(dto: UpdateSuperUserDto, userId: string) {
    const { email, ...rest } = dto;
    const superUser = await this.superUserRepo.findOne({
      where: { user: { id: userId } },
      relations: { user: true },
    });
    if (!superUser) throw new NotFoundException("Super user profile not found");

    if (email && normalizeEmail(email) !== superUser.user.email) {
      const existingUser = await this.usersService.findByEmail(email);
      if (existingUser && existingUser.id !== superUser.user.id) {
        throw new ConflictException("A user with this email already exists");
      }
      await this.usersService.updateEmail(superUser.user.id, email);
      superUser.user.email = normalizeEmail(email);
    }

    Object.assign(superUser, rest);
    const savedSuperUser = await this.superUserRepo.save(superUser);

    return {
      id: savedSuperUser.id,
      firstName: savedSuperUser.firstName,
      lastName: savedSuperUser.lastName,
      email: savedSuperUser.user.email,
      photo_url: savedSuperUser.photo_url,
      updatedAt: savedSuperUser.updatedAt,
    };
  }

  // update super user by id
  async updateSuperUserById(dto: UpdateSuperUserDto, id: string) {
    const superUser = await this.superUserRepo.findOne({
      where: { id },
    });
    if (!superUser) throw new NotFoundException("Super user profile not found");

    Object.assign(superUser, dto);
    const savedSuperUser = await this.superUserRepo.save(superUser);
    return {
      id: savedSuperUser.id,
      firstName: savedSuperUser.firstName,
      lastName: savedSuperUser.lastName,
    };
  }

  // delete a super user by id
  async deleteSuperUserById(id: string) {
    const superUser = await this.superUserRepo.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });
    if (!superUser) throw new NotFoundException("Super user not found");

    await this.usersService.deleteUserById(superUser.user.id); // remove the user in user table
  }
}
