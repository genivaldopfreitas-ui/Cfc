import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { InstrutorForm } from "../instrutor-form";
import { createInstrutor } from "@/lib/actions/instrutores";

export default function NovoInstrutorPage() {
  return (
    <div>
      <PageHeader title="Novo instrutor" description="Cadastre um novo instrutor" />
      <Card className="p-6 max-w-3xl">
        <InstrutorForm action={createInstrutor} cancelHref="/instrutores" />
      </Card>
    </div>
  );
}
