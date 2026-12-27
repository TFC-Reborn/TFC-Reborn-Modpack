/**
 * KubeJS Recipe Schema Inspection
 *
 * Retrieves and inspects the registered recipe schema for a specified mod
 * and recipe type.
 *
 * Each schema contains keys defining the expected JSON fields, their
 * component types, and whether they are required or optional.
 *
 * Keys are displayed in the following format:
 *   fieldName[?]:componentType
 *
 * A question mark (?) indicates an optional field.
 * Fields without a question mark are required.
 *
 * This is useful for diagnosing recipe validation errors caused by
 * discrepancies between KubeJS schemas and a mod's recipe serializer.
 *
 * Replace the namespace and recipe type to inspect other recipes.
 *
 * This script only logs schema information and makes no modifications.
 */
StartupEvents.recipeSchemaRegistry((event) => {
    const namespace = event.namespace("immersiveengineering");
    const squeezer = namespace.get("squeezer");

    for (const key of squeezer.schema.keys) {
        console.info("Squeezer key: " + key.toString());
    }
});
