module.exports = [
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/fields/getFields.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getFields",
    ()=>getFields
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterRead.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$beforeChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/beforeChange.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/normalizeUploadPrefix.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$beforeChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$beforeChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const getFields = ({ adapter, collection, disablePayloadAccessControl, generateFileURL, prefix, useCompositePrefixes = false })=>{
    const baseURLField = {
        name: 'url',
        type: 'text',
        admin: {
            hidden: true,
            readOnly: true
        },
        label: 'URL'
    };
    const basePrefixField = {
        name: 'prefix',
        type: 'text',
        admin: {
            disabled: {
                bulkEdit: true,
                column: true,
                filter: true,
                groupBy: true
            },
            hidden: true,
            readOnly: true
        }
    };
    // Server-owned key segment. Field-level `hidden` would remove it before the URL hooks can read it.
    const baseObjectKeyField = {
        name: '_objectKey',
        type: 'text',
        admin: {
            disabled: {
                bulkEdit: true,
                column: true,
                filter: true,
                groupBy: true
            },
            hidden: true,
            readOnly: true
        }
    };
    const storedPrefixField = {
        ...basePrefixField,
        admin: {
            ...basePrefixField.admin,
            disabled: true
        }
    };
    const fields = [
        ...collection.fields,
        ...adapter?.fields || []
    ];
    // Inject a hook into all URL fields to generate URLs
    let existingURLFieldIndex = -1;
    const existingURLField = fields.find((existingField, i)=>{
        if ('name' in existingField && existingField.name === 'url') {
            existingURLFieldIndex = i;
            return true;
        }
        return false;
    });
    if (existingURLFieldIndex > -1) {
        fields.splice(existingURLFieldIndex, 1);
    }
    // Only add afterRead hook if adapter is provided
    if (adapter) {
        fields.push({
            ...baseURLField,
            ...existingURLField || {},
            hooks: {
                afterRead: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAfterReadHook"])({
                        adapter,
                        collection,
                        disablePayloadAccessControl,
                        generateFileURL
                    }),
                    ...existingURLField?.hooks?.afterRead || []
                ],
                beforeChange: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$beforeChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBeforeChangeHook"])({
                        adapter,
                        collection,
                        disablePayloadAccessControl,
                        generateFileURL
                    }),
                    ...existingURLField?.hooks?.beforeChange || []
                ]
            }
        });
    } else {
        fields.push({
            ...baseURLField,
            ...existingURLField || {}
        });
    }
    let originalField = fields.find((field)=>field.type === 'group' && 'name' in field && field.name === 'original');
    if (adapter && !originalField) {
        originalField = {
            name: 'original',
            type: 'group',
            fields: [
                baseURLField
            ]
        };
        fields.push(originalField);
    }
    const originalURLFieldIndex = originalField?.fields.findIndex((field)=>'name' in field && field.name === 'url');
    if (adapter && originalField && originalURLFieldIndex !== undefined && originalURLFieldIndex >= 0) {
        const originalURLField = originalField.fields[originalURLFieldIndex];
        originalField.fields[originalURLFieldIndex] = {
            ...baseURLField,
            ...originalURLField,
            hooks: {
                afterRead: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAfterReadHook"])({
                        adapter,
                        collection,
                        disablePayloadAccessControl,
                        generateFileURL,
                        isOriginal: true
                    }),
                    ...originalURLField.hooks?.afterRead || []
                ],
                beforeChange: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$beforeChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBeforeChangeHook"])({
                        adapter,
                        collection,
                        disablePayloadAccessControl,
                        generateFileURL,
                        isOriginal: true
                    }),
                    ...originalURLField.hooks?.beforeChange || []
                ]
            }
        };
    }
    // Storage adapters add these fields during their `init`, after transformers (e.g. Sharp) have
    // written each collection's image sizes onto its upload config.
    const variants = typeof collection.upload === 'object' ? collection.upload.variants : undefined;
    if (variants) {
        let existingSizesFieldIndex = -1;
        const existingSizesField = fields.find((existingField, i)=>{
            if ('name' in existingField && existingField.name === 'variants') {
                existingSizesFieldIndex = i;
                return true;
            }
            return false;
        });
        if (existingSizesFieldIndex > -1) {
            fields.splice(existingSizesFieldIndex, 1);
        }
        const sizesField = {
            ...existingSizesField || {},
            name: 'variants',
            type: 'group',
            admin: {
                hidden: true
            },
            fields: variants.map((size)=>{
                const existingSizeField = existingSizesField?.fields.find((existingField)=>'name' in existingField && existingField.name === size.name);
                const existingSizeURLField = existingSizeField?.fields.find((existingField)=>'name' in existingField && existingField.name === 'url');
                // Only add afterRead hook if adapter is provided
                const sizeURLField = adapter ? {
                    ...existingSizeURLField || {},
                    ...baseURLField,
                    hooks: {
                        afterRead: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAfterReadHook"])({
                                adapter,
                                collection,
                                disablePayloadAccessControl,
                                generateFileURL,
                                size
                            }),
                            ...typeof existingSizeURLField === 'object' && 'hooks' in existingSizeURLField && existingSizeURLField?.hooks?.afterRead || []
                        ],
                        beforeChange: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$beforeChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBeforeChangeHook"])({
                                adapter,
                                collection,
                                disablePayloadAccessControl,
                                generateFileURL,
                                size
                            }),
                            ...typeof existingSizeURLField === 'object' && 'hooks' in existingSizeURLField && existingSizeURLField?.hooks?.beforeChange || []
                        ]
                    }
                } : {
                    ...existingSizeURLField || {},
                    ...baseURLField
                };
                return {
                    ...existingSizeField,
                    name: size.name,
                    type: 'group',
                    fields: [
                        ...(adapter?.fields || []).filter((field)=>!('name' in field && [
                                '_objectKey',
                                'prefix'
                            ].includes(field.name))),
                        sizeURLField,
                        storedPrefixField,
                        baseObjectKeyField
                    ]
                };
            })
        };
        fields.push(sizesField);
    }
    // Always insert the prefix field so the schema stays consistent regardless of
    // whether the plugin is enabled or a prefix is configured.
    let existingPrefixFieldIndex = -1;
    const existingPrefixField = fields.find((existingField, i)=>{
        if ('name' in existingField && existingField.name === 'prefix') {
            existingPrefixFieldIndex = i;
            return true;
        }
        return false;
    });
    if (existingPrefixFieldIndex > -1) {
        fields.splice(existingPrefixFieldIndex, 1);
    }
    fields.push({
        ...basePrefixField,
        ...existingPrefixField || {},
        defaultValue: existingPrefixField?.defaultValue ?? (useCompositePrefixes ? '' : prefix ? __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].posix.join(prefix) : ''),
        hooks: {
            ...existingPrefixField?.hooks,
            beforeChange: [
                ...existingPrefixField?.hooks?.beforeChange || [],
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNormalizeUploadPrefixFieldHook"])({
                    collectionPrefix: prefix,
                    useCompositePrefixes
                })
            ]
        }
    });
    const existingObjectKeyFieldIndex = fields.findIndex((existingField)=>'name' in existingField && existingField.name === '_objectKey');
    if (existingObjectKeyFieldIndex > -1) {
        fields.splice(existingObjectKeyFieldIndex, 1);
    }
    fields.push({
        ...baseObjectKeyField
    });
    return fields;
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterChange.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getAfterChangeHook",
    ()=>getAfterChangeHook
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload [external] (payload, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildPrefixWithObjectKey.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$getIncomingFiles$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/getIncomingFiles.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterRead.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
// The object's folder: semantic prefix + `_objectKey` segment.
const getObjectFolder = (data)=>{
    const record = data ?? {};
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
        objectKey: record._objectKey,
        prefix: record.prefix
    });
};
const getAfterChangeHook = ({ adapter, collection, collectionPrefix, disablePayloadAccessControl, hasCustomFileURL, useCompositePrefixes })=>async ({ data, doc, operation, previousDoc, req, select })=>{
        // Skip if this is an internal update to prevent infinite loop
        if (req.context?.skipCloudStorage) {
            return doc;
        }
        // Restore upload metadata removed by select, including partially selected image sizes.
        const uploadData = select ? (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["deepMergeWithSourceArrays"])(data, doc) : doc;
        const withProxyPrefix = (upload)=>{
            const { prefix } = upload;
            if (disablePayloadAccessControl || hasCustomFileURL || !useCompositePrefixes || !prefix) {
                return upload;
            }
            return {
                ...upload,
                ...upload.url && {
                    url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendProxyPrefix"])({
                        prefix,
                        url: upload.url
                    })
                },
                ...upload.original?.url && {
                    original: {
                        ...upload.original,
                        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterRead$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendProxyPrefix"])({
                            prefix,
                            url: upload.original.url
                        })
                    }
                }
            };
        };
        const isDraftSave = uploadData._status === 'draft';
        const isDraftOverPublished = isDraftSave && previousDoc?._status === 'published';
        if (req.context?._payloadManagedCloudStorage) {
            const metadata = req.context._payloadManagedCloudMetadata;
            if (!metadata || Object.keys(metadata).length === 0) {
                return withProxyPrefix(doc);
            }
            req.context.skipCloudStorage = true;
            req.file = undefined;
            req.payloadUploadSizes = undefined;
            const originalQuery = req.query;
            req.query = {
                ...req.query
            };
            delete req.query.uploadEdits;
            try {
                const updatedDoc = await req.payload.update({
                    id: doc.id,
                    collection: collection.slug,
                    data: metadata,
                    depth: 0,
                    draft: isDraftSave,
                    overrideAccess: true,
                    req,
                    select
                });
                return withProxyPrefix({
                    ...doc,
                    ...updatedDoc
                });
            } finally{
                req.query = originalQuery;
                delete req.context.skipCloudStorage;
            }
        }
        try {
            const files = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$getIncomingFiles$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getIncomingFiles"])({
                data: uploadData,
                req
            });
            if (files.length > 0) {
                // Fold `_objectKey` so generated sizes land in the same folder as the original.
                const dataForUpload = {
                    ...uploadData,
                    prefix: getObjectFolder(uploadData)
                };
                const uploadResults = await Promise.all(files.filter((file)=>!file.uploadReference).map((file)=>adapter.handleUpload({
                        collection,
                        data: dataForUpload,
                        file,
                        req,
                        storageFilePath: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadStoragePathData"])({
                            collectionPrefix,
                            docPrefix: dataForUpload.prefix,
                            filename: file.filename,
                            useCompositePrefixes
                        }).storageFilePath
                    })));
                const uploadMetadata = uploadResults.filter((result)=>result != null && typeof result === 'object').reduce((acc, metadata)=>({
                        ...acc,
                        ...metadata
                    }), {});
                // Adapters may echo `data` back as metadata; keep the document's own `prefix`/`_objectKey`.
                delete uploadMetadata.prefix;
                delete uploadMetadata._objectKey;
                let docWithMetadata = doc;
                if (Object.keys(uploadMetadata).length > 0) {
                    if (!req.context) {
                        req.context = {};
                    }
                    req.context.skipCloudStorage = true;
                    // Clear to prevent re-processing
                    req.file = undefined;
                    req.payloadUploadSizes = undefined;
                    try {
                        const updatedDoc = await req.payload.update({
                            id: doc.id,
                            collection: collection.slug,
                            data: uploadMetadata,
                            depth: 0,
                            draft: isDraftSave,
                            overrideAccess: true,
                            req,
                            select
                        });
                        // Persist all adapter metadata, but do not add unselected fields to the response.
                        docWithMetadata = select ? {
                            ...doc,
                            ...updatedDoc
                        } : {
                            ...doc,
                            ...uploadMetadata
                        };
                    } finally{
                        delete req.context.skipCloudStorage;
                    }
                }
                // Delete previous files only after the new upload and metadata
                // persistence have succeeded. Deleting earlier would orphan the
                // record if a later step throws (e.g. a user-defined afterChange
                // hook on the same collection).
                if (previousDoc && operation === 'update' && !isDraftOverPublished && !collection.versions && !previousDoc.original) {
                    let filesToDelete = [];
                    if (typeof previousDoc?.filename === 'string') {
                        filesToDelete.push(previousDoc.filename);
                    }
                    if (typeof previousDoc.variants === 'object') {
                        filesToDelete = filesToDelete.concat(Object.values(previousDoc?.variants || []).map((resizedFileData)=>resizedFileData?.filename));
                    }
                    // Compare full locations: a replacement can reuse a filename while moving
                    // a legacy object beneath the collection prefix.
                    const newFileData = {
                        ...uploadData,
                        ...uploadMetadata
                    };
                    const newFilenames = new Set();
                    if (typeof newFileData.filename === 'string') {
                        newFilenames.add(newFileData.filename);
                    }
                    if (typeof newFileData.variants === 'object') {
                        for (const size of Object.values(newFileData.variants || {})){
                            if (size?.filename && typeof size.filename === 'string') {
                                newFilenames.add(size.filename);
                            }
                        }
                    }
                    const resolveKey = ({ data, filename })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildStoragePathData"])({
                            collectionPrefix,
                            docPrefix: getObjectFolder(data),
                            filename,
                            useCompositePrefixes
                        }).storageFilePath;
                    const newKeys = new Set([
                        ...newFilenames
                    ].map((filename)=>resolveKey({
                            data: newFileData,
                            filename
                        })));
                    const deletionPromises = filesToDelete.map(async (filename)=>{
                        if (!filename) {
                            return;
                        }
                        const storageFilePath = resolveKey({
                            data: previousDoc,
                            filename
                        });
                        if (!newKeys.has(storageFilePath)) {
                            await adapter.handleDelete({
                                collection,
                                doc: previousDoc,
                                filename,
                                req,
                                storageFilePath
                            });
                        }
                    });
                    await Promise.all(deletionPromises);
                }
                if (docWithMetadata !== doc) {
                    return docWithMetadata;
                }
            }
        } catch (err) {
            req.payload.logger.error(`There was an error while uploading files corresponding to the collection ${collection.slug} with filename ${doc.filename}:`);
            req.payload.logger.error({
                err
            });
            throw err;
        }
        return doc;
    };
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterDelete.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getAfterDeleteHook",
    ()=>getAfterDeleteHook
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildPrefixWithObjectKey.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const getAfterDeleteHook = ({ adapter, collection, collectionPrefix, useCompositePrefixes })=>{
    return async ({ id, doc, req })=>{
        // Managed objects are deleted after the operation commits and all references are checked.
        const managedDeletedUploads = req.context?._payloadManagedDeletedUploads;
        if (collection.versions || Boolean(doc.original) && typeof doc.original?.filename === 'string' || managedDeletedUploads?.has(JSON.stringify([
            collection.slug,
            String(id)
        ]))) {
            return doc;
        }
        try {
            // Fold `_objectKey` so deletes target the real object folder.
            const docPrefix = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
                objectKey: doc._objectKey,
                prefix: doc.prefix
            });
            const filesToDelete = [
                doc.filename,
                ...Object.values(doc?.variants || []).map((resizedFileData)=>resizedFileData?.filename)
            ];
            const promises = filesToDelete.map(async (filename)=>{
                if (filename) {
                    const { storageFilePath } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildStoragePathData"])({
                        collectionPrefix,
                        docPrefix,
                        filename,
                        useCompositePrefixes
                    });
                    await adapter.handleDelete({
                        collection,
                        doc,
                        filename,
                        req,
                        storageFilePath
                    });
                }
            });
            await Promise.all(promises);
        } catch (err) {
            req.payload.logger.error({
                err,
                msg: `There was an error while deleting files corresponding to the ${typeof collection.labels?.singular === 'string' ? collection.labels.singular : collection.slug} with ID ${doc.id}.`
            });
        }
        return doc;
    };
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterRead.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "appendProxyPrefix",
    ()=>appendProxyPrefix,
    "getAfterReadHook",
    ()=>getAfterReadHook
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/internal [external] (payload/internal, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload) <export sanitizeUploadPrefix as sanitizePrefix>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
// The object's folder: semantic prefix + `_objectKey` segment.
const getObjectFolder = (data)=>{
    const record = data ?? {};
    const safePrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(typeof record.prefix === 'string' ? record.prefix : '');
    const safeObjectKey = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(typeof record._objectKey === 'string' ? record._objectKey : '');
    if (safePrefix && safeObjectKey) {
        return `${safePrefix}/${safeObjectKey}`;
    }
    return safePrefix || safeObjectKey;
};
const getAfterReadHook = ({ adapter, collection, disablePayloadAccessControl, generateFileURL, isOriginal, size })=>async ({ data, value })=>{
        const representation = isOriginal ? data?.original : size ? data?.variants?.[size.name] : data;
        const filename = representation?.filename;
        const hasLegacyVariant = Boolean(size && !data?.original?.filename);
        const prefix = representation?.prefix ?? (hasLegacyVariant ? data?.prefix : undefined);
        // Direct-serve URLs encode the full location; the proxy resolves `_objectKey` server-side.
        const objectFolder = getObjectFolder({
            _objectKey: representation?._objectKey ?? (hasLegacyVariant ? data?._objectKey : undefined),
            prefix
        });
        let url = value;
        // An entry with no stored object is built when it is requested, so it keeps the Payload route.
        // The route still needs the folder, so a file with the same name in another folder is not served.
        const isStored = !(0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["isRequestTimeFile"])({
            entry: representation
        });
        if (filename) {
            if (isStored && generateFileURL) {
                url = await generateFileURL({
                    collection,
                    filename,
                    prefix: objectFolder,
                    size
                });
            } else if (isStored && disablePayloadAccessControl && adapter.generateURL) {
                url = await adapter.generateURL({
                    collection,
                    data,
                    filename,
                    prefix: objectFolder
                });
            } else if (url && prefix) {
                url = appendProxyPrefix({
                    prefix,
                    url
                });
            }
        }
        return url;
    };
