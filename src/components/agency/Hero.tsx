import {
  ArrowRight,
  Bell,
  Box,
  Feather,
  Globe,
  LayoutDashboard,
  LineChart,
  Package,
  Play,
  Search,
  Zap,
} from "lucide-react";

const logos = [
  { name: "FeatherDev", Icon: Feather },
  { name: "Boltshift", Icon: Zap },
  { name: "GlobalBank", Icon: Globe },
  { name: "Lightbox", Icon: Box },
];

const products = [
  { name: "Agent Copilot", popularity: 82, sales: "46%" },
  { name: "Workflow Engine", popularity: 64, sales: "31%" },
  { name: "Data Platform", popularity: 45, sales: "23%" },
];

const traffic = [12, 34, 22, 58, 41, 76, 52, 88, 64, 96, 71, 84];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 md:pb-24">
      {/* Ember arc rising behind the fold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -z-10 aspect-square w-[190vw] -translate-x-1/2 rounded-full bg-[linear-gradient(to_bottom,var(--color-primary)_0%,color-mix(in_oklab,var(--color-primary)_55%,var(--color-background))_6%,color-mix(in_oklab,var(--color-primary)_18%,var(--color-background))_16%,var(--color-background)_34%)] shadow-[0_-40px_140px_10px_var(--color-glow)] sm:w-[150vw] lg:w-[125vw]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46%] gradient-radial"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <a
            href="#work"
            className="rise group inline-flex items-center gap-3 rounded-full glass-static py-1.5 pl-4 pr-1.5 text-sm font-medium text-foreground/90 transition-colors hover:text-foreground"
          >
            Aether Agents v2 is live! Read more
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="size-3.5" />
            </span>
          </a>

          <h1 className="rise delay-1 mt-8 max-w-4xl font-heading text-[2.6rem] font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4.5rem]">
            Ideas Into{" "}
            <span className="bg-[linear-gradient(100deg,var(--color-foreground)_30%,color-mix(in_oklab,var(--color-foreground)_35%,transparent)_85%)] bg-clip-text text-transparent">
              Intelligence
            </span>
          </h1>

          <p className="rise delay-2 mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            AI-driven automation &amp; insights. Empower your team, ship faster, and turn hard
            problems into intelligent systems.
          </p>

          <div className="rise delay-3 mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href="#work"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full glass px-6 text-sm font-semibold text-foreground sm:w-auto"
            >
              <Play className="size-4 fill-current" />
              Watch Demo
            </a>
            <a
              href="#contact"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_18px_38px_-18px_var(--color-primary)] sm:w-auto"
            >
              Start a project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Trusted by */}
        <div className="rise delay-4 mt-24 text-center sm:mt-32">
          <p className="text-sm text-primary-foreground/70">Trusted by 200+ teams</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {logos.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 text-base font-semibold text-primary-foreground/60 transition-colors duration-200 hover:text-primary-foreground/90"
              >
                <Icon className="size-5" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        {/* Product mock */}
        <div className="rise delay-5 mt-14 rounded-2xl glass-static p-2 sm:mt-16 sm:p-3">
          <div className="overflow-hidden rounded-xl border border-border/60 bg-background/90">
            <div className="flex">
              {/* Sidebar */}
              <aside className="hidden w-52 shrink-0 flex-col gap-1 border-r border-border/60 p-4 sm:flex">
                <span className="mb-5 font-heading text-sm font-bold uppercase tracking-tighter">
                  Aether<span className="text-primary">.</span>AI
                </span>
                {[
                  { label: "Dashboard", Icon: LayoutDashboard, active: true },
                  { label: "Sales Report", Icon: LineChart, active: false },
                  { label: "Products", Icon: Package, active: false },
                ].map(({ label, Icon, active }) => (
                  <span
                    key={label}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm ${
                      active ? "bg-secondary/70 text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </aside>

              {/* Panel */}
              <div className="min-w-0 flex-1 p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-border/60 bg-secondary/40 px-3 py-2 text-xs text-muted-foreground">
                    <Search className="size-3.5 shrink-0" aria-hidden="true" />
                    Search here...
                  </div>
                  <Bell className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
                    AI
                  </span>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-lg border border-border/60 bg-card/50 p-4">
                    <p className="text-sm font-semibold">Top Products</p>
                    <table className="mt-3 w-full text-left text-xs">
                      <thead className="text-muted-foreground">
                        <tr>
                          <th className="pb-2 font-medium">Name</th>
                          <th className="pb-2 font-medium">Popularity</th>
                          <th className="pb-2 text-right font-medium">Sales</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((p) => (
                          <tr key={p.name}>
                            <td className="py-2 pr-3 whitespace-nowrap">{p.name}</td>
                            <td className="py-2 pr-3">
                              <span className="block h-1.5 w-full rounded-full bg-secondary">
                                <span
                                  className="block h-full rounded-full bg-primary"
                                  style={{ width: `${p.popularity}%` }}
                                />
                              </span>
                            </td>
                            <td className="py-2 text-right text-muted-foreground">{p.sales}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-lg border border-border/60 bg-card/50 p-4">
                    <p className="text-sm font-semibold">Visitor Insights</p>
                    <svg
                      viewBox="0 0 120 48"
                      preserveAspectRatio="none"
                      className="mt-3 h-24 w-full"
                      role="img"
                      aria-label="Visitor trend, rising over the last 12 months"
                    >
                      <polyline
                        points={traffic
                          .map(
                            (v, i) => `${(i / (traffic.length - 1)) * 120},${48 - (v / 100) * 44}`,
                          )
                          .join(" ")}
                        fill="none"
                        stroke="var(--color-primary)"
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
