"use client";
import { FiLoader, FiLogIn, FiUser } from "react-icons/fi";
import Container from "../container/container";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Header() {
  const { status, data } = useSession();
  async function login() {
    await signIn();
  }
  async function logout() {
    await signOut();
  }

  return (
    <>
      <header className="py-4 shadow-blue-200 shadow-md">
        <Container>
          <div className="flex justify-between">
            <div className="flex gap-1 font-bold text-2xl text-black">
              <Link href={"/"}>
                <span className="text-blue-500">Dev</span>
                Controle
              </Link>
            </div>
            <div className="flex gap-6 text-black">
              {status == "loading" && (
                <FiLoader className="animate-spin" size={30} />
              )}
              {status == "unauthenticated" && (
                <span
                  className="cursor-pointer text-xl font-medium text-blue-500 hover:text-blue-800"
                  onClick={() => login()}
                >
                  Fazer Login
                </span>
              )}
              {status == "authenticated" && (
                <div className="flex gap-4 items-center">
                  <Link href={"/dashboard"}>
                    <FiUser className="cursor-pointer" size={30}></FiUser>
                  </Link>
                  <FiLogIn
                    className="cursor-pointer  text-red-600"
                    onClick={() => logout()}
                    size={30}
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}
