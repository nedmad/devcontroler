import Container from "@/components/container/container";
import Link from "next/link";
import ClientCustomer from "./components/clientCustomer/clientCustomer";
import { Customer } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  const cliente: Customer[] = await prisma.customer.findMany({
    where: {
      userId: session?.user.id,
    },
  });
  return (
    <>
      <main>
        <Container>
          <section className="flex justify-between items-center p-2 mb-6">
            <h1 className="text-4xl font-bold">Meus Clientes</h1>
            <Link
              href={"/dashboard/customer/new"}
              className="text-white bg-blue-600 px-4 py-1 rounded font-bold"
            >
              Novo cliente
            </Link>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center gap-3">
            {cliente.map((cli) => (
              <ClientCustomer key={cli.id} cliente={cli} />
            ))}
          </section>
        </Container>
      </main>
    </>
  );
}
