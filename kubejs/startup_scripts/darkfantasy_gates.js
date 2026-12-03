// Stage 4: Forge runtime gates for banned WoM drops and reserved GM spell schools (holy / nature).

const ForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries');

const BANNED_WOM_DROPS = new Set([
  'wom:ender_blaster',
  'wom:solar',
  'wom:solar_brasero',
  'wom:solar_obscuridad',
  'wom:eternal_fire_arcane',
  'wom:orbit',
  'wom:nova',
  'wom:napoleon',
  'wom:gesetz',
  'wom:gesetz_handle',
  'wom:gesetz_aura',
  'wom:herrscher',
  'wom:herrscher_aura',
  'wom:overly_large_cylinder',
  'wom:golden_monocle',
  'wom:golden_chrono',
  'wom:golden_mokassin',
  'wom:golden_kit',
  'wom:diamond_crown',
  'wom:diamond_armbracelet',
  'wom:diamond_legtopseal',
  'wom:diamond_legbottomseal',
  'wom:emerald_earrings',
  'wom:emerald_chakra',
  'wom:emerald_tasset',
  'wom:emerald_anklebracelet',
  'wom:wooden_staff',
  'wom:stone_staff',
  'wom:golden_staff',
  'wom:iron_staff',
  'wom:diamond_staff',
  'wom:netherite_staff'
]);

const RESERVED_SCHOOLS = new Set([
  'irons_spellbooks:holy',
  'irons_spellbooks:nature'
]);

function isPrivilegedGm(player) {
  return player == null || player.isCreative() || player.hasPermissions(2);
}

ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingDropsEvent', event => {
  const drops = event.getDrops();
  if (drops == null) return;
  const it = drops.iterator();
  while (it.hasNext()) {
    const dropEntity = it.next();
    if (dropEntity == null) continue;
    const stack = dropEntity.getItem();
    if (stack == null || stack.isEmpty()) continue;
    const key = ForgeRegistries.ITEMS.getKey(stack.getItem());
    if (key != null && BANNED_WOM_DROPS.has(key.toString())) {
      it.remove();
    }
  }
});

ForgeEvents.onEvent('io.redspace.ironsspellbooks.api.events.SpellPreCastEvent', event => {
  const player = event.getEntity();
  if (isPrivilegedGm(player)) return;
  const school = event.getSchoolType();
  if (school != null && RESERVED_SCHOOLS.has(school.getId().toString())) {
    event.setCanceled(true);
    const lvl = typeof player.getLevel === 'function' ? player.getLevel() : player.level;
    const isClient = lvl != null && (typeof lvl.isClientSide === 'function' ? lvl.isClientSide() : lvl.isClientSide);
    if (!isClient && typeof player.tell === 'function') {
      player.tell('§4Эта школа магии запечатана — её сила доступна лишь Хранителям и Мастеру.');
    }
  }
});

ForgeEvents.onEvent('io.redspace.ironsspellbooks.api.events.InscribeSpellEvent', event => {
  const player = event.getEntity();
  if (isPrivilegedGm(player)) return;
  const data = event.getSpellData();
  if (data == null || data.getSpell() == null) return;
  const school = data.getSpell().getSchoolType();
  if (school != null && RESERVED_SCHOOLS.has(school.getId().toString())) {
    event.setCanceled(true);
    const lvl = typeof player.getLevel === 'function' ? player.getLevel() : player.level;
    const isClient = lvl != null && (typeof lvl.isClientSide === 'function' ? lvl.isClientSide() : lvl.isClientSide);
    if (!isClient && typeof player.tell === 'function') {
      player.tell('§4Вписывание заклинаний Света и Природы запрещено смертным.');
    }
  }
});
