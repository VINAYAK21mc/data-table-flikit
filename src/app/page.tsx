import DataTablePage from "@/components/DataTablePage";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full">
        <div className="mx-auto w-full max-w-3xl py-12 px-6">
          <h1 className="mb-6 text-2xl font-semibold">Data Table demo</h1>
          <DataTablePage />
        </div>
      </main>
    </div>
  );
}
