"use server"

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function registerUser(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  if (!email || !password || !name) {
    return { error: "Todos os campos são obrigatórios." };
  }

  try {
    // 1. Verificar se o utilizador já existe para evitar duplicações
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { error: "Este e-mail já está registado." };
    }

    // 2. Encriptar a password (está perfeito!)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Criar o utilizador na Base de Dados
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        // Campos exigidos pelo NextAuth Adapter (iniciados como null ou vazios)
        emailVerified: null, 
        image: null,
      },
    });

    return { success: "Utilizador criado com sucesso!" };

  } catch (error) {
    console.error("Erro no registo:", error);
    return { error: "Erro ao criar a conta. Tente novamente." };
  }
}
