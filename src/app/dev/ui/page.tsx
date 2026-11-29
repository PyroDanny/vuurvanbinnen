import { Badge } from "@/components/ui/Badge";
import { Card, CardBody } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { Metadata } from "next";
import { Checkbox } from "@/components/ui/Checkbox";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
export const metadata: Metadata = {
  title: "Dev UI Page",
  robots: { index: false, follow: false },
};

export default function UiPage() {
  return (
    <main>
      <Section>
        <Container className="stack" size="narrow">
          <Heading as="h1" size="h2">
            Dev UI Page
          </Heading>
          <div className="grid-auto">
            <Card interactive className="bg-transparent">
              <Tag tone="warm">Route 1</Tag>
              <Heading as="h3" size="h3">
                Ik zit in revalidatie of leef met NAH
              </Heading>
              <p>
                Rustig beginnen, energie verdelen en wat je met je behandelaar
                bespreekt.
              </p>
            </Card>
            <Card media interactive>
              <span className="photo aspect-[4/3]" />
              <CardBody>
                <Heading as="h3" size="h3">
                  Kou
                </Heading>
                <p>Bescherm jezelf tegen kou en zorg voor voldoende warmte.</p>
                <span className="text-flame-text mt-auto font-semibold">
                  Begin hier →
                </span>
              </CardBody>
            </Card>
            <Card media interactive>
              <span className="photo aspect-[4/3]" />
              <CardBody>
                <Heading as="h3" size="h3">
                  Vasten
                </Heading>
                <p>
                  Houd rekening met je energie en voeding tijdens het vasten.
                </p>
                <span className="text-frost mt-auto">Begin hier →</span>
              </CardBody>
            </Card>
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="stack" size="narrow">
          <Heading as="h1" size="display-xl">
            Laten we praten.
          </Heading>
          <div className="row">
            <Tag tone="warm">Tag warm</Tag>
            <Tag>Tag ice cold</Tag>
            <Badge tone="warm"></Badge>
            <Button>Primair</Button>
            <Button variant="secundair">Secundair</Button>
            <Button variant="ghost" size="sm">
              Ghost klein
            </Button>
          </div>
        </Container>
      </Section>
      <Section size="sm">
        <Container className="stack" size="narrow">
          <Heading as="h2" size="h2">
            Formulier
          </Heading>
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
          <Button type="submit">Verstuur</Button>
          <Link href="/">Naar home</Link>
        </Container>
      </Section>
    </main>
  );
}
