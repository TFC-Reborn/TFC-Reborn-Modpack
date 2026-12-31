(() => {
    const ForgeRegistries = Java.loadClass("net.minecraftforge.registries.ForgeRegistries");
    const ItemStack = Java.loadClass("net.minecraft.world.item.ItemStack");
    const TFCChestBlockEntity = Java.loadClass("net.dries007.tfc.common.blockentities.TFCChestBlockEntity");

    ServerEvents.tags("item", (event) => {
        ForgeRegistries.ITEMS.getValues()
            .stream()
            .filter((item) => !TFCChestBlockEntity.isValid(new ItemStack(item)))
            .forEach((item) => {
                event.add("immersiveengineering:forbidden_in_crates", ForgeRegistries.ITEMS.getKey(item).toString());
            });
    });
})();
