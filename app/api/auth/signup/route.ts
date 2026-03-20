import { NextResponse } from "next/server";
// CORRECTION ICI : On enlève le "src" car @ pointe déjà dessus
import { prisma } from "@/lib/prisma"; 
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!email || !password || !name) {
      return NextResponse.json({ message: "Tous les champs sont requis" }, { status: 400 });
    }

    // Vérif existence
    const existingUser = await prisma.user.findUnique({ 
      where: { email } 
    });

    if (existingUser) {
      return NextResponse.json({ message: "Utilisateur déjà existant" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    return NextResponse.json({ message: "Compte créé !", userId: newUser.id }, { status: 201 });

  } catch (error: any) {
    // IMPORTANT : On affiche l'erreur réelle dans le terminal pour débugger
    console.error("🔴 ERREUR SIGNUP API:", error);
    
    return NextResponse.json({ 
      message: "Erreur serveur lors de l'inscription", 
      error: error.message 
    }, { status: 500 });
  }
}