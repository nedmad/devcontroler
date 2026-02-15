import { RegisterOptions, UseFormRegister } from "react-hook-form";
interface InputProp {
  type: string;
  placeholder: string;
  name: string;
  register: UseFormRegister<any>;
  error?: string;
  rules?: RegisterOptions;
}

export default function Input({
  name,
  placeholder,
  register,
  type,
  error,
  rules,
}: InputProp) {
  //teste
  return (
    <>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full border-2 rounded-md h-11 px-2"
        {...register(name, rules)}
        id={name}
      />
      {error && <p className="text-red-500 my-1">{error}</p>}
    </>
  );
}
