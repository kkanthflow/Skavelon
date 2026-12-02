import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * Catches render errors. Visitors see a calm branded message; stack traces
 * are only shown in development so internals are never exposed in production.
 * A failed lazy-loaded chunk (e.g. after a new deploy) is recovered by a reload.
 */
class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    const chunkFailed = /Failed to fetch dynamically imported module|Importing a module script failed/i.test(error.message);
    if (chunkFailed && !sessionStorage.getItem("skv-chunk-reload")) {
      sessionStorage.setItem("skv-chunk-reload", "1");
      window.location.reload();
      return;
    }
    console.error(error);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div className="flex min-h-screen items-center bg-obsidian px-[var(--gutter)] text-bone" role="alert">
        <div className="max-w-2xl">
          <p className="t-mono text-coral">Unexpected error</p>
          <h1 className="t-h1 mt-6">Something went wrong on our side.</h1>
          <p className="mt-4 text-mist">Please reload the page. If it keeps happening, email skavelontechnologies@gmail.com.</p>
          {import.meta.env.DEV && (
            <pre className="mt-6 max-h-72 overflow-auto rounded bg-graphite p-4 text-xs text-ash">{error.stack}</pre>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 rounded-full bg-coral px-6 py-3 font-medium text-obsidian hover:bg-bone"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
