export type RequestState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: { name: string } }
  | { status: 'error'; message: string };
