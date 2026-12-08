// Ponte entre os globais que o frontend espera (window.backend / window.events)
// e os globais que o runtime do Wails v2 realmente injeta
// (window.go.main.App / window.runtime).
//
// Importante: usa getters lazy (Object.defineProperty) porque o runtime/bindings
// do Wails podem ser injetados DEPOIS que este módulo e o React executam.
// Resolvendo só no momento do uso, evitamos tela branca por race condition.

type GoNamespace = { App?: unknown };

const w = window as unknown as {
  backend?: unknown;
  events?: unknown;
  go?: Record<string, GoNamespace | undefined>;
  runtime?: {
    EventsOn: (name: string, cb: (...args: never[]) => void) => void;
    EventsOff: (name: string, ...additionalData: unknown[]) => void;
    EventsEmit: (name: string, ...data: unknown[]) => void;
  };
};

// O namespace é o nome do pacote Go do struct vinculado no <Bind>.
// internal/app -> window.go.app.App (NÃO "main", que é o do template padrão).
// A varredura extra cobre renames futuros do pacote.
function resolveApp(): unknown {
  const g = w.go;
  if (!g) return undefined;
  if (g.app?.App) return g.app.App;
  if (g.main?.App) return g.main.App;
  for (const ns of Object.keys(g)) {
    if (g[ns]?.App) return g[ns]!.App;
  }
  return undefined;
}

// backend: window.go.app.App
if (!w.backend) {
  Object.defineProperty(window, 'backend', {
    configurable: true,
    get: () => resolveApp(),
  });
}

// events: wrapper sobre wails runtime, também lazy
if (!w.events) {
  Object.defineProperty(window, 'events', {
    configurable: true,
    get: () => ({
      on: (name: string, cb: (...args: never[]) => void) =>
        w.runtime!.EventsOn(name, cb),
      off: (name: string) => w.runtime!.EventsOff(name),
      emit: (name: string, ...data: unknown[]) =>
        w.runtime!.EventsEmit(name, ...data),
    }),
  });
}
