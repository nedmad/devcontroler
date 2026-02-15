import Container from "@/components/container/container";
import FormCustomer from "../components/form/FormCustomer";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function NewCostumer() {
  const session = await getServerSession(authOptions);
  return (
    <>
      <main>
        <Container>
          <FormCustomer sessionId={session?.user.id} />
        </Container>
      </main>
    </>
  );
}
