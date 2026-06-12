interface ComingSoonPageProps {
  title?: string;
}

function ComingSoonPage({ title = 'APIScope' }: ComingSoonPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-8 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{title}</p>
        <h1 className="mt-4 font-display text-5xl font-extrabold uppercase text-text-primary">
          Coming Soon
        </h1>
      </div>
    </main>
  );
}

export default ComingSoonPage;
