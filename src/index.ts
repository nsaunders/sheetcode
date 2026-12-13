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

type PropertyRule = {
  syntax: string;
  inherits: boolean;
  "initial-value"?: string | number;
};

type Declarations<T> = T extends object
  ? {
      [K in keyof T]: K extends keyof CSSProperties
        ? CSSProperties[K] | null
        : never;
    }
  : never;

type StyleRule<T> = T extends object
  ? {
      [K in keyof T]: K extends keyof CSSProperties
        ? CSSProperties[K] | null
        : K extends GroupRule | `${string}&${string}`
          ? StyleRule<T[K]>
          : never;
    }
  : never;

type Keyframes<T> = T extends object
  ? { [K in keyof T]: K extends Keyframe ? Declarations<T[K]> : never }
  : never;

type RuleList<T> = T extends object
  ? {
      [K in keyof T]: K extends `@keyframes ${string}`
        ? Keyframes<T[K]>
        : K extends `@property --${string}`
          ? PropertyRule & {
              [D in Exclude<keyof T[K], keyof PropertyRule>]: never;
            }
          : K extends GroupRule
            ? RuleList<T[K]>
            : K extends `@${string}` | symbol
              ? never
              : StyleRule<T[K]>;
    }
  : never;

/** Creates a function that serializes the rules on first call and caches the CSS. */
export function createStyleSheet<T extends object>(
  rules: T & RuleList<T>,
): () => string {
  let css: string | undefined;
  return () => (css ??= serialize(rules));
}

function serialize(block: object): string {
  let css = "";
  for (const [key, value] of Object.entries(block)) {
    if (value === null || value === undefined) continue;
    if (typeof value === "object") {
      css += `${key}{${serialize(value)}}`;
    } else {
      const property = key.startsWith("--")
        ? key
        : key
            .replace(/^ms(?=[A-Z])/, "-ms")
            .replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
      css += `${property}:${value};`;
    }
  }
  return css;
}
