import { env } from "../lib/env";

export const APP_CONFIG = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Mercora",
  appUrl: env.appUrl,
  apiUrl: env.apiUrl,
  environment: process.env.NODE_ENV || "development",
  isProduction: env.isProduction,
  pagination: {
    defaultPageSize: 12,
    adminDefaultPageSize: 10,
    maxPageSize: 50,
  },
  upload: {
    maxFileSizeMB: 5,
    maxFileSizeBytes: 5 * 1024 * 1024,
    acceptedImageMimeTypes: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ] as const,
  },
  features: {
    enableAnalytics: false,
    enableRealtimeChat: false,
    enableCsvExport: true,
  },
} as const;
