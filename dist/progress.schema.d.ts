import * as z from 'zod';
export declare const PublishProgressSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"PublishProgress">;
    length_computable: z.ZodBoolean;
    loaded: z.ZodNumber;
    total: z.ZodNullable<z.ZodNumber>;
    derived_assets: z.ZodObject<{
        loaded: z.ZodNumber;
        total: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    playlists: z.ZodObject<{
        loaded: z.ZodNumber;
        total: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    agents: z.ZodObject<{
        loaded: z.ZodNumber;
        total: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PublishProgress = z.infer<typeof PublishProgressSchema>;
//# sourceMappingURL=progress.schema.d.ts.map