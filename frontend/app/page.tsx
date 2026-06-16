import Link from 'next/link';
import { Button } from '../components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">AI Studio Pro</p>
            <h1 className="text-5xl font-semibold leading-tight text-white">Build premium AI images and videos with intelligent workflows.</h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Unlock face restoration, text-to-image, image editing, and video generation in one powerful SaaS experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-cyan-500/10">
            <div className="grid gap-4 text-slate-300">
              <div className="rounded-3xl border border-white/5 bg-slate-900/80 p-6">
                <h2 className="text-sm uppercase tracking-[0.25em] text-cyan-300">Live features</h2>
                <ul className="mt-4 space-y-3 text-lg leading-8">
                  <li>AI Photo Enhancement</li>
                  <li>Text & Image Generation</li>
                  <li>Inpainting and Video Outputs</li>
                  <li>Stripe + Razorpay Billing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
