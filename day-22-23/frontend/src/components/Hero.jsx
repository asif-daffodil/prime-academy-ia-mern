export default function Hero() {
   return (
      <section aria-labelledby="hero-split-title" className="relative isolate overflow-hidden bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-neutral-950">
         <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-2xl">
               <p className="font-mono text-xs tracking-widest text-neutral-600 uppercase dark:text-neutral-400">Student records, made simple</p>
               <h1 id="hero-split-title" className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-balance text-neutral-950 sm:text-5xl xl:text-6xl dark:text-neutral-50">Every student record, right where you need it</h1>
               <p className="mt-6 text-lg/7 text-pretty text-neutral-600 dark:text-neutral-400">Keep student profiles, enrollment details, and academic records organized in one searchable database.</p>
               <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a href="#" className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 text-[15px] font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px disabled:cursor-not-allowed dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50">Explore student records<svg className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
                  <a href="#" className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-100 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-950 transition-colors duration-150 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700 dark:focus-visible:outline-zinc-50">See how it works</a>
               </div>
               <div className="mt-8 flex items-center gap-3">
                  <div className="flex shrink-0 -space-x-1" aria-hidden="true">
                     <span className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-[11px] font-medium text-neutral-950 ring-2 ring-white dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-950">MO</span>
                     <span className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-[11px] font-medium text-neutral-950 ring-2 ring-white dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-950">TB</span>
                     <span className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-[11px] font-medium text-neutral-950 ring-2 ring-white dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-950">SN</span>
                     <span className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-[11px] font-medium text-neutral-950 ring-2 ring-white dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-950">JR</span>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400"><span className="font-medium text-neutral-950 dark:text-neutral-50">12,400 student records</span> organized across campus</p>
               </div>
            </div>

            <figure className="relative">
               <div className="aspect-4/3 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                  <img src="https://readymadeui.com/images/gallery-img-5.webp" alt="A woman working on a laptop at a garden table on a sunny terrace, a cup of coffee beside her" className="size-full object-cover" />
               </div>
               <div role="img" aria-label="A notification that a student record was added for Amina Rahman, student ID STU-2026-0142, enrolled in Computer Science" className="relative mx-3 -mt-20 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-neutral-950/10 sm:absolute sm:bottom-4 sm:left-4 sm:mx-0 sm:mt-0 sm:w-80 lg:bottom-6 lg:-left-12 lg:w-72 xl:w-80 dark:bg-neutral-900 dark:ring-neutral-800">
                  <div className="flex items-start gap-3">
                     <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700 ring-1 ring-green-600/20 ring-inset dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 7 7 17" /><path d="M17 17H7V7" /></svg></span>
                     <div className="min-w-0 grow">
                        <div className="flex items-baseline justify-between gap-3">
                           <p className="text-sm font-medium text-neutral-950 dark:text-neutral-50">Student record added</p>
                           <p className="shrink-0 text-xs text-neutral-600 dark:text-neutral-400">Just now</p>
                        </div>
                        <p className="mt-0.5 text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">Amina Rahman</p>
                        <p className="mt-0.5 truncate text-[13px] text-neutral-600 dark:text-neutral-400">Student ID · <span className="font-mono">STU-2026-0142</span></p>
                     </div>
                  </div>
                  <p className="mt-3 flex items-center gap-2 rounded-lg bg-neutral-100 px-2.5 py-2 text-xs text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50"><svg className="size-4 shrink-0 text-neutral-600 dark:text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /><path d="M16 10h.01" /><path d="M2 8v1a2 2 0 0 0 2 2h1" /></svg><span><span className="font-medium">Enrolled</span> in Computer Science</span></p>
               </div>
            </figure>
         </div>
      </section>
   );
}