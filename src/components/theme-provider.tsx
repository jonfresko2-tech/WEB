/* eslint-disable react/jsx-props-no-spreading */
"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes";

/**
 * App-level theme provider.
 * Uses `class` strategy to let Tailwind's `dark:` work instantly without reload.
 */
export function ThemeProvider(props: ThemeProviderProps) {
  return <NextThemesProvider {...props} />;
}

