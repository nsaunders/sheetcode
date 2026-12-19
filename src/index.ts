import type { Properties, PropertiesHyphen } from "csstype";

type CSSProperties = Properties &
  PropertiesHyphen & { [P in `--${string}`]?: string | number };

type GroupRule =
  | `@media ${string}`
  | `@supports ${string}`
  | `@container ${string}`
  | `@layer ${string}`
  | `@scope ${string}`
  | "@layer"
  | "@scope"
  | "@starting-style";

type Keyframe = "from" | "to" | `${number}%`;

type CSSWhitespace = " " | "\t" | "\n" | "\r" | "\f";
type IsKeyframeList<K> = K extends
  `${CSSWhitespace}${infer Rest}` | `${infer Rest}${CSSWhitespace}`
  ? IsKeyframeList<Rest>
  : K extends `${infer First},${infer Rest}`
    ? IsKeyframeList<First> extends true
      ? IsKeyframeList<Rest>
      : false
    : K extends Keyframe
      ? true
      : false;

type PropertyRule = {
  inherits: boolean;
} & (
  | {
      syntax: '"*"' | "'*'";
      "initial-value"?: string | number;
    }
  | {
      syntax: string;
      "initial-value": string | number;
    }
);

type Declarations<T> =
  IsObject<T> extends true
    ? {
        [K in keyof T]: K extends keyof CSSProperties
          ? CSSProperties[K] | null
          : never;
      }
    : never;

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
type IsObject<T> = T extends Function ? false : T extends object ? true : false;

type StyleRule<T> =
  IsObject<T> extends true
    ? {
        [K in keyof T]: K extends keyof CSSProperties
          ? CSSProperties[K] | null
          : K extends GroupRule | `${string}&${string}`
            ? StyleRule<T[K]>
            : never;
      }
    : never;

type Keyframes<T> =
  IsObject<T> extends true
    ? {
        [K in keyof T]: IsKeyframeList<K> extends true
          ? Declarations<T[K]>
          : never;
      }
    : never;

type RuleList<T> =
  IsObject<T> extends true
    ? {
        [K in keyof T]: K extends `@keyframes ${string}`
          ? Keyframes<T[K]>
          : K extends `@property --${string}`
            ? PropertyRule & {
                [D in Exclude<keyof T[K], keyof PropertyRule>]: never;
              }
            : K extends GroupRule
              ? IsObject<T[K]> extends true
                ? RuleList<T[K]>
                : never
              : K extends `@${string}` | symbol
                ? never
                : StyleRule<T[K]>;
      }
    : never;

/** Converts the specified rules to a plain CSS string. */
export function createStyleSheet<T extends object>(rules: T & RuleList<T>) {
  return serialize(rules);
}

function serialize(block: object) {
  let space = "",
    newline = "";
  try {
    // @ts-expect-error bundler expected to replace `process.env.NODE_ENV` expression
    if (process.env.NODE_ENV === "development") {
      space = " ";
      newline = "\n";
    }
  } catch {
    // `process.env.NODE_ENV` is absent in unbundled browser environments
  }

  const lines: string[] = [];

  (function serializeImpl(block: object, level = 0) {
    const indent = space.repeat(level * 2);

    for (const [key, value] of Object.entries(block)) {
      if (value === null || value === undefined) {
        continue;
      }

      if (typeof value === "object") {
        lines.push(`${indent}${key}${space}{`);
        serializeImpl(value, level + 1);
        lines.push(`${indent}}`);
      } else {
        lines.push(
          `${indent}${
            key.startsWith("--")
              ? key
              : key
                  .replace(/^ms(?=[A-Z])/, "-ms")
                  .replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)
          }:${space}${value};`,
        );
      }
    }
  })(block);

  return lines.join(newline);
}
