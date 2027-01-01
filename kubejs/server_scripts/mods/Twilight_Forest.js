ServerEvents.recipes((event) => {
    // Recipe Removal
    event.remove({ id: "twilightforest:berry_torch" });
    event.remove({ id: "twilightforest:material/blasted_ironwood_ingot" });
    event.remove({ id: "twilightforest:material/smelted_ironwood_ingot" });
    event.remove({ id: "twilightforest:material/smelted_knightmetal_ingot" });
    event.remove({ id: "twilightforest:material/blasted_knightmetal_ingot" });

    // Block of Ironwood
    event.remove({ id: "twilightforest:compressed_blocks/ironwood_block" });
    event.custom({
        type: "immersiveengineering:metal_press",
        energy: 14400,
        input: {
            base_ingredient: {
                tag: "forge:ingots/ironwood"
            },
            count: 9
        },
        mold: "tfc_ie_addon:mold_block",
        result: {
            item: "twilightforest:ironwood_block"
        }
    });

    // Block of Steeleaf
    event.remove({ id: "twilightforest:compressed_blocks/steeleaf_block" });
    event.custom({
        type: "immersiveengineering:metal_press",
        energy: 14400,
        input: {
            base_ingredient: {
                tag: "forge:ingots/steeleaf"
            },
            count: 9
        },
        mold: "tfc_ie_addon:mold_block",
        result: {
            item: "twilightforest:steeleaf_block"
        }
    });

    // Block of Fiery
    event.remove({ id: "twilightforest:compressed_blocks/fiery_block" });
    event.custom({
        type: "immersiveengineering:metal_press",
        energy: 14400,
        input: {
            base_ingredient: {
                tag: "forge:ingots/fiery"
            },
            count: 9
        },
        mold: "tfc_ie_addon:mold_block",
        result: {
            item: "twilightforest:fiery_block"
        }
    });

    // Block of Knightmetal
    event.remove({ id: "twilightforest:compressed_blocks/knightmetal_block" });
    event.custom({
        type: "immersiveengineering:metal_press",
        energy: 14400,
        input: {
            base_ingredient: {
                tag: "forge:ingots/knightmetal"
            },
            count: 9
        },
        mold: "tfc_ie_addon:mold_block",
        result: {
            item: "twilightforest:knightmetal_block"
        }
    });

    // Firefly Jar
    event.replaceInput({ id: "twilightforest:firefly_jar" }, "minecraft:glass_bottle", "#tfc:empty_jar_with_lid");

    // Cicada Jar
    event.replaceInput({ id: "twilightforest:cicada_jar" }, "minecraft:glass_bottle", "#tfc:empty_jar_with_lid");

    // Firefly Particle Spawner
    event.replaceInput({ id: "twilightforest:firefly_particle_spawner" }, "minecraft:poppy", "tfc:plant/poppy");

    // Raw Ironwood
    event.remove({ id: "twilightforest:material/raw_ironwood" });
    event.shapeless(Item.of("twilightforest:raw_ironwood"), [
        "twilightforest:liveroot",
        "#forge:ingots/wrought_iron",
        "#forge:nuggets/gold"
    ]);
});
