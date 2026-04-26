const navigationItems = [
  { label: "Início", href: "#", active: true },
  { label: "Conservação", href: "#" },
  { label: "Fotos", href: "#" },
  { label: "Recados", href: "#" },
];

type HeaderProps = {
  className?: string;
};

export function Header({ className }: HeaderProps) {
  return (
    <header
      className={[
        "flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
          Engenharia Sanitaria e Ambiental | UFSC
        </span>
        <span className="font-heading text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
          🎓 Formatura Laura Bin
        </span>
      </div>

      <nav
        aria-label="Navegacao principal"
        className="w-fit rounded-full border border-primary/8 bg-white/80 p-2 shadow-md backdrop-blur sm:w-auto"
      >
        <ul className="flex flex-wrap items-center gap-2">
          {navigationItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={[
                  "inline-flex rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors sm:px-5",
                  item.active
                    ? "bg-primary shadow-lg text-white"
                    : "hover:bg-primary/6 text-ink",
                ].join(" ")}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
