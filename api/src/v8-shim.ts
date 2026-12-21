const originalGetBuiltinModule = process.getBuiltinModule?.bind(process);

if (originalGetBuiltinModule) {
    (process as any).getBuiltinModule = (id: string) => {
        if (id === "v8") {
            return {
                startupSnapshot: {
                isBuildingSnapshot: () => false,
                },
            };
        }
        return originalGetBuiltinModule(id);
    };
}