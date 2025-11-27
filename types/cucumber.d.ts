// Type declarations for Cucumber
declare module '@cucumber/cucumber' {
  export function Given(pattern: string | RegExp, fn: Function): void;
  export function When(pattern: string | RegExp, fn: Function): void;
  export function Then(pattern: string | RegExp, fn: Function): void;
  export function Before(fn: Function): void;
  export function After(fn: Function): void;
  export function setDefaultTimeout(timeout: number): void;
}
