export const metadata = { title: "Login | Evidentia" };

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Log in</h1>
      <p className="mt-3 text-slate-600">
        Students and supervisors will sign in here. The form is a placeholder and does not submit
        anywhere yet.
      </p>

      <form className="mt-8 space-y-4 rounded-xl border border-slate-200 p-6">
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            placeholder="you@example.com"
            disabled
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            type="password"
            placeholder="••••••••"
            disabled
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <button
          type="button"
          disabled
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white opacity-60"
        >
          Log in (coming soon)
        </button>
      </form>
    </section>
  );
}
