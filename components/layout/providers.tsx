"use client";

import { SmoothScroll } from "@/components/layout/smooth-scroll";

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return <SmoothScroll>{children}</SmoothScroll>;
}
