import { useState } from "react";

type Hello = { message: string; country: string | null; time: string };

// A React island: interactive in the browser, calling the site's own API.
export default function ApiCheck() {
  const [state, setState] = useState<
    { status: "idle" } | { status: "loading" } | { status: "done"; data: Hello } | { status: "error"; error: string }
  >({ status: "idle" });

  async function call() {
    setState({ status: "loading" });
    try {
      const response = await fetch("/api/hello");
      if (!response.ok) throw new Error(`The API answered ${response.status}`);
      setState({ status: "done", data: (await response.json()) as Hello });
    } catch (error) {
      setState({ status: "error", error: error instanceof Error ? error.message : String(error) });
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold">Call the API</h2>
          <p className="mt-1 text-sm text-slate-600">
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">src/pages/api/hello.ts</code> runs on Workers.
          </p>
        </div>
        <button
          type="button"
          onClick={call}
          disabled={state.status === "loading"}
          className="shrink-0 rounded-lg bg-orange-700 px-4 py-2 text-sm font-medium text-white hover:bg-orange-800 disabled:opacity-60"
        >
          {state.status === "loading" ? "Calling…" : "GET /api/hello"}
        </button>
      </div>
      {state.status === "done" && (
        <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {JSON.stringify(state.data, null, 2)}
        </pre>
      )}
      {state.status === "error" && <p className="mt-4 text-sm text-red-600">{state.error}</p>}
    </div>
  );
}
