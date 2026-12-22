import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-slate-800">
          <p className="text-sm font-medium text-[#9F7308]">Hakeem Corporation SARL</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
            Une erreur inattendue s’est produite
          </h1>
          <p className="mt-3 max-w-md text-sm text-slate-600">
            Veuillez recharger la page pour reprendre votre navigation.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#132D52]"
          >
            Recharger la page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
