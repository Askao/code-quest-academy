import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown, Menu, X, UserRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useFillMissingHomework } from "@/hooks/useFillMissingHomework";
import { Button } from "@/components/ui/button";
import { ShareBar } from "@/components/ShareBar";
import { TeacherFeedbackPrompt } from "@/components/TeacherFeedback";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** The two menus that group the less-used pages, so the bar stays short. */
const NAV_GROUPS = [
  {
    label: "Learn",
    items: [
      { to: "/learn", label: "Lessons", hint: "Work through a topic in order" },
      { to: "/practice", label: "Practise", hint: "More tasks on what you have learnt" },
      { to: "/revise", label: "Revise", hint: "Exam-style papers" },
    ],
  },
  {
    label: "Compete",
    items: [
      { to: "/duels", label: "Duels", hint: "Race another student" },
      { to: "/leaderboard", label: "Leaderboard", hint: "See where you rank" },
      { to: "/locker", label: "Locker", hint: "Avatars and banners you have unlocked" },
    ],
  },
] as const;

function NavGroup({
  label,
  items,
}: {
  label: string;
  items: readonly { to: string; label: string; hint: string }[];
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  // A group counts as current when you are on any of its pages, or on a task
  // or lesson reached from them (/play and /learn/...).
  const active = items.some((item) => pathname === item.to || pathname.startsWith(`${item.to}/`));
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-secondary hover:text-foreground ${
            active ? "bg-primary/10 text-primary" : "text-muted-foreground"
          }`}
        >
          {label}
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {items.map((item) => (
          <DropdownMenuItem key={item.to} asChild className="cursor-pointer py-2">
            <Link to={item.to as never} className="flex flex-col items-start gap-0.5">
              <span className="font-medium">{item.label}</span>
              <span className="text-xs text-muted-foreground">{item.hint}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NavLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to as never}
      onClick={onClick}
      className="rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      activeProps={{ className: "bg-primary/10 text-primary" }}
    >
      {children}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { user, isTeacher, isAdmin, fullName } = useAuth();
  useFillMissingHomework();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const signOut = async () => {
    await supabase.auth.signOut();
    void navigate({ to: "/" });
  };

  const closeMenu = () => setMenuOpen(false);

  const staffLinks = (
    <>
      {isTeacher ? (
        <NavLink to="/teacher" onClick={closeMenu}>
          Teacher
        </NavLink>
      ) : null}
      {isAdmin ? (
        <NavLink to="/admin" onClick={closeMenu}>
          Admin
        </NavLink>
      ) : null}
    </>
  );

  const [learn, compete] = NAV_GROUPS;

  // Wide screens: four short items plus the staff links.
  const navLinks = (
    <>
      <NavLink to="/dashboard" onClick={closeMenu}>
        Dashboard
      </NavLink>
      <NavGroup label={learn.label} items={learn.items} />
      <NavLink to="/ide" onClick={closeMenu}>
        IDE
      </NavLink>
      <NavGroup label={compete.label} items={compete.items} />
      {staffLinks}
    </>
  );

  // Phones: the same groups, written out as headed lists in the open menu.
  const mobileLinks = (
    <>
      <NavLink to="/dashboard" onClick={closeMenu}>
        Dashboard
      </NavLink>
      {[learn].map((group) => (
        <div key={group.label} className="mt-2 flex flex-col gap-1">
          <p className="px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {group.label}
          </p>
          {group.items.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
      <NavLink to="/ide" onClick={closeMenu}>
        IDE
      </NavLink>
      {[compete].map((group) => (
        <div key={group.label} className="mt-2 flex flex-col gap-1">
          <p className="px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {group.label}
          </p>
          {group.items.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
      {isTeacher || isAdmin ? <div className="mt-2 flex flex-col gap-1">{staffLinks}</div> : null}
    </>
  );

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
          <Link
            to={user ? "/dashboard" : "/"}
            className="mr-2 shrink-0 text-lg font-bold whitespace-nowrap text-foreground"
          >
            <span className="text-primary">H-Code</span> Academy
          </Link>

          {user ? (
            <>
              <nav className="hidden min-w-0 items-center gap-1 overflow-x-auto lg:flex">
                {navLinks}
              </nav>
              <button
                className="ml-1 rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-foreground lg:hidden"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </>
          ) : (
            <NavLink to="/ide">IDE</NavLink>
          )}

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <ThemeToggle />
            {user ? (
              <>
                <span className="hidden text-sm text-muted-foreground sm:inline">
                  {isAdmin ? "Admin" : isTeacher ? "Teacher" : fullName}
                </span>
                <Link
                  to="/account"
                  className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  aria-label="Account"
                >
                  <UserRound className="h-4 w-4" />
                </Link>
                <Button variant="secondary" size="sm" onClick={signOut}>
                  Sign out
                </Button>
              </>
            ) : (
              <Button asChild variant="secondary" size="sm">
                <Link to="/auth">Sign in</Link>
              </Button>
            )}
          </div>
        </div>
        {user && menuOpen ? (
          <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden">
            {mobileLinks}
          </nav>
        ) : null}
      </header>
      {isTeacher ? (
        <>
          <ShareBar />
          <TeacherFeedbackPrompt />
        </>
      ) : null}
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <SiteFooter />
    </div>
  );
}
