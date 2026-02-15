"use client";
import { ModalContext } from "@/providers/modal";
import { MouseEvent, useContext, useRef } from "react";

export default function Modal() {
  const { handleModalVisible, ticketModal } = useContext(ModalContext);
  const modalRef = useRef<HTMLDivElement | null>(null);

  function fecharModalClick(e: MouseEvent<HTMLDivElement>) {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      handleModalVisible();
    }
  }
  return (
    <>
      <section
        className="absolute bg-gray-700/70 w-full min-h-screen"
        onClick={fecharModalClick}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            ref={modalRef}
            className="bg-white show-lg w-4/5 md:w-1/2 max-w-2xl p-3 rounded"
          >
            <div className="flex justify-between items-center mb-2">
              <h1 className="font-bold text-xl">Detalhe do chamado</h1>
              <button
                onClick={handleModalVisible}
                className="bg-red-500 py-1 px-2 text-white font-medium rounded"
              >
                Fechar
              </button>
            </div>
            <div className="flex gap-2 items-center flex-wrap mb-1">
              <h2 className="font-bold">Nome:</h2>
              <p>{ticketModal?.ticket?.name}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap mb-1">
              <h2 className="font-bold">Descrição:</h2>
              <p>{ticketModal?.ticket.description}</p>
            </div>

            <hr className="my-7 text-gray-400" />
            <h1 className="font-bold mb-2">Detalhe do cliente</h1>

            <div className="flex gap-2 items-center flex-wrap mb-1">
              <h2 className="font-bold">Nome:</h2>
              <p>{ticketModal?.customer?.name}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap mb-1">
              <h2 className="font-bold">Telefone:</h2>
              <p>{ticketModal?.customer?.phone}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap mb-1">
              <h2 className="font-bold">Email:</h2>
              <p>{ticketModal?.customer?.email}</p>
            </div>
            <div className="flex gap-2 items-center flex-wrap mb-1">
              <h2 className="font-bold">Endereço:</h2>
              <p>{ticketModal?.customer?.address}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
