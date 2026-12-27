StartupEvents.recipeSchemaRegistry((event) => {
    const namespace = event.namespace("immersiveengineering");
    const squeezer = namespace.get("squeezer");

    for (const key of squeezer.schema.keys) {
        if (key.name === "fluid" || key.name === "result") {
            key.defaultOptional();
        }
    }
});
