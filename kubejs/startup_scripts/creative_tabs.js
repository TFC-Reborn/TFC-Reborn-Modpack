StartupEvents.modifyCreativeTab("kubejs:tab", (event) => {
    // This surely will make the
    // kubejs tab more "REBORE"
    event.icon = "tfcreborn:hv_capacitor_bank";
    event.displayName = Text.of("TFC Reborn Core");

    // Items that need adding
    // to creative tab
    event.add("tfcreborn:steam_ore_miner");
    event.add("tfcreborn:electric_ore_miner");
    event.add("tfcreborn:advanced_electric_ore_miner");
    event.add("tfcreborn:elite_electric_ore_miner");
});
