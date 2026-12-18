import { Injectable } from "@nestjs/common";
import { IsNull, Repository } from "typeorm";
import { User } from "./entities/user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { PatientService } from "../patient/patient.service.js";
import { UserRole } from "@/common/enums/role.enum.js";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    private readonly patientService: PatientService,
  ) {}

  async createUser(
    email: string,
    hashedPassword: string | null,
    googleId: string | null = null,
  ) {
    const user = this.usersRepository.create({
      email: normalizeEmail(email),
      password: hashedPassword,
      googleId,
    });
    return this.usersRepository.save(user);
  }

  async create(data: {
    email: string;
    password: string | null;
    role?: UserRole;
  }) {
    const user = this.usersRepository.create({
      ...data,
      email: normalizeEmail(data.email),
    });
    return this.usersRepository.save(user);
  }

  // normal use: no password
  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email: normalizeEmail(email) },
    });
  }

  async findUserForPasswordReset(email: string) {
    return this.usersRepository.findOne({
      where: { email: normalizeEmail(email), googleId: IsNull() },
    });
  }

  // login only: includes the password hash
  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email: normalizeEmail(email) },
      select: {
        id: true,
        email: true,
        role: true,
        password: true,
        twoFactorEnabled: true,
      },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { id },
    });
  }

  async findByIdWithPassword(id: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { id },
      select: { id: true, email: true, role: true, password: true },
    });
  }

  async updatePassword(id: string, hashedPassword: string) {
    await this.usersRepository.update({ id }, {
      password: hashedPassword,
      twoFactorPendingSecret: null,
      twoFactorChallengeId: null,
      twoFactorSetupExpiresAt: null,
    });
  }

  async findOrCreateGoogleUser(
    googleId: string,
    email: string,
    firstName: string,
    lastName: string,
  ) {
    const existing = await this.usersRepository.findOne({ where: { googleId } });
    if (existing) return existing;

    // A matching email alone must never sign in to an existing account.
    if (await this.findByEmail(email)) return null;

    const user = await this.createUser(email, null, googleId);
    await this.patientService.createPatient(user, firstName, lastName || "-");
    return user;
  }

  // delete user by id
  async deleteUserById(id: string) {
    await this.usersRepository.delete({ id });
  }

  async saveTwoFactorChallenge(userId: string, challengeId: string) {
    await this.usersRepository.update({ id: userId }, { twoFactorChallengeId: challengeId });
  }

  async consumeTwoFactorChallenge(userId: string, challengeId: string) {
    // Only the first request can match and clear this challenge.
    const result = await this.usersRepository.update(
      { id: userId, twoFactorChallengeId: challengeId, twoFactorEnabled: true },
      { twoFactorChallengeId: null },
    );
    return result.affected === 1;
  }

  async disable2FA(userId: string) {
    await this.usersRepository.update(
      { id: userId },
      {
        twoFactorPendingSecret: null,
        twoFactorSecret: null,
        twoFactorEnabled: false,
        twoFactorChallengeId: null,
      },
    );
    return {
      message: "2FA disabled successfully",
    };
  }

  // update user email
  async updateEmail(id: string, email: string) {
    await this.usersRepository.update({ id }, { email: normalizeEmail(email) });
  }
}
