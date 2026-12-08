import bcrypt from "bcryptjs";
import prisma from '@/libs/prismaDB'
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
    const body = await request.json();
    const { name, email, password } = body;

    if(!name || !email || !password){
        return NextResponse.json({ error: 'Missing Fields' }, { status: 400})
    }

    const alreadyExist = await prisma.user.findUnique({
        where: {
            email
        }
    })

    if(alreadyExist){
        return NextResponse.json({ error: 'Email already Exists' }, { status: 409})
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            hashedPassword,
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    })

    return NextResponse.json(user, { status: 201 })
}