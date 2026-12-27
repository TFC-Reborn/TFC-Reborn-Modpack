ServerEvents.recipes((event) => {
    // Husk Head
    event.remove({ id: "necromancy:sewing/husk_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:sand"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:husk_head"
        }
    });

    // Husk Torso
    event.remove({ id: "necromancy:sewing/husk_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:sand"
            }
        },
        result: {
            item: "necromancy:husk_torso"
        }
    });

    // Husk Legs
    event.remove({ id: "necromancy:sewing/husk_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:sand"
            }
        },
        result: {
            item: "necromancy:husk_legs"
        }
    });

    // Husk Arm
    event.remove({ id: "necromancy:sewing/husk_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:sand"
            }
        },
        result: {
            item: "necromancy:husk_arm"
        }
    });

    // Polar Bear Head
    event.remove({ id: "necromancy:sewing/polar_bear_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/salmon"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:polar_bear_head"
        }
    });

    // Polar Bear Torso
    event.remove({ id: "necromancy:sewing/polar_bear_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/salmon"
            }
        },
        result: {
            item: "necromancy:polar_bear_torso"
        }
    });

    // Polar Bear Legs
    event.remove({ id: "necromancy:sewing/polar_bear_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/salmon"
            }
        },
        result: {
            item: "necromancy:polar_bear_legs"
        }
    });

    // Polar Bear Arm
    event.remove({ id: "necromancy:sewing/polar_bear_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/salmon"
            }
        },
        result: {
            item: "necromancy:polar_bear_arm"
        }
    });

    // Witch Head
    event.remove({ id: "necromancy:sewing/witch_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:dusts/glowstone"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:witch_head"
        }
    });

    // Witch Torso
    event.remove({ id: "necromancy:sewing/witch_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:dusts/glowstone"
            }
        },
        result: {
            item: "necromancy:witch_torso"
        }
    });

    // Witch Legs
    event.remove({ id: "necromancy:sewing/witch_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:dusts/glowstone"
            }
        },
        result: {
            item: "necromancy:witch_legs"
        }
    });

    // Witch Arm
    event.remove({ id: "necromancy:sewing/witch_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:dusts/glowstone"
            }
        },
        result: {
            item: "necromancy:witch_arm"
        }
    });

    // Wolf Head
    event.remove({ id: "necromancy:sewing/wolf_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/wolf"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:wolf_head"
        }
    });

    // Wolf Torso
    event.remove({ id: "necromancy:sewing/wolf_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/wolf"
            }
        },
        result: {
            item: "necromancy:wolf_torso"
        }
    });

    // Wolf Legs
    event.remove({ id: "necromancy:sewing/wolf_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/wolf"
            }
        },
        result: {
            item: "necromancy:wolf_legs"
        }
    });

    // Wolf Arm
    event.remove({ id: "necromancy:sewing/wolf_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/wolf"
            }
        },
        result: {
            item: "necromancy:wolf_arm"
        }
    });

    // Iron Golem Head
    event.remove({ id: "necromancy:sewing/iron_golem_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:ingots/wrought_iron"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:iron_golem_head"
        }
    });

    // Iron Golem Torso
    event.remove({ id: "necromancy:sewing/iron_golem_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:ingots/wrought_iron"
            }
        },
        result: {
            item: "necromancy:iron_golem_torso"
        }
    });

    // Iron Golem Legs
    event.remove({ id: "necromancy:sewing/iron_golem_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:ingots/wrought_iron"
            }
        },
        result: {
            item: "necromancy:iron_golem_legs"
        }
    });

    // Iron Golem Arm
    event.remove({ id: "necromancy:sewing/iron_golem_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:ingots/wrought_iron"
            }
        },
        result: {
            item: "necromancy:iron_golem_arm"
        }
    });

    // Drowned Head
    event.remove({ id: "necromancy:sewing/drowned_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "tfc:plants/kelp"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:drowned_head"
        }
    });

    // Drowned Torso
    event.remove({ id: "necromancy:sewing/drowned_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "tfc:plants/kelp"
            }
        },
        result: {
            item: "necromancy:drowned_torso"
        }
    });

    // Drowned Legs
    event.remove({ id: "necromancy:sewing/drowned_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "tfc:plants/kelp"
            }
        },
        result: {
            item: "necromancy:drowned_legs"
        }
    });

    // Drowned Arm
    event.remove({ id: "necromancy:sewing/drowned_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "tfc:plants/kelp"
            }
        },
        result: {
            item: "necromancy:drowned_arm"
        }
    });

    // Ocelot Head
    event.remove({ id: "necromancy:sewing/ocelot_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/cod"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:ocelot_head"
        }
    });

    // Ocelot Torso
    event.remove({ id: "necromancy:sewing/ocelot_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/cod"
            }
        },
        result: {
            item: "necromancy:ocelot_torso"
        }
    });

    // Ocelot Legs
    event.remove({ id: "necromancy:sewing/ocelot_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/cod"
            }
        },
        result: {
            item: "necromancy:ocelot_legs"
        }
    });

    // Ocelot Arm
    event.remove({ id: "necromancy:sewing/ocelot_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/cod"
            }
        },
        result: {
            item: "necromancy:ocelot_arm"
        }
    });

    // Chicken Head
    event.remove({ id: "necromancy:sewing/chicken_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/chicken"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:chicken_head"
        }
    });

    // Chicken Torso
    event.remove({ id: "necromancy:sewing/chicken_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/chicken"
            }
        },
        result: {
            item: "necromancy:chicken_torso"
        }
    });

    // Chicken Legs
    event.remove({ id: "necromancy:sewing/chicken_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/chicken"
            }
        },
        result: {
            item: "necromancy:chicken_legs"
        }
    });

    // Chicken Arm
    event.remove({ id: "necromancy:sewing/chicken_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/chicken"
            }
        },
        result: {
            item: "necromancy:chicken_arm"
        }
    });

    // Panda Head
    event.remove({ id: "necromancy:sewing/panda_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/sugarcane"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:panda_head"
        }
    });

    // Panda Torso
    event.remove({ id: "necromancy:sewing/panda_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/sugarcane"
            }
        },
        result: {
            item: "necromancy:panda_torso"
        }
    });

    // Panda Legs
    event.remove({ id: "necromancy:sewing/panda_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/sugarcane"
            }
        },
        result: {
            item: "necromancy:panda_legs"
        }
    });

    // Panda Arm
    event.remove({ id: "necromancy:sewing/panda_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/sugarcane"
            }
        },
        result: {
            item: "necromancy:panda_arm"
        }
    });

    // Vindicator Head
    event.remove({ id: "necromancy:sewing/vindicator_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:gems/emerald"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:vindicator_head"
        }
    });

    // Vindicator Torso
    event.remove({ id: "necromancy:sewing/vindicator_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:gems/emerald"
            }
        },
        result: {
            item: "necromancy:vindicator_torso"
        }
    });

    // Vindicator Legs
    event.remove({ id: "necromancy:sewing/vindicator_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:gems/emerald"
            }
        },
        result: {
            item: "necromancy:vindicator_legs"
        }
    });

    // Vindicator Arm
    event.remove({ id: "necromancy:sewing/vindicator_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:gems/emerald"
            }
        },
        result: {
            item: "necromancy:vindicator_arm"
        }
    });

    // Wandering Trader Head
    event.remove({ id: "necromancy:sewing/wandering_trader_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:sea_pickle"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:wandering_trader_head"
        }
    });

    // Wandering Trader Torso
    event.remove({ id: "necromancy:sewing/wandering_trader_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:sea_pickle"
            }
        },
        result: {
            item: "necromancy:wandering_trader_torso"
        }
    });

    // Wandering Trader Legs
    event.remove({ id: "necromancy:sewing/wandering_trader_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:sea_pickle"
            }
        },
        result: {
            item: "necromancy:wandering_trader_legs"
        }
    });

    // Wandering Trader Arm
    event.remove({ id: "necromancy:sewing/wandering_trader_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:sea_pickle"
            }
        },
        result: {
            item: "necromancy:wandering_trader_arm"
        }
    });

    // Pigzombie Head
    event.remove({ id: "necromancy:sewing/pig_zombie_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:nuggets/gold"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:pigzombie_head"
        }
    });

    // Pigzombie Torso
    event.remove({ id: "necromancy:sewing/pig_zombie_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:nuggets/gold"
            }
        },
        result: {
            item: "necromancy:pigzombie_torso"
        }
    });

    // Pigzombie Legs
    event.remove({ id: "necromancy:sewing/pig_zombie_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:nuggets/gold"
            }
        },
        result: {
            item: "necromancy:pigzombie_legs"
        }
    });

    // Pigzombie Arm
    event.remove({ id: "necromancy:sewing/pig_zombie_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:nuggets/gold"
            }
        },
        result: {
            item: "necromancy:pigzombie_arm"
        }
    });

    // Mooshroom Head
    event.remove({ id: "necromancy:sewing/mooshroom_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:plant/artists_conk"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:mooshroom_head"
        }
    });

    // Mooshroom Torso
    event.remove({ id: "necromancy:sewing/mooshroom_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:plant/artists_conk"
            }
        },
        result: {
            item: "necromancy:mooshroom_torso"
        }
    });

    // Mooshroom Legs
    event.remove({ id: "necromancy:sewing/mooshroom_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:plant/artists_conk"
            }
        },
        result: {
            item: "necromancy:mooshroom_legs"
        }
    });

    // Mooshroom Arm
    event.remove({ id: "necromancy:sewing/mooshroom_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:plant/artists_conk"
            }
        },
        result: {
            item: "necromancy:mooshroom_arm"
        }
    });

    // Pig Head
    event.remove({ id: "necromancy:sewing/pig_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/pork"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:pig_head"
        }
    });

    // Pig Torso
    event.remove({ id: "necromancy:sewing/pig_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/pork"
            }
        },
        result: {
            item: "necromancy:pig_torso"
        }
    });

    // Pig Legs
    event.remove({ id: "necromancy:sewing/pig_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/pork"
            }
        },
        result: {
            item: "necromancy:pig_legs"
        }
    });

    // Pig Arm
    event.remove({ id: "necromancy:sewing/pig_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/pork"
            }
        },
        result: {
            item: "necromancy:pig_arm"
        }
    });

    // Piglin Brute Head
    event.remove({ id: "necromancy:sewing/piglin_brute_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:double_ingots/gold"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:piglin_brute_head"
        }
    });

    // Piglin Brute Torso
    event.remove({ id: "necromancy:sewing/piglin_brute_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:double_ingots/gold"
            }
        },
        result: {
            item: "necromancy:piglin_brute_torso"
        }
    });

    // Piglin Brute Legs
    event.remove({ id: "necromancy:sewing/piglin_brute_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:double_ingots/gold"
            }
        },
        result: {
            item: "necromancy:piglin_brute_legs"
        }
    });

    // Piglin Brute Arm
    event.remove({ id: "necromancy:sewing/piglin_brute_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:double_ingots/gold"
            }
        },
        result: {
            item: "necromancy:piglin_brute_arm"
        }
    });

    // Cow Head
    event.remove({ id: "necromancy:sewing/cow_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/beef"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:cow_head"
        }
    });

    // Cow Torso
    event.remove({ id: "necromancy:sewing/cow_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/beef"
            }
        },
        result: {
            item: "necromancy:cow_torso"
        }
    });

    // Cow Legs
    event.remove({ id: "necromancy:sewing/cow_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/beef"
            }
        },
        result: {
            item: "necromancy:cow_legs"
        }
    });

    // Cow Arm
    event.remove({ id: "necromancy:sewing/cow_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/beef"
            }
        },
        result: {
            item: "necromancy:cow_arm"
        }
    });

    // Mule Head
    event.remove({ id: "necromancy:sewing/mule_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/carrot"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:mule_head"
        }
    });

    // Mule Torso
    event.remove({ id: "necromancy:sewing/mule_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/carrot"
            }
        },
        result: {
            item: "necromancy:mule_torso"
        }
    });

    // Mule Legs
    event.remove({ id: "necromancy:sewing/mule_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/carrot"
            }
        },
        result: {
            item: "necromancy:mule_legs"
        }
    });

    // Mule Arm
    event.remove({ id: "necromancy:sewing/mule_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/carrot"
            }
        },
        result: {
            item: "necromancy:mule_arm"
        }
    });

    // Goat Head
    event.remove({ id: "necromancy:sewing/goat_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                item: "tfc:food/chevon"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:goat_head"
        }
    });

    // Goat Torso
    event.remove({ id: "necromancy:sewing/goat_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                item: "tfc:food/chevon"
            }
        },
        result: {
            item: "necromancy:goat_torso"
        }
    });

    // Goat Legs
    event.remove({ id: "necromancy:sewing/goat_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/chevon"
            }
        },
        result: {
            item: "necromancy:goat_legs"
        }
    });

    // Goat Arm
    event.remove({ id: "necromancy:sewing/goat_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                item: "tfc:food/chevon"
            }
        },
        result: {
            item: "necromancy:goat_arm"
        }
    });

    // Piglin Head
    event.remove({ id: "necromancy:sewing/piglin_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:ingots/gold"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:piglin_head"
        }
    });

    // Piglin Torso
    event.remove({ id: "necromancy:sewing/piglin_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:ingots/gold"
            }
        },
        result: {
            item: "necromancy:piglin_torso"
        }
    });

    // Piglin Legs
    event.remove({ id: "necromancy:sewing/piglin_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:ingots/gold"
            }
        },
        result: {
            item: "necromancy:piglin_legs"
        }
    });

    // Piglin Arm
    event.remove({ id: "necromancy:sewing/piglin_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:ingots/gold"
            }
        },
        result: {
            item: "necromancy:piglin_arm"
        }
    });

    // Wither Skeleton Head
    event.remove({ id: "necromancy:sewing/wither_skeleton_head" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "SBFS", "SEES"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            B: {
                item: "necromancy:brains"
            },
            F: {
                tag: "forge:gems/coal"
            },
            E: {
                item: "minecraft:spider_eye"
            }
        },
        result: {
            item: "necromancy:wither_skeleton_head"
        }
    });

    // Wither Skeleton Torso
    event.remove({ id: "necromancy:sewing/wither_skeleton_torso" });
    event.custom({
        type: "necromancy:sewing",
        pattern: [" SS ", "RHLR", "SFFS", "RSSR"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            H: {
                item: "necromancy:heart"
            },
            L: {
                item: "necromancy:lungs"
            },
            F: {
                tag: "forge:gems/coal"
            }
        },
        result: {
            item: "necromancy:wither_skeleton_torso"
        }
    });

    // Wither Skeleton Legs
    event.remove({ id: "necromancy:sewing/wither_skeleton_legs" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SRRS", "SMMS", "SFFS", "SRRS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:gems/coal"
            }
        },
        result: {
            item: "necromancy:wither_skeleton_legs"
        }
    });

    // Wither Skeleton Arm
    event.remove({ id: "necromancy:sewing/wither_skeleton_arm" });
    event.custom({
        type: "necromancy:sewing",
        pattern: ["SSSS", "RMFR", "SSSS"],
        key: {
            S: {
                item: "necromancy:skin"
            },
            R: {
                tag: "forge:bones"
            },
            M: {
                item: "necromancy:muscle"
            },
            F: {
                tag: "forge:gems/coal"
            }
        },
        result: {
            item: "necromancy:wither_skeleton_arm"
        }
    });
});
