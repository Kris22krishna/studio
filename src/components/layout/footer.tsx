import { Logo } from "@/components/logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center text-center">
            <Logo />
            <p className="text-sm text-muted-foreground mt-4 sm:mt-0">
                &copy; {currentYear} Learners Digital. All Rights Reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
