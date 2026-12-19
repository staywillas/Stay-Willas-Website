/*
 * Type fix only, no code. Having a src/pages folder makes Next.js type these hooks as possibly null everywhere,
 * because they can be in the Pages Router. Only the website (src/app) uses them, where they never are.
 */
import type { ReadonlyURLSearchParams } from "next/navigation";
import type { Params } from "next/dist/server/request/params";

declare module "next/navigation" {
  export function useSearchParams(): ReadonlyURLSearchParams;
  export function usePathname(): string;
  export function useParams<T extends Params = Params>(): T;
}
