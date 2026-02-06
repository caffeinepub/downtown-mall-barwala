/**
 * Utility to build URLs for files under assets/generated/ using the app's base URL.
 * This ensures images work correctly when the app is deployed to non-root paths.
 */
export function getGeneratedAssetUrl(filename: string): string {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${cleanBase}/assets/generated/${filename}`;
}
