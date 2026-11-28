import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import { ThemeControl } from "@/app/theme-control";

// The application shell: a thin top bar and one main region. Later phases
// render inside <main>; how it splits into panels is decided when the first
// panel exists.
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-10 shrink-0 items-center gap-3 border-b border-line bg-panel px-3">
        <span className="font-mono text-xs font-medium">atlas</span>
        <OrganizationSwitcher hidePersonal afterSelectOrganizationUrl="/" />
        <div className="ml-auto flex items-center gap-3">
          <ThemeControl />
          <UserButton />
        </div>
      </header>
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
    </div>
  );
}
