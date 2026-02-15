"use client";
import { api } from "@/lib/api";
import { Customer } from "@prisma/client";
import { useRouter } from "next/navigation";

export default function ClientCustomer({ cliente }: { cliente: Customer }) {
  const router = useRouter();
  async function handleDeleteCustomer(id: string) {
    const response = await api.delete("/api/customer", {
      params: {
        id: id,
      },
    });
    router.refresh();
  }
  return (
    <>
      <article className="flex flex-col bg-gray-200 p-2 rounded-lg">
        <h2>
          <a href="">Nome:</a> {cliente.name}
        </h2>
        <p>
          <a href="">Email:</a> {cliente.email}
        </p>
        <p>
          <a href="">Telefone:</a> {cliente.phone}
        </p>
        <button
          onClick={() => handleDeleteCustomer(cliente.id)}
          className="bg-red-500 font-bold px-4 py-1 text-white rounded self-start my-2"
        >
          Deletar
        </button>
      </article>
    </>
  );
}
