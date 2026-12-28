import { expect, test } from "tstyche";

type ErrorA = { tag: "a" };
type ErrorB = { tag: "b"; retry: (attempts: number) => void };
type Stream<E> = { error: E };

declare function catchIf<E, B extends E>(
  refinement: (e: NoInfer<E>) => e is B,
  f: (e: B) => void,
  orElse: (e: Exclude<E, B>) => void,
): (self: Stream<E>) => void;

declare function pipe<A, B>(a: A, ab: (a: A) => B): B;
declare const stream: Stream<ErrorA | ErrorB>;

test("expression source", () => {
  pipe(
    stream,
    catchIf(
      (error): error is ErrorA => error.tag === "a",
      () => {},
      (error) => {
        expect(error).type.toBe<ErrorB>();

        expect(error.retry).type.toBeCallableWith(3);
        expect(error.retry).type.not.toBeCallableWith("nope");

        expect(error).type.toHaveProperty("retry");
        expect(error).type.not.toHaveProperty("nope");
      },
    ),
  );
});

test("type source", () => {
  pipe(
    stream,
    catchIf(
      (error): error is ErrorA => error.tag === "a",
      () => {},
      (error) => {
        expect<typeof error>().type.toBe<ErrorB>();

        expect<typeof error.retry>().type.toBeCallableWith(3);
        expect<typeof error.retry>().type.not.toBeCallableWith("nope");

        expect<typeof error>().type.toHaveProperty("retry");
        expect<typeof error>().type.not.toHaveProperty("nope");
      },
    ),
  );
});
