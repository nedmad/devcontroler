"use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/input/input";
import { api } from "@/lib/api";

import { useRouter } from "next/navigation";
const schema = z.object({
  name: z.string().min(1, "O campo nome é obrigatório."),
  email: z
    .string()
    .email("Digite um email válido.")
    .min(1, "O campo email é obrigatório."),
  phone: z.string().refine(
    (value) => {
      return (
        /^(?:\(\d{2}\)\s?)\d{9}$/.test(value) ||
        /^\d{2}\s\d{9}$/.test(value) ||
        /^\d{11}$/.test(value)
      );
    },
    {
      message: "O numero de telefone deve estar (DD) 999999999",
    },
  ),
  endereco: z.string(),
});
type FormData = z.infer<typeof schema>;
export default function FormCustomer({
  sessionId,
}: {
  sessionId: string | undefined;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });
  const router = useRouter();
  async function CadastrarEmpresa(data: FormData) {
    const response = await api.post("/api/customer", {
      name: data.name,
      phone: data.phone,
      email: data.email,
      address: data.endereco,
      userId: sessionId,
    });
    router.refresh();
    router.replace("/dashboard/customer");
  }
  return (
    <>
      <form onSubmit={handleSubmit(CadastrarEmpresa)}>
        <label htmlFor="name" className="mb-2 text-lg font-medium">
          Nome completo
        </label>
        <Input
          name="name"
          placeholder="Digite o nome completo"
          register={register}
          type="text"
          error={errors.name?.message}
        />
        <section className="flex flex-col sm:flex-row gap-5">
          <div className="flex-1">
            <label htmlFor="email" className="mb-2 text-lg font-medium">
              Email
            </label>
            <Input
              name="email"
              placeholder="ex: teste@gamil.com"
              register={register}
              type="email"
              error={errors.email?.message}
            />
          </div>
          <div className="flex-1">
            <label htmlFor="phone" className="mb-2 text-lg font-medium">
              Digite um contato
            </label>
            <Input
              name="phone"
              placeholder="ex: (99) 999999999"
              register={register}
              type="text"
              error={errors.phone?.message}
            />
          </div>
        </section>
        <label htmlFor="endereco" className="mb-2 text-lg font-medium">
          Nome completo
        </label>
        <Input
          name="endereco"
          placeholder="Digite endereço"
          register={register}
          type="text"
          error={errors.endereco?.message}
        />
        <button className="bg-blue-600 w-full text-white font-bold py-2 my-5">
          Cadastrar
        </button>
      </form>
    </>
  );
}
