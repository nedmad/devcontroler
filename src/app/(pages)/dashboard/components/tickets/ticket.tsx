"use client";
import { FiFile, FiTrash2 } from "react-icons/fi";
import style from "./ticket.module.css";
import { TicketType } from "@/@types/ticketType";
import { Customer } from "@prisma/client";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { ModalContext } from "@/providers/modal";

interface TicketProp {
  ticket: TicketType;
  customer: Customer | null;
}

export default function Ticket({ ticket, customer }: TicketProp) {
  const router = useRouter();
  const { handleModalInfo } = useContext(ModalContext);

  async function handleAlterarSatus(id: string) {
    try {
      api.patch("/api/ticket", {
        id: id,
        status: "FECHADO",
      });
    } catch (error) {
      console.log("Ticket não atualizado");
    }
    router.refresh();
  }
  return (
    <>
      <tr
        className={`${style.tr} h-16 border-b-3 border-b-slate-200 last:border-b-0 hover:bg-slate-100 duration-300`}
      >
        <td className="font-medium">{ticket.name}</td>
        <td className="font-medium hidden sm:table-cell">
          {ticket.updated_at?.toLocaleDateString("pt-BR")}
        </td>
        <td className="font-medium">
          <span
            className={` py-1 px-3 rounded ${ticket.status == "FECHADO" ? "bg-red-400" : "bg-green-400"} `}
          >
            {ticket.status}
          </span>
        </td>
        <td className="font-medium">
          <button>
            <FiTrash2
              onClick={() => handleAlterarSatus(ticket.id)}
              size={23}
              className="text-red-500 mr-2"
            />
          </button>
          <button>
            <FiFile
              onClick={() => handleModalInfo({ ticket, customer })}
              size={23}
              className="text-green-400"
            />
          </button>
        </td>
      </tr>
    </>
  );
}
