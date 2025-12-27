import { Logo } from '@/components/icons/Logo';

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 w-full max-w-lg mx-auto">
      <div className="flex items-center justify-center">
        <Logo />
      </div>
    </header>
  );
}
