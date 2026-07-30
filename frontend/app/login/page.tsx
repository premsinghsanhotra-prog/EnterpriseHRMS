export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold">Login</h1>
        <p className="mb-6 text-muted-foreground">
          Sign in to Enterprise HRMS
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full rounded-md border p-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-md border p-3"
          />

          <button
            type="submit"
            className="w-full rounded-md bg-primary p-3 text-primary-foreground"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}