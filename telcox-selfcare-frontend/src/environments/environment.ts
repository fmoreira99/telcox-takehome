function resolveApiBaseUrl(defaultUrl: string): string {
  const runtimeValue = (globalThis as any)?.__env?.API_BASE_URL;
  return typeof runtimeValue === 'string' && runtimeValue.length > 0 ? runtimeValue : defaultUrl;
}

export const environment = {
  production: false,
  apiBaseUrl: resolveApiBaseUrl('http://localhost:5000')
};
