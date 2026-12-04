import { AuthForm } from '../auth-form';

export default function AuthPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center px-4 py-10 sm:px-6">
      <AuthForm />
    </div>
  );
}
