// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
import * as z from 'zod';
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
const PublishProgressCountSchema = z.object({
    loaded: z.number().int().nonnegative(),
    total: z.number().int().nonnegative().nullable(),
});
export const PublishProgressSchema = z.object({
    '@type': z.literal('PublishProgress'),
    length_computable: z.boolean()
        .describe('Whether the total amount of work is known'),
    loaded: z.number().int().nonnegative()
        .describe('Completed work items, including recipe creation'),
    total: z.number().int().nonnegative().nullable()
        .describe('Total work items, or null until known'),
    derived_assets: PublishProgressCountSchema
        .describe('Missing derived assets whose transcodes have completed'),
    playlists: PublishProgressCountSchema
        .describe('Scheduled and distinct derived playlists baked'),
    agents: PublishProgressCountSchema
        .describe('Renderer agents successfully patched'),
}).register(dsbunnyRegistry, {
    id: 'PublishProgressSchema',
    description: 'Publisher job progress schema.',
});
//# sourceMappingURL=progress.schema.js.map