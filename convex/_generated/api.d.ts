/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as articleHearts from "../articleHearts.js";
import type * as contactLetters from "../contactLetters.js";
import type * as lib_functions from "../lib/functions.js";
import type * as lib_rateLimiter from "../lib/rateLimiter.js";
import type * as model_articleHearts from "../model/articleHearts.js";
import type * as validators_articleHearts from "../validators/articleHearts.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  articleHearts: typeof articleHearts;
  contactLetters: typeof contactLetters;
  "lib/functions": typeof lib_functions;
  "lib/rateLimiter": typeof lib_rateLimiter;
  "model/articleHearts": typeof model_articleHearts;
  "validators/articleHearts": typeof validators_articleHearts;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  rateLimiter: import("@convex-dev/rate-limiter/_generated/component.js").ComponentApi<"rateLimiter">;
};
