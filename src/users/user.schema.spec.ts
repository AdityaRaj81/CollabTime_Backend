import { UserSchema } from './user.schema.js';

describe('UserSchema', () => {
  it('registers the fields required to create and authenticate users', () => {
    expect(UserSchema.path('fullName')).toBeDefined();
    expect(UserSchema.path('email')).toBeDefined();
    expect(UserSchema.path('phoneNumber')).toBeDefined();
    expect(UserSchema.path('passwordHash')).toBeDefined();
    expect(UserSchema.path('termsAcceptedAt')).toBeDefined();
    expect(UserSchema.path('emailVerificationTokenHash')).toBeDefined();
    expect(UserSchema.path('emailVerificationExpiresAt')).toBeDefined();
    expect(UserSchema.path('refreshTokenHash')).toBeDefined();
  });
});
