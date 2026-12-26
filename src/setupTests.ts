// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

window.scrollTo = vi.fn();
window.HTMLElement.prototype.scrollTo = vi.fn();

// jsdom has no modal dialogs yet: https://github.com/jsdom/jsdom/issues/3294
window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
};
window.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event('close'));
};
