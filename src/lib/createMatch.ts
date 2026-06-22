let _handler: (() => void) | null = null;

export function setCreateMatchHandler(fn: (() => void) | null) {
  _handler = fn;
}

export function openCreateSheet() {
  _handler?.();
}
