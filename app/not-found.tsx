import { ButtonLink, Container } from "./components/ui";

export default function NotFound() {
  return (
    <section className="py-28">
      <Container className="max-w-xl text-center">
        <p className="font-heading text-7xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-navy-900">This page has moved</h1>
        <p className="mt-3 text-slate-600">The page you were looking for isn&apos;t here. Try our services or get in touch.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/services/">Our Services</ButtonLink>
          <ButtonLink href="/contact-us/" variant="outline">Contact Us</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
