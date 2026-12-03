// Stage 4: Balance cleanup for Weapons of Miracles and Iron's Spells 'n Spellbooks.

const BANNED_WOM_ITEMS = [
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
];

const RESERVED_ISS_ITEMS = [
  'irons_spellbooks:holy_rune',
  'irons_spellbooks:nature_rune',
  'irons_spellbooks:holy_upgrade_orb',
  'irons_spellbooks:nature_upgrade_orb',
  'irons_spellbooks:affinity_ring_holy',
  'irons_spellbooks:affinity_ring_nature'
];

const RESERVED_SPELL_IDS = new Set([
  // Holy school
  'irons_spellbooks:angel_wings',
  'irons_spellbooks:blessing_of_life',
  'irons_spellbooks:cleanse',
  'irons_spellbooks:cloud_of_regeneration',
  'irons_spellbooks:divine_smite',
  'irons_spellbooks:fortify',
  'irons_spellbooks:greater_heal',
  'irons_spellbooks:guiding_bolt',
  'irons_spellbooks:haste',
  'irons_spellbooks:heal',
  'irons_spellbooks:healing_circle',
  'irons_spellbooks:sunbeam',
  'irons_spellbooks:wisp',
  // Nature school
  'irons_spellbooks:acid_orb',
  'irons_spellbooks:blight',
  'irons_spellbooks:earthquake',
  'irons_spellbooks:firefly_swarm',
  'irons_spellbooks:gluttony',
  'irons_spellbooks:oakskin',
  'irons_spellbooks:poison_arrow',
  'irons_spellbooks:poison_breath',
  'irons_spellbooks:poison_splash',
  'irons_spellbooks:root',
  'irons_spellbooks:spider_aspect',
  'irons_spellbooks:stomp',
  'irons_spellbooks:touch_dig'
]);

ServerEvents.recipes(event => {
  for (const id of BANNED_WOM_ITEMS) {
    event.remove({ output: id });
  }
  for (const id of RESERVED_ISS_ITEMS) {
    event.remove({ output: id });
  }
});

ItemEvents.rightClicked('irons_spellbooks:scroll', event => {
  const player = event.player;
  if (player == null || player.isCreative() || player.hasPermissions(2)) {
    return;
  }
  const nbt = event.item.nbt;
  if (nbt == null || !nbt.contains('ISB_Spells')) {
    return;
  }
  const container = nbt.getCompound('ISB_Spells');
  if (!container.contains('data')) {
    return;
  }
  const list = container.getList('data', 10);
  for (let i = 0; i < list.size(); i++) {
    const entry = list.getCompound(i);
    const spellId = entry.getString('id');
    if (RESERVED_SPELL_IDS.has(spellId)) {
      event.player.tell('§4Свитки Света и Природы запечатаны — их может применять только ГМ-маг.');
      event.cancel();
      return;
    }
  }
});
