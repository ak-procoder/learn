import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/lib/routes";

export default function NotFound() {
  return (
    <Container size="narrow" className="py-24 text-center sm:py-32">
      <p className="text-sm font-medium text-accent-text">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance">This page doesn&apos;t exist</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        The link may be out of date, or the lesson may have moved. Try the course catalog instead.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href={routes.courses}>Browse courses</ButtonLink>
        <ButtonLink href={routes.home} variant="outline">
          Go home
        </ButtonLink>
      </div>
    </Container>
  );
}
