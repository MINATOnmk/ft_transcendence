
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as QRCode from 'qrcode';
import {
  generateSecret,
  generateURI,
  generate,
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

  async generateSecret(userId: string): Promise<string> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        twoFactorEnabled: true,
    },
  });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.twoFactorEnabled) {
      throw new BadRequestException(
        'Two-factor authentication is already enabled',
      );
    }

    // add this now (if the user already have twoFactorPendingSecret)
    if (user.twoFactorPendingSecret)
      return user.twoFactorPendingSecret;
    //===================

    const secret = generateSecret();
    console.log("secrect 1 -> " + secret);
    await this.userRepository.update(
      { id: userId },
      { twoFactorPendingSecret: secret },
    );

    return secret;
  }

  async generateQrCode(userId: string): Promise<string> {
    const user = await this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.twoFactorPendingSecret')
      .where('user.id = :userId', { userId })
      .getOne();

    if (!user) {
      throw new NotFoundException('User not found');
    }
    console.log("secrect 2 -> " + user.twoFactorPendingSecret);

    if (!user.twoFactorPendingSecret) {
      throw new BadRequestException(
        'Generate a 2FA secret before generating the QR code',
      );
    }
  
  const otpauthUrl = generateURI({
    issuer: '3iyada',
    label: user.email,
    secret: user.twoFactorPendingSecret,
    algorithm: 'sha1',
    digits: 6,
    period: 30,
  });
    return QRCode.toDataURL(otpauthUrl);
  }


// Add this method inside TwoFactorAuthService.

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
  console.log('Pending secret exists:', secret);
  if (!secret) {
    throw new BadRequestException(
      'You must set up 2FA before verifying a code',
    );
  }

  const serverCode = await generate({ secret });

console.log({
  generatedCodeMatchesSubmitted: serverCode === code,
  serverTime: new Date().toISOString(),
  unixTimeSeconds: Math.floor(Date.now() / 1000),
});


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

  await this.userRepository.update(
    { id: userId },
    {
      twoFactorSecret: secret,
      twoFactorPendingSecret: null,
      twoFactorEnabled: true,
    },
  );

  return { enabled: true };
}

async verifyLoginCode(userId: string, code: string): Promise<boolean> {
  // 1. the code must be exactly 6 digits
  if (!/^\d{6}$/.test(code)) return false;

  // 2. load the user WITH the secret (it is select: false, so we ask for it)
  const user = await this.userRepository
    .createQueryBuilder('user')
    .addSelect('user.twoFactorSecret')
    .where('user.id = :userId', { userId })
    .getOne();

  // 3. if the user has no 2FA, the code can't be valid
  if (!user?.twoFactorEnabled || !user.twoFactorSecret) return false;

  // 4. compute the code from the secret and compare with the typed one
  const result = await verify({
    secret: user.twoFactorSecret,
    token: code,
    epochTolerance: 30,
  });

  return result.valid;
}
}
