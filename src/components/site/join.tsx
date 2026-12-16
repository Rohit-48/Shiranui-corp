"use client";

import { AnimatePresence, motion } from "motion/react";
import { useActionState, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/fx/reveal";
import { subscribe, type SubscribeState } from "@/app/actions/subscribe";

const initialState: SubscribeState = { status: "idle" };

export function Join() {
  const [state, formAction, pending] = useActionState(subscribe, initialState);
  const [email, setEmail] = useState("");
  const done = state.status === "success";
  const error = state.status === "error" ? state.message : null;

  return (
    <section id="join" className="px-3 pb-3">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-moss text-paper">
        {/* rising sun */}
        <motion.div
          aria-hidden
          initial={{ y: 120, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -bottom-[380px] left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-sun shadow-[0_0_120px_40px_oklch(0.78_0.145_70/0.35)]"
        />

        <div className="relative mx-auto max-w-3xl px-6 pt-24 pb-56 text-center sm:pt-32">
          <Reveal>
            <p className="mb-6 font-mono text-[11px] tracking-[0.2em] text-paper/60 uppercase">
              ( 06 ) The first circle
            </p>
            <h2 className="font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight">
              Help us light the <em className="text-sun">first fires.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg text-paper/75">
              Early members shape what we build, test prototypes first, and
              help write the charter.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mx-auto mt-10 max-w-md">
              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <motion.p
                    key="done"
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex h-14 items-center justify-center gap-2 rounded-full bg-paper/10 text-paper"
                  >
                    <Check className="size-4 text-sun" />
                    {state.status === "success" ? state.message : null}
                  </motion.p>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -8 }}
                    action={formAction}
                    aria-describedby={error ? "join-error" : undefined}
                    className="flex items-center gap-2 rounded-full bg-paper p-1.5 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.4)]"
                  >
                    <label htmlFor="join-email" className="sr-only">
                      Email address
                    </label>
                    {/* honeypot — hidden from people and screen readers */}
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden
                      className="absolute -left-[9999px] size-px opacity-0"
                    />
                    <Input
                      id="join-email"
                      name="email"
                      type="email"
                      aria-invalid={error ? true : undefined}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 flex-1 border-0 bg-transparent px-4 text-base text-ink shadow-none focus-visible:ring-0 md:text-base"
                    />
                    <Button
                      type="submit"
                      disabled={pending}
                      className="group h-11 min-w-[5.5rem] rounded-full px-5 text-[15px]"
                    >
                      {pending ? (
                        <>
                          <Loader2 className="animate-spin" />
                          <span className="sr-only">Joining…</span>
                        </>
                      ) : (
                        <>
                          Join
                          <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
              <p
                id="join-error"
                aria-live="polite"
                className="mt-4 min-h-4 text-sm text-sun"
              >
                {error}
              </p>
              <p className="mt-1 text-xs text-paper/50">No spam. One letter a season.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
