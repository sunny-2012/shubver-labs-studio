import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center bg-background px-6 text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[140px]"
      />
      <div className="relative max-w-lg text-center">
        <div className="mx-auto flex w-fit items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-[family-name:var(--font-display)] text-lg leading-none text-primary-foreground">
            S
          </span>
          <span className="text-[15px] font-medium tracking-tight">
            ShubVer <span className="text-muted-foreground">Labs</span>
          </span>
        </div>

        <p className="mt-12 text-xs font-medium uppercase tracking-[0.24em] text-primary/80">
          Error 404
        </p>
        <h1 className="mt-5 font-[family-name:var(--font-display)] text-5xl leading-[1.05] tracking-tight md:text-6xl">
          Page not <span className="italic text-primary">found.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-foreground/60">
          The page you're looking for doesn't exist, but let's get you back on
          track.
        </p>
        <Link
          to="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        >
          Back to Home <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ShubVer Labs — Premium websites for growing businesses" },
      { name: "description", content: "ShubVer Labs is a digital studio that understands your business before building your website. Personalized websites for restaurants, gyms, clinics, real estate & more." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "ShubVer Labs — Premium websites for growing businesses" },
      { property: "og:description", content: "ShubVer Labs is a digital studio that understands your business before building your website. Personalized websites for restaurants, gyms, clinics, real estate & more." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ShubVer Labs" },
      { name: "theme-color", content: "#1A1F2B" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "ShubVer Labs — Premium websites for growing businesses" },
      { name: "twitter:description", content: "ShubVer Labs is a digital studio that understands your business before building your website. Personalized websites for restaurants, gyms, clinics, real estate & more." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster />
    </QueryClientProvider>
  );
}
