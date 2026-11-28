import { createStore } from '../compiled/store/store.ts';
import { WHATCODE_ROOT } from '../config/constants.ts';
import { portSchema } from '../types/port.ts';
import * as z from 'zod/v4/mini';
import path from 'node:path';

const CONFIG_NAME = 'config';
const CONFIG_FILE = path.join(WHATCODE_ROOT, `${CONFIG_NAME}.json`);

const globalConfigSchema = z.strictObject({
  tailscale: z.optional(z.boolean()),
  tailscaleHttpsPort: z.optional(portSchema),
  tunnel: z.optional(z.boolean()),
  port: z.optional(portSchema),
  logLevel: z.optional(z.literal(['none', 'info', 'debug'])),
});

const globalConfigStore = createStore(CONFIG_NAME, globalConfigSchema, { directory: WHATCODE_ROOT, initial: {} });

export const getGlobalConfig = async () => {
  const { data, error } = await globalConfigStore.get();
  return error ? { error: configError(error.message) } : { data };
};

const configError = (message: string) => ({ type: 'config' as const, message: `Unable to load the global config (${CONFIG_FILE}): ${message}` });
