import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 p-4">
      <div className="w-full max-w-sm bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white text-2xl font-bold">
            C
          </div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">CFC Autoescola</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Entre com sua conta para continuar</p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-xs text-gray-400">
          Acesso de demonstração: admin@autoescola.com / 123456
        </p>
      </div>
    </div>
  );
}
