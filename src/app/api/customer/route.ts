import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function DELETE(request: Request) {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
        return NextResponse.json({ error: "Not authorized" }, { status: 401 })
    }
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("id")
    const ticket = prisma.ticket.findFirst({
        where: {
            customerId: userId
        }
    })
    if (!ticket) {
        return NextResponse.json({ error: "Not authorized on delete" }, { status: 401 })

    }
    try {
        const response = await prisma.customer.delete({
            where: {
                id: userId as string
            }
        })

        return NextResponse.json({ message: "Deletado com sucesso" })
    } catch (error) {
        return NextResponse.json({ error: "Erro ao deletar" }, { status: 400 })

    }


}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)


    if (!session || !session.user) {
        return NextResponse.json({ error: "Not authorized" }, { status: 401 })
    }
    const { name, email, phone, address, userId } = await request.json()
    try {
        await prisma.customer.create({
            data: {
                name,
                phone,
                email,
                address: address ? address : "",
                userId: userId
            }
        })

        return NextResponse.json({ message: "Customer criado com sucesso" })

    } catch (err) {
        return NextResponse.json({ error: "Failed create new customer" }, { status: 400 })

    }
}