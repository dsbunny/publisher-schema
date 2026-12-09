import * as z from 'zod';
export declare const PublisherPingResponseSchema: z.ZodObject<{
    ping: z.ZodLiteral<"pong">;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>;
export type PublisherPingResponse = z.infer<typeof PublisherPingResponseSchema>;
export declare const CreateUUIDsResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreateUUIDsResponse">;
    uuids: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type CreateUUIDsResponse = z.infer<typeof CreateUUIDsResponseSchema>;
export declare const GetPublishStatusErrorResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusErrorResponse">;
    publish_id: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>;
export type GetPublishStatusErrorResponse = z.infer<typeof GetPublishStatusErrorResponseSchema>;
export declare const GetPublishStatusFailedResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusFailedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"failed">;
    error_code: z.ZodString;
    error_message: z.ZodString;
}, z.core.$strip>;
export type GetPublishStatusFailedResponse = z.infer<typeof GetPublishStatusFailedResponseSchema>;
export declare const GetPublishStatusSucceededResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusSucceededResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"succeeded">;
    progress: z.ZodLiteral<100>;
}, z.core.$strip>;
export type GetPublishStatusSucceededResponse = z.infer<typeof GetPublishStatusSucceededResponseSchema>;
export declare const GetPublishStatusRejectedResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusRejectedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"rejected">;
    reason: z.ZodString;
}, z.core.$strip>;
export type GetPublishStatusRejectedResponse = z.infer<typeof GetPublishStatusRejectedResponseSchema>;
export declare const GetPublishStatusCreatedResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusCreatedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"created">;
    progress: z.ZodNumber;
}, z.core.$strip>;
export type GetPublishStatusCreatedResponse = z.infer<typeof GetPublishStatusCreatedResponseSchema>;
export declare const GetPublishStatusResponseSchema: z.ZodUnion<[z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusErrorResponse">;
    publish_id: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusFailedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"failed">;
    error_code: z.ZodString;
    error_message: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusSucceededResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"succeeded">;
    progress: z.ZodLiteral<100>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusRejectedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"rejected">;
    reason: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusCreatedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"created">;
    progress: z.ZodNumber;
}, z.core.$strip>]>, z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusErrorResponse">;
    publish_id: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusFailedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"failed">;
    error_code: z.ZodString;
    error_message: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusSucceededResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"succeeded">;
    progress: z.ZodLiteral<100>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusRejectedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"rejected">;
    reason: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusCreatedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"created">;
    progress: z.ZodNumber;
}, z.core.$strip>]>>]>;
export type GetPublishStatusResponse = z.infer<typeof GetPublishStatusResponseSchema>;
export declare const CreatePublishBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"CreatePublishBody">;
    publish_request: z.ZodObject<{
        '@type': z.ZodLiteral<"PublishRequest">;
        tenant_id: z.ZodUUID;
        reference_id: z.ZodString;
        recipe_template: z.ZodObject<{
            '@type': z.ZodLiteral<"RecipeTemplate">;
            scheduled_playlists: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"ScheduledPlaylistTemplate">;
                priority: z.ZodNumber;
                start: z.ZodISODateTime;
                time_zone: z.ZodString;
                duration: z.ZodString;
                playlist: z.ZodObject<{
                    "@type": z.ZodLiteral<"PlaylistTemplate">;
                    name: z.ZodString;
                    tags: z.ZodArray<z.ZodString>;
                    media_templates: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"MediaTemplate">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        duration_seconds: z.ZodNumber;
                        canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"MediaCanvasFilter">;
                            canvas_ids: z.ZodArray<z.ZodUUID>;
                            filters: z.ZodArray<z.ZodObject<{
                                "@type": z.ZodLiteral<"TranscoderThreeFilter">;
                                sx: z.ZodOptional<z.ZodNumber>;
                                sy: z.ZodOptional<z.ZodNumber>;
                                sWidth: z.ZodNumber;
                                sHeight: z.ZodNumber;
                                dx: z.ZodOptional<z.ZodNumber>;
                                dy: z.ZodOptional<z.ZodNumber>;
                                dWidth: z.ZodNumber;
                                dHeight: z.ZodNumber;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>>;
                        canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"MediaCanvasTranscodeHint">;
                            canvas_ids: z.ZodArray<z.ZodUUID>;
                            mime_type: z.ZodString;
                            codecs: z.ZodArray<z.ZodString>;
                        }, z.core.$strip>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"RecurrenceRuleTemplate">;
                    frequency: z.ZodEnum<{
                        secondly: "secondly";
                        minutely: "minutely";
                        hourly: "hourly";
                        daily: "daily";
                        weekly: "weekly";
                        monthly: "monthly";
                        yearly: "yearly";
                    }>;
                    interval: z.ZodOptional<z.ZodNumber>;
                    by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"NDay">;
                        day: z.ZodEnum<{
                            mo: "mo";
                            tu: "tu";
                            we: "we";
                            th: "th";
                            fr: "fr";
                            sa: "sa";
                            su: "su";
                        }>;
                        nth_of_period: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                    by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    times: z.ZodOptional<z.ZodNumber>;
                    until: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        canvas_ids: z.ZodArray<z.ZodUUID>;
        identity: z.ZodString;
        client_request_token: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreatePublishBody = z.infer<typeof CreatePublishBodySchema>;
export declare const CreatePublishResponseSchema: z.ZodObject<{
    publish_id: z.ZodUUID;
    reference_id: z.ZodString;
    timestamp: z.ZodISODateTime;
    '@type': z.ZodLiteral<"CreatePublishResponse">;
}, z.core.$strip>;
export type CreatePublishResponse = z.infer<typeof CreatePublishResponseSchema>;
export declare const GetRecipeResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"GetRecipeResponse">;
    recipe: z.ZodObject<{
        '@type': z.ZodLiteral<"RecipeTemplate">;
        scheduled_playlists: z.ZodArray<z.ZodObject<{
            "@type": z.ZodLiteral<"ScheduledPlaylistTemplate">;
            priority: z.ZodNumber;
            start: z.ZodISODateTime;
            time_zone: z.ZodString;
            duration: z.ZodString;
            playlist: z.ZodObject<{
                "@type": z.ZodLiteral<"PlaylistTemplate">;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                media_templates: z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"MediaTemplate">;
                    asset_id: z.ZodUUID;
                    version: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    duration_seconds: z.ZodNumber;
                    canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"MediaCanvasFilter">;
                        canvas_ids: z.ZodArray<z.ZodUUID>;
                        filters: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"TranscoderThreeFilter">;
                            sx: z.ZodOptional<z.ZodNumber>;
                            sy: z.ZodOptional<z.ZodNumber>;
                            sWidth: z.ZodNumber;
                            sHeight: z.ZodNumber;
                            dx: z.ZodOptional<z.ZodNumber>;
                            dy: z.ZodOptional<z.ZodNumber>;
                            dWidth: z.ZodNumber;
                            dHeight: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>>;
                    canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"MediaCanvasTranscodeHint">;
                        canvas_ids: z.ZodArray<z.ZodUUID>;
                        mime_type: z.ZodString;
                        codecs: z.ZodArray<z.ZodString>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecurrenceRuleTemplate">;
                frequency: z.ZodEnum<{
                    secondly: "secondly";
                    minutely: "minutely";
                    hourly: "hourly";
                    daily: "daily";
                    weekly: "weekly";
                    monthly: "monthly";
                    yearly: "yearly";
                }>;
                interval: z.ZodOptional<z.ZodNumber>;
                by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"NDay">;
                    day: z.ZodEnum<{
                        mo: "mo";
                        tu: "tu";
                        we: "we";
                        th: "th";
                        fr: "fr";
                        sa: "sa";
                        su: "su";
                    }>;
                    nth_of_period: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
                by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                times: z.ZodOptional<z.ZodNumber>;
                until: z.ZodOptional<z.ZodISODateTime>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetRecipeResponse = z.infer<typeof GetRecipeResponseSchema>;
export declare const PublisherBodySchema: z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"CreatePublishBody">;
    publish_request: z.ZodObject<{
        '@type': z.ZodLiteral<"PublishRequest">;
        tenant_id: z.ZodUUID;
        reference_id: z.ZodString;
        recipe_template: z.ZodObject<{
            '@type': z.ZodLiteral<"RecipeTemplate">;
            scheduled_playlists: z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"ScheduledPlaylistTemplate">;
                priority: z.ZodNumber;
                start: z.ZodISODateTime;
                time_zone: z.ZodString;
                duration: z.ZodString;
                playlist: z.ZodObject<{
                    "@type": z.ZodLiteral<"PlaylistTemplate">;
                    name: z.ZodString;
                    tags: z.ZodArray<z.ZodString>;
                    media_templates: z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"MediaTemplate">;
                        asset_id: z.ZodUUID;
                        version: z.ZodNumber;
                        params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                        duration_seconds: z.ZodNumber;
                        canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"MediaCanvasFilter">;
                            canvas_ids: z.ZodArray<z.ZodUUID>;
                            filters: z.ZodArray<z.ZodObject<{
                                "@type": z.ZodLiteral<"TranscoderThreeFilter">;
                                sx: z.ZodOptional<z.ZodNumber>;
                                sy: z.ZodOptional<z.ZodNumber>;
                                sWidth: z.ZodNumber;
                                sHeight: z.ZodNumber;
                                dx: z.ZodOptional<z.ZodNumber>;
                                dy: z.ZodOptional<z.ZodNumber>;
                                dWidth: z.ZodNumber;
                                dHeight: z.ZodNumber;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>>;
                        canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"MediaCanvasTranscodeHint">;
                            canvas_ids: z.ZodArray<z.ZodUUID>;
                            mime_type: z.ZodString;
                            codecs: z.ZodArray<z.ZodString>;
                        }, z.core.$strip>>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>;
                recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"RecurrenceRuleTemplate">;
                    frequency: z.ZodEnum<{
                        secondly: "secondly";
                        minutely: "minutely";
                        hourly: "hourly";
                        daily: "daily";
                        weekly: "weekly";
                        monthly: "monthly";
                        yearly: "yearly";
                    }>;
                    interval: z.ZodOptional<z.ZodNumber>;
                    by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"NDay">;
                        day: z.ZodEnum<{
                            mo: "mo";
                            tu: "tu";
                            we: "we";
                            th: "th";
                            fr: "fr";
                            sa: "sa";
                            su: "su";
                        }>;
                        nth_of_period: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>>>;
                    by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    times: z.ZodOptional<z.ZodNumber>;
                    until: z.ZodOptional<z.ZodISODateTime>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        canvas_ids: z.ZodArray<z.ZodUUID>;
        identity: z.ZodString;
        client_request_token: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>]>;
export type PublisherBody = z.infer<typeof PublisherBodySchema>;
export declare const PublisherResponseSchema: z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"CreateUUIDsResponse">;
    uuids: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodUnion<[z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusErrorResponse">;
    publish_id: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusFailedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"failed">;
    error_code: z.ZodString;
    error_message: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusSucceededResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"succeeded">;
    progress: z.ZodLiteral<100>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusRejectedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"rejected">;
    reason: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusCreatedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"created">;
    progress: z.ZodNumber;
}, z.core.$strip>]>, z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusErrorResponse">;
    publish_id: z.ZodString;
    error: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusFailedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"failed">;
    error_code: z.ZodString;
    error_message: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusSucceededResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"succeeded">;
    progress: z.ZodLiteral<100>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusRejectedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"rejected">;
    reason: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetPublishStatusCreatedResponse">;
    publish_id: z.ZodString;
    status: z.ZodLiteral<"created">;
    progress: z.ZodNumber;
}, z.core.$strip>]>>]>, z.ZodObject<{
    publish_id: z.ZodUUID;
    reference_id: z.ZodString;
    timestamp: z.ZodISODateTime;
    '@type': z.ZodLiteral<"CreatePublishResponse">;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"GetRecipeResponse">;
    recipe: z.ZodObject<{
        '@type': z.ZodLiteral<"RecipeTemplate">;
        scheduled_playlists: z.ZodArray<z.ZodObject<{
            "@type": z.ZodLiteral<"ScheduledPlaylistTemplate">;
            priority: z.ZodNumber;
            start: z.ZodISODateTime;
            time_zone: z.ZodString;
            duration: z.ZodString;
            playlist: z.ZodObject<{
                "@type": z.ZodLiteral<"PlaylistTemplate">;
                name: z.ZodString;
                tags: z.ZodArray<z.ZodString>;
                media_templates: z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"MediaTemplate">;
                    asset_id: z.ZodUUID;
                    version: z.ZodNumber;
                    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
                    duration_seconds: z.ZodNumber;
                    canvas_filters: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"MediaCanvasFilter">;
                        canvas_ids: z.ZodArray<z.ZodUUID>;
                        filters: z.ZodArray<z.ZodObject<{
                            "@type": z.ZodLiteral<"TranscoderThreeFilter">;
                            sx: z.ZodOptional<z.ZodNumber>;
                            sy: z.ZodOptional<z.ZodNumber>;
                            sWidth: z.ZodNumber;
                            sHeight: z.ZodNumber;
                            dx: z.ZodOptional<z.ZodNumber>;
                            dy: z.ZodOptional<z.ZodNumber>;
                            dWidth: z.ZodNumber;
                            dHeight: z.ZodNumber;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>>;
                    canvas_transcode_hints: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        "@type": z.ZodLiteral<"MediaCanvasTranscodeHint">;
                        canvas_ids: z.ZodArray<z.ZodUUID>;
                        mime_type: z.ZodString;
                        codecs: z.ZodArray<z.ZodString>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>;
            }, z.core.$strip>;
            recurrence_rules: z.ZodOptional<z.ZodArray<z.ZodObject<{
                "@type": z.ZodLiteral<"RecurrenceRuleTemplate">;
                frequency: z.ZodEnum<{
                    secondly: "secondly";
                    minutely: "minutely";
                    hourly: "hourly";
                    daily: "daily";
                    weekly: "weekly";
                    monthly: "monthly";
                    yearly: "yearly";
                }>;
                interval: z.ZodOptional<z.ZodNumber>;
                by_day: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    "@type": z.ZodLiteral<"NDay">;
                    day: z.ZodEnum<{
                        mo: "mo";
                        tu: "tu";
                        we: "we";
                        th: "th";
                        fr: "fr";
                        sa: "sa";
                        su: "su";
                    }>;
                    nth_of_period: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>>;
                by_month_day: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                by_month: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                by_set_position: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                times: z.ZodOptional<z.ZodNumber>;
                until: z.ZodOptional<z.ZodISODateTime>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"ErrorResponse">;
    code: z.ZodString;
    message: z.ZodString;
    detail: z.ZodString;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>]>;
export type PublisherResponse = z.infer<typeof PublisherResponseSchema>;
export declare const PublisherRecipeIdParamsSchema: z.ZodObject<{
    recipe_id: z.ZodString;
}, z.core.$strip>;
export type PublisherRecipeIdParams = z.infer<typeof PublisherRecipeIdParamsSchema>;
export declare const CreateUUIDsQuerySchema: z.ZodObject<{
    count: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateUUIDsQuery = z.infer<typeof CreateUUIDsQuerySchema>;
export declare const GetPublishStatusQuerySchema: z.ZodObject<{
    publish_id: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type GetPublishStatusQuery = z.infer<typeof GetPublishStatusQuerySchema>;
//# sourceMappingURL=api.schema.d.ts.map