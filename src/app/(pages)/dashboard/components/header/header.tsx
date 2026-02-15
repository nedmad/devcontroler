import Container from "@/components/container/container";
import Link from "next/link";
import style from "./header.module.css";
export default function HeaderDash() {
  return (
    <>
      <Container>
        <header
          className={`${style.header} w-full bg-blue-900 flex gap-2 px-3 py-2 rounded my-6`}
        >
          <Link href={"/dashboard"} className="text-white">
            Chamados
          </Link>
          <Link href={"/dashboard/customer"} className="text-white">
            Clientes
          </Link>
        </header>
      </Container>
    </>
  );
}
