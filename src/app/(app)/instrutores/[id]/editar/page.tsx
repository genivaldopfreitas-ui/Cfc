import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { InstrutorForm } from "../../instrutor-form";
import { updateInstrutor } from "@/lib/actions/instrutores";

export default async function EditarInstrutorPage({ params }: { params: { id: string } }) {
  const instrutor = await prisma.instrutor.findUnique({ where: { id: params.id } });
  if (!instrutor) notFound();

  const action = updateInstrutor.bind(null, instrutor.id);

  return (
    <div>
      <PageHeader title="Editar instrutor" description={instrutor.nome} />
      <Card className="p-6 max-w-3xl">
        <InstrutorForm action={action} instrutor={instrutor} cancelHref={`/instrutores/${instrutor.id}`} />
      </Card>
    </div>
  );
}
