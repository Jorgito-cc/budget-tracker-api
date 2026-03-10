export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly password: string,
    public readonly name: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static create(email: string, password: string, name: string): User {
    return new User(
      crypto.randomUUID(),
      email,
      password,
      name,
      new Date(),
      new Date(),
    );
  }
}
