export function CalloutNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-md border border-info/30 bg-info/5 px-4 py-3 text-sm text-foreground">
      {children}
    </div>
  );
}
