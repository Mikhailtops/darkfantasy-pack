ServerEvents.recipes(event => {
  event.shapeless('darkfantasyrpg:ashen_whetstone', [
    'darkfantasyrpg:obol_pouch',
    'minecraft:flint',
    'minecraft:blaze_powder'
  ]).id('darkfantasyrpg:ashen_whetstone_paid');

  event.shapeless('10x darkfantasyrpg:obol_coin', [
    'darkfantasyrpg:obol_pouch'
  ]).id('darkfantasyrpg:unpack_obol_pouch');

  event.remove({ id: 'simpleschematics:printer' });
  event.remove({ output: 'simpleschematics:printer' });
});
