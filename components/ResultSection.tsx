type ResultSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function ResultSection({ title, children }: ResultSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-950">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-slate-600">{children}</div>
    </section>
  );
}
