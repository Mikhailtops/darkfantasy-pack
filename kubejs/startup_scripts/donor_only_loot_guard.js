// Stage 9: Runtime chest loot scrub for Donor-Only mods (Goety, T.O Magic 'n Extras, Alex's Caves).
// Removes any donor mod items or traveloptics spell scrolls injected by chest loot randomizers
// (e.g. Iron's Spells generic scroll pool) when a non-GM player opens a container.

const DonorRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries');
const DonorItemStack = Java.loadClass('net.minecraft.world.item.ItemStack');

const DONOR_MODIDS = new Set([
  'goety',
  'traveloptics',
  'alexscaves'
]);

ForgeEvents.onEvent('net.minecraftforge.event.entity.player.PlayerContainerEvent$Open', event => {
  const player = event.getEntity();
  if (player == null || player.isCreative() || player.hasPermissions(2)) {
    return;
  }
  const lvl = typeof player.getLevel === 'function' ? player.getLevel() : player.level;
  if (lvl == null || (typeof lvl.isClientSide === 'function' ? lvl.isClientSide() : lvl.isClientSide)) {
    return;
  }
  const container = event.getContainer();
  if (container == null || container.slots == null) {
    return;
  }
  const playerInv = player.getInventory();
  const slots = container.slots;
  for (let i = 0; i < slots.size(); i++) {
    const slot = slots.get(i);
    if (slot == null || slot.container === playerInv) {
      continue;
    }
    const stack = slot.getItem();
    if (stack == null || stack.isEmpty()) {
      continue;
    }
    const key = DonorRegistries.ITEMS.getKey(stack.getItem());
    if (key != null && DONOR_MODIDS.has(key.getNamespace())) {
      slot.set(DonorItemStack.EMPTY);
      continue;
    }
    if (key != null && key.toString() === 'irons_spellbooks:scroll' && stack.hasTag()) {
      const tag = stack.getTag();
      if (tag != null && tag.contains('ISB_Spells')) {
        const list = tag.getCompound('ISB_Spells').getList('data', 10);
        let strip = false;
        for (let j = 0; j < list.size(); j++) {
          const spellId = list.getCompound(j).getString('id');
          if (spellId != null && spellId.startsWith('traveloptics:')) {
            strip = true;
            break;
          }
        }
        if (strip) {
          slot.set(DonorItemStack.EMPTY);
        }
      }
    }
  }
});
