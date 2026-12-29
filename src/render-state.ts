import type { RequestState } from './request-state';

export function assertNever(_state: never): never {
  throw new Error('Unhandled request state');
}

export function renderState(state: RequestState): string {
  switch (state.status) {
    case 'idle':
      return 'Ready to load';
    case 'loading':
      return 'Loading';
    case 'success':
      return `Loaded: ${state.data.name}`;
    case 'error':
      return `Request failed: ${state.message}`;
    default:
      return assertNever(state);
  }
}
