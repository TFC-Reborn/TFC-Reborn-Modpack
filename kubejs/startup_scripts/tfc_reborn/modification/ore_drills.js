ItemEvents.modification((event) => {
    // Bronze Ore Drill
    event.modify("tfcreborn:metal/ore_drill/bronze", (item) => {
        item.maxStackSize = 1;
        item.maxDamage = 1300;
    });

    // Wrought Iron Ore Drill
    event.modify("tfcreborn:metal/ore_drill/wrought_iron", (item) => {
        item.maxStackSize = 1;
        item.maxDamage = 2200;
    });

    // Steel Ore Drill
    event.modify("tfcreborn:metal/ore_drill/steel", (item) => {
        item.maxStackSize = 1;
        item.maxDamage = 3300;
    });

    // Black Steel Ore Drill
    event.modify("tfcreborn:metal/ore_drill/black_steel", (item) => {
        item.maxStackSize = 1;
        item.maxDamage = 4200;
    });
});
