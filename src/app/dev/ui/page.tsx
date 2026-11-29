import { Badge } from "@/components/ui/Badge";
import { Card, CardBody } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { Metadata } from "next";
import { Checkbox } from "@/components/ui/Checkbox";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Section } from "@/components/ui/Section";
export const metadata: Metadata = {
  title: "Dev UI Page",
  robots: { index: false, follow: false },
};

export default function UiPage() {
  return (
    <main>
      <Section>
        <Container className="stack" size="narrow">
          <h1 className="h2">Dev UI Page</h1>
          <div className="grid-auto">
            <Card interactive className="bg-transparent">
              <Tag tone="warm">Route 1</Tag>
              <h3 className="h3">Ik zit in revalidatie of leef met NAH</h3>
              <p>
                Rustig beginnen, energie verdelen en wat je met je behandelaar
                bespreekt.
              </p>
            </Card>
            <Card media interactive>
              <span className="photo aspect-[4/3]" />
              <CardBody>
                <h3 className="h3">Kou</h3>
                <p>Bescherm jezelf tegen kou en zorg voor voldoende warmte.</p>
                <span className="text-flame-text mt-auto font-semibold">
                  Begin hier →
                </span>
              </CardBody>
            </Card>
            <Card media interactive>
              <span className="photo aspect-[4/3]" />
              <CardBody>
                <h3 className="h3">Vasten</h3>
                <p>
                  Houd rekening met je energie en voeding tijdens het vasten.
                </p>
                <span className="text-frost mt-auto">Begin hier →</span>
              </CardBody>
            </Card>
          </div>
        </Container>
      </Section>
      <section className="section">
        <Container className="stack" size="narrow">
          <h2 className="h2">Tags</h2>
          <div className="row">
            <Tag tone="warm">Tag warm</Tag>
            <Tag>Tag ice cold</Tag>
            <Badge tone="warm"></Badge>
          </div>
        </Container>
      </section>
      <Section size="sm">
        <Container className="stack" size="narrow">
          <h2>Formulier</h2>
          <Card className="max-w-xl">
            <Input
              label="Je e-mailadres"
              type="email"
              placeholder="naam@voorbeeld.nl"
            />
            <Input label="Je naam" />
            <Textarea label="Je bericht" />
            <Checkbox label="Ik ga akkoord met de voorwaarden" />
          </Card>
        </Container>
      </Section>
    </main>
  );
}
