// Apply the optional keybind preset once per Minecraft profile.
const DfKeys = Java.loadClass('net.minecraft.client.KeyMapping')
const DfInput = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
const DfModifier = Java.loadClass('net.minecraftforge.client.settings.KeyModifier')
const DfPaths = Java.loadClass('dev.latvian.mods.kubejs.KubeJSPaths')

const dfControls = [
  ['key.saveToolbarActivator', 'keypad.9:SHIFT'],
  ['key.loadToolbarActivator', 'keypad.9:CONTROL'],
  ['key.sophisticatedbackpacks.open_backpack', 'grave.accent'],
  ['key.sophisticatedbackpacks.inventory_interaction', 'apostrophe'],
  ['supplementaries.keybind.quiver', 'backslash'],
  ['key.cataclysm.helmet_ability', 'minus'],
  ['key.cataclysm.boots_ability', 'equal'],
  ['key.simplytooltips.cycle_tab', 'semicolon'],
  ['key.special_ability', 'f4'],
  ['key.shouldersurfing.adjust_camera_left', 'home'],
  ['key.shouldersurfing.adjust_camera_right', 'end'],
  ['key.shouldersurfing.free_look', 'right.shift'],
  ['key.irons_spellbooks.spellbook_cast', 'c'],
  ['keys.vampirism.suck', 'period'],
  ['keys.vampirism.select_skills', 'keypad.multiply'],
  ['keys.vampirism.vision', 'keypad.6'],
  ['keys.vampirism.select_ammo', 'insert'],
  ['key.recruits.command_screen_key', 'keypad.1'],
  ['key.recruits.team_screen_key', 'keypad.2'],
  ['key.recruits.map_screen_key', 'keypad.3'],
  ['key.ranksandtitles.open_screen', 'keypad.divide'],
  ['key.netschematic.open_browser', 'keypad.0'],
  ['key.simpleschematics.menu', 'keypad.decimal'],
  ['key.simpleschematics.tool', 'keypad.enter'],
  ['key.simpleschematics.step_up', 'keypad.add'],
  ['key.simpleschematics.step_down', 'keypad.subtract'],
  ['key.eternal_starlight.switch_crest', 'delete'],
  ['key.structure_gel.open_building_tool_gui', 'scroll.lock'],
  ['key.darkfantasyrpg.open_quests', 'keypad.4'],
  ['keys.vampirism.action', 'keypad.5'],
  ['key.epicfight.mover_skill', 'keypad.7'],
  ['key.epicfight.dodge', 'keypad.8'],
  ['key.epicfight.skill_gui', 'm']
]

let dfControlsChecked = false

function applyDfControls() {
  if (dfControlsChecked || !Client.options) return
  dfControlsChecked = true

  const receipt = DfPaths.CONFIG['resolve(java.lang.String)']('darkfantasy-controls-preset.json')
  const saved = JsonIO.read(receipt)
  if (saved && saved.containsKey('applied')) return

  const options = Client.options
  let count = 0
  for (var mapping of options.keyMappings) {
    var name = '' + mapping.getName()
    var entry = dfControls.find(binding => name.length === binding[0].length && name.indexOf(binding[0]) === 0)
    var requested = entry == null ? null : entry[1]
    if (requested == null || !mapping.isDefault()) continue
    var parts = requested.split(':')
    mapping.setKeyModifierAndCode(
      DfModifier.valueOf(parts[1] || 'NONE'),
      DfInput.getKey('key.keyboard.' + parts[0])
    )
    count++
  }
  if (count > 0) {
    DfKeys.resetMapping()
    options.save()
  }
  JsonIO.write(receipt, JsonIO.of({ applied: true }).getAsJsonObject())
  console.info('Dark Fantasy controls preset applied to ' + count + ' default bindings.')
}

ClientEvents.loggedIn(applyDfControls)
