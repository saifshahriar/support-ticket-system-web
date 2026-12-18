export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">
        Support Ticket System
      </h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
        Raise a ticket, follow its progress, and rate the support you get.
      </p>
      <div className="mt-10 flex flex-row gap-4">
        <a
          className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
          href="/tickets/new"
        >
          New ticket
        </a>
        <a
          className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1d] md:w-[158px]"
          href="/login"
        >
          Sign in
        </a>
      </div>
    </main>
  );
}
