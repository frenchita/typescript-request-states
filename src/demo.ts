import type { RequestState } from './request-state';
import { renderState } from './render-state';

const states: RequestState[] = [
  { status: 'idle' },
  { status: 'loading' },
  { status: 'success', data: { name: 'Ada' } },
  { status: 'error', message: 'Timeout' },
];

for (const state of states) {
  console.log(renderState(state));
}
