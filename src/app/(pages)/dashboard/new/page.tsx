import Container from "@/components/container/container";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function NewDashboard() {
  const customer = await prisma.customer.findMany();
  const session = await getServerSession(authOptions);
  async function handleCreateTicket(formData: FormData) {
    "use server";
    const name = formData.get("name");
    const description = formData.get("description");
    const customer = formData.get("customer");
    if (!name || !description || !customer) {
      return;
    }
    const response = await prisma.ticket.create({
      data: {
        name: name as string,
        description: description as string,
        customerId: customer as string,
        status: "ABERTO" as string,
        userId: session?.user.id as string,
      },
    });
    redirect("/dashboard");
  }
  return (
    <main>
      <Container>
        <form action={handleCreateTicket} className="flex flex-col">
          <label htmlFor="">Título do chamado</label>
          <input
            type="text"
            name="name"
            className="border-2 border-gray-400 rounded py-1 px-2 mb-4"
          />

          <label htmlFor="">Motivo do chamado</label>
          <textarea
            name="description"
            className="border-2 border-gray-400 rounded py-1 px-2 mb-4"
          ></textarea>

          {customer.length != 0 && (
            <>
              <label>CLiente:</label>

              <select
                className="border-2 border-gray-400 px-2 py-1 rounded resize-none mb-4"
                name="customer"
              >
                <option value="">Escolha sua opção</option>
                {customer.map((cus) => (
                  <option key={cus.id} value={cus.id}>
                    {cus.name}
                  </option>
                ))}
              </select>
            </>
          )}
          {customer.length === 0 && (
            <>
              <Link
                href={"/dashboard/customer/new"}
                className="font-medium mb-5"
              >
                Você não tem nenhum cliente cadastrado!
                <span className="ml-3 text-blue-500">
                  Clique aqui para criar um cliente
                </span>
              </Link>
            </>
          )}
          <button
            type="submit"
            disabled={customer.length == 0}
            className="bg-blue-500 text-amber-50 font-bold py-2 hover:bg-blue-800 transition-all duration-300 rounded disabled:bg-gray-400 disabled:opacity-60 disabled:pointer-events-none"
          >
            Criar Chamado
          </button>
        </form>
      </Container>
    </main>
  );
}
