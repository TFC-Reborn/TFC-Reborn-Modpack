ServerEvents.recipes((event) => {
    // Recipe Removal
    event.remove({ id: "necromancy:bucket_of_blood" });

    // Bone Needle
    event.remove({ id: "necromancy:bone_needle" });
    event.custom({
        type: "tfc:knapping",
        knapping_type: "bsa:bone",
        outside_slot_required: false,
        pattern: ["XX   ", "XX   ", "  X  ", "   X ", "    X"],
        ingredient: {
            tag: "bsa:bone_knapping"
        },
        result: {
            item: "necromancy:bone_needle"
        }
    });

    // Brain on a Stick
    event.remove({ id: "necromancy:brain_on_a_stick" });
    event.shaped(Item.of("necromancy:brain_on_a_stick"), ["F ", " B"], {
        F: "#forge:fishing_rods",
        B: "necromancy:brains"
    });

    // Blood Scythe
    event.remove({ id: "necromancy:scythe" });
    event.custom({
        type: "minecraft:crafting_shapeless",
        result: {
            item: "necromancy:scythe"
        },
        ingredients: [
            {
                tag: "tfc:scythes"
            },
            {
                type: "tfc:fluid_item",
                fluid_ingredient: {
                    ingredient: "necromancy:blood",
                    amount: 100
                }
            }
        ]
    });

    // Bone Scythe
    event.remove({ id: "necromancy:bone_scythe" });
    event.shaped(Item.of("necromancy:bone_scythe"), [" D ", "BSB", " D "], {
        D: "#forge:gems/diamond",
        B: "#forge:bones",
        S: "necromancy:scythe"
    });

    // Necronomicon
    event.remove({ id: "necromancy:necronomicon" });
    event.custom({
        type: "minecraft:crafting_shaped",
        pattern: ["LBL", "IWF", "LNL"],
        key: {
            L: {
                tag: "forge:leather"
            },
            B: {
                type: "tfc:fluid_item",
                fluid_ingredient: {
                    ingredient: "necromancy:blood",
                    amount: 100
                }
            },
            I: {
                item: "minecraft:ink_sac"
            },
            W: {
                item: "minecraft:book"
            },
            F: {
                tag: "forge:feathers"
            },
            N: {
                item: "minecraft:nether_wart"
            }
        },
        result: {
            item: "necromancy:necronomicon"
        }
    });

    // Sewing Machine
    event.remove({ id: "necromancy:sewing_machine" });
    event.shaped(Item.of("necromancy:sewing_machine"), ["IPR", "ISN", "IPL"], {
        I: "#forge:ingots/wrought_iron",
        P: "#forge:plates/wrought_iron",
        R: "#forge:rods/wrought_iron",
        S: "#forge:string",
        N: "necromancy:bone_needle",
        L: "#forge:sheets/wrought_iron"
    });

    // Blood
    global.simpleSqueezerRecipe(event, "necromancy:brains", null, "necromancy:blood", null, 50);
    global.simpleSqueezerRecipe(event, "necromancy:heart", null, "necromancy:blood", null, 25);
    global.simpleSqueezerRecipe(event, "necromancy:muscle", null, "necromancy:blood", null, 25);
    global.simpleSqueezerRecipe(event, "necromancy:lungs", null, "necromancy:blood", null, 100);

    // Jar of blood
    event.remove({ id: "necromancy:jars_of_blood" });
    event.custom({
        type: "tfc:barrel_instant",
        input_item: {
            ingredient: {
                tag: "tfc:empty_jar_with_lid"
            }
        },
        input_fluid: {
            ingredient: {
                fluid: "necromancy:blood"
            },
            amount: 100
        },
        output_item: {
            item: "necromancy:jar_of_blood"
        }
    });
});
