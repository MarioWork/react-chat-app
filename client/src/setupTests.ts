import '@testing-library/jest-dom/vitest';

// jsdom has no modal dialogs yet, so tests only open and close them.
if (typeof HTMLDialogElement !== 'undefined') {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
  };
}
