import { UserRepository } from "../../../domain/repositories/UserRepository";
import { User } from "../../../domain/entities/User";
import bcrypt from "bcryptjs";
import { CreateUserDTO } from "../dto/UserDTO";

export class RegisterUser {
  constructor(private userRepository: UserRepository) {}

  async execute(data: CreateUserDTO): Promise<User> {
    // Verificar si el email ya existe
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error("Email already registered");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Crear usuario
    const user = User.create(data.email, hashedPassword, data.name);

    // Guardar en BD
    return await this.userRepository.create(user);
  }
}
