// Stage 9: Strict Donor-Only mode for Goety, T.O Magic 'n Extras (traveloptics), and Alex's Caves.
// Removes all crafting/ritual recipes from these donor mods so they act strictly as a library of
// 3D spell effects, summons, rituals, and GM entities for darkfantasyrpg.

ServerEvents.recipes(event => {
  event.remove({ mod: 'goety' });
  event.remove({ mod: 'traveloptics' });
  event.remove({ mod: 'alexscaves' });
});
