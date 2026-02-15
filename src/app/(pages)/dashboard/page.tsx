import Container from "@/components/container/container";
import style from "./dashboard.module.css";
import Ticket from "./components/tickets/ticket";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  const ticket = await prisma.ticket.findMany({
    where: {
      userId: session?.user.id,
    },
    include: {
      customer: true,
    },
  });
  return (
    <>
      <Container>
        <main className="px-3 mt-15">
          <section className="flex justify-between items-center p-2 mb-6">
            <h1 className="text-4xl font-bold">Meus Chamados</h1>
            <Link
              href={"/dashboard/new"}
              className="text-white bg-blue-600 px-4 py-1 rounded font-bold"
            >
              Novo chamado
            </Link>
          </section>

          <table className={`${style.table} min-w-full`}>
            <thead className="border-b-2 border-gray-400">
              <tr>
                <th className="font-medium">CLIENTE</th>
                <th className="font-medium hidden sm:table-cell">
                  DATA CADASTRO
                </th>
                <th className="font-medium">STATUS</th>
                <th className="font-medium">#</th>
              </tr>
            </thead>
            <tbody>
              {ticket.map((tick) => (
                <Ticket key={tick.id} ticket={tick} customer={tick.customer} />
              ))}
            </tbody>
          </table>
        </main>
      </Container>
    </>
  );
}
