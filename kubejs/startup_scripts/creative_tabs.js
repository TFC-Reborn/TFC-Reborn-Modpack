StartupEvents.modifyCreativeTab("kubejs:tab", (event) => {
    // This surely will make the
    // kubejs tab more "REBORE"
    event.icon = "tfcreborn:hv_capacitor_bank";
    event.displayName = Text.of("TFC Reborn Core");

    // Items that need adding
    // to creative tab
    event.add("tfcreborn:ceramic/unfired_ceramic_insulator");
    event.add("tfcreborn:ceramic/ceramic_insulator");
    event.add("tfcreborn:glass_insulator");
    event.add("tfcreborn:mold_brick");
    event.add("tfcreborn:mold_pipe_frame");
});
