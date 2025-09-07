//#region src/api.d.ts
/**
 * JSDoc for public_api_with_jsdoc
 */
declare function public_api_with_jsdoc(): void;
/**
 * JSDoc for internal_api_with_jsdoc
 *
 * This comment should NOT occur in dist/index.d.ts
 */

declare function public_api_without_jsdoc(): void;
//#endregion
//#region src/index.d.ts
/** JSDoc for public_type */
type public_type = number;
//#endregion
export { public_api_with_jsdoc, public_api_without_jsdoc, public_type };