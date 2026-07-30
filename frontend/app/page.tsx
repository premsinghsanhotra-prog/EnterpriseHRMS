import { ArrowRight, ShieldCheck, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">

        <div className="mb-6 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">
          Enterprise HRMS Platform
        </div>

        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          Manage Your Workforce
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Smarter Than Ever
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-slate-400">
          A modern enterprise Human Resource Management System built using
          Next.js, NestJS, Prisma and PostgreSQL.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg">
            Enter Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <Button variant="outline" size="lg">
            Documentation
          </Button>
        </div>

        <div className="mt-20 grid w-full gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <ShieldCheck className="mb-4 h-10 w-10 text-cyan-400" />
            <h3 className="mb-2 text-xl font-semibold">
              Secure
            </h3>
            <p className="text-slate-400">
              Enterprise-grade authentication, RBAC and secure APIs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <Users className="mb-4 h-10 w-10 text-cyan-400" />
            <h3 className="mb-2 text-xl font-semibold">
              Employee Management
            </h3>
            <p className="text-slate-400">
              Manage employees, attendance, leave, payroll and recruitment.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
            <BarChart3 className="mb-4 h-10 w-10 text-cyan-400" />
            <h3 className="mb-2 text-xl font-semibold">
              Analytics
            </h3>
            <p className="text-slate-400">
              Powerful reports and business insights in real time.
            </p>
          </div>

        </div>

      </section>
    </main>
  );
}