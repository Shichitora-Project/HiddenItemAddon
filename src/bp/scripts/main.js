import { world, system, CustomCommandParamType, CustomCommandStatus, CommandPermissionLevel, Player, ItemTypes, ItemStack, BlockTypes, EntityComponentTypes, EnchantmentType, EquipmentSlot, BlockPermutation, BlockVolume } from "@minecraft/server";

world.beforeEvents.playerInteractWithBlock.subscribe(data => {
  const item = data.itemStack;
  const player = data.player;
  const block = data.block;
  if (!item) return;
  if (item.typeId !== "minceraft:debug_stick") return;
  data.cancel = true;
  if (!data.isFirstEvent) return;
  system.run(() => {
    if (!block.isValid) {
      player.sendMessage(`§cブロックが遠いようです...`);
      return;
    }
    const blockItem = block.getItemStack(1, true);
    player.getComponent("minecraft:inventory").container.addItem(blockItem);
  })
})

system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {

  customCommandRegistry.registerEnum("sctr:nbtitem", ["arrow_crossbow", "base_shield", "bloom_sculk", "bee_home", "bee_house", "big_map", "black_armor", "bug_battle_items", "bug_bow", "data_hanging_sign", "bug_item_item", "bug_potion", "bug_purpur_block", "bug_quartz_block", "bug_shelf_mushroom", "bug_trim_armor", "chiseled_bookshelf", "color_ill_banner", "color_shield", "crash_blocks", "crash_lectern", "data_axolot_bucket", "data_banner", "data_brewing_stand", "data_cauldron", "data_charge_crossbow", "data_dragon_skull", "data_edu_block", "data_end_gateway", "data_flower_pot", "data_frame", "data_furnace", "data_jukebox", "data_lectern", "data_mob_spawner", "data_note_block", "data_piglin_skull", "data_piston", "data_pot", "data_sign", "data_trap_door", "data_trial_spawner", "effect_beacon", "error_item_s_box", "facing_anvil", "fireworks_crossbow", "hanging_mangrove", "hidden_map", "horse_armor", "invisible_armor_b", "invisible_armor_c", "invisible_bed", "invisible_compound", "invisible_edu_item", "invisible_photo", "item_pot", "java_enchant_book", "lit_copper_block", "lit_crafting", "lit_creaking_hurt", "lit_obserber", "loot_chest", "block_minecart", "name_bucket", "no_enchanted_book", "no_name_inv_b", "no_use_painting", "open_barrel", "over_enchant_item", "over_name_item", "over_stack_item", "pause_golem_statue", "pillar_axis_wood", "portfolio", "push_button", "size_pufferfish_bucket", "size_salmon_bucket", "stack_chalkboard", "stack_ill_banner", "top_double_slab", "upper_door", "upper_slab", "white_armor", "wolf_armor", "written_book", "unbreakable_items", "bomb_wither", "custom_enderman", "falling_block_bucket", "kb_golem_bucket", "reverse_boat_bucket", "big_magma_cube", "big_slime", "data_structure_block", "over_durability_item", "data_sulfur_cube_bucket", "bug_ice_crystal", "bug_icicle", "press_music_disc", "data_bell", "bug_shield"]);

  customCommandRegistry.registerEnum("sctr:hiddenitem", ["client_request_placeholder_block", "end_gateway", "end_portal", "glowing_obsidian", "info_update", "info_update2", "invisible_bedrock", "nether_reactor_core", "portal", "reserved6", "stone_cutter", "unknown", "lit_furnace", "lit_blast_furnace", "lit_smoker", "camera", "slate", "poster", "board", "chalkboard"]);

  customCommandRegistry.registerEnum("sctr:hiddenmob", ["agent", "alwayswam_strider", "beam_crystal", "bedrock_beam_crystal", "bedrock_crystal", "block_ghast", "blue_axolotl", "bomb_tnt", "bomb_water_tnt", "bug_creaking", "bug_happy_ghast", "charged_creeper", "chicken_jockey", "fast_husk", "fast_zombie", "fast_zombie_villager", "kb_golem", "noai_ravager", "no_hunt_cave_spider", "no_hunt_spider", "over_world_piglin", "over_world_piglin_brute", "reverse_boat", "tame_wolf", "url_npc", "falling_block", "painting_earth", "painting_window", "painting_fire", "painting_water", "up_vertical_boat", "up_vertical_chest_boat", "down_vertical_boat", "down_vertical_chest_boat", "cold_chicken", "cold_pig", "cold_cow", "cold_frog", "hot_chicken", "hot_pig", "hot_cow", "hot_frog", "normal_frog", "snow_fox", "camera", "coral_zombie_nautilus", "portal_minecart", "big_magma_cube", "big_slime", "brown_mushroom_cow", "no_pumpkin_snow_golem", "furnace_minecart", "spawner_minecart", "immovable_sulfur_cube", "big_rabbit", "ride_baby_pig", "ride_baby_camel", "ride_baby_horse", "ride_baby_donkey", "ride_baby_mule", "baby_trader_llama", "overworld_hoglin", "ground_dolphin", "ground_axolotl", "hitbox_slime", "hitbox_magma_cube", "bug_zombie_horse", "unkilled_villager", "not_hostile_frostbite", "mushroomless_bogged"]);

  customCommandRegistry.registerEnum("sctr:hiddenstructure", ["nether_spire"]);

  customCommandRegistry.registerEnum("sctr:hiddenblock", ["summon_sculk_shrieker", "bloom_sculk_catalyst", "active_sculk_sensor_1", "active_sculk_sensor_2", "active_calibrated_sculk_sensor_1", "active_calibrated_sculk_sensor_2", "ominous_trial_spawner", "active_ominous_trial_spawner", "reward_ominous_trial_spawner", "active_trial_spawner", "reward_trial_spawner", "open_barrel", "power_lightning_rod"]);

  customCommandRegistry.registerEnum("sctr:actions", ["set", "clear"]);
  
  customCommandRegistry.registerEnum("sctr:shot_entity", ["minecraft:arrow", "minecraft:dragon_fireball", "minecraft:egg", "minecraft:ender_pearl", "minecraft:eye_of_ender_signal", "minecraft:fireball", "minecraft:fireworks_rocket", "minecraft:fishing_hook", "minecraft:ice_bomb", "minecraft:lingering_potion", "minecraft:llama_spit", "minecraft:shulker_bullet", "minecraft:small_fireball", "minecraft:snowball", "minecraft:splash_potion", "minecraft:thrown_trident", "minecraft:wither_skull_dangerouswither_skull_dangerous", "minecraft:wither_skull", "minecraft:xp_bottle", "minecraft:leash_knot", "minecraft:breeze_wind_charge_projectile", "minecraft:wind_charge_projectile", "minecraft:ice_ball"]);

  let overworld;

  const registerGetNBTItem = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "NBTアイテムを入手します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
          {
            type: CustomCommandParamType.PlayerSelector,
            name: "sctr:selector"
          },
          {
            type: CustomCommandParamType.Enum,
            name: "sctr:nbtitem"
          }
        ]
      },
      (origin, selector, action) => {
        if (!origin.sourceEntity) return { status: CustomCommandStatus.Failure };
        system.run(() => {
          for (const player of selector) {
              player.runCommand(`execute as @s at @s run structure load ${action} ~~1~`);
              switch (action) {
                case "arrow_crossbow":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a矢が装填されたクロスボウセットを入手しました。"}]}`);
                  break;
                case "base_shield":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ模様入り旗盾セットを入手しました。"}]}`);
                  break;
                case "bloom_sculk":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aビームスカルクを入手しました。"}]}`);
                  break;
                case "bee_home":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な蜂の巣セットを入手しました。"}]}`);
                  break;
                case "bee_house":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な養蜂箱セットを入手しました。"}]}`);
                  break;
                case "big_map":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a拡大された地図セットを入手しました。"}]}`);
                  break;
                case "black_armor":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a真っ黒皮装備セットを入手しました。"}]}`);
                  break;
                case "bug_battle_items":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ装備/道具セットを入手しました。"}]}`);
                  break;
                case "bug_bow":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ弓セットを入手しました。"}]}`);
                  break;
                case "data_hanging_sign":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a色々な種類の吊り看板セットを入手しました。"}]}`);
                  break;
                case "bug_item_item":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグitem.系アイテムセットを入手しました。"}]}`);
                  break;
                case "bug_potion":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグポーションセットを入手しました。"}]}`);
                  break;
                case "bug_purpur_block":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグプルプァブロックセットを入手しました。"}]}`);
                  break;
                case "bug_quartz_block":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグクウォーツブロックセットを入手しました。"}]}`);
                  break;
                case "bug_trim_armor":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ装飾装備セットを入手しました。"}]}`);
                  break;
                case "chiseled_bookshelf":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a本入り模様入り本棚セットを入手しました。"}]}`);
                  break;
                case "color_ill_banner":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a色付き邪悪な村人の旗セットを入手しました。"}]}`);
                  break;
                case "color_shield":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a色付き盾セットを入手しました。"}]}`);
                  break;
                case "crash_blocks":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aクラッシュブロックセットを入手しました。"}]}`);
                  break;
                case "crash_lectern":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aクラッシュ書見台を入手しました。"}]}`);
                  break;
                case "data_axolot_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々なウーパールーパー入りバケツセットを入手しました。"}]}`);
                  break;
                case "data_sulfur_cube_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々なサルファーキューブ入りバケツセットを入手しました。"}]}`);
                  break;
                case "data_banner":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な旗セットを入手しました。"}]}`);
                  break;
                case "data_brewing_stand":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a何かが入った醸造台セットを入手しました。"}]}`);
                  break;
                case "data_cauldron":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a何かが入った大釜セットを入手しました。"}]}`);
                  break;
                case "data_charge_crossbow":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグクロスボウセットを入手しました。"}]}`);
                  break;
                case "data_dragon_skull":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a動いたドラゴンの頭セットを入手しました。"}]}`);
                  break;
                case "data_edu_block":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な教育版作業ブロックセットを入手しました。"}]}`);
                  break;
                case "data_end_gateway":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々なエンドゲートウェイセットを入手しました。"}]}`);
                  break;
                case "data_flower_pot":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a何かが入った植木鉢セットを入手しました。"}]}`);
                  break;
                case "data_frame":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な額縁セットを入手しました。"}]}`);
                  break;
                case "data_furnace":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な釜戸セットを入手しました。"}]}`);
                  break;
                case "data_jukebox":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a音楽再生中ジュークボックスセットを入手しました。"}]}`);
                  break;
                case "data_lectern":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様様な本が置かれた書見台セットを入手しました。"}]}`);
                  break;
                case "data_mob_spawner":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々なエンティティが入ったスポナーセットを入手しました。"}]}`);
                  break;
                case "data_note_block":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a音階違い音ブロックセットを入手しました。"}]}`);
                  break;
                case "data_piglin_skull":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a動いたピグリンの頭セットを入手しました。"}]}`);
                  break;
                case "data_piston":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々なピストンセットを入手しました。"}]}`);
                  break;
                case "data_pot":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な壺セットを入手しました。"}]}`);
                  break;
                case "data_sign":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な看板セットを入手しました。"}]}`);
                  break;
                case "data_trap_door":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a向き違いトラップドアセットを入手しました。"}]}`);
                  break;
                case "data_trial_spawner":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々なエンティティが入ったトライアルスポナーセットを入手しました。"}]}`);
                  break;
                case "effect_beacon":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a効果設定されたビーコンセットを入手しました。"}]}`);
                  break;
                case "error_item_s_box":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aエラーアイテム入りシュルカーボックスセットを入手しました。"}]}`);
                  break;
                case "facing_anvil":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a向き違い金床を入手しました。"}]}`);
                  break;
                case "fireworks_crossbow":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a花火が装填されたクロスボウセットを入手しました。"}]}`);
                  break;
                case "hanging_mangrove":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a吊られたマングローブの芽を入手しました。"}]}`);
                  break;
                case "hidden_map":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a表示透明地図セットを入手しました。"}]}`);
                  break;
                case "horse_armor":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な色付き皮馬鎧セットを入手しました。"}]}`);
                  break;
                case "invisible_armor_b":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a透明防具（装飾バグ）セットを入手しました。"}]}`);
                  break;
                case "invisible_armor_c":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a透明防具（クラッシュ）セットを入手しました。"}]}`);
                  break;
                case "invisible_bed":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a透明ベッドセットを入手しました。"}]}`);
                  break;
                case "invisible_compound":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a透明化合物セットを入手しました。"}]}`);
                  break;
                case "invisible_edu_item":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a透明教育版アイテムセットを入手しました。"}]}`);
                  break;
                case "invisible_photo":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a透明写真を入手しました。"}]}`);
                  break;
                case "item_pot":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a本来設定できない模様の壺セットを入手しました。"}]}`);
                  break;
                case "java_enchant_book":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a範囲ダメージ増加エンチャント本セットを入手しました。"}]}`);
                  break;
                case "lit_copper_block":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a状態が違う銅の電球セットを入手しました。"}]}`);
                  break;
                case "lit_crafting":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aクラフトされた自動作業台を入手しました。"}]}`);
                  break;
                case "lit_creaking_hurt":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動されたクリーキングの心臓を入手しました。"}]}`);
                  break;
                case "lit_obserber":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動されたオブザーバーを入手しました。"}]}`);
                  break;
                case "loot_chest":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aルートチェストセットを入手しました。"}]}`);
                  break;
                case "block_minecart":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aブロック付きトロッコセットを入手しました。"}]}`);
                  break;
                case "name_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバケツ一杯のバケツセットを入手しました。"}]}`);
                  break;
                case "no_enchanted_book":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aエンチャントされたエンチャントした本セットを入手しました。"}]}`);
                  break;
                case "no_name_inv_b":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a名無しインベントリ保有ブロックセットを入手しました。"}]}`);
                  break;
                case "no_use_painting":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a未使用絵画スポナーセットを入手しました。"}]}`);
                  break;
                case "open_barrel":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a蓋の空いた樽を入手しました。"}]}`);
                  break;
                case "over_enchant_item":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aオーバーエンチャントアイテムセットを入手しました。"}]}`);
                  break;
                case "over_name_item":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aオーバーネームアイテムを入手しました。"}]}`);
                  break;
                case "over_stack_item":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aオーバースタックアイテムセットを入手しました。"}]}`);
                  break;
                case "pause_golem_statue":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aポーズ違い銅像セットを入手しました。"}]}`);
                  break;
                case "pillar_axis_wood":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ剥がれた木セットを入手しました。"}]}`);
                  break;
                case "portfolio":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aポートフォリオセットを入手しました。"}]}`);
                  break;
                case "push_button":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a押されたボタンセットを入手しました。"}]}`);
                  break;
                case "size_pufferfish_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサイズ違いフグ入りバケツセットを入手しました。"}]}`);
                  break;
                case "size_salmon_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサイズ違い鮭入りバケツセットを入手しました。"}]}`);
                  break;
                case "stack_chalkboard":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aスタックしない黒板セットを入手しました。"}]}`);
                  break;
                case "stack_ill_banner":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aスタックしない邪悪な村人の旗を入手しました。"}]}`);
                  break;
                case "top_double_slab":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a上付き重なったハーフブロックセットを入手しました。"}]}`);
                  break;
                case "upper_door":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a上付きドアセットを入手しました。"}]}`);
                  break;
                case "upper_slab":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a上付きハーフブロックセットを入手しました。"}]}`);
                  break;
                case "white_armor":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a真っ白皮装備セットを入手しました。"}]}`);
                  break;
                case "wolf_armor":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a色付き狼の鎧セットを入手しました。"}]}`);
                  break;
                case "written_book":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a様々な記入済み本セットを入手しました。"}]}`);
                  break;
                case "unbreakable_items":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a不可壊アイテムセットを入手しました。"}]}`);
                  break;
                case "bomb_wither":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a爆発ウィザー入りバケツを入手しました。"}]}`);
                  break;
                case "custom_enderman":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aカスタムエンダーマン入り養蜂箱を入手しました。"}]}`);
                  break;
                case "falling_block_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aカスタム落下中のブロック入りバケツを入手しました。"}]}`);
                  break;
                case "kb_golem_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aノックバック可能ゴーレム入りバケツを入手しました。"}]}`);
                  break;
                case "reverse_boat_bucket":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a逆さボート入りバケツを入手しました。"}]}`);
                  break;
                case "big_magma_cube":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a大きいマグマキューブ入り養蜂箱を入手しました。"}]}`);
                  break;
                case "big_slime":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a大きいスライム入り養蜂箱を入手しました。"}]}`);
                  break;
                case "data_structure_block":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a色々な種類のストラクチャーブロックセットを入手しました。"}]}`);
                  break;
                case "over_durability_item":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a限界突破耐久値の道具セットを入手しました。"}]}`);
                  break;
                case "bug_shelf_mushroom":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ棚のキノコを入手しました。"}]}`);
                  break;
                case "bug_ice_crystal":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ氷のクリスタルを入手しました。"}]}`);
                  break;
                case "bug_icicle":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ氷柱を入手しました。"}]}`);
                  break;
                case "press_music_disc":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aDisc Pressで作成したレコードを入手しました。（Music Addon Only）"}]}`);
                  break;
                case "data_bell":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§a回転ベルを入手しました。"}]}`);
                  break;
                case "bug_shield":
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグ盾を入手しました。"}]}`);
                  break;
                default:
                  player.runCommand(`tellraw @s {"rawtext":[{"text":"§c無効なアイテムID: ${action}"}]}`);
                }
              }
            }
          );
        return { status: CustomCommandStatus.Success };
      }
    );
  };

  const registerGetHiddenItem = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "隠しアイテムを入手します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
          {
            type: CustomCommandParamType.PlayerSelector,
            name: "sctr:selector"
          },
          {
            type: CustomCommandParamType.Enum,
            name: "sctr:hiddenitem"
          }
        ]
      },
      (origin, selector, action) => {
        if (!origin.sourceEntity) return { status: CustomCommandStatus.Failure };
        system.run(() => {
          for (const player of selector) {
            player.runCommand(`loot give @s loot ${action}`);
            switch (action) {
              case "client_request_placeholder_block":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aClient Request Placeholder Blockを入手しました。"}]}`);
                break;
              case "end_gateway":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aエンドゲートウェイポータルを入手しました。"}]}`);
                break;
              case "end_portal":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aエンドポータルを入手しました。"}]}`);
                break;
              case "glowing_obsidian":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a輝く黒曜石を入手しました。"}]}`);
                break;
              case "info_update":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aInfo Updateを入手しました。"}]}`);
                break;
              case "info_update2":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aInfo Update 2を入手しました。"}]}`);
                break;
              case "invisible_bedrock":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a不可視の岩盤を入手しました。"}]}`);
                break;
              case "nether_reactor_core":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aネザーリアクターコアを入手しました。"}]}`);
                break;
              case "portal":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aネザーポータルを入手しました。"}]}`);
                break;
              case "reserved6":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aReserved6を入手しました。"}]}`);
                break;
              case "stone_cutter":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a石切台を入手しました。"}]}`);
                break;
              case "unknown":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a不明を入手しました。"}]}`);
                break;
              case "lit_furnace":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a燃焼中のかまどを入手しました。"}]}`);
                break;
              case "lit_blast_furnace":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a燃焼中の溶鉱炉を入手しました。"}]}`);
                break;
              case "lit_smoker":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§a燃焼中の燻製器を入手しました。"}]}`);
                break;
              case "slate":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aスレートを入手しました。"}]}`);
                break;
              case "poster":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aポスターを入手しました。"}]}`);
                break;
              case "board":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aボードを入手しました。"}]}`);
                break;
              case "chalkboard":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aボードを入手しました。"}]}`);
                break;
              case "camera":
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§aカメラを入手しました。"}]}`);
                break;
              default:
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§c無効なアイテムID: ${action}"}]}`);
            }
          }
        });
        return { status: CustomCommandStatus.Success };
      }
    );
  };

  const registerSummonHiddenMob = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "隠しエンティティを召喚します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
          {
            type: CustomCommandParamType.Enum,
            name: "sctr:hiddenmob"
          }
        ],
        optionalParameters: [
          { name: "x", type: CustomCommandParamType.Float },
          { name: "y", type: CustomCommandParamType.Float },
          { name: "z", type: CustomCommandParamType.Float }
        ]
      },
      (origin, mob, x, y, z) => {
        if (!origin.sourceEntity) return { status: CustomCommandStatus.Failure };
        system.run(() => {
          const player = origin.sourceEntity;
          const location = player.location;
          const summonX = x !== undefined ? x : location.x;
          const summonY = y !== undefined ? y : location.y;
          const summonZ = z !== undefined ? z : location.z;
          switch (mob) {
            case "agent":
              player.dimension.runCommand(`structure load agent ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aエージェントを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "alwayswam_strider":
              player.dimension.runCommand(`summon minecraft:strider ${summonX} ${summonY} ${summonZ} ~ ~ alwayswam`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a元気なストライダーを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "beam_crystal":
              player.dimension.runCommand(`structure load beam_crystal ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aビームクリスタルを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bedrock_beam_crystal":
              player.dimension.runCommand(`structure load bedrock_beam_crystal ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a岩盤付きビームクリスタルを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bedrock_crystal":
              player.dimension.runCommand(`structure load bedrock_crystal ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a岩盤付きクリスタルを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "block_ghast":
              player.dimension.runCommand(`structure load block_ghast ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aブロックハッピーガストを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "blue_axolotl":
              player.dimension.runCommand(`summon minecraft:axolotl ${summonX} ${summonY} ${summonZ} ~ ~ minecraft:entity_born`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aブロックハッピーガストを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bomb_tnt":
              player.dimension.runCommand(`structure load bomb_tnt ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a爆発TNTを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bomb_water_tnt":
              player.dimension.runCommand(`structure load bomb_water_tnt ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a爆発水中TNTを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bug_creaking":
              player.dimension.runCommand(`summon minecraft:creaking ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグクリーキングを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bug_happy_ghast":
              player.dimension.runCommand(`summon minecraft:happy_ghast ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグハッピーガストを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "charged_creeper":
              player.dimension.runCommand(`summon minecraft:creeper ${summonX} ${summonY} ${summonZ} ~ ~ minecraft:become_charged`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a帯電クリーパーを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "chicken_jockey":
              player.dimension.runCommand(`summon minecraft:chicken ${summonX} ${summonY} ${summonZ}`);
              player.dimension.runCommand(`summon minecraft:zombie ${summonX} ${summonY} ${summonZ} ~ ~ minecraft:as_baby_jockey`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aチキンジョーキーを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "fast_husk":
              player.dimension.runCommand(`summon minecraft:husk ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a足の速いハスクを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "fast_zombie":
              player.dimension.runCommand(`summon minecraft:zombie ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a足の速いゾンビを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "fast_zombie_villager":
              player.dimension.runCommand(`summon minecraft:zombie_villager ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a足の速い村人ゾンビを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "kb_golem":
              player.dimension.runCommand(`structure load kb_golem ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aノックバックゴーレムを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "noai_ravager":
              player.dimension.runCommand(`summon minecraft:ravager ${summonX} ${summonY} ${summonZ} ~ ~ noai`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a動かないラヴェジャーを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "no_hunt_cave_spider":
              player.dimension.runCommand(`summon minecraft:cave_spider ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a敵対しない洞窟蜘蛛を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "no_hunt_spider":
              player.dimension.runCommand(`summon minecraft:spider ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a敵対しない蜘蛛を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "over_world_piglin":
              player.dimension.runCommand(`summon minecraft:piglin ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aオーバーワールドピグリンを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "over_world_piglin_brute":
              player.dimension.runCommand(`summon minecraft:piglin_brute ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aオーバーワールドピグリンブルートを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "reverse_boat":
              player.dimension.runCommand(`structure load reverse_boat ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a逆さボートを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "tame_wolf":
              player.dimension.runCommand(`summon minecraft:wolf ${summonX} ${summonY} ${summonZ} ~ ~ minecraft:on_tame`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a懐いた狼を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "url_npc":
              player.dimension.runCommand(`structure load url_npc ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aURL NPCを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "falling_block":
              player.dimension.runCommand(`structure load falling_block ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aFalling Block (CommandBlock)を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "painting_earth":
              player.dimension.runCommand(`structure load painting_earth ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a絵画 (Earth)を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "painting_window":
              player.dimension.runCommand(`structure load painting_window ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a絵画 (Window)を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "painting_fire":
              player.dimension.runCommand(`structure load painting_fire ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a絵画 (Fire)を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "painting_water":
              player.dimension.runCommand(`structure load painting_water ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a絵画 (Water)を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "up_vertical_boat":
              player.dimension.runCommand(`summon minecraft:boat ${summonX} ${summonY} ${summonZ} 32767 32767`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a垂直ボートを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "up_vertical_chest_boat":
              player.dimension.runCommand(`summon minecraft:chest_boat ${summonX} ${summonY} ${summonZ} 32767 32767`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a垂直チェスト付きボートを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "down_vertical_boat":
              player.dimension.runCommand(`summon minecraft:boat ${summonX} ${summonY} ${summonZ} -32767 -32767`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a垂直ボートを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "down_vertical_chest_boat":
              player.dimension.runCommand(`summon minecraft:chest_boat ${summonX} ${summonY} ${summonZ} -32767 -32767`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a垂直チェスト付きボートを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "cold_chicken":
              player.dimension.runCommand(`structure load cold_chicken ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a冷たい鶏を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "cold_pig":
              player.dimension.runCommand(`structure load cold_pig ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a冷たい豚を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "cold_cow":
              player.dimension.runCommand(`structure load cold_cow ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a冷たい牛を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "cold_frog":
              player.dimension.runCommand(`structure load cold_frog ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a冷たい蛙を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "hot_chicken":
              player.dimension.runCommand(`structure load hot_chicken ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a暖かい鶏を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "hot_pig":
              player.dimension.runCommand(`structure load hot_pig ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a暖かい豚を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "hot_cow":
              player.dimension.runCommand(`structure load hot_cow ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a暖かい牛を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "hot_frog":
              player.dimension.runCommand(`structure load hot_frog ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a暖かい蛙を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "normal_frog":
              player.dimension.runCommand(`structure load normal_frog ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a普通の蛙を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "snow_fox":
              player.dimension.runCommand(`structure load snow_fox ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a雪上の狐を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "camera":
              player.dimension.runCommand(`structure load camera ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a三脚カメラを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "coral_zombie_nautilus":
              player.dimension.runCommand(`structure load coral_zombie_nautilus ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサンゴを纏ったゾンビオウムガイを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "portal_minecart":
              player.dimension.runCommand(`structure load portal_minecart ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a浮遊ポータル付きトロッコを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "big_magma_cube":
              player.dimension.runCommand(`structure load s_big_magma_cube ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a大きいマグマキューブを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "big_slime":
              player.dimension.runCommand(`structure load s_big_slime ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a大きいスライムを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "brown_mushroom_cow":
              player.dimension.runCommand(`structure load brown_mushroom_cow ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a茶色のキノコ牛を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "no_pumpkin_snow_golem":
              player.dimension.runCommand(`structure load no_pumpkin_snow_golem ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aカボチャなしスノーゴーレムを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "furnace_minecart":
              player.dimension.runCommand(`structure load furnace_minecart ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aかまど付きトロッコを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "spawner_minecart":
              player.dimension.runCommand(`structure load spawner_minecart ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aスポナー付きトロッコを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "immovable_sulfur_cube":
              player.dimension.runCommand(`summon minecraft:sulfur_cube ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a不動サルファーキューブを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "big_rabbit":
              player.dimension.runCommand(`summon minecraft:rabbit ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a大きいウサギを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ride_baby_pig":
              player.dimension.runCommand(`structure load ride_baby_pig ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサドル付き子供の豚を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ride_baby_camel":
              player.dimension.runCommand(`structure load ride_baby_camel ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサドル付き子供のラクダを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ride_baby_horse":
              player.dimension.runCommand(`structure load ride_baby_horse ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサドル付き子供の馬を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ride_baby_donkey":
              player.dimension.runCommand(`structure load ride_baby_donkey ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサドル付き子供のロバを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ride_baby_mule":
              player.dimension.runCommand(`structure load ride_baby_mule ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサドル付き子供のラバを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "baby_trader_llama":
              player.dimension.runCommand(`structure load baby_trader_llama ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aサドル付き子供のラマを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "overworld_hoglin":
              player.dimension.runCommand(`summon minecraft:hoglin ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aオーバーワールドホグリンを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ground_dolphin":
              player.dimension.runCommand(`summon minecraft:dolphin ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a地上イルカを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "ground_axolotl":
              player.dimension.runCommand(`summon minecraft:axolotl ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a地上ウーパールーパーを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "hitbox_slime":
              player.dimension.runCommand(`summon minecraft:slime ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a当たり判定の大きいスライムを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "hitbox_magma_cube":
              player.dimension.runCommand(`summon minecraft:magma_cube ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a当たり判定の大きいマグマキューブを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "unkilled_villager":
              player.dimension.runCommand(`structure load unkilled_villager ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a無敵の村人を召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "mushroomless_bogged":
              player.dimension.runCommand(`structure load mushroomless_bogged ${summonX} ${summonY} ${summonZ}`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aキノコのないボグドを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "bug_zombie_horse":
              player.dimension.runCommand(`summon minecraft:zombie_horse ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aバグゾンビホースを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            case "not_hostile_frostbite":
              player.dimension.runCommand(`summon minecraft:frostbite ${summonX} ${summonY} ${summonZ} ~ ~ hostile_update`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a敵対しないフロストバイトを召喚しました (${summonX}, ${summonY}, ${summonZ})"}]}`);
              break;
            default:
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§c無効なエンティティID: ${mob}"}]}`);
          }
        });
        return { status: CustomCommandStatus.Success };
      }
    );
  };

  const registerHiddenPlace = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "隠し構造物を生成します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
          {
            type: CustomCommandParamType.Enum,
            name: "sctr:hiddenstructure"
          }
        ],
        optionalParameters: [
          { name: "x", type: CustomCommandParamType.Float },
          { name: "y", type: CustomCommandParamType.Float },
          { name: "z", type: CustomCommandParamType.Float }
        ]
      },
      (origin, structure, x, y, z) => {
        if (!origin.sourceEntity) return { status: CustomCommandStatus.Failure };
        system.run(() => {
          const player = origin.sourceEntity;
          const location = player.location;
          const placeX = x !== undefined ? x : location.x;
          const placeY = y !== undefined ? y : location.y;
          const placeZ = z !== undefined ? z : location.z;
          player.dimension.runCommand(`structure load ${structure} ${placeX} ${placeY} ${placeZ}`);
          switch (structure) {
            case "nether_spire":
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aネザースパイアを生成しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            default:
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§c無効な構造物ID: ${structure}"}]}`);
          }
        });
        return { status: CustomCommandStatus.Success };
      }
    );
  };

  const registerSetHiddenBlock = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "隠しブロックを設置します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
          {
            type: CustomCommandParamType.Enum,
            name: "sctr:hiddenblock"
          }
        ],
        optionalParameters: [
          { name: "x", type: CustomCommandParamType.Float },
          { name: "y", type: CustomCommandParamType.Float },
          { name: "z", type: CustomCommandParamType.Float }
        ]
      },
      (origin, block, x, y, z) => {
        if (!origin.sourceEntity) return { status: CustomCommandStatus.Failure };
        system.run(() => {
          const player = origin.sourceEntity;
          const location = player.location;
          const placeX = x !== undefined ? x : location.x;
          const placeY = y !== undefined ? y : location.y;
          const placeZ = z !== undefined ? z : location.z;
          switch (block) {
            case "summon_sculk_shrieker":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} sculk_shrieker ["can_summon"=true]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a召喚可能なスカルクシュリーカーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "bloom_sculk_catalyst":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} sculk_catalyst ["bloom"=true]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§aビームスカルクカタリストを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "active_sculk_sensor_1":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} sculk_sensor ["sculk_sensor_phase"=1]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動しかけのスカルクセンサーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "active_sculk_sensor_2":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} sculk_sensor ["sculk_sensor_phase"=2]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動したスカルクセンサーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "active_calibrated_sculk_sensor_1":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} calibrated_sculk_sensor ["sculk_sensor_phase"=1]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動しかけの調律されたスカルクセンサーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "active_calibrated_sculk_sensor_2":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} calibrated_sculk_sensor ["sculk_sensor_phase"=2]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動した調律されたスカルクセンサーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "ominous_trial_spawner":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} trial_spawner ["ominous"=true]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a不吉なトライアルスポナーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "active_ominous_trial_spawner":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} trial_spawner ["ominous"=true,"trial_spawner_state"=2]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動した不吉なトライアルスポナーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "reward_ominous_trial_spawner":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} trial_spawner ["ominous"=true,"trial_spawner_state"=3]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a報酬放出中の不吉なトライアルスポナーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "active_trial_spawner":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} trial_spawner ["trial_spawner_state"=2]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a起動したトライアルスポナーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "reward_trial_spawner":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} trial_spawner ["trial_spawner_state"=3]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a報酬放出中のトライアルスポナーを設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "open_barrel":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} barrel ["open_bit"=true,"facing_direction"=5]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a開いた樽を設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            case "power_lightning_rod":
              player.dimension.runCommand(`setblock ${placeX} ${placeY} ${placeZ} lightning_rod ["powered_bit"=true]`);
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§a雷を受けた避雷針を設置しました (${placeX}, ${placeY}, ${placeZ})"}]}`);
              break;
            default:
              player.runCommand(`tellraw @s {"rawtext":[{"text":"§c無効なブロックID: ${block}"}]}`);
          }
        });
        return { status: CustomCommandStatus.Success };
      }
    );
  };

  const registerLore = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "説明文をカスタマイズします",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
          {
            type: CustomCommandParamType.PlayerSelector,
            name: "sctr:selector"
          },
          {
            type: CustomCommandParamType.Enum,
            name: "sctr:actions"
          }
        ],
        optionalParameters:[
          {
            type: CustomCommandParamType.String,
            name: "sctr:string"
          }
        ]
      },
      (origin, selector, action, string) => {
        if (!origin.sourceEntity) return { status: CustomCommandStatus.Failure };
          system.run(() => {
          for (const player of selector) {
            switch (action) {
              case "set":
                player.runCommand(`scriptevent sctr:loreset ${string}`);
                break;
              case "clear":
                player.runCommand("scriptevent sctr:loreclear");
                break;
              default:
                player.runCommand(`tellraw @s {"rawtext":[{"text":"§cerror"}]}`);
            }
          }
        });
        return { status: CustomCommandStatus.Success };
      }
    );
  };
  
  const registerHeal = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "指定数値分回復します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.EntitySelector,
                name: `sctr:players`
            },
            {
                type: CustomCommandParamType.Integer,
                name: `sctr:int`
            }
        ]
      }, (origin, players, healAmount) => {
        for (const player of players) {
            system.run(() => {
                const healthComponent = player.getComponent(EntityComponentTypes.Health);
                const currentHealth = healthComponent.currentValue;
                const maxHealth = healthComponent.effectiveMax;
                const newHealth = Math.min(currentHealth + Number(healAmount), maxHealth);
                healthComponent.setCurrentValue(newHealth);
            });
        }
      }
    );
  };
  
  const registerCreativeKill = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "クリエイティブプレイヤーをキルします",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.PlayerSelector,
                name: `sctr:players`
            }
        ]
      }, (origin, players) => {
        for (const player of players) {
            system.run(() => {
                const healthComponent = player.getComponent(EntityComponentTypes.Health);
                const currentHealth = healthComponent.currentValue;
                const maxHealth = healthComponent.effectiveMax;
                const newHealth = Math.min(currentHealth + Number(-20), maxHealth);
                healthComponent.setCurrentValue(newHealth);
            });
        }
      }
    );
  };
  
  const registerFire = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "エンティティを燃やします",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.EntitySelector,
                name: `sctr:players`
            },
            {
                type: CustomCommandParamType.Integer,
                name: `sctr:int`
            }
        ]
      }, (origin, entities, fire) => {
        for (const entity of entities) {
            system.run(() => {
                entity.setOnFire(fire, true);
            });
        }
      }
    );
  };
  
  const registerRemove = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "エンティティを消します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.EntitySelector,
                name: `sctr:players`
            }
        ]
      }, (origin, entities) => {
        for (const entity of entities) {
            system.run(() => {
                entity.remove();
            });
        }
      }
    );
  };
  
  const registerName = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "名前を変更します",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.EntitySelector,
                name: `sctr:entities`
            },
            {
                type: CustomCommandParamType.String,
                name: `sctr:name`
            }
        ]
      }, (origin, entities, name) => {
        for (const entity of entities) {
            system.run(() => {
                entity.nameTag = name;
            });
        }
      }
    );
  };
  
  const registerKnockback = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "ノックバックを発生させます",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.Float,
                name: `sctr:force`
            },
            {
                type: CustomCommandParamType.Float,
                name: `sctr:vertical`
            }
        ]
      }, (origin, forceF, verticalF) => {
        const player = origin.sourceEntity;
        system.run(() => {
            dashForward(player, { force: forceF, vertical: verticalF });
        });
      }
    );
  };
  
  const registerShot = (registry, name) => {
    registry.registerCommand(
      {
        name: name,
        description: "投擲物を撃ちます",
        permissionLevel: CommandPermissionLevel.GameDirectors,
        cheatsRequired: false,
        mandatoryParameters: [
            {
                type: CustomCommandParamType.Enum,
                name: `sctr:shot_entity`
            },
            {
                type: CustomCommandParamType.Float,
                name: `sctr:speed`
            }
        ]
      }, (origin, entity, speed) => {
        const player = origin.sourceEntity;
        system.run(() => {
            const spawnLocation = Vector.add(player.getHeadLocation(), player.getViewDirection());
            const shootS = player.dimension.spawnEntity(entity, spawnLocation);
            const projectile = shootS.getComponent("minecraft:projectile");
            const velocity = Vector.multiply(player.getViewDirection(), speed);
            projectile.shoot(velocity);
        });
      }
    );
  };

  registerGetNBTItem(customCommandRegistry, "sctr:getnbtitem");
  registerGetHiddenItem(customCommandRegistry, "sctr:gethiddenitem");
  registerSummonHiddenMob(customCommandRegistry, "sctr:summonhiddenmob");
  registerHiddenPlace(customCommandRegistry, "sctr:hiddenplace");
  registerSetHiddenBlock(customCommandRegistry, "sctr:sethiddenblock");
  registerLore(customCommandRegistry, "sctr:lore");
  registerHeal(customCommandRegistry, "sctr:heal");
  registerFire(customCommandRegistry, "sctr:fire");
  registerName(customCommandRegistry, "sctr:name");
  registerRemove(customCommandRegistry, "sctr:remove");
  registerCreativeKill(customCommandRegistry, "sctr:creativekill");
  registerKnockback(customCommandRegistry, "sctr:knockback");
  registerShot(customCommandRegistry, "sctr:shot");
  
  registerGetNBTItem(customCommandRegistry, "getnbtitem");
  registerGetHiddenItem(customCommandRegistry, "gethiddenitem");
  registerSummonHiddenMob(customCommandRegistry, "summonhiddenmob");
  registerHiddenPlace(customCommandRegistry, "hiddenplace");
  registerSetHiddenBlock(customCommandRegistry, "sethiddenblock");
  registerLore(customCommandRegistry, "lore");
  registerHeal(customCommandRegistry, "heal");
  registerFire(customCommandRegistry, "fire");
  registerName(customCommandRegistry, "name");
  registerRemove(customCommandRegistry, "remove");
  registerCreativeKill(customCommandRegistry, "creativekill");
  registerKnockback(customCommandRegistry, "knockback");
  registerShot(customCommandRegistry, "shot");
});

system.afterEvents.scriptEventReceive.subscribe(data => {
  if (data.sourceType !== "Entity") return;
  if (data.sourceEntity.typeId !== "minecraft:player") return;
  const player = data.sourceEntity;
  if (data.id === "sctr:loreset") {
    const inventory = player.getComponent("inventory").container;
    const selectedItem = inventory.getItem(player.selectedSlotIndex);
    if (!selectedItem) {
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§cアイテムを持っていません。"}]}`);
      return;
    }
    if (!data.message) {
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§eHow to use: §d/lore set \"<text>\""}]}`);
      return;
    }
    const loreList = data.message.split("|n");
    if (loreList.length > 20) {
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§c20行以内にしてください。"}]}`);
      return;
    }
    for (const lore of loreList) {
      if (lore.length > 50) {
        player.runCommand(`tellraw @s {"rawtext":[{"text":"§c各行は50字以内にしてください。"}]}`);
        return;
      }
    }
    try {
      selectedItem.setLore(loreList);
      inventory.setItem(player.selectedSlotIndex, selectedItem);
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§a説明文を設定しました。"}]}`);
    } catch(e) {
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§cエラーが発生しました: ${e}"}]}`);
    }
    return;
  }
  if (data.id === "sctr:loreclear") {
    const inventory = player.getComponent("inventory").container;
    const selectedItem = inventory.getItem(player.selectedSlotIndex);
    if (!selectedItem) {
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§cアイテムを持っていません。"}]}`);
      return;
    }
    try {
      selectedItem.setLore();
      inventory.setItem(player.selectedSlotIndex, selectedItem);
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§a説明文を削除しました。"}]}`);
    } catch(e) {
      player.runCommand(`tellraw @s {"rawtext":[{"text":"§cエラーが発生しました: ${e}"}]}`);
    }
    return;
  }
}, {namespaces: ["sctr"]})

function sctimeSet(player, tick) {
    player.runCommand(`scoreboard objectives add sctime dummy`);
    player.runCommand(`scoreboard players add @s sctime ${tick}`);
}
function getScore(target, objective) {
    try {
        return world.scoreboard.getObjective(objective).getScore(target);
    } catch {
        return null;
    }
}
function titleraw(string, player, time) {
    player.runCommand(`titleraw @s actionbar {"rawtext":[{"text":"${string}"}]}`);
    sctimeSet(player, time);
}
function dashForward(player, { force = 1, vertical = 0 } = {}) {
    const dir = player.getViewDirection();

    const horizontal = {
        x: dir.x * force,
        z: dir.z * force,
    };

    player.applyKnockback(horizontal, vertical);
}
class Vector {
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
    static add(v1, v2) {
        return new Vector(v1.x + v2.x, v1.y + v2.y, v1.z + v2.z);
    }
    static multiply(v, scalar) {
        return new Vector(v.x * scalar, v.y * scalar, v.z * scalar);
    }
}

var Color = {
  red: "\xA7c",
  aqua: "\xA7b",
  green: "\xA7a",
  darkRed: "\xA74",
  purple: "\xA75",
  yellow: "\xA7e",
  gray: "\xA77",
  darkGray: "\xA78",
  bold: "\xA7l",
  reset: "\xA7r"
};

var DEBUG_WORLD_ID = "sctr:debug_world";
var TEST_WORLD_ID = "sctr:test_world";

system.beforeEvents.startup.subscribe((event) => {
  event.dimensionRegistry.registerCustomDimension(DEBUG_WORLD_ID);
  event.dimensionRegistry.registerCustomDimension(TEST_WORLD_ID);
});

var PLATFORMS = [
  {
    dimensionId: DEBUG_WORLD_ID,
    blockId: "minecraft:barrier",
    radius: 100,
    center: { x: 0, y: 70, z: 0 }
  },
  {
    dimensionId: TEST_WORLD_ID,
    blockId: "minecraft:bedrock",
    radius: 5,
    center: { x: 0, y: 100, z: 0 }
  }
];

var builtDimensions = new Set();

world.afterEvents.worldLoad.subscribe(() => {
  for (const platform of PLATFORMS) {
    ensurePlatformBuilt(platform);
  }
});

async function ensurePlatformBuilt(config) {
  if (builtDimensions.has(config.dimensionId)) {
    return;
  }

  const dim = world.getDimension(config.dimensionId);
  const tickingAreaId = `${config.dimensionId}_platform`;
  const margin = 2;

  await world.tickingAreaManager.createTickingArea(tickingAreaId, {
    dimension: dim,
    from: {
      x: config.center.x - config.radius - margin,
      y: config.center.y - 1,
      z: config.center.z - config.radius - margin
    },
    to: {
      x: config.center.x + config.radius + margin,
      y: config.center.y + 4,
      z: config.center.z + config.radius + margin
    }
  });

  buildPlatform(dim, config.blockId, config.radius, config.center);

  world.tickingAreaManager.removeTickingArea(tickingAreaId);
  builtDimensions.add(config.dimensionId);
}

function buildPlatform(dim, blockId, radius, center) {
  const perm = BlockPermutation.resolve(blockId);
  for (let x = -radius; x <= radius; x++) {
    for (let z = -radius; z <= radius; z++) {
      dim.getBlock({ x: center.x + x, y: center.y, z: center.z + z })?.setPermutation(perm);
    }
  }
}

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (event.itemStack.typeId === "sctr:all_effect_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("speed", 9600, { amplifier: 1 });
    player.addEffect("slowness", 9600, { amplifier: 1 });
    player.addEffect("haste", 9600, { amplifier: 1 });
    player.addEffect("mining_fatigue", 9600, { amplifier: 1 });
    player.addEffect("strength", 9600, { amplifier: 1 });
    player.addEffect("instant_health", 9600, { amplifier: 1 });
    player.addEffect("instant_damage", 9600, { amplifier: 1 });
    player.addEffect("jump_boost", 9600, { amplifier: 1 });
    player.addEffect("nausea", 9600, { amplifier: 1 });
    player.addEffect("regeneration", 9600, { amplifier: 1 });
    player.addEffect("resistance", 9600, { amplifier: 1 });
    player.addEffect("fire_resistance", 9600, { amplifier: 1 });
    player.addEffect("water_breathing", 9600, { amplifier: 1 });
    player.addEffect("invisibility", 9600, { amplifier: 1 });
    player.addEffect("blindness", 9600, { amplifier: 1 });
    player.addEffect("night_vision", 9600, { amplifier: 1 });
    player.addEffect("hunger", 9600, { amplifier: 1 });
    player.addEffect("weakness", 9600, { amplifier: 1 });
    player.addEffect("poison", 9600, { amplifier: 1 });
    player.addEffect("wither", 9600, { amplifier: 1 });
    player.addEffect("health_boost", 9600, { amplifier: 1 });
    player.addEffect("absorption", 9600, { amplifier: 1 });
    player.addEffect("saturation", 9600, { amplifier: 1 });
    player.addEffect("levitation", 9600, { amplifier: 1 });
    player.addEffect("fatal_poison", 9600, { amplifier: 1 });
    player.addEffect("conduit_power", 9600, { amplifier: 1 });
    player.addEffect("slow_falling", 9600, { amplifier: 1 });
    player.addEffect("bad_omen", 9600, { amplifier: 1 });
    player.addEffect("raid_omen", 9600, { amplifier: 1 });
    player.addEffect("trial_omen", 9600, { amplifier: 1 });
    player.addEffect("village_hero", 9600, { amplifier: 1 });
    player.addEffect("darkness", 9600, { amplifier: 1 });
    player.addEffect("weaving", 9600, { amplifier: 1 });
    player.addEffect("wind_charged", 9600, { amplifier: 1 });
    player.addEffect("infested", 9600, { amplifier: 1 });
    player.addEffect("oozing", 9600, { amplifier: 1 });
    player.addEffect("breath_of_the_nautilus", 9600, { amplifier: 1 });
    player.addEffect("freezing", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:resistance_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("resistance", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:haste_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("haste", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:mining_fatigue_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("mining_fatigue", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:nausea_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("nausea", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:blindness_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("blindness", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:hunger_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("hunger", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:health_boost_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("health_boost", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:absorption_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("absorption", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:saturation_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("saturation", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:levitation_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("levitation", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:fatal_poison_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("fatal_poison", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:conduit_power_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("conduit_power", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:bad_omen_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("bad_omen", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:raid_omen_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("raid_omen", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:trial_omen_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("trial_omen", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:village_hero_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("village_hero", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:darkness_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("darkness", 9600, { amplifier: 1 });
  }
  else if (event.itemStack.typeId === "sctr:breath_of_the_nautilus_potion") {
    player.runCommand(`replaceitem entity @s slot.weapon.mainhand 0 glass_bottle 1 0`);
    player.runCommand(`playsound random.drink @s`);
    player.addEffect("breath_of_the_nautilus", 9600, { amplifier: 1 });
  }
});