import type { RequestState } from '../src/request-state';
import { assertNever, renderState } from '../src/render-state';

type ExtendedRequestState = RequestState | { status: 'cancelled' };

export function renderExtendedState(state: ExtendedRequestState): string {
  switch (state.status) {
    case 'idle':
    case 'loading':
    case 'success':
    case 'error':
      return renderState(state);
    default:
      return assertNever(state);
  }
}