const appendProxyPrefix = ({ prefix, url })=>{
    if (new URL(url, 'http://payload.local').searchParams.has('prefix')) {
        return url;
    }
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}prefix=${encodeURIComponent(prefix)}`;
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/beforeChange.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getBeforeChangeHook",
    ()=>getBeforeChangeHook
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/internal [external] (payload/internal, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload) <export sanitizeUploadPrefix as sanitizePrefix>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
// The object's folder: semantic prefix + `_objectKey` segment.
const getObjectFolder = (data, originalDoc)=>{
    const source = data ?? originalDoc ?? {};
    const safePrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(typeof source.prefix === 'string' ? source.prefix : '');
    const safeObjectKey = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(typeof source._objectKey === 'string' ? source._objectKey : '');
    if (safePrefix && safeObjectKey) {
        return `${safePrefix}/${safeObjectKey}`;
    }
    return safePrefix || safeObjectKey;
};
const getBeforeChangeHook = ({ adapter, collection, disablePayloadAccessControl, generateFileURL, isOriginal, size })=>async ({ data, originalDoc, value })=>{
        const newRepresentation = isOriginal ? data?.original : size ? data?.variants?.[size.name] : data;
        const originalRepresentation = isOriginal ? originalDoc?.original : size ? originalDoc?.variants?.[size.name] : originalDoc;
        const newFilename = newRepresentation?.filename;
        const originalFilename = originalRepresentation?.filename;
        const filename = newFilename || originalFilename;
        const representation = newRepresentation ?? originalRepresentation;
        const prefix = getObjectFolder(representation, data ?? originalDoc);
        let url = value;
        // An entry with no stored object is built when it is requested, so it keeps the Payload route.
        if ((0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["isRequestTimeFile"])({
            entry: representation
        })) {
            return url;
        }
        if (generateFileURL && filename) {
            url = await generateFileURL({
                collection,
                filename,
                prefix,
                size
            });
        } else if (disablePayloadAccessControl && filename && adapter.generateURL) {
            url = await adapter.generateURL({
                collection,
                data: data || originalDoc,
                filename,
                prefix
            });
        }
        return url;
    };
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/normalizeUploadPrefix.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getNormalizeUploadPrefixFieldHook",
    ()=>getNormalizeUploadPrefixFieldHook,
    "getNormalizeUploadPrefixHook",
    ()=>getNormalizeUploadPrefixHook
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
/**
 * A prefix the caller did not supply, or supplied unchanged, is left as stored so
 * pre-upgrade files keep resolving to their original object keys. Anything the caller
 * chooses is contained, because `prefix` is writable through the REST, GraphQL and
 * Local APIs and the read path trusts whatever is persisted.
 */ const isPrefixSupplied = ({ storedPrefix, value })=>typeof value === 'string' && value !== (typeof storedPrefix === 'string' ? storedPrefix : '');
const getNormalizeUploadPrefixHook = ({ collectionPrefix, useCompositePrefixes })=>({ data, originalDoc, req })=>{
        if (req.context?.skipCloudStorage) {
            return data;
        }
        if (!req.file && !isPrefixSupplied({
            storedPrefix: originalDoc?.prefix,
            value: data.prefix
        })) {
            return data;
        }
        data.prefix = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadPrefix"])({
            collectionPrefix,
            docPrefix: typeof data.prefix === 'string' ? data.prefix : '',
            useCompositePrefixes
        }).sanitizedDocPrefix;
        return data;
    };
const getNormalizeUploadPrefixFieldHook = ({ collectionPrefix, useCompositePrefixes })=>({ previousValue, req, value })=>{
        if (req.context?.skipCloudStorage) {
            return value;
        }
        if (!req.file && !isPrefixSupplied({
            storedPrefix: previousValue,
            value
        })) {
            return value;
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadPrefix"])({
            collectionPrefix,
            docPrefix: typeof value === 'string' ? value : '',
            useCompositePrefixes
        }).sanitizedDocPrefix;
    };
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/preserveFileData.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Preserves req.file in req.context and ensures nested calls don't overwrite the original file data.
 */ __turbopack_context__.s([
    "getPreserveFileDataHook",
    ()=>getPreserveFileDataHook
]);
const getPreserveFileDataHook = ()=>({ req })=>{
        if (req.file && !req.context?._payloadCloudStorage) {
            req.context = req.context || {};
            req.context._payloadCloudStorage = {
                file: req.file,
                uploadSizes: req.payloadUploadSizes
            };
        }
    };
}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/publicOriginalURL.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getPublicOriginalURLHook",
    ()=>getPublicOriginalURLHook
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildPrefixWithObjectKey.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const getPublicOriginalURLHook = ({ adapter, collection, generateFileURL })=>async ({ doc })=>{
        const upload = doc;
        const filename = upload.original?.filename;
        if (!filename) {
            return doc;
        }
        if (upload.original?.url && !upload.original.url.startsWith('/')) {
            return doc;
        }
        const prefix = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
            objectKey: upload.original?._objectKey,
            prefix: upload.original?.prefix
        });
        const url = generateFileURL ? await generateFileURL({
            collection,
            filename,
            prefix
        }) : await adapter.generateURL?.({
            collection,
            data: upload,
            filename,
            prefix
        });
        return url ? {
            ...doc,
            original: {
                ...upload.original,
                url
            }
        } : doc;
    };
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/plugin.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "cloudStoragePlugin",
    ()=>cloudStoragePlugin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$fields$2f$getFields$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/fields/getFields.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterChange.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterDelete$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/afterDelete.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/normalizeUploadPrefix.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$preserveFileData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/preserveFileData.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$publicOriginalURL$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/hooks/publicOriginalURL.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$createFileOperations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/createFileOperations.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$getStorageLocationSelect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/getStorageLocationSelect.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$fields$2f$getFields$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterDelete$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$publicOriginalURL$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$createFileOperations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$getStorageLocationSelect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$fields$2f$getFields$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterDelete$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$publicOriginalURL$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$createFileOperations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$getStorageLocationSelect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
const cloudStoragePlugin = (pluginOptions)=>(incomingConfig)=>{
        const { collections: allCollectionOptions, enabled, useCompositePrefixes } = pluginOptions;
        const config = {
            ...incomingConfig
        };
        // If disabled, only insert fields (e.g. prefix) without full plugin functionality,
        // so the collection schema stays consistent across environments.
        if (enabled === false) {
            return {
                ...config,
                collections: (config.collections || []).map((existingCollection)=>{
                    const options = allCollectionOptions[existingCollection.slug];
                    if (options) {
                        // If adapter is provided, use it to get fields
                        const adapter = options.adapter ? options.adapter({
                            collection: existingCollection,
                            prefix: options.prefix
                        }) : undefined;
                        const fields = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$fields$2f$getFields$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFields"])({
                            adapter,
                            collection: existingCollection,
                            disablePayloadAccessControl: options.disablePayloadAccessControl,
                            generateFileURL: options.generateFileURL,
                            prefix: options.prefix,
                            useCompositePrefixes
                        });
                        return {
                            ...existingCollection,
                            fields
                        };
                    }
                    return existingCollection;
                })
            };
        }
        const initFunctions = [];
        const endpointPaths = new Map();
        const collections = (config.collections || []).map((existingCollection)=>{
            const options = allCollectionOptions[existingCollection.slug];
            if (options?.adapter) {
                const adapter = options.adapter({
                    collection: existingCollection,
                    prefix: options.prefix
                });
                if (adapter.onInit) {
                    initFunctions.push(adapter.onInit);
                }
                let uploadInstructions;
                if (adapter.uploadInstructions) {
                    const { adminHandler, enabled, endpoint, ...instructions } = adapter.uploadInstructions;
                    let endpointPath = endpointPaths.get(options.adapter);
                    if (enabled && endpoint && !endpointPath) {
                        const endpointCount = config.endpoints?.filter(({ path })=>path?.startsWith(endpoint.path)).length || 0;
                        endpointPath = endpointCount ? `${endpoint.path}-${endpointCount}` : endpoint.path;
                        config.endpoints ??= [];
                        config.endpoints.push({
                            handler: endpoint.handler,
                            method: 'post',
                            path: endpointPath
                        });
                        endpointPaths.set(options.adapter, endpointPath);
                    }
                    if (enabled && adminHandler) {
                        config.admin ??= {};
                        config.admin.components ??= {};
                        config.admin.components.providers ??= [];
                        config.admin.components.providers.push({
                            clientProps: {
                                collectionSlug: existingCollection.slug,
                                endpointPath,
                                prefix: options.prefix,
                                props: adminHandler.props || {}
                            },
                            path: adminHandler.path
                        });
                    }
                    if (enabled) {
                        uploadInstructions = instructions;
                    } else if (adminHandler) {
                        /** Avoid importMap.js differences when client uploads vary between dev and production. */ config.admin ??= {};
                        config.admin.dependencies ??= {};
                        config.admin.dependencies[adminHandler.path] = {
                            type: 'component',
                            path: adminHandler.path
                        };
                    }
                }
                const fields = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$fields$2f$getFields$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFields"])({
                    adapter,
                    collection: existingCollection,
                    disablePayloadAccessControl: options.disablePayloadAccessControl,
                    generateFileURL: options.generateFileURL,
                    prefix: options.prefix,
                    useCompositePrefixes
                });
                const handlers = [
                    ...typeof existingCollection.upload === 'object' && Array.isArray(existingCollection.upload.handlers) ? existingCollection.upload.handlers : []
                ];
                if (!options.disablePayloadAccessControl) {
                    handlers.push(adapter.staticHandler);
                // Public files still need a server path when Payload reads them for a transform.
                } else {
                    handlers.push((req, args)=>{
                        if ('uploadReference' in args.params || args.params.operation === 'transform') {
                            return adapter.staticHandler(req, args);
                        }
                    });
                }
                const getSkipSafeFetchSetting = ()=>{
                    const isBooleanTrueSkipSafeFetch = typeof existingCollection.upload === 'object' && existingCollection.upload.skipSafeFetch === true;
                    const isAllowListSkipSafeFetch = typeof existingCollection.upload === 'object' && Array.isArray(existingCollection.upload.skipSafeFetch);
                    if (isBooleanTrueSkipSafeFetch) {
                        return true;
                    } else if (isAllowListSkipSafeFetch) {
                        const existingSkipSafeFetch = typeof existingCollection.upload === 'object' && Array.isArray(existingCollection.upload.skipSafeFetch) ? existingCollection.upload.skipSafeFetch : [];
                        const hasExactLocalhostMatch = existingSkipSafeFetch.some((entry)=>{
                            const entryKeys = Object.keys(entry);
                            return entryKeys.length === 1 && entry.hostname === 'localhost';
                        });
                        const localhostEntry = ("TURBOPACK compile-time value", "development") !== 'production' && !hasExactLocalhostMatch ? [
                            {
                                hostname: 'localhost'
                            }
                        ] : [];
                        return [
                            ...existingSkipSafeFetch,
                            ...localhostEntry
                        ];
                    }
                    if ("TURBOPACK compile-time truthy", 1) {
                        return [
                            {
                                hostname: 'localhost'
                            }
                        ];
                    }
                    //TURBOPACK unreachable
                    ;
                };
                return {
                    ...existingCollection,
                    fields,
                    hooks: {
                        ...existingCollection.hooks || {},
                        afterChange: [
                            ...existingCollection.hooks?.afterChange || [],
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterChange$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAfterChangeHook"])({
                                adapter,
                                collection: existingCollection,
                                collectionPrefix: options.prefix,
                                disablePayloadAccessControl: options.disablePayloadAccessControl,
                                hasCustomFileURL: Boolean(options.generateFileURL),
                                useCompositePrefixes
                            })
                        ],
                        afterDelete: [
                            ...existingCollection.hooks?.afterDelete || [],
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$afterDelete$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAfterDeleteHook"])({
                                adapter,
                                collection: existingCollection,
                                collectionPrefix: options.prefix,
                                useCompositePrefixes
                            })
                        ],
                        afterRead: [
                            ...existingCollection.hooks?.afterRead || [],
                            ...options.disablePayloadAccessControl && (options.generateFileURL || adapter.generateURL) ? [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$publicOriginalURL$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPublicOriginalURLHook"])({
                                    adapter,
                                    collection: existingCollection,
                                    generateFileURL: options.generateFileURL
                                })
                            ] : []
                        ],
                        beforeChange: [
                            ...existingCollection.hooks?.beforeChange || [],
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$normalizeUploadPrefix$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNormalizeUploadPrefixHook"])({
                                collectionPrefix: options.prefix,
                                useCompositePrefixes
                            }),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$hooks$2f$preserveFileData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPreserveFileDataHook"])()
                        ]
                    },
                    select: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$getStorageLocationSelect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStorageLocationSelect"])({
                        select: existingCollection.select
                    }),
                    upload: {
                        ...typeof existingCollection.upload === 'object' ? existingCollection.upload : {},
                        adapter: adapter.name,
                        fileOperations: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$createFileOperations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createFileOperations"])({
                            adapter,
                            collection: existingCollection,
                            collectionPrefix: options.prefix,
                            disablePayloadAccessControl: options.disablePayloadAccessControl,
                            generateFileURL: options.generateFileURL,
                            useCompositePrefixes
                        }),
                        ...uploadInstructions && {
                            uploadInstructions
                        },
                        disableLocalStorage: typeof options.disableLocalStorage === 'boolean' ? options.disableLocalStorage : true,
                        handlers,
                        skipSafeFetch: getSkipSafeFetchSetting()
                    }
                };
            }
            return existingCollection;
        });
        return {
            ...config,
            collections,
            onInit: async (payload)=>{
                // Await each init so a provisioning failure fails Payload startup
                // instead of becoming an unhandled rejection.
                await Promise.all(initFunctions.map((fn)=>fn()));
                if (config.onInit) {
                    await config.onInit(payload);
                }
            }
        };
    };
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildPrefixWithObjectKey.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "buildPrefixWithObjectKey",
    ()=>buildPrefixWithObjectKey
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload) <export sanitizeUploadPrefix as sanitizePrefix>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
const buildPrefixWithObjectKey = ({ objectKey, prefix })=>{
    const safePrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(prefix ?? '');
    const safeObjectKey = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(objectKey ?? '');
    if (safePrefix && safeObjectKey) {
        return `${safePrefix}/${safeObjectKey}`;
    }
    return safePrefix || safeObjectKey;
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "buildStoragePathData",
    ()=>buildStoragePathData,
    "buildUploadPrefix",
    ()=>buildUploadPrefix,
    "buildUploadStoragePathData",
    ()=>buildUploadStoragePathData,
    "isStoragePathWithinCollectionPrefix",
    ()=>isStoragePathWithinCollectionPrefix
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload) <export sanitizeUploadPrefix as sanitizePrefix>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
function isStoragePathWithinCollectionPrefix({ collectionPrefix, docPrefix }) {
    const safeCollectionPrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(collectionPrefix || '');
    return !safeCollectionPrefix || docPrefix === safeCollectionPrefix || docPrefix.startsWith(`${safeCollectionPrefix}/`);
}
function buildUploadPrefix({ collectionPrefix, docPrefix, useCompositePrefixes = false }) {
    const safeCollectionPrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(collectionPrefix || '');
    const safeDocPrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(docPrefix || '');
    const uploadPrefix = safeDocPrefix && !isStoragePathWithinCollectionPrefix({
        collectionPrefix: safeCollectionPrefix,
        docPrefix: safeDocPrefix
    }) ? __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].posix.join(safeCollectionPrefix, safeDocPrefix) : safeDocPrefix || safeCollectionPrefix;
    return {
        sanitizedCollectionPrefix: safeCollectionPrefix,
        sanitizedDocPrefix: !useCompositePrefixes && safeDocPrefix ? uploadPrefix : safeDocPrefix,
        uploadPrefix
    };
}
function buildUploadStoragePathData({ collectionPrefix, docPrefix, filename, useCompositePrefixes = false }) {
    const { sanitizedCollectionPrefix, sanitizedDocPrefix, uploadPrefix } = buildUploadPrefix({
        collectionPrefix,
        docPrefix,
        useCompositePrefixes
    });
    const safeFilename = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["sanitizeFilename"])(filename);
    const storageFilePath = useCompositePrefixes ? __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].posix.join(sanitizedCollectionPrefix, sanitizedDocPrefix, safeFilename) : __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].posix.join(uploadPrefix, safeFilename);
    return {
        sanitizedCollectionPrefix,
        sanitizedDocPrefix,
        sanitizedFilename: safeFilename,
        storageFilePath
    };
}
function buildStoragePathData({ collectionPrefix, docPrefix, filename, useCompositePrefixes = false }) {
    const sanitizedCollectionPrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(collectionPrefix || '');
    const sanitizedDocPrefix = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(docPrefix || '');
    const sanitizedFilename = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["sanitizeFilename"])(filename);
    const storageFilePath = useCompositePrefixes ? __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].posix.join(sanitizedCollectionPrefix, sanitizedDocPrefix, sanitizedFilename) : __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].posix.join(sanitizedDocPrefix || sanitizedCollectionPrefix, sanitizedFilename);
    return {
        sanitizedCollectionPrefix,
        sanitizedDocPrefix,
        sanitizedFilename,
        storageFilePath
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/createFileOperations.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "createFileOperations",
    ()=>createFileOperations
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs/promises [external] (node:fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$util__$5b$external$5d$__$28$node$3a$util$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:util [external] (node:util, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload [external] (payload, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildPrefixWithObjectKey.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
const createFileOperations = ({ adapter, collection, collectionPrefix, disablePayloadAccessControl, generateFileURL, useCompositePrefixes })=>{
    if (typeof adapter.deleteFile !== 'function') {
        throw new Error(`Storage adapter "${adapter.name}" must implement deleteFile for collection "${collection.slug}".`);
    }
    return {
        copy: async ({ from, req, to, trackStagedObject })=>{
            await adapter.copyFile({
                collection: req.payload.collections[collection.slug].config,
                from,
                req,
                to
            });
            trackStagedObject({
                key: to,
                remove: async ()=>{
                    await adapter.deleteFile({
                        collection,
                        req,
                        storageFilePath: to
                    });
                }
            });
        },
        delete: async ({ key, req })=>{
            await adapter.deleteFile({
                collection,
                req,
                storageFilePath: key
            });
        },
        hasLegacyFile: async ({ doc, req })=>{
            if (typeof doc.filename !== 'string' || typeof doc.url !== 'string') {
                return false;
            }
            const docPrefix = typeof doc.prefix === 'string' ? doc.prefix : undefined;
            const objectFolder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
                objectKey: typeof doc._objectKey === 'string' ? doc._objectKey : undefined,
                prefix: docPrefix
            });
            const expectedURL = async ({ filename, size })=>{
                if (generateFileURL) {
                    return generateFileURL({
                        collection,
                        filename,
                        prefix: objectFolder,
                        size
                    });
                }
                if (disablePayloadAccessControl && adapter.generateURL) {
                    return adapter.generateURL({
                        collection,
                        data: doc,
                        filename,
                        prefix: objectFolder
                    });
                }
                return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["generatePayloadFileURL"])({
                    collectionSlug: collection.slug,
                    config: req.payload.config,
                    filename,
                    relative: true
                });
            };
            if (!isSameFileLocation({
                actual: doc.url,
                expected: await expectedURL({
                    filename: doc.filename
                })
            })) {
                return false;
            }
            if (doc.variants && typeof doc.variants === 'object' && !Array.isArray(doc.variants)) {
                for (const [sizeKey, size] of Object.entries(doc.variants)){
                    if (size && typeof size === 'object' && 'filename' in size && typeof size.filename === 'string') {
                        const imageSize = req.payload.collections[collection.slug]?.config.upload.variants?.find(({ name })=>name === sizeKey);
                        if (!('url' in size) || typeof size.url !== 'string' || !isSameFileLocation({
                            actual: size.url,
                            expected: await expectedURL({
                                filename: size.filename,
                                size: imageSize
                            })
                        })) {
                            return false;
                        }
                    }
                }
            }
            return true;
        },
        resolveStorageKey: ({ _objectKey, filename, prefix })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildStoragePathData"])({
                collectionPrefix,
                docPrefix: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
                    objectKey: _objectKey,
                    prefix
                }),
                filename,
                useCompositePrefixes
            }).storageFilePath,
        ...adapter.moveFile && {
            move: async ({ from, req, to, trackStagedObject })=>{
                await adapter.moveFile({
                    collection: req.payload.collections[collection.slug].config,
                    from,
                    req,
                    to
                });
                trackStagedObject({
                    key: to,
                    remove: ()=>adapter.moveFile({
                            collection: req.payload.collections[collection.slug].config,
                            from: to,
                            req,
                            to: from
                        })
                });
            }
        },
        stage: async ({ data, files, req, trackStagedObject })=>{
            const uploadedKeys = new Set();
            const metadata = {};
            const verifiedOriginal = req.context?._payloadVerifiedProviderOriginal;
            for (const file of files){
                const filename = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].basename(file.path);
                const destinations = getStageDestinations({
                    data,
                    file,
                    filename
                });
                // Provider-direct uploads already placed the source object at its verified location.
                // A bounded content probe can still appear in files, but it is not a representation
                // Payload should upload again.
                if (!destinations.length && verifiedOriginal) {
                    continue;
                }
                if (!destinations.length) {
                    throw new Error(`No stored representation describes ${filename}`);
                }
                const prefixLocation = destinations.find((destination)=>typeof destination.prefix === 'string');
                const objectKeyLocation = destinations.find((destination)=>typeof destination._objectKey === 'string');
                const prefix = typeof prefixLocation?.prefix === 'string' ? prefixLocation.prefix : undefined;
                const objectKey = typeof objectKeyLocation?._objectKey === 'string' ? objectKeyLocation._objectKey : undefined;
                const prefixData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadPrefix"])({
                    collectionPrefix,
                    docPrefix: typeof prefix === 'string' ? prefix : undefined,
                    useCompositePrefixes
                });
                const uploadPrefix = useCompositePrefixes ? prefixData.sanitizedDocPrefix : prefixData.uploadPrefix;
                for (const destination of destinations){
                    destination.prefix = uploadPrefix;
                    destination._objectKey = objectKey;
                }
                const docPrefix = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
                    objectKey,
                    prefix: uploadPrefix
                });
                const dataForUpload = {
                    ...data,
                    prefix: docPrefix
                };
                const storageFilePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadStoragePathData"])({
                    collectionPrefix,
                    docPrefix,
                    filename,
                    useCompositePrefixes
                }).storageFilePath;
                if (uploadedKeys.has(storageFilePath)) {
                    throw new Error(`Duplicate managed cloud file: ${storageFilePath}`);
                }
                uploadedKeys.add(storageFilePath);
                const buffer = 'buffer' in file ? file.buffer : adapter.supportsTempFiles ? Buffer.alloc(0) : await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].readFile(file.sourcePath);
                const uploadFile = {
                    buffer,
                    filename,
                    filesize: 'buffer' in file ? file.buffer.length : (await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs$2f$promises__$5b$external$5d$__$28$node$3a$fs$2f$promises$2c$__cjs$29$__["default"].stat(file.sourcePath)).size,
                    mimeType: getMimeType({
                        data,
                        destination: destinations[0],
                        filename
                    }),
                    ...'sourcePath' in file ? {
                        tempFilePath: file.sourcePath
                    } : {}
                };
                // A new object folder is allocated for every server upload, so an interrupted
                // provider write can be removed without touching an earlier revision.
                trackStagedObject({
                    key: storageFilePath,
                    remove: async ()=>{
                        await adapter.deleteFile({
                            collection,
                            req,
                            storageFilePath
                        });
                    }
                });
                const dataBeforeUpload = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload__$5b$external$5d$__$28$payload$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["deepCopyObjectSimple"])(dataForUpload);
                const result = await adapter.handleUpload({
                    collection,
                    data: dataForUpload,
                    file: uploadFile,
                    req,
                    storageFilePath
                });
                if (result && typeof result === 'object') {
                    // Adapters may return the entire input document, including fields made stale by this upload.
                    for (const [key, value] of Object.entries(result)){
                        if (!(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$util__$5b$external$5d$__$28$node$3a$util$2c$__cjs$29$__["isDeepStrictEqual"])(value, dataBeforeUpload[key])) {
                            metadata[key] = value;
                        }
                    }
                }
            }
            delete metadata.prefix;
            delete metadata._objectKey;
            return {
                metadata
            };
        }
    };
};
/**
 * The document fields a staged file is stored for. The file's role names its field, because the
 * main file and the original can share a filename in different folders. Fields with the same
 * filename and `_objectKey` describe the same object, so they share its location.
 */ const getStageDestinations = ({ data, file, filename })=>{
    const representations = [
        data
    ];
    if (data.original && typeof data.original === 'object') {
        representations.push(data.original);
    }
    if (data.variants && typeof data.variants === 'object') {
        representations.push(...Object.values(data.variants).filter((value)=>Boolean(value) && typeof value === 'object'));
    }
    const namedDestinations = representations.filter((value)=>value.filename === filename);
    const roleDestination = file.role ? getRoleRepresentation({
        data,
        role: file.role
    }) : undefined;
    if (roleDestination?.filename !== filename) {
        return namedDestinations;
    }
    return [
        roleDestination,
        ...namedDestinations.filter((value)=>value !== roleDestination && value._objectKey === roleDestination._objectKey)
    ];
};
const getRoleRepresentation = ({ data, role })=>{
    let representation = data;
    if (role.type === 'original') {
        representation = data.original;
    } else if (role.type === 'size') {
        representation = data.variants?.[role.sizeKey];
    }
    return representation && typeof representation === 'object' ? representation : undefined;
};
const getMimeType = ({ data, destination, filename })=>{
    if (typeof destination.mimeType === 'string') {
        return destination.mimeType;
    }
    if (data.original && typeof data.original === 'object') {
        const original = data.original;
        if (original.filename === filename && original.mimeType) {
            return original.mimeType;
        }
    }
    if (data.variants && typeof data.variants === 'object') {
        for (const size of Object.values(data.variants)){
            const candidate = size;
            if (candidate?.filename === filename && candidate.mimeType) {
                return candidate.mimeType;
            }
        }
    }
    return typeof data.mimeType === 'string' ? data.mimeType : 'application/octet-stream';
};
/** Signed and time-limited URLs change their query on every generation, so only the location is compared. */ const isSameFileLocation = ({ actual, expected })=>typeof expected === 'string' && getFileLocation({
        url: actual
    }) === getFileLocation({
        url: expected
    });
const getFileLocation = ({ url })=>{
    const parsed = new URL(url, 'http://payload.local');
    return url.startsWith('/') ? parsed.pathname : `${parsed.origin}${parsed.pathname}`;
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/getFilePrefix.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getFilePrefix",
    ()=>getFilePrefix
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/internal [external] (payload/internal, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildPrefixWithObjectKey.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload) <export sanitizeUploadPrefix as sanitizePrefix>");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function getFilePrefix({ collection, collectionPrefix, doc, filename, isOriginal, prefixQueryParam, req, uploadReference, useCompositePrefixes = false }) {
    // The serve path already loaded and authorized this document — trust it over any
    // client-supplied upload reference or query prefix.
    if (doc) {
        return getRepresentationPrefix({
            doc,
            filename,
            isOriginal
        });
    }
    // Upload instructions call handlers without a document yet. Re-contain the claimed
    // prefix — it hasn't been verified against a signed receipt by every adapter.
    if (uploadReference && typeof uploadReference === 'object' && 'prefix' in uploadReference && typeof uploadReference.prefix === 'string') {
        const referenceObjectKey = '_objectKey' in uploadReference ? uploadReference._objectKey : undefined;
        const containedPrefix = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadStoragePathData"])({
            collectionPrefix,
            docPrefix: uploadReference.prefix,
            filename,
            useCompositePrefixes
        }).sanitizedDocPrefix;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
            objectKey: referenceObjectKey,
            prefix: containedPrefix
        });
    }
    // Reads without a query prefix or read-access constraints skip the endpoint's document lookup.
    const variants = collection?.upload?.variants || [];
    const filenameClause = {
        or: [
            {
                filename: {
                    equals: filename
                }
            },
            {
                'original.filename': {
                    equals: filename
                }
            },
            ...variants.map((imageSize)=>({
                    [`variants.${imageSize.name}.filename`]: {
                        equals: filename
                    }
                }))
        ]
    };
    // Only filter by prefix when the collection persists a `prefix` field (querying a missing field throws).
    const hasPrefixField = collection.fields?.some((field)=>'name' in field && field.name === 'prefix');
    const where = typeof prefixQueryParam === 'string' && hasPrefixField ? {
        and: [
            filenameClause,
            {
                prefix: {
                    equals: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__$3c$export__sanitizeUploadPrefix__as__sanitizePrefix$3e$__["sanitizePrefix"])(prefixQueryParam)
                }
            }
        ]
    } : filenameClause;
    const files = await req.payload.find({
        collection: collection.slug,
        depth: 0,
        draft: true,
        limit: 1,
        overrideAccess: false,
        pagination: false,
        req,
        select: {
            _objectKey: true,
            filename: true,
            original: true,
            prefix: true,
            variants: true
        },
        showHiddenFields: true,
        where
    });
    const found = files?.docs?.[0];
    return found ? getRepresentationPrefix({
        doc: found,
        filename,
        isOriginal
    }) : '';
}
/** The main file wins a shared filename unless the original is asked for. */ const getRepresentationPrefix = ({ doc, filename, isOriginal })=>{
    const representation = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["isOriginalFileRequest"])({
        doc,
        filename,
        isOriginal
    }) ? doc.original : Object.values(doc.variants ?? {}).find((variant)=>variant?.filename === filename) ?? doc;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildPrefixWithObjectKey$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildPrefixWithObjectKey"])({
        objectKey: representation._objectKey ?? (!doc.original?.filename ? doc._objectKey : undefined),
        prefix: representation.prefix ?? (!doc.original?.filename ? doc.prefix : undefined)
    });
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/getIncomingFiles.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getIncomingFiles",
    ()=>getIncomingFiles
]);
function getIncomingFiles({ data, req }) {
    // Fall back to context if req.file was cleared
    const ctx = req.context?._payloadCloudStorage;
    const file = req.file ?? ctx?.file;
    const payloadUploadSizes = req.payloadUploadSizes ?? ctx?.uploadSizes;
    let files = [];
    if (file && data.filename && data.mimeType) {
        const mainFile = {
            buffer: file.data,
            filename: data.filename,
            filesize: file.size,
            mimeType: data.mimeType,
            tempFilePath: file.tempFilePath,
            uploadReference: file.uploadReference
        };
        files = [
            mainFile
        ];
        if (data?.variants) {
            Object.entries(data.variants).forEach(([key, resizedFileData])=>{
                if (payloadUploadSizes?.[key] && resizedFileData.mimeType) {
                    files = files.concat([
                        {
                            buffer: payloadUploadSizes[key],
                            filename: `${resizedFileData.filename}`,
                            filesize: payloadUploadSizes[key].length,
                            mimeType: resizedFileData.mimeType
                        }
                    ]);
                }
            });
        }
    }
    return files;
}
}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/getStorageLocationSelect.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "getStorageLocationSelect",
    ()=>getStorageLocationSelect
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
// `_stored` tells a URL hook that an entry has no object, so its URL keeps the Payload route.
const locationFieldNames = [
    'filename',
    'prefix',
    '_objectKey',
    '_stored'
];
const getStorageLocationSelect = ({ select: existingSelect })=>(args)=>{
        const select = existingSelect?.(args) ?? args.select;
        if (!select || (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["getSelectMode"])(select) === 'exclude') {
            return select;
        }
        return withLocationFields({
            select
        });
    };
const withLocationFields = ({ select })=>{
    const result = addLocationFields({
        representation: {
            ...select
        }
    });
    if (isSelectRecord(result.original)) {
        const original = addLocationFields({
            representation: {
                ...result.original
            }
        });
        result.original = original;
        // The original URL compares the original's location with the main file's location.
        if (original.url === true) {
            result.filename = true;
            result._objectKey = true;
            result._stored = true;
        }
    }
    if (isSelectRecord(result.variants)) {
        result.variants = Object.fromEntries(Object.entries(result.variants).map(([name, variant])=>[
                name,
                isSelectRecord(variant) ? addLocationFields({
                    representation: {
                        ...variant
                    }
                }) : variant
            ]));
    }
    return result;
};
const addLocationFields = ({ representation })=>{
    if (representation.url === true) {
        for (const fieldName of locationFieldNames){
            representation[fieldName] = true;
        }
    }
    return representation;
};
const isSelectRecord = (value)=>typeof value === 'object' && value !== null && !Array.isArray(value);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/resolveSignedURLKey.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "resolveSignedURLKey",
    ()=>resolveSignedURLKey
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/internal [external] (payload/internal, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__ = __turbopack_context__.i("[externals]/payload/shared [external] (payload/shared, esm_import, [project]/node_modules/.pnpm/payload@4.0.0-beta.11_graphql@16.15.0_typescript@6.0.3/node_modules/payload)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@payloadcms+plugin-cloud-st_d2f671c0c06a4be3183c24498706cca7/node_modules/@payloadcms/plugin-cloud-storage/dist/utilities/buildStoragePathData.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function resolveSignedURLKey({ adapterData, collectionPrefix = '', collectionSlug, docPrefix, filename, req, useCompositePrefixes = false }) {
    const sanitizedFilename = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["getSafeFileName"])({
        collectionSlug,
        desiredFilename: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$shared__$5b$external$5d$__$28$payload$2f$shared$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["getSanitizedUploadFilename"])(filename),
        req
    });
    const rawBaseDocPrefix = useCompositePrefixes ? docPrefix : docPrefix || collectionPrefix;
    const { sanitizedDocPrefix } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadPrefix"])({
        collectionPrefix,
        docPrefix: rawBaseDocPrefix,
        useCompositePrefixes
    });
    const _objectKey = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])();
    // Per-upload segment lives in the key; it is persisted in `_objectKey`, keeping `prefix` semantic.
    const keyedDocPrefix = sanitizedDocPrefix ? `${sanitizedDocPrefix}/${_objectKey}` : _objectKey;
    const { storageFilePath } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$payloadcms$2b$plugin$2d$cloud$2d$st_d2f671c0c06a4be3183c24498706cca7$2f$node_modules$2f40$payloadcms$2f$plugin$2d$cloud$2d$storage$2f$dist$2f$utilities$2f$buildStoragePathData$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildUploadStoragePathData"])({
        collectionPrefix,
        docPrefix: keyedDocPrefix,
        filename: sanitizedFilename,
        useCompositePrefixes
    });
    const uploadReference = {
        _objectKey,
        prefix: sanitizedDocPrefix,
        signedReceipt: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$payload$2f$internal__$5b$external$5d$__$28$payload$2f$internal$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$payload$40$4$2e$0$2e$0$2d$beta$2e$11_graphql$40$16$2e$15$2e$0_typescript$40$6$2e$0$2e$3$2f$node_modules$2f$payload$29$__["createClientUploadReceipt"])({
            _objectKey,
            ...adapterData !== undefined && {
                adapterData
            },
            collectionSlug,
            filename: sanitizedFilename,
            filePrefix: sanitizedDocPrefix,
            req,
            storageFilePath
        })
    };
    return {
        sanitizedDocPrefix,
        sanitizedFilename,
        storageFilePath,
        uploadReference
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=0uze_%40payloadcms_plugin-cloud-storage_dist_0px9uwx8h7myd._.js.map