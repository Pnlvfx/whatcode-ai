import * as z from 'zod/v4/mini';
import { createStore } from '../compiled/store/store.ts';
import { WHATCODE_AUTH } from '../config/constants.ts';

const authSchema = z.strictObject({ token: z.string() });

export const relayAuthStore = createStore('auth', authSchema, { directory: WHATCODE_AUTH });
