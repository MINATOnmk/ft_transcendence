
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as argon2 from 'argon2';
import { MoreThan, Repository } from 'typeorm';
import * as QRCode from 'qrcode';
import {
  generateSecret,
  generateURI,
  verify,
} from 'otplib';
import { User } from '../../users/entities/user.entity.js';


@Injectable()
export class TwoFactorAuthService {
  private readonly issuer = '3iyada';

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async setup(userId: string, currentPassword: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: { id: true, email: true, password: true, twoFactorEnabled: true },
    });

    if (!user) throw new NotFoundException('User not found');
    if (user.twoFactorEnabled)
      throw new BadRequestException('Two-factor authentication is already enabled');
    if (!user.password)
      throw new BadRequestException('This account requires Google verification');

    const isPasswordMatch = await argon2.verify(user.password, currentPassword);
    if (!isPasswordMatch)
      throw new BadRequestException('Current password is incorrect');

    const secret = generateSecret();
    const result = await this.userRepository.update(
      { id: userId, password: user.password, twoFactorEnabled: false },
      {
        twoFactorPendingSecret: secret,
        twoFactorSetupExpiresAt: new Date(Date.now() + 5 * 60 * 1000),
      },
    );
    if (!result.affected) throw new BadRequestException('Please restart 2FA setup');

    const url = generateURI({ issuer: this.issuer, label: user.email, secret });
    return { qrCode: await QRCode.toDataURL(url) };
  }

async verifyAndEnable(
  userId: string,
  code: string,
): Promise<{ enabled: true }> {
  const user = await this.userRepository
    .createQueryBuilder('user')
    .addSelect('user.twoFactorPendingSecret')
    .where('user.id = :userId', { userId })
    .getOne();

  if (!user) {
    throw new NotFoundException('User not found');
  }

  if (user.twoFactorEnabled) {
    throw new BadRequestException(
      'Two-factor authentication is already enabled',
    );
  }

  const secret = user.twoFactorPendingSecret;
  if (!secret) {
    throw new BadRequestException(
      'You must set up 2FA before verifying a code',
    );
  }



  if (!/^\d{6}$/.test(code)) {
    throw new BadRequestException(
      'The code must contain exactly 6 digits',
    );
  }

  const result = await verify({
    secret,
    token: code,
    epochTolerance: 30,
  });

  if (!result.valid) {
    throw new BadRequestException('Invalid authentication code');
  }

  const update = await this.userRepository.update(
    {
      id: userId,
      twoFactorEnabled: false,
      twoFactorPendingSecret: secret,
      twoFactorSetupExpiresAt: MoreThan(new Date()),
    },
    {
      twoFactorSecret: secret,
      twoFactorPendingSecret: null,
      twoFactorSetupExpiresAt: null,
      twoFactorEnabled: true,
    },
  );

  if (!update.affected)
    throw new BadRequestException('Setup expired. Close this window and start again.');

  return { enabled: true };
}

async verifyLoginCode(userId: string, code: string): Promise<boolean> {
  // the code must be exactly 6 digits
  if (!/^\d{6}$/.test(code)) return false;

  // load the user whit the secret (it is select: false, so we ask for it)
  const user = await this.userRepository
    .createQueryBuilder('user')
    .addSelect('user.twoFactorSecret')
    .where('user.id = :userId', { userId })
    .getOne();

  // if the user has no 2FA, the code can't be valid
  if (!user?.twoFactorEnabled || !user.twoFactorSecret) return false;

  // compute the code from the secret and compare with the typed one
  const result = await verify({
    secret: user.twoFactorSecret,
    token: code,
    epochTolerance: 30,
  });

  return result.valid;
}
}
