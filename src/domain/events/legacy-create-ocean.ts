/**
 * @deprecated This is a OOP middleware, used to keep Backward Compatibility with legacy implementation by
 * serialize the ocean mesh from OOP scope then instantiate in ECS scope,
 * should be remove after the implementation had migrated to ECS.
 */
export interface LegacyCreateOcean {
    eventKind: 'legacy-create-ocean',
    eventPaylod: any;
}
