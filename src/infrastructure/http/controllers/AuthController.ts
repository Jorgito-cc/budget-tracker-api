import { Request, Response } from "express";
import { RegisterUser } from "../../../application/use-cases/user/RegisterUser";
import { LoginUser } from "../../../application/use-cases/user/LoginUser";
import { PrismaUserRepository } from "../../database/repositories/PrismaUserRepository";

const userRepository = new PrismaUserRepository();
const registerUser = new RegisterUser(userRepository);
const loginUser = new LoginUser(userRepository);

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, password, name } = req.body;

      if (!email || !password || !name) {
        res.status(400).json({ error: "All fields are required" });
        return;
      }

      const user = await registerUser.execute({ email, password, name });

      res.status(201).json({
        id: user.id,
        email: user.email,
        name: user.name,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ error: "Email and password are required" });
        return;
      }

      const result = await loginUser.execute({ email, password });

      res.json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }
}
