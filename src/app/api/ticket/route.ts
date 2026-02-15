import { api } from "@/lib/api";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";



export async function PATCH(request: Request) {

    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
        return NextResponse.json({ error: "Not authorized" }, { status: 401 })
    }
    const { id, status } = await request.json()
    const ticket = await prisma.ticket.findFirst({
        where: {
            id: id
        }
    })

    if (ticket == null) {
        return NextResponse.json({ error: "Ticket não encontrado" }, { status: 400 })
    }
    try {
        await prisma.ticket.update({
            where: {
                id: id,
                userId: session.user.id
            },
            data: {
                status: status
            }
        })
        return NextResponse.json({ message: "Tcket fechado com sucesso" })

    } catch (error) {
        return NextResponse.json({ error: "Error ao atualizar ticket" }, { status: 400 })

    }
}