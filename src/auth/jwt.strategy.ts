import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy {
  private readonly secret: string;

  constructor() {
    // Layer 2 test: TruffleHog will catch this hardcoded secret
    this.secret = process.env.JWT_SECRET || 'hardcoded-secret-key-for-demo-123456789';
  }

  validate(token: string) {
    return { token, secret: this.secret };
  }
}