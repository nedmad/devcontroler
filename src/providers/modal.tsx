"use client";
import { Customer } from "@/@types/clientCustomer";
import { TicketType } from "@/@types/ticketType";
import Modal from "@/components/doom/modal/Modal";
import { useState, createContext } from "react";

interface ModalContextData {
  visible: boolean;
  handleModalVisible: () => void;
  ticketModal: ModalTicketCustomer | undefined;
  handleModalInfo: (e: ModalTicketCustomer) => void;
}
interface ModalTicketCustomer {
  ticket: TicketType;
  customer: Customer | null;
}
export const ModalContext = createContext({} as ModalContextData);

export default function ModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const [ticketModal, setTicketModal] = useState<ModalTicketCustomer>();

  function handleModalVisible() {
    setVisible(!visible);
  }

  function handleModalInfo(value: ModalTicketCustomer) {
    setTicketModal(value);
    handleModalVisible();
  }
  return (
    <ModalContext.Provider
      value={{ visible, handleModalVisible, ticketModal, handleModalInfo }}
    >
      {visible && <Modal />}

      {children}
    </ModalContext.Provider>
  );
}
