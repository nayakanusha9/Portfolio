import Link from "next/link";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center text-center section-padding">
      <p className="label-mono mb-4">404</p>
      <h1 className="heading-lg">Page not found</h1>
      <p className="body-lg mt-4 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-8" variant="outline">
        <Link href="/">Return home</Link>
      </Button>
    </Container>
  );
}
