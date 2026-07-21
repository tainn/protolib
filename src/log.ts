import { format } from "jsr:@std/fmt@1.0.10/duration";

type JsonPrimitive = string | number | boolean | null;
type JsonObject = { [key: string]: JsonValue };
type JsonArray = JsonValue[];
type JsonValue = JsonPrimitive | JsonObject | JsonArray;

/**
 * Log wrapper composed of the time, uptime, level and content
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
class LogWrapper {
  #jsonStructure(level: string, content: JsonValue): string {
    return JSON.stringify({
      time: Temporal.Now.instant().toString({ fractionalSecondDigits: 9 }),
      uptime: format(performance.now(), { ignoreZero: true }),
      level: level,
      content: content,
    });
  }

  debug(content: JsonValue): void {
    console.debug(this.#jsonStructure("debug", content));
  }

  info(content: JsonValue): void {
    console.info(this.#jsonStructure("info", content));
  }

  warn(content: JsonValue): void {
    console.warn(this.#jsonStructure("warn", content));
  }

  error(content: JsonValue): void {
    console.error(this.#jsonStructure("error", content));
  }
}

export const lw: LogWrapper = new LogWrapper();
