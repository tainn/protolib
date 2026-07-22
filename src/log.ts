type JsonPrimitive = string | number | boolean | null;
type JsonObject = { [key: string]: JsonValue };
type JsonArray = JsonValue[];
type JsonValue = JsonPrimitive | JsonObject | JsonArray;

class LogWrapper {
  #wrap(level: string, content: JsonValue): string {
    const payload = {
      time: Temporal.Now.instant().toString({ fractionalSecondDigits: 9 }),
      level: level,
      content: content,
    };

    if (Deno.env.get("LW_INSPECT_NON_COMPACT")) {
      return Deno.inspect(payload, {
        depth: Infinity,
        colors: true,
        compact: false,
      });
    }

    if (Deno.env.get("LW_INSPECT_COMPACT")) {
      return Deno.inspect(payload, {
        depth: Infinity,
        colors: true,
        breakLength: Infinity,
      });
    }

    if (Deno.env.get("LW_NON_COMPACT")) {
      return JSON.stringify(payload, null, 2);
    }

    return JSON.stringify(payload);
  }

  debug(content: JsonValue): void {
    console.debug(this.#wrap("debug", content));
  }

  info(content: JsonValue): void {
    console.info(this.#wrap("info", content));
  }

  warn(content: JsonValue): void {
    console.warn(this.#wrap("warn", content));
  }

  error(content: JsonValue): void {
    console.error(this.#wrap("error", content));
  }
}

/**
 * Log wrapper composed of the time, level and content
 *
 * @example
 * ```ts
 * import { lw } from "protolib";
 *
 * lw.debug("foo");
 * lw.info("bar");
 * lw.warn("baz");
 * lw.error("qux");
 * ```
 */
export const lw: LogWrapper = new LogWrapper();
