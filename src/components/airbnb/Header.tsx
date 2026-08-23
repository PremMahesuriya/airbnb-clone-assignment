import { AirbnbLogo, GlobeIcon, HomeIcon, MenuIcon, SearchIcon } from "./icons";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex h-[88px] w-full max-w-[1760px] items-center justify-between gap-4 px-10">
        <a
          href="/"
          aria-label="Airbnb homepage"
          className="flex shrink-0 items-center gap-1.5 text-rausch"
        >
          <AirbnbLogo className="h-8 w-8" />
          <span className="hidden text-[1.55rem] font-bold tracking-tight lg:inline">airbnb</span>
        </a>

        <search className="flex flex-1 justify-center">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="group flex h-16 items-center rounded-full border border-border bg-background pl-2 pr-2 shadow-pill transition-shadow duration-200 hover:shadow-pill-hover"
          >
            <span className="grid size-11 place-items-center text-rausch" aria-hidden="true">
              <HomeIcon className="size-6" />
            </span>
            <button
              type="button"
              className="rounded-full px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Anywhere
            </button>
            <span className="h-6 w-px bg-border" aria-hidden="true" />
            <button
              type="button"
              className="rounded-full px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Anytime
            </button>
            <span className="h-6 w-px bg-border" aria-hidden="true" />
            <button
              type="button"
              className="rounded-full px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary"
            >
              Add guests
            </button>
            <button
              type="submit"
              aria-label="Search"
              className="icon-button ml-1 size-10 bg-rausch text-primary-foreground hover:bg-rausch-dark"
            >
              <SearchIcon className="size-4" />
            </button>
          </form>
        </search>

        <nav className="flex shrink-0 items-center gap-1" aria-label="User menu">
          <button
            type="button"
            className="hidden rounded-full px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary md:block"
          >
            Become a host
          </button>
          <button
            type="button"
            aria-label="Choose a language and currency"
            className="icon-button size-11 bg-secondary hover:bg-accent"
          >
            <GlobeIcon className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Main navigation menu"
            aria-haspopup="menu"
            className="icon-button size-11 bg-secondary hover:bg-accent"
          >
            <MenuIcon className="size-4" />
          </button>
        </nav>
      </div>
    </header>
  );
}
