var e=`{
  "mixer": {
    "balance": {"music": 0.8, "sfx": 1.15},
    "clarity": {"warningGainMax": 2.2, "worldDipMax": 0.45, "musicDipMax": 0.35},
    "space": {"wet": 1.0},
    "menu": {"pitchVariation": 0.006},
    "climbScale": [0, 3, 5, 7, 10],
    "explosion": {"pitchSmall": 1.12, "pitchLarge": 0.92},
    "elements": {"status": {"burn": {"alarmPitch": 0.891}, "shock": {"alarmPitch": 1.335}}},
    "abilities": {"kinds": {"probe": {"readyPitch": 2}, "surge": {"readyPitch": 1.782}}},
    "hitDip": {"hz": 1100, "hold": 0.16, "release": 0.5},
    "shieldBreakDip": {"hz": 1600},
    "scoreKey": -1,
    "weaponShots": {
      "rotary": {"voice": "shot_rotary"}, "burst": {"voice": "shot_burst"}, "scatter": {"voice": "shot_scatter"},
      "flak": {"voice": "shot_flak"}, "piercer": {"voice": "shot_piercer"}, "scythe": {"voice": "shot_scythe"},
      "siege_rail": {"voice": "shot_siege"}, "prism": {"voice": "shot_prism"}, "abyss_ray": {"voice": "shot_abyss"},
      "longbeam": {"voice": "shot_beam", "pitch": 1.189}, "storm_coil": {"voice": "shot_arc", "pitch": 0.841, "gain": 1.12},
      "salvo": {"voice": "shot_swarm"}, "swarm_pod": {"voice": "shot_swarm", "pitch": 1.122}
    },
    "rarityShots": {
      "magic": {"voice": "shot_sheen_magic"}, "rare": {"voice": "shot_sheen_rare"},
      "set": {"voice": "shot_sheen_rare", "pitch": 0.749}, "unique": {"voice": "shot_sheen_unique"}
    },
    "shots": {
      "arccaster": {"voice": "shot_arc", "pitch": 1, "gain": 1},
      "mortar": {"voice": "shot_mortar", "pitch": 1, "gain": 1},
      "flamer": {"voice": "shot_flamer", "pitch": 1, "gain": 1},
      "cryolance": {"voice": "shot_cryo", "pitch": 1, "gain": 1},
      "orb": {"voice": "shot_wet", "pitch": 0.75, "gain": 1.1},
      "ark": {"voice": "shot_iron", "pitch": 0.84, "gain": 1},
      "rock": {"voice": "shot_iron", "pitch": 1.12, "gain": 1},
      "arkbeam": {"voice": "shot_chill", "pitch": 0.67, "gain": 1},
      "page": {"voice": "shot_page", "pitch": 1, "gain": 1},
      "pagerain": {"voice": "shot_page", "pitch": 1.33, "gain": 0.6},
      "echo": {"voice": "shot_page", "pitch": 0.75, "gain": 1},
      "writ": {"voice": "shot_page", "pitch": 1.12, "gain": 0.8},
      "barb": {"voice": "shot_page", "pitch": 1.5, "gain": 0.4},
      "spore": {"voice": "shot_wet", "pitch": 1, "gain": 1},
      "jelly": {"voice": "shot_wet", "pitch": 0.75, "gain": 0.7},
      "glow": {"voice": "shot_wet", "pitch": 0.67, "gain": 0.7},
      "dream": {"voice": "shot_wet", "pitch": 0.5, "gain": 0.6},
      "ember": {"voice": "shot_ember", "pitch": 1, "gain": 1},
      "flare": {"voice": "shot_ember", "pitch": 1.33, "gain": 0.7},
      "ash": {"voice": "shot_ember", "pitch": 0.8, "gain": 1},
      "flame": {"voice": "shot_ember", "pitch": 0.67, "gain": 1.05},
      "cinder": {"voice": "shot_ember", "pitch": 1.5, "gain": 0.5},
      "rivet": {"voice": "shot_coin", "pitch": 0.5, "gain": 0.8},
      "doubloon": {"voice": "shot_coin", "pitch": 0.75, "gain": 1},
      "coinmine": {"voice": "shot_coin", "pitch": 1.5, "gain": 0.55},
      "pellet": {"voice": "shot_coin", "pitch": 1, "gain": 0.6},
      "shell": {"voice": "shot_iron", "pitch": 1, "gain": 0.8},
      "wreck": {"voice": "shot_iron", "pitch": 0.67, "gain": 0.9},
      "moonshell": {"voice": "shot_iron", "pitch": 0.75, "gain": 0.8},
      "tile": {"voice": "shot_iron", "pitch": 1.33, "gain": 0.6},
      "umbra": {"voice": "shot_iron", "pitch": 0.5, "gain": 0.8},
      "scrap": {"voice": "shot_iron", "pitch": 1.7, "gain": 0.3},
      "arc": {"voice": "shot_spark", "pitch": 1, "gain": 0.8},
      "shardfan": {"voice": "shot_shard", "pitch": 1.33, "gain": 0.7},
      "facet": {"voice": "shot_bell", "pitch": 2, "gain": 0.25},
      "prismray": {"voice": "shot_bell", "pitch": 1.5, "gain": 0.35},
      "refract": {"voice": "shot_shard", "pitch": 0.75, "gain": 0.6},
      "mote": {"voice": "shot_bell", "pitch": 1.33, "gain": 0.3},
      "gaze": {"voice": "shot_chill", "pitch": 1.33, "gain": 0.3},
      "moonspark": {"voice": "shot_bell", "pitch": 1, "gain": 0.3},
      "moonbeam": {"voice": "shot_chill", "pitch": 0.5, "gain": 0.8},
      "archneedle": {"voice": "shot_bell", "pitch": 1.5, "gain": 0.35},
      "archstar": {"voice": "shot_bell", "pitch": 1.33, "gain": 0.3},
      "archlance": {"voice": "shot_lance", "pitch": 1.33, "gain": 0.6},
      "echoneedle": {"voice": "shot_bell", "pitch": 2, "gain": 0.28},
      "echoshard": {"voice": "shot_bell", "pitch": 1.33, "gain": 0.28},
      "echolance": {"voice": "shot_lance", "pitch": 1.189, "gain": 0.5},
      "galaikomote": {"voice": "shot_bell", "pitch": 0.5, "gain": 0.5},
      "talon": {"voice": "shot_lance", "pitch": 1.5, "gain": 0.5},
      "tear": {"voice": "shot_bolt", "pitch": 0.75, "gain": 0.6},
      "slug": {"voice": "shot_railgun", "pitch": 1.33, "gain": 0.45},
      "rocket": {"voice": "shot_missile", "pitch": 1.189, "gain": 0.6},
      "torpedo": {"voice": "shot_missile", "pitch": 0.75, "gain": 0.75}
    }
  },
  "voices": {
    "radiation_tick": { "samples": {"set": "geiger", "pitchRand": 1.5} },
    "shower_warn": { "samples": {"set": "shower", "tuned": true, "send": 0.18} },
    "meteor_whoosh": { "samples": {"set": "meteor", "pitchRand": 1.5, "send": 0.16} },
    "star_arc": { "samples": {"set": "strike", "pitchRand": 1, "send": 0.18} },
    "hazard_enter": { "samples": {"set": "hazard", "tuned": true, "send": 0.22} },
    "ph_ice_front": { "samples": {"set": "ph_ice", "tuned": true, "send": 0.22} },
    "ph_static_nebula": { "samples": {"set": "ph_static", "send": 0.22} },
    "ph_firestorm": { "samples": {"set": "ph_fire", "send": 0.22} },
    "ph_ion_storm": { "samples": {"set": "ph_ion", "tuned": true, "send": 0.22} },
    "ph_comet": { "samples": {"set": "ph_comet", "tuned": true, "send": 0.22} },
    "ph_solar_wind": { "samples": {"set": "ph_wind", "tuned": true, "send": 0.22} },
    "ph_plasma_fog": { "samples": {"set": "ph_fog", "tuned": true, "send": 0.22} },
    "ph_reef_bloom": { "samples": {"set": "ph_reef", "tuned": true, "send": 0.22} },
    "ph_prism_haze": { "samples": {"set": "ph_prism", "tuned": true, "send": 0.22} },
    "ph_silence_wave": { "samples": {"set": "ph_silence", "tuned": true, "send": 0.22} },
    "ph_gravity_tide": { "samples": {"set": "ph_tide", "tuned": true, "send": 0.22} },
    "ph_debris_river": { "samples": {"set": "ph_debris", "send": 0.22} },
    "drone_offline": { "samples": {"set": "dr_off", "pitchRand": 0.4, "send": 0.08} },
    "shot_pulse": { "samples": {"set": "pulse", "pitchRand": 0.12, "tuned": true, "send": 0.05}, "gain": 0.42, "layers": [
      {"wave": "sine", "freq": 206, "freqEnd": 65.92, "gain": 0.6, "decay": 0.135, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sawtooth", "freq": 780, "freqEnd": 138, "gain": 0.29, "decay": 0.126, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 3450, "freqEnd": 410, "q": 1.25}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 5500, "freqEnd": 2475, "q": 1.1}, "gain": 0.32, "decay": 0.046, "attack": 0.001},
      {"wave": "sine", "freq": 1020, "freqEnd": 928.2, "gain": 0.12, "decay": 0.067, "delay": 0.014, "fm": {"ratio": 2.73, "depth": 1672.8, "decay": 0.028140000000000002}, "pitchRand": 0.046}
    ]},
    "shot_bolt": { "samples": {"set": "bolt", "pitchRand": 0.3, "tuned": true, "send": 0.1}, "gain": 0.43, "layers": [
      {"wave": "sine", "freq": 1160, "freqEnd": 182, "gain": 0.41, "decay": 0.184, "fm": {"ratio": 1.51, "depth": 1040, "decay": 0.13}},
      {"wave": "sine", "freq": 174, "freqEnd": 55.68, "gain": 0.51, "decay": 0.156, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 4900, "freqEnd": 2205, "q": 1.1}, "gain": 0.3, "decay": 0.046, "attack": 0.001}
    ]},
    "shot_lance": { "samples": {"set": "lance", "pitchRand": 0.2, "tuned": true, "send": 0.2}, "gain": 0.54, "layers": [
      {"wave": "sawtooth", "freq": 1540, "freqEnd": 250, "gain": 0.28, "decay": 0.29, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 4158, "freqEnd": 375, "q": 0.85}},
      {"wave": "sine", "freq": 310, "freqEnd": 124, "gain": 0.58, "decay": 0.22, "fm": {"ratio": 1.48, "depth": 615, "decay": 0.08}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 5900, "freqEnd": 311, "q": 0.8}, "gain": 0.29, "decay": 0.22}
    ]},
    "shot_heavy": { "samples": {"set": "heavy", "pitchRand": 0.3, "tuned": true, "send": 0.14}, "gain": 0.58, "layers": [
      {"wave": "sine", "freq": 185, "freqEnd": 59.2, "gain": 0.84, "decay": 0.34, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 2200, "freqEnd": 165, "q": 0.8}, "gain": 0.46, "decay": 0.29},
      {"wave": "sawtooth", "freq": 445, "freqEnd": 71, "gain": 0.36, "decay": 0.245, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 1201.5, "freqEnd": 106.5, "q": 0.85}},
      {"wave": "sine", "freq": 743, "freqEnd": 676.13, "gain": 0.18, "decay": 0.235, "delay": 0.025, "fm": {"ratio": 2.73, "depth": 1218.52, "decay": 0.0987}, "pitchRand": 0.046}
    ]},
    "hit_rock": { "samples": {"set": "chip", "pitchRand": 1, "send": 0.05}, "gain": 0.49, "layers": [
      {"wave": "sine", "freq": 271, "freqEnd": 86.72, "gain": 0.51, "decay": 0.102, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 2600, "freqEnd": 474, "q": 0.8}, "gain": 0.56, "decay": 0.159},
      {"wave": "sine", "freq": 1730, "freqEnd": 1574.3, "gain": 0.18, "decay": 0.149, "delay": 0.009, "fm": {"ratio": 2.73, "depth": 2837.2, "decay": 0.06258}, "pitchRand": 0.046},
      {"wave": "sine", "freq": 2580, "freqEnd": 2347.8, "gain": 0.118, "decay": 0.127, "delay": 0.025, "fm": {"ratio": 2.73, "depth": 4231.2, "decay": 0.05334}, "pitchRand": 0.046}
    ]},
    "hit_hull": { "samples": {"set": "hull", "pitchRand": 0.7, "send": 0.05}, "gain": 0.51, "layers": [
      {"wave": "sine", "freq": 304, "freqEnd": 97.28, "gain": 0.65, "decay": 0.132, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sine", "freq": 419, "freqEnd": 381.29, "gain": 0.32, "decay": 0.117, "delay": 0, "fm": {"ratio": 2.73, "depth": 687.16, "decay": 0.04914}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 2200, "freqEnd": 424, "q": 0.8}, "gain": 0.53, "decay": 0.12}
    ]},
    "hit_shield": { "samples": {"set": "shield", "pitchRand": 0.1, "tuned": true, "send": 0.14}, "gain": 0.46, "layers": [
      {"wave": "sine", "freq": 747, "freqEnd": 1230, "gain": 0.32, "decay": 0.172, "fm": {"ratio": 1.5, "depth": 525, "decay": 0.113}},
      {"wave": "triangle", "freq": 506, "freqEnd": 287, "gain": 0.3, "decay": 0.115},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 5500, "freqEnd": 2475, "q": 1.1}, "gain": 0.34, "decay": 0.046, "attack": 0.001}
    ]},
    "hit_armor": { "samples": {"set": "armor", "pitchRand": 0.5, "send": 0.12}, "gain": 0.51, "layers": [
      {"wave": "sine", "freq": 680, "freqEnd": 618.8000000000001, "gain": 0.43, "decay": 0.2, "delay": 0, "fm": {"ratio": 2.73, "depth": 1115.2, "decay": 0.084}, "pitchRand": 0.046},
      {"wave": "sine", "freq": 2080, "freqEnd": 1892.8, "gain": 0.18, "decay": 0.132, "delay": 0.011, "fm": {"ratio": 2.73, "depth": 3411.2, "decay": 0.05544}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 4400, "freqEnd": 1980, "q": 1.1}, "gain": 0.53, "decay": 0.046, "attack": 0.001},
      {"wave": "sine", "freq": 320, "freqEnd": 102.4, "gain": 0.4, "decay": 0.12, "attack": 0.001, "pitchRand": 0.028}
    ]},
    "player_hit": { "samples": {"set": "hurt_shield", "pitchRand": 0.15, "tuned": true, "send": 0.14}, "gain": 0.62, "layers": [
      {"wave": "sine", "freq": 180, "freqEnd": 57.6, "gain": 0.79, "decay": 0.275, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sine", "freq": 520, "freqEnd": 1032, "gain": 0.36, "decay": 0.285, "fm": {"ratio": 1.98, "depth": 710, "decay": 0.14}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3640, "freqEnd": 970, "q": 0.8}, "gain": 0.39, "decay": 0.195}
    ]},
    "player_hit_hull": { "samples": {"set": "hurt", "pitchRand": 0.2, "send": 0.16}, "gain": 0.73, "layers": [
      {"wave": "sine", "freq": 171, "freqEnd": 54.72, "gain": 0.82, "decay": 0.43, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sine", "freq": 270, "freqEnd": 245.70000000000002, "gain": 0.38, "decay": 0.38, "delay": 0, "fm": {"ratio": 2.73, "depth": 442.79999999999995, "decay": 0.1596}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 2500, "freqEnd": 120, "q": 0.8}, "gain": 0.58, "decay": 0.37},
      {"wave": "sawtooth", "freq": 164, "freqEnd": 73, "gain": 0.34, "decay": 0.42, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 442.8, "freqEnd": 109.5, "q": 0.85}, "delay": 0.024}
    ]},
    "shield_broken": { "samples": {"set": "shield_lost", "tuned": true, "send": 0.22}, "gain": 0.59, "layers": [
      {"wave": "triangle", "freq": 950, "freqEnd": 82, "gain": 0.44, "decay": 0.41},
      {"wave": "sine", "freq": 1860, "freqEnd": 1692.6000000000001, "gain": 0.24, "decay": 0.28, "delay": 0, "fm": {"ratio": 2.73, "depth": 3050.3999999999996, "decay": 0.11760000000000001}, "pitchRand": 0.046},
      {"wave": "sine", "freq": 2340, "freqEnd": 2129.4, "gain": 0.2, "decay": 0.41, "delay": 0.049, "fm": {"ratio": 2.73, "depth": 3837.6, "decay": 0.1722}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 6510, "freqEnd": 880, "q": 0.8}, "gain": 0.37, "decay": 0.45}
    ]},
    "shield_hum": { "gain": 0.11 },
    "shield_full": { "samples": {"set": "shield_back", "tuned": true, "send": 0.2}, "gain": 0.46, "layers": [
      {"wave": "sine", "freq": 330, "freqEnd": 660, "gain": 0.26, "decay": 0.28},
      {"wave": "sine", "freq": 990, "freqEnd": 990, "gain": 0.19, "decay": 0.43, "delay": 0.097}
    ]},
    "explosion_small": { "samples": {"set": "boom", "pitchRand": 0.6, "send": 0.16}, "gain": 0.53, "layers": [
      {"wave": "sine", "freq": 196, "freqEnd": 62.72, "gain": 0.85, "decay": 0.39, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3800, "freqEnd": 242, "q": 0.8}, "gain": 0.67, "decay": 0.2223},
      {"wave": "sawtooth", "freq": 299.88, "freqEnd": 43, "gain": 0.29, "decay": 0.21840000000000004, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 809.676, "freqEnd": 64.5, "q": 0.85}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 690, "freqEnd": 76, "q": 0.74}, "gain": 0.67, "decay": 0.5187, "delay": 0.025, "hold": 0.0234},
      {"wave": "sine", "freq": 965, "freqEnd": 878.15, "gain": 0.18, "decay": 0.23399999999999999, "delay": 0.037, "fm": {"ratio": 2.73, "depth": 1582.6, "decay": 0.09827999999999999}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3900, "freqEnd": 1755, "q": 1.1}, "gain": 0.34, "decay": 0.081, "attack": 0.001}
    ]},
    "explosion_medium": { "samples": {"set": "boom_mid", "pitchRand": 0.5, "send": 0.2}, "gain": 0.63, "layers": [
      {"wave": "sine", "freq": 166, "freqEnd": 53.120000000000005, "gain": 0.85, "decay": 0.68, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3800, "freqEnd": 242, "q": 0.8}, "gain": 0.67, "decay": 0.3876},
      {"wave": "sawtooth", "freq": 253.98000000000002, "freqEnd": 43, "gain": 0.29, "decay": 0.3808000000000001, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 685.7460000000001, "freqEnd": 64.5, "q": 0.85}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 690, "freqEnd": 76, "q": 0.74}, "gain": 0.67, "decay": 0.9044000000000001, "delay": 0.025, "hold": 0.0408},
      {"wave": "sine", "freq": 965, "freqEnd": 878.15, "gain": 0.18, "decay": 0.40800000000000003, "delay": 0.037, "fm": {"ratio": 2.73, "depth": 1582.6, "decay": 0.17136}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3900, "freqEnd": 1755, "q": 1.1}, "gain": 0.34, "decay": 0.081, "attack": 0.001}
    ]},
    "explosion_large": { "samples": {"set": "boom_big", "pitchRand": 0.4, "send": 0.26}, "gain": 0.74, "layers": [
      {"wave": "sine", "freq": 152, "freqEnd": 48.64, "gain": 0.85, "decay": 1.1, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3800, "freqEnd": 242, "q": 0.8}, "gain": 0.67, "decay": 0.627},
      {"wave": "sawtooth", "freq": 232.56, "freqEnd": 43, "gain": 0.29, "decay": 0.6160000000000001, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 627.912, "freqEnd": 64.5, "q": 0.85}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 690, "freqEnd": 76, "q": 0.74}, "gain": 0.67, "decay": 1.4630000000000003, "delay": 0.025, "hold": 0.066},
      {"wave": "sine", "freq": 965, "freqEnd": 878.15, "gain": 0.18, "decay": 0.66, "delay": 0.037, "fm": {"ratio": 2.73, "depth": 1582.6, "decay": 0.2772}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3900, "freqEnd": 1755, "q": 1.1}, "gain": 0.34, "decay": 0.081, "attack": 0.001}
    ]},
    "bump": { "samples": {"set": "bump", "pitchRand": 0.8, "send": 0.06}, "gain": 0.52, "layers": [
      {"wave": "sine", "freq": 155, "freqEnd": 49.6, "gain": 0.67, "decay": 0.259, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sine", "freq": 318, "freqEnd": 289.38, "gain": 0.32, "decay": 0.19, "delay": 0, "fm": {"ratio": 2.73, "depth": 521.52, "decay": 0.0798}, "pitchRand": 0.046},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 755, "freqEnd": 130, "q": 0.8}, "gain": 0.54, "decay": 0.278}
    ]},
    "raid_alarm": { "samples": {"set": "alarm", "tuned": true, "send": 0.14} },
    "signal_note": { "samples": {"set": "signal", "tuned": true, "send": 0.35} },
    "alert": { "samples": {"set": "alert", "tuned": true, "send": 0.12} },
    "lock_acquired": { "samples": {"set": "ui_lock", "tuned": true, "send": 0.06} },
    "lock_released": { "samples": {"set": "ui_unlock", "tuned": true, "send": 0.04} },
    "player_destroyed": { "samples": {"set": "lost", "send": 0.3} },
    "respawn": { "samples": {"set": "reborn", "tuned": true, "send": 0.25} },
    "critical_sting": { "samples": {"set": "critical", "send": 0.25} },
    "heartbeat": { "samples": {"set": "heart"} },
    "ui_move": { "samples": {"set": "ui_move", "tuned": true, "send": 0.03}, "gain": 0.26, "layers": [
      {"wave": "sine", "freq": 554, "freqEnd": 554, "gain": 0.39, "decay": 0.079, "delay": 0, "fm": {"ratio": 2, "depth": 415.5, "decay": 0.052}},
      {"wave": "sine", "freq": 1108, "freqEnd": 1108, "gain": 0.34700000000000003, "decay": 0.079, "delay": 0.006, "fm": {"ratio": 2, "depth": 831, "decay": 0.052}}
    ]},
    "ui_confirm": { "samples": {"set": "ui_confirm", "tuned": true, "send": 0.08}, "gain": 0.34, "layers": [
      {"wave": "sine", "freq": 440, "freqEnd": 440, "gain": 0.39, "decay": 0.176, "delay": 0, "fm": {"ratio": 2, "depth": 330, "decay": 0.052}},
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.34700000000000003, "decay": 0.176, "delay": 0.038, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}},
      {"wave": "sine", "freq": 987, "freqEnd": 987, "gain": 0.30400000000000005, "decay": 0.176, "delay": 0.076, "fm": {"ratio": 2, "depth": 740.25, "decay": 0.052}}
    ]},
    "pickup_credits": { "samples": {"set": "loot_coin", "tuned": true, "send": 0.08}, "gain": 0.29, "layers": [
      {"wave": "sine", "freq": 1108, "freqEnd": 1108, "gain": 0.39, "decay": 0.154, "delay": 0, "fm": {"ratio": 2, "depth": 831, "decay": 0.052}},
      {"wave": "sine", "freq": 1661, "freqEnd": 1661, "gain": 0.34700000000000003, "decay": 0.154, "delay": 0.036, "fm": {"ratio": 2, "depth": 1245.75, "decay": 0.052}}
    ]},
    "pickup_scrap": { "samples": {"set": "loot_scrap", "pitchRand": 0.3, "send": 0.04}, "gain": 0.29, "layers": [
      {"wave": "sine", "freq": 554, "freqEnd": 554, "gain": 0.39, "decay": 0.13, "delay": 0, "fm": {"ratio": 2, "depth": 415.5, "decay": 0.052}},
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.34700000000000003, "decay": 0.13, "delay": 0.031, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}}
    ]},
    "pickup_iron": { "samples": {"set": "loot_iron", "pitchRand": 0.1, "tuned": true, "send": 0.06}, "gain": 0.31, "layers": [
      {"wave": "sine", "freq": 440, "freqEnd": 440, "gain": 0.39, "decay": 0.171, "delay": 0, "fm": {"ratio": 2, "depth": 330, "decay": 0.052}},
      {"wave": "sine", "freq": 880, "freqEnd": 880, "gain": 0.34700000000000003, "decay": 0.171, "delay": 0.029, "fm": {"ratio": 2, "depth": 660, "decay": 0.052}}
    ]},
    "pickup_crystal": { "samples": {"set": "loot_crystal", "tuned": true, "send": 0.12}, "gain": 0.31, "layers": [
      {"wave": "sine", "freq": 831, "freqEnd": 831, "gain": 0.39, "decay": 0.245, "delay": 0, "fm": {"ratio": 2, "depth": 623.25, "decay": 0.052}},
      {"wave": "sine", "freq": 1108, "freqEnd": 1108, "gain": 0.34700000000000003, "decay": 0.245, "delay": 0.041, "fm": {"ratio": 2, "depth": 831, "decay": 0.052}},
      {"wave": "sine", "freq": 1661, "freqEnd": 1661, "gain": 0.30400000000000005, "decay": 0.245, "delay": 0.082, "fm": {"ratio": 2, "depth": 1245.75, "decay": 0.052}}
    ]},
    "level_up": { "samples": {"set": "level", "tuned": true, "send": 0.24}, "gain": 0.49, "layers": [
      {"wave": "sine", "freq": 277, "freqEnd": 277, "gain": 0.39, "decay": 0.57, "delay": 0, "fm": {"ratio": 2, "depth": 207.75, "decay": 0.052}},
      {"wave": "sine", "freq": 415, "freqEnd": 415, "gain": 0.34700000000000003, "decay": 0.57, "delay": 0.071, "fm": {"ratio": 2, "depth": 311.25, "decay": 0.052}},
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.30400000000000005, "decay": 0.57, "delay": 0.142, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}},
      {"wave": "sine", "freq": 831, "freqEnd": 831, "gain": 0.261, "decay": 0.57, "delay": 0.21299999999999997, "fm": {"ratio": 2, "depth": 623.25, "decay": 0.052}},
      {"wave": "sine", "freq": 1108, "freqEnd": 1108, "gain": 0.21800000000000003, "decay": 0.57, "delay": 0.284, "fm": {"ratio": 2, "depth": 831, "decay": 0.052}}
    ]},
    "pickup_denied": { "samples": {"set": "ui_refused", "tuned": true, "send": 0.03} },
    "drone_grab": { "samples": {"set": "dr_grab", "pitchRand": 0.1, "tuned": true, "send": 0.03} },
    "drone_drill": { "samples": {"set": "dr_drill", "pitchRand": 0.8, "send": 0.02} },
    "drone_mend": { "samples": {"set": "dr_mend", "pitchRand": 0.05, "tuned": true, "send": 0.1} },
    "drone_support_on": { "samples": {"set": "dr_up", "pitchRand": 0.05, "tuned": true, "send": 0.08} },
    "drone_support_beat": { "samples": {"set": "dr_beat", "pitchRand": 0.05, "tuned": true, "send": 0.04} },
    "barrier_intercept": { "samples": {"set": "dr_tink", "pitchRand": 0.1, "tuned": true, "send": 0.1} },
    "barrier_broken": { "samples": {"set": "dr_shield_off", "pitchRand": 0.3, "send": 0.14} },
    "barrier_restored": { "samples": {"set": "dr_shield_on", "tuned": true, "send": 0.12} },
    "drone_deliver": { "samples": {"set": "dr_deliver", "tuned": true, "send": 0.06} },
    "cargo_full": { "samples": {"set": "ui_full", "tuned": true, "send": 0.06} },
    "civil_success": { "samples": {"set": "good", "tuned": true, "send": 0.16} },
    "civil_fail": { "samples": {"set": "bad", "tuned": true, "send": 0.16} },
    "dock": { "samples": {"set": "dock", "tuned": true, "send": 0.2}, "gain": 0.43, "layers": [
      {"wave": "sine", "freq": 180, "freqEnd": 57.6, "gain": 0.55, "decay": 0.2, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sine", "freq": 355, "freqEnd": 323.05, "gain": 0.28, "decay": 0.22, "delay": 0.032, "fm": {"ratio": 2.73, "depth": 582.1999999999999, "decay": 0.0924}, "pitchRand": 0.046},
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.24, "decay": 0.42, "delay": 0.053, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}},
      {"wave": "sine", "freq": 440, "freqEnd": 440, "gain": 0.29, "decay": 0.51, "delay": 0.16, "fm": {"ratio": 2, "depth": 330, "decay": 0.052}}
    ]},
    "jump": { "samples": {"set": "jump", "tuned": true, "send": 0.3}, "gain": 0.56, "layers": [
      {"wave": "sine", "freq": 137, "freqEnd": 43.84, "gain": 0.74, "decay": 0.71, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 330, "freqEnd": 4200, "q": 0.85}, "gain": 0.68, "decay": 1.03, "attack": 0.128, "hold": 0.089},
      {"wave": "sawtooth", "freq": 98, "freqEnd": 1210, "gain": 0.28, "decay": 0.94, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 264.6, "freqEnd": 1815, "q": 0.85}, "attack": 0.091},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 5300, "freqEnd": 220, "q": 1.04}, "gain": 0.49, "decay": 0.72, "delay": 0.37},
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.26, "decay": 0.69, "delay": 0.53, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}}
    ]},
    "undock": { "samples": {"set": "undock", "tuned": true, "send": 0.2}, "gain": 0.45, "layers": [
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 310, "freqEnd": 1430, "q": 0.8}, "gain": 0.37, "decay": 0.43},
      {"wave": "sine", "freq": 440, "freqEnd": 440, "gain": 0.28, "decay": 0.34, "delay": 0, "fm": {"ratio": 2, "depth": 330, "decay": 0.052}},
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.25, "decay": 0.4, "delay": 0.091, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}},
      {"wave": "sine", "freq": 880, "freqEnd": 880, "gain": 0.2, "decay": 0.47, "delay": 0.17, "fm": {"ratio": 2, "depth": 660, "decay": 0.052}}
    ]},
    "sell": { "samples": {"set": "ui_sell", "pitchRand": 0.15, "tuned": true, "send": 0.08} },
    "wreck": { "samples": {"set": "wreckage", "tuned": true, "send": 0.25} },
    "shot_cannon": { "samples": {"set": "cannon", "pitchRand": 0.12, "tuned": true, "send": 0.16}, "gain": 0.56, "layers": [
      {"wave": "sine", "freq": 162, "freqEnd": 51.84, "gain": 0.96, "decay": 0.37, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3350, "freqEnd": 1507.5, "q": 1.1}, "gain": 0.73, "decay": 0.092, "attack": 0.001},
      {"wave": "sawtooth", "freq": 360, "freqEnd": 60, "gain": 0.4, "decay": 0.232, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 972.0000000000001, "freqEnd": 90, "q": 0.85}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 560, "freqEnd": 91, "q": 1.2}, "gain": 0.5, "decay": 0.38, "delay": 0.022}
    ]},
    "shot_railgun": { "samples": {"set": "railgun", "pitchRand": 0.15, "tuned": true, "send": 0.2}, "gain": 0.61, "layers": [
      {"wave": "sine", "freq": 182, "freqEnd": 58.24, "gain": 0.93, "decay": 0.47, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 5100, "freqEnd": 230, "q": 0.8}, "gain": 0.68, "decay": 0.32},
      {"wave": "sine", "freq": 860, "freqEnd": 782.6, "gain": 0.29, "decay": 0.52, "delay": 0, "fm": {"ratio": 2.73, "depth": 1410.3999999999999, "decay": 0.2184}, "pitchRand": 0.046},
      {"wave": "sawtooth", "freq": 1960, "freqEnd": 112, "gain": 0.35, "decay": 0.33, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 5292, "freqEnd": 168, "q": 0.85}},
      {"wave": "sine", "freq": 1720, "freqEnd": 1565.2, "gain": 0.122, "decay": 0.69, "delay": 0.063, "fm": {"ratio": 2.73, "depth": 2820.7999999999997, "decay": 0.28979999999999995}, "pitchRand": 0.046}
    ]},
    "shot_missile": { "samples": {"set": "missile", "pitchRand": 0.2, "tuned": true, "send": 0.18}, "gain": 0.5, "layers": [
      {"wave": "sine", "freq": 162, "freqEnd": 51.84, "gain": 0.62, "decay": 0.226, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 750, "freqEnd": 3200, "q": 0.65}, "gain": 0.55, "decay": 0.36, "attack": 0.046, "hold": 0.031},
      {"wave": "sawtooth", "freq": 130, "freqEnd": 592, "gain": 0.24, "decay": 0.37, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 351, "freqEnd": 888, "q": 0.85}}
    ]},
    "charge_full": { "samples": {"set": "charge_full", "tuned": true, "send": 0.2} },
    "overheat": { "samples": {"set": "overheat", "pitchRand": 0.4, "send": 0.12} },
    "ability_wave": { "samples": {"set": "ab_wave", "pitchRand": 0.2, "tuned": true, "send": 0.28} },
    "ability_dash": { "samples": {"set": "dash", "pitchRand": 0.4, "send": 0.14}, "gain": 0.58, "layers": [
      {"wave": "sine", "freq": 206, "freqEnd": 65.92, "gain": 0.64, "decay": 0.23, "attack": 0.001, "pitchRand": 0.028},
      {"wave": "sawtooth", "freq": 122, "freqEnd": 460, "gain": 0.33, "decay": 0.282, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 329.40000000000003, "freqEnd": 690, "q": 0.85}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 650, "freqEnd": 5200, "q": 0.76}, "gain": 0.53, "decay": 0.26, "attack": 0.036},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 2800, "freqEnd": 260, "q": 0.73}, "gain": 0.55, "decay": 0.26, "delay": 0.084}
    ]},
    "ability_ready": { "samples": {"set": "ab_ready", "tuned": true, "send": 0.14} },
    "ability_tractor": { "samples": {"set": "ab_tractor", "pitchRand": 0.1, "tuned": true, "send": 0.16} },
    "ability_overcharge": { "samples": {"set": "ab_over", "pitchRand": 0.1, "tuned": true, "send": 0.18} },
    "ability_overcharge_end": { "samples": {"set": "ab_over_end", "pitchRand": 0.1, "tuned": true, "send": 0.14} },
    "ability_mark": { "samples": {"set": "ab_mark", "pitchRand": 0.1, "tuned": true, "send": 0.14} },
    "ability_probe": { "samples": {"set": "ab_probe", "pitchRand": 0.1, "tuned": true, "send": 0.3} },
    "weapon_cooled": { "samples": {"set": "cooled", "tuned": true, "send": 0.12} },
    "magic_reveal": { "samples": {"set": "reveal_magic", "tuned": true, "send": 0.24} },
    "momentum_tick": { "samples": {"set": "streak", "tuned": true, "send": 0.06} },
    "momentum_peak": { "samples": {"set": "streak_peak", "tuned": true, "send": 0.16} },
    "momentum_lost": { "samples": {"set": "streak_lost", "tuned": true, "send": 0.08} },
    "close_call": { "samples": {"set": "near", "pitchRand": 0.1, "tuned": true, "send": 0.2} },
    "ui_tab": { "samples": {"set": "ui_tab", "tuned": true, "send": 0.05}, "gain": 0.32, "layers": [
      {"wave": "sine", "freq": 554, "freqEnd": 554, "gain": 0.39, "decay": 0.134, "delay": 0, "fm": {"ratio": 2, "depth": 415.5, "decay": 0.052}},
      {"wave": "sine", "freq": 831, "freqEnd": 831, "gain": 0.34700000000000003, "decay": 0.134, "delay": 0.026, "fm": {"ratio": 2, "depth": 623.25, "decay": 0.052}}
    ]},
    "ui_sort": { "samples": {"set": "ui_sort", "tuned": true, "send": 0.03} },
    "ui_favorite": { "samples": {"set": "ui_star", "tuned": true, "send": 0.1} },
    "ui_deny": { "samples": {"set": "ui_deny", "pitchRand": 0.2, "send": 0.03}, "gain": 0.35, "layers": [
      {"wave": "sine", "freq": 294, "freqEnd": 294, "gain": 0.39, "decay": 0.162, "delay": 0, "fm": {"ratio": 2, "depth": 220.5, "decay": 0.052}},
      {"wave": "sine", "freq": 277, "freqEnd": 277, "gain": 0.34700000000000003, "decay": 0.162, "delay": 0.059, "fm": {"ratio": 2, "depth": 207.75, "decay": 0.052}}
    ]},
    "ui_close": { "samples": {"set": "ui_close", "tuned": true, "send": 0.06}, "gain": 0.29, "layers": [
      {"wave": "sine", "freq": 659, "freqEnd": 659, "gain": 0.39, "decay": 0.12, "delay": 0, "fm": {"ratio": 2, "depth": 494.25, "decay": 0.052}},
      {"wave": "sine", "freq": 440, "freqEnd": 440, "gain": 0.34700000000000003, "decay": 0.12, "delay": 0.041, "fm": {"ratio": 2, "depth": 330, "decay": 0.052}}
    ]},
    "unique_reveal": { "samples": {"set": "reveal_unique", "tuned": true, "send": 0.28} },
    "asteroid_clang": { "samples": {"set": "clang", "pitchRand": 0.2, "tuned": true, "send": 0.2} },
    "pickup_treasure": { "samples": {"set": "loot_treasure", "tuned": true, "send": 0.18} },
    "drop_treasure": { "samples": {"set": "drop_treasure", "tuned": true, "send": 0.18} },
    "pickup_magic": { "samples": {"set": "loot_magic", "tuned": true, "send": 0.18} },
    "pickup_unique": { "samples": {"set": "loot_unique", "tuned": true, "send": 0.26} },
    "drop_magic": { "samples": {"set": "drop_magic", "tuned": true, "send": 0.18} },
    "drop_unique": { "samples": {"set": "drop_unique", "tuned": true, "send": 0.28} },
    "shot_shard": { "samples": {"set": "shard", "pitchRand": 0.15, "tuned": true, "send": 0.12} },
    "shot_chill": { "samples": {"set": "chill", "pitchRand": 0.15, "tuned": true, "send": 0.14} },
    "part_break": { "samples": {"set": "shatter", "pitchRand": 0.3, "send": 0.22} },
    "shot_beam": { "samples": {"set": "beam", "pitchRand": 0.03, "tuned": true, "send": 0.06}, "gain": 0.32, "layers": [
      {"wave": "sawtooth", "freq": 227, "freqEnd": 196, "gain": 0.37, "decay": 0.196, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 612.9000000000001, "freqEnd": 294, "q": 0.85}},
      {"wave": "sine", "freq": 456, "freqEnd": 392, "gain": 0.28, "decay": 0.164, "fm": {"ratio": 2, "depth": 320, "decay": 0.14}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3400, "freqEnd": 780, "q": 0.8}, "gain": 0.29, "decay": 0.17}
    ]},
    "shot_laser": { "samples": {"set": "laser", "pitchRand": 0.1, "tuned": true, "send": 0.1}, "gain": 0.44, "layers": [
      {"wave": "sine", "freq": 1050, "freqEnd": 185, "gain": 0.4, "decay": 0.204, "fm": {"ratio": 2.01, "depth": 950, "decay": 0.09}},
      {"wave": "sawtooth", "freq": 415, "freqEnd": 110, "gain": 0.3, "decay": 0.169, "pitchRand": 0.034, "filter": {"type": "lowpass", "freq": 1120.5, "freqEnd": 165, "q": 0.85}},
      {"wave": "noise", "filter": {"type": "bandpass", "freq": 3800, "freqEnd": 1710, "q": 1.1}, "gain": 0.25, "decay": 0.046, "attack": 0.001}
    ]},
    "enemy_flee": { "samples": {"set": "flee", "pitchRand": 0.3, "tuned": true, "send": 0.16} },
    "lock_warning": { "samples": {"set": "lock_warning", "tuned": true, "send": 0.06} },
    "missile_ping": { "samples": {"set": "missile_ping", "tuned": true} },
    "hit_refused": { "samples": {"set": "refused", "pitchRand": 0.5, "send": 0.05} },
    "hit_fire": { "samples": {"set": "hit_fire", "pitchRand": 0.7, "send": 0.06} },
    "hit_ice": { "samples": {"set": "hit_ice", "pitchRand": 0.7, "send": 0.06} },
    "hit_electric": { "samples": {"set": "hit_electric", "pitchRand": 0.7, "send": 0.06} },
    "hit_plasma": { "samples": {"set": "hit_plasma", "pitchRand": 0.7, "send": 0.06} },
    "hit_resisted": { "samples": {"set": "resisted", "pitchRand": 0.4, "send": 0.04} },
    "hit_weak": { "samples": {"set": "weak", "pitchRand": 0.1, "tuned": true, "send": 0.14} },
    "shot_tint_fire": { "samples": {"set": "tint_fire", "pitchRand": 1, "send": 0.03} },
    "shot_tint_ice": { "samples": {"set": "tint_ice", "pitchRand": 1, "send": 0.03} },
    "shot_tint_electric": { "samples": {"set": "tint_electric", "pitchRand": 1, "send": 0.03} },
    "shot_tint_plasma": { "samples": {"set": "tint_plasma", "pitchRand": 1, "send": 0.03} },
    "status_burn_on": { "samples": {"set": "burn_on", "pitchRand": 0.5, "send": 0.1} },
    "status_burn_tick": { "samples": {"set": "burn_tick", "pitchRand": 1, "send": 0.02} },
    "status_burn_off": { "samples": {"set": "burn_off", "pitchRand": 0.5, "send": 0.08} },
    "status_chill_on": { "samples": {"set": "chill_on", "pitchRand": 0.1, "tuned": true, "send": 0.16} },
    "status_chill_off": { "samples": {"set": "chill_off", "pitchRand": 0.1, "tuned": true, "send": 0.1} },
    "status_freeze_on": { "samples": {"set": "freeze_on", "pitchRand": 0.1, "tuned": true, "send": 0.18} },
    "status_thaw": { "samples": {"set": "thaw", "pitchRand": 0.1, "tuned": true, "send": 0.12} },
    "status_shatter": { "samples": {"set": "ice_break", "pitchRand": 0.3, "send": 0.2} },
    "status_shock_on": { "samples": {"set": "shock_on", "pitchRand": 0.6, "send": 0.1} },
    "status_shock_off": { "samples": {"set": "shock_off", "pitchRand": 0.6, "send": 0.05} },
    "status_alarm": { "samples": {"set": "status_alarm", "tuned": true, "send": 0.06} },
    "ability_generic": { "samples": {"set": "ab_generic", "pitchRand": 0.1, "tuned": true, "send": 0.14} },
    "ability_generic_end": { "samples": {"set": "ab_end", "pitchRand": 0.1, "tuned": true, "send": 0.1} },
    "ability_tractor_end": { "samples": {"set": "ab_end", "pitch": -5, "pitchRand": 0.1, "tuned": true, "send": 0.12} },
    "ability_mark_end": { "samples": {"set": "ab_end", "gain": 0.708, "pitch": 5, "pitchRand": 0.1, "tuned": true, "send": 0.1} },
    "ability_probe_scan": { "samples": {"set": "ab_scan", "pitchRand": 0.1, "tuned": true, "send": 0.16} },
    "ability_probe_end": { "samples": {"set": "ab_end", "gain": 0.891, "pitchRand": 0.1, "tuned": true, "send": 0.14} },
    "drone_chain": { "samples": {"set": "spark", "gain": 0.708, "pitchRand": 1, "send": 0.04} },
    "drone_lost": { "samples": {"set": "dr_lost", "pitchRand": 0.2, "send": 0.16} },
    "drone_mend_on": { "samples": {"set": "dr_up", "gain": 0.891, "pitchRand": 0.05, "tuned": true, "send": 0.08} },
    "drone_mend_cut": { "samples": {"set": "dr_down", "gain": 0.794, "pitch": 5, "pitchRand": 0.1, "tuned": true, "send": 0.04} },
    "drone_support_off": { "samples": {"set": "dr_down", "gain": 0.631, "pitchRand": 0.05, "tuned": true, "send": 0.05} },
    "drone_recall": { "samples": {"set": "dr_up", "gain": 1.778, "pitch": 7, "tuned": true, "send": 0.06} },
    "drone_release": { "samples": {"set": "dr_down", "gain": 1.778, "pitch": 7, "tuned": true, "send": 0.06} },
    "ally_down": { "samples": {"set": "ally_down", "pitchRand": 0.1, "tuned": true, "send": 0.08} },
    "ally_back": { "samples": {"set": "ally_back", "pitchRand": 0.1, "tuned": true, "send": 0.08} },
    "ability_surge": { "samples": {"set": "ab_surge", "pitchRand": 0.1, "tuned": true, "send": 0.16} },
    "ability_surge_end": { "samples": {"set": "ab_end", "gain": 0.891, "pitch": 3, "pitchRand": 0.1, "tuned": true, "send": 0.1} },
    "ability_broadside": { "samples": {"set": "ab_broadside", "pitchRand": 0.2, "send": 0.24} },
    "shot_rotary": {"samples": {"set": "rotary", "pitchRand": 0.2, "tuned": true, "send": 0.03}},
    "shot_burst": {"samples": {"set": "burst", "pitchRand": 0.15, "tuned": true, "send": 0.07}},
    "shot_scatter": {"samples": {"set": "scatter", "pitchRand": 0.3, "tuned": true, "send": 0.1}},
    "shot_flak": {"samples": {"set": "flak", "pitchRand": 0.3, "tuned": true, "send": 0.14}},
    "shot_piercer": {"samples": {"set": "piercer", "pitchRand": 0.12, "tuned": true, "send": 0.18}},
    "shot_scythe": {"samples": {"set": "scythe", "pitchRand": 0.2, "tuned": true, "send": 0.14}},
    "shot_siege": {"samples": {"set": "siege", "pitchRand": 0.12, "tuned": true, "send": 0.24}},
    "shot_prism": {"samples": {"set": "prism", "pitchRand": 0.08, "tuned": true, "send": 0.14}},
    "shot_abyss": {"samples": {"set": "abyss", "pitchRand": 0.05, "tuned": true, "send": 0.08}},
    "shot_swarm": {"samples": {"set": "swarm", "pitchRand": 0.3, "tuned": true, "send": 0.14}},
    "shot_sheen_magic": {"samples": {"set": "sheen_magic", "pitchRand": 0.05, "tuned": true, "send": 0.1}},
    "shot_sheen_rare": {"samples": {"set": "sheen_rare", "pitchRand": 0.05, "tuned": true, "send": 0.14}},
    "shot_sheen_unique": {"samples": {"set": "sheen_unique", "pitchRand": 0.05, "tuned": true, "send": 0.2}},
    "shot_arc": { "samples": {"set": "arc", "pitchRand": 0.3, "tuned": true, "send": 0.08} },
    "shot_mortar": { "samples": {"set": "mortar", "pitchRand": 0.2, "tuned": true, "send": 0.2} },
    "shot_flamer": { "samples": {"set": "flamer", "pitchRand": 0.8, "send": 0.04} },
    "shot_cryo": { "samples": {"set": "cryo", "pitchRand": 0.05, "tuned": true, "send": 0.06} },
    "shot_bell": { "samples": {"set": "foe_bell", "pitchRand": 0.1, "tuned": true, "send": 0.16} },
    "shot_ember": { "samples": {"set": "ember", "pitchRand": 0.8, "send": 0.08} },
    "shot_coin": { "samples": {"set": "coin", "pitchRand": 0.1, "tuned": true, "send": 0.08} },
    "shot_wet": { "samples": {"set": "wet", "pitchRand": 0.6, "send": 0.1} },
    "shot_iron": { "samples": {"set": "iron", "pitchRand": 0.4, "send": 0.14} },
    "shot_page": { "samples": {"set": "page", "pitchRand": 0.6, "send": 0.06} },
    "shot_spark": { "samples": {"set": "spark", "pitchRand": 0.8, "send": 0.06} },
    "explosion_boss": { "samples": {"set": "boom_boss", "pitch": 1.4, "send": 0.34} },
    "rock_small": { "samples": {"set": "rock", "gain": 0.794, "pitch": 4, "pitchRand": 0.8, "send": 0.12} },
    "rock_medium": { "samples": {"set": "rock", "pitch": -1, "pitchRand": 0.6, "send": 0.16} },
    "rock_large": { "samples": {"set": "rock_big", "pitchRand": 0.4, "send": 0.24} },
    "mission_ready": { "samples": {"set": "ready", "tuned": true, "send": 0.2} },
    "discovery": { "samples": {"set": "discovery", "tuned": true, "send": 0.28} },
    "liberated": { "samples": {"set": "liberated", "tuned": true, "send": 0.3} },
    "liberation_ready": { "samples": {"set": "port_ready", "tuned": true, "send": 0.28} },
    "felled": { "samples": {"set": "felled", "tuned": true, "send": 0.3} },
    "drone_gained": { "samples": {"set": "companion", "tuned": true, "send": 0.2} },
    "upgraded": { "samples": {"set": "upgraded", "tuned": true, "send": 0.18} },
    "revealed": { "samples": {"set": "reveal", "tuned": true, "send": 0.2} },
    "fragment": { "samples": {"set": "fragment", "tuned": true, "send": 0.32} },
    "boss_encounter": { "samples": {"set": "boss_in", "tuned": true, "send": 0.28} },
    "boss_omen": { "samples": {"set": "omen", "tuned": true, "send": 0.3} },
    "wave": { "samples": {"set": "wave", "tuned": true, "send": 0.2} },
    "challenge_start": { "samples": {"set": "wave", "pitch": -2, "tuned": true, "send": 0.24} },
    "ambush": { "samples": {"set": "ambush", "tuned": true, "send": 0.16} },
    "boss_wake": { "samples": {"set": "boss_wake", "tuned": true, "send": 0.24} },
    "raid_captain": { "samples": {"set": "captain", "tuned": true, "send": 0.26} },
    "mission_failed": { "samples": {"set": "failed", "tuned": true, "send": 0.22} },
    "challenge_leaving": { "samples": {"set": "leaving", "tuned": true, "send": 0.12} },
    "raid_won": { "samples": {"set": "won", "gain": 1.122, "pitch": -2, "tuned": true, "send": 0.3} },
    "raid_held": { "samples": {"set": "held", "tuned": true, "send": 0.24} },
    "raid_wing": { "samples": {"set": "wing", "tuned": true, "send": 0.22} },
    "found": { "samples": {"set": "found", "tuned": true, "send": 0.26} },
    "buy": { "samples": {"set": "ui_buy", "tuned": true, "send": 0.12} },
    "equip": { "samples": {"set": "ui_equip", "pitchRand": 0.1, "tuned": true, "send": 0.08} },
    "salute": { "samples": {"set": "salute", "tuned": true, "send": 0.3} },
    "zone_warning": { "samples": {"set": "zone_warning", "tuned": true, "send": 0.26} },
    "boss_phase": { "samples": {"set": "boss_phase", "tuned": true, "send": 0.26} },
    "boss_roar": { "samples": {"set": "boss_phase", "pitch": -3, "tuned": true, "send": 0.3} },
    "challenge_won": { "samples": {"set": "won", "tuned": true, "send": 0.24} },
    "hit_crit": { "samples": {"set": "crit", "pitchRand": 0.1, "tuned": true, "send": 0.12} }
  }
}
`,t=`# Visual columns only. Distinct skies, mineral edges, movement and weather at sector scale.
id,nebulaA,nebulaB,base,nebula,stars,dust,grid,silhouette,rock,rockCore,rockFill,rockHot,map,ambient,ambientColor,ambientDensity,weather,weatherColor,weatherEvery
haven,#441583,#113d85,#040010,0.62,#ceefff,#8cbfff,#32217c,#818fff,#9f5bff,#e6daff,0.075,#ff9952,#00f5ff,motes,#61ddff,0.21,none,#ffffff,0
rust,#984012,#3b0f55,#0a0307,0.55,#ffdb9d,#e88136,#663022,#cd5938,#ff8035,#ffd7b0,0.13,#fff485,#ed7737,ash,#ff9041,0.74,dust,#ff822d,25
ember,#bf0624,#4a0a4e,#0e0005,0.62,#ff9765,#ff471e,#82142a,#ff5e19,#ff4825,#ffdeb1,0.12,#fff288,#ff3831,embers,#ff6025,0.94,firestorm,#ff410e,21
frost,#0068b8,#123679,#000a1c,0.5,#eeffff,#93edff,#116394,#a3e7ff,#6bdeff,#ffffff,0.14,#ffffff,#62ceff,snow,#dfffff,0.88,blizzard,#9cefff,25
storm,#6400f0,#3a12f5,#050014,2,#e2d6ff,#ab6bff,#542cb8,#bda2ff,#af68ff,#ffeaff,0.09,#fff82c,#994bff,sparks,#fff545,0.74,lightning,#efe2ff,14
plasma,#c60076,#57003d,#0e0014,0.62,#ffb0ed,#ff40ae,#86005f,#ff5fde,#ff28ae,#ffe1fe,0.12,#fff794,#ff29b9,motes,#ff46c9,0.82,flare,#ff28d3,21
void,#18233c,#080919,#010108,0.35,#8d9ebf,#637c92,#10132d,#435276,#697baa,#dce4ff,0.03,#ffb041,#667196,none,#ffffff,0,none,#ffffff,0
gold,#a05c00,#4a1470,#0a0406,0.5,#fff9c2,#ffd42a,#615417,#ffc12b,#ffcf18,#fff9cd,0.11,#ffffff,#ffd421,sparks,#ffea68,0.43,flare,#ffe044,31
iron,#173755,#2c1c6a,#040812,0.52,#b9d6f5,#758fb3,#344b65,#80a9cb,#81a4bf,#d6efff,0.18,#ff781a,#839cb5,sparks,#ff7512,0.93,dust,#a1b0cc,28
reef,#008159,#0a3c8c,#000c10,0.5,#a6ffdf,#44f0d8,#086655,#18d092,#34fccc,#dffffa,0.09,#ff64bf,#0bebb0,motes,#ff43b4,0.76,flare,#ff45b5,28
prism,#a329cb,#0372bc,#060214,0.72,#f7d8ff,#95fbff,#6934ba,#ee7aff,#eb85ff,#ffffff,0.13,#31ffff,#ed84ff,snow,#72ffff,0.49,flare,#ec70ff,23
graveyard,#355718,#1c2360,#030808,0.44,#cdedb3,#90aa62,#3c5920,#86ae3a,#a8cf58,#edffc9,0.14,#ffa345,#9ac84b,ash,#a1cd58,0.84,dust,#b1cf68,34
maw,#670c27,#370471,#080009,0.72,#ff9168,#9d35ff,#450d44,#f23b57,#b83779,#ffccde,0.16,#ff670c,#c23265,embers,#bc58ff,0.69,flare,#ff4d12,18
sanctum,#6a5426,#087f79,#020c10,0.5,#fff4d9,#76ffe3,#336355,#e1dd86,#ede390,#ffffed,0.08,#78ffec,#a2ffe0,motes,#fff1ac,0.36,flare,#95ffdf,30
veil,#7a4fb0,#5943a3,#0a0718,0.55,#f3ecff,#e5cbff,#4b3860,#dbc9ff,#cfb4ff,#ffffff,0.08,#fff2ff,#d4bbff,ash,#eaddff,0.55,blizzard,#dcc5ff,34
`,n=`# UV paint on indigo. Inherit hostile fire, telegraphs, vitals, loot and mission colors.
table,key,color
palette,background,#050011
palette,grid,#38207d
palette,gridMajor,#5932d6
palette,player,#00f5ff
palette,playerCore,#f1ffff
palette,thruster,#ff5900
palette,shot,#fff586
palette,asteroid,#ac71ff
palette,asteroidHot,#ff9c38
palette,spark,#ffdb54
palette,debris,#8964ff
palette,uiAccent,#22f8ff
palette,uiText,#f1f2ff
palette,uiMuted,#b6b3e9
palette,uiDim,#867ec0
palette,uiInk,#0a0320
palette,uiSlab,#1d0c5a
palette,uiEdge,#6b3dff
palette,uiPaint,#ff1493
renderBackground,lightSky,#87efff
renderBackground,lightOrange,#ff82d2
renderNebula,deepIndigo,#441583
renderNebula,deepSky,#113d85
renderNebula,darkGrey,@palette.background
renderRegionBackdrop,dustTint,#4e3199
renderRegionBackdrop,silhouetteTint,#36306a
uiMapBackground,darkGrey,@palette.background
uiMapFrame,lightBlue,#9b96ff
uiMapJumpNet,color,#88faff
uiMapPanel,lightSky,#aacbff
uiTreeBackdrop,darkGrey,@palette.background
uiTreeSections,cyan,@palette.uiAccent
uiTreeSections,orange,#ff9142
uiTreeSections,lightViolet,#d193ff
`,r=`{
  "name": "Blacklight",
  "format": 1,
  "uses": ["sprite"]
}
`,i=`{
  "pulse": { "length": 1.3, "scale": 1.52, "saturation": 1.25, "brightness": 1.12 },
  "bolt": { "scale": 1.18, "brightness": 1.2 },
  "railgun": { "scale": 1.2, "brightness": 1.16 }
}
`,a=`{
  "bloom": { "threshold": 0.47, "bloomScale": 0.64, "brightness": 1, "blur": 5, "quality": 2 }
}
`,o=`{
  "hulls": {
    "scout": { "kind": "sprite", "file": "scout.webp", "scale": 1.7, "halo": 0.55 },
    "vanguard": { "kind": "sprite", "file": "vanguard.webp", "scale": 1.88, "halo": 0.55 },
    "dart": { "kind": "sprite", "file": "dart.webp", "scale": 1.66, "halo": 0.55 },
    "badger": { "kind": "sprite", "file": "badger.webp", "scale": 1.85, "halo": 0.55 },
    "albatross": { "kind": "sprite", "file": "albatross.webp", "scale": 1.95, "halo": 0.55 },
    "breakwater": { "kind": "sprite", "file": "breakwater.webp", "scale": 1.88, "halo": 0.55 },
    "stiletto": { "kind": "sprite", "file": "stiletto.webp", "scale": 1.66, "halo": 0.55 },
    "armadillo": { "kind": "sprite", "file": "armadillo.webp", "scale": 1.85, "halo": 0.55 },
    "peregrine": { "kind": "sprite", "file": "peregrine.webp", "scale": 1.91, "halo": 0.55 },
    "condor": { "kind": "sprite", "file": "condor.webp", "scale": 1.82, "halo": 0.55 },
    "quetzal": { "kind": "sprite", "file": "quetzal.webp", "scale": 1.72, "halo": 0.55 },
    "citadel": { "kind": "sprite", "file": "citadel.webp", "scale": 1.88, "halo": 0.55 },
    "colossus": { "kind": "sprite", "file": "colossus.webp", "scale": 1.88, "halo": 0.55 },
    "leviathan": { "kind": "sprite", "file": "leviathan.webp", "scale": 1.88, "halo": 0.55 },
    "rapier": { "kind": "sprite", "file": "rapier.webp", "scale": 1.66, "halo": 0.55 },
    "sabre": { "kind": "sprite", "file": "sabre.webp", "scale": 1.66, "halo": 0.55 },
    "moonblade": { "kind": "sprite", "file": "moonblade.webp", "scale": 1.66, "halo": 0.55 },
    "scarab": { "kind": "sprite", "file": "scarab.webp", "scale": 1.85, "halo": 0.55 },
    "golem": { "kind": "sprite", "file": "golem.webp", "scale": 1.85, "halo": 0.55 },
    "behemoth": { "kind": "sprite", "file": "behemoth.webp", "scale": 1.85, "halo": 0.55 },
    "matriarch": { "kind": "sprite", "file": "matriarch.webp", "scale": 1.91, "halo": 0.55 },
    "arcship": { "kind": "sprite", "file": "arcship.webp", "scale": 1.91, "halo": 0.55 },
    "mothership": { "kind": "sprite", "file": "mothership.webp", "scale": 1.91, "halo": 0.55 },
    "gunship": { "kind": "sprite", "file": "gunship.webp", "scale": 1.9, "halo": 0.55 },
    "dreadnought": { "kind": "sprite", "file": "dreadnought.webp", "scale": 1.9, "halo": 0.55 },
    "sunhammer": { "kind": "sprite", "file": "sunhammer.webp", "scale": 1.9, "halo": 0.55 },
    "tern": { "kind": "sprite", "file": "tern.webp", "scale": 1.65, "halo": 0.55 },
    "aegis": { "kind": "sprite", "file": "aegis.webp", "scale": 1.86, "halo": 0.55 },
    "reaper": { "kind": "sprite", "file": "reaper.webp", "scale": 1.66, "halo": 0.55 },
    "mammoth": { "kind": "sprite", "file": "mammoth.webp", "scale": 1.85, "halo": 0.55 },
    "empress": { "kind": "sprite", "file": "empress.webp", "scale": 1.91, "halo": 0.55 },
    "patrol": { "kind": "sprite", "file": "fleet-patrol.webp", "scale": 1.165, "halo": 0.35, "tint": true, "engines": [ [ -1.055, 0.26, 0.15 ], [ -1.055, -0.26, 0.15 ] ] },
    "interceptor": { "kind": "sprite", "file": "fleet-interceptor.webp", "scale": 1.5, "halo": 0.35, "tint": true, "engines": [ [ -0.942, 0.2, 0.14 ], [ -0.942, -0.2, 0.14 ] ] },
    "guardian": { "kind": "sprite", "file": "fleet-guardian.webp", "scale": 1.145, "halo": 0.35, "tint": true, "engines": [ [ -1.035, 0.32, 0.15 ], [ -1.035, -0.32, 0.15 ] ] },
    "swarmer": { "kind": "sprite", "file": "fleet-swarmer.webp", "scale": 1.3, "halo": 0.35, "tint": true, "engines": [ [ -0.641, 0, 0.17 ] ] },
    "linker": { "kind": "sprite", "file": "fleet-linker.webp", "scale": 1.22, "halo": 0.35, "tint": true, "engines": [] },
    "support_drone": { "kind": "sprite", "file": "fleet-support_drone.webp", "scale": 1.2, "halo": 0.35, "tint": true, "engines": [ [ -0.981, 0, 0.17 ] ] },
    "marksman": { "kind": "sprite", "file": "fleet-marksman.webp", "scale": 1.95, "halo": 0.35, "tint": true, "engines": [ [ -1.122, 0.3, 0.14 ], [ -1.122, -0.3, 0.14 ] ] },
    "rimecaster": { "kind": "sprite", "file": "fleet-rimecaster.webp", "scale": 1.6, "halo": 0.35, "tint": true, "engines": [ [ -0.969, 0.18, 0.13 ], [ -0.969, -0.18, 0.13 ] ] },
    "rammer": { "kind": "sprite", "file": "fleet-rammer.webp", "scale": 1.38, "halo": 0.35, "tint": true, "engines": [ [ -1.101, 0.34, 0.17 ], [ -1.101, -0.34, 0.17 ] ] },
    "stoker": { "kind": "sprite", "file": "fleet-stoker.webp", "scale": 1.12, "halo": 0.35, "tint": true, "engines": [] },
    "hunter": { "kind": "sprite", "file": "fleet-hunter.webp", "scale": 1.4, "halo": 0.35, "tint": true, "engines": [ [ -1.002, 0.22, 0.14 ], [ -1.002, -0.22, 0.14 ] ] },
    "drover": { "kind": "sprite", "file": "fleet-drover.webp", "scale": 1.32, "halo": 0.35, "tint": true, "engines": [ [ -1.208, 0.36, 0.16 ], [ -1.208, -0.36, 0.16 ] ] },
    "sentry": { "kind": "sprite", "file": "fleet-sentry.webp", "scale": 1.66, "halo": 0.35, "tint": true, "engines": [] },
    "ironclad": { "kind": "sprite", "file": "fleet-ironclad.webp", "scale": 1.5, "halo": 0.35, "tint": true, "engines": [ [ -1.334, 0.0, 0.18 ], [ -1.321, 0.56, 0.17 ], [ -1.321, -0.56, 0.17 ] ] },
    "frostlayer": { "kind": "sprite", "file": "fleet-frostlayer.webp", "scale": 1.32, "halo": 0.35, "tint": true, "engines": [ [ -1.042, 0.24, 0.14 ], [ -1.042, -0.24, 0.14 ] ] },
    "demolisher": { "kind": "sprite", "file": "fleet-demolisher.webp", "scale": 1.64, "halo": 0.35, "tint": true, "engines": [ [ -1.341, 0.0, 0.17 ], [ -1.341, 0.44, 0.17 ], [ -1.341, -0.44, 0.17 ] ] },
    "squall": { "kind": "sprite", "file": "fleet-squall.webp", "scale": 1.5, "halo": 0.35, "tint": true, "engines": [ [ -0.996, 0.14, 0.12 ], [ -0.996, -0.14, 0.12 ] ] },
    "polyp": { "kind": "sprite", "file": "fleet-polyp.webp", "scale": 1.6, "halo": 0.35, "tint": true, "engines": [] },
    "parhelion": { "kind": "sprite", "file": "fleet-parhelion.webp", "scale": 2.02, "halo": 0.35, "tint": true, "engines": [ [ -1.129, 0.2, 0.13 ], [ -1.129, -0.2, 0.13 ] ] },
    "reassembler": { "kind": "sprite", "file": "fleet-reassembler.webp", "scale": 1.44, "halo": 0.35, "tint": true, "engines": [ [ -1.328, 0.0, 0.16 ], [ -1.328, 0.5, 0.16 ], [ -1.328, -0.5, 0.16 ] ] },
    "graviton": { "kind": "sprite", "file": "fleet-graviton.webp", "scale": 1.24, "halo": 0.35, "tint": true, "engines": [ [ -1.129, 0, 0.13 ] ] },
    "sexton": { "kind": "sprite", "file": "fleet-sexton.webp", "scale": 1.3, "halo": 0.35, "tint": true, "engines": [ [ -1.148, 0.32, 0.16 ], [ -1.148, -0.32, 0.16 ] ] },
    "wraith": { "kind": "sprite", "file": "fleet-wraith.webp", "scale": 1.7, "halo": 0.35, "tint": true, "engines": [] },
    "boarder": { "kind": "sprite", "file": "fleet-boarder.webp", "scale": 1.46, "halo": 0.35, "tint": true, "engines": [ [ -1.281, 0.34, 0.17 ], [ -1.281, -0.34, 0.17 ] ] },
    "ark_parasite": { "kind": "sprite", "file": "fleet-ark_parasite.webp", "scale": 1.5, "halo": 0.35, "tint": true, "engines": [ [ -1.001, 0.0, 0.17 ] ] },
    "pira_egg": { "kind": "sprite", "file": "fleet-pira_egg.webp", "scale": 1.25, "halo": 0.35, "tint": true, "engines": [] },
    "archive_shelf": { "kind": "sprite", "file": "fleet-archive_shelf.webp", "scale": 1.86, "halo": 0, "engines": [] },
    "ark_segment": { "kind": "sprite", "file": "fleet-ark_segment.webp", "scale": 1.5, "halo": 0, "engines": [] },
    "chimera_prism": { "kind": "sprite", "file": "fleet-chimera_prism.webp", "scale": 2.6, "halo": 0, "engines": [] },
    "collector_vitrine": { "kind": "sprite", "file": "fleet-collector_vitrine.webp", "scale": 1.24, "halo": 0, "engines": [] },
    "ferro_belt": { "kind": "sprite", "file": "fleet-ferro_belt.webp", "scale": 2.08, "halo": 0, "engines": [] },
    "ferro_turret": { "kind": "sprite", "file": "fleet-ferro_turret.webp", "scale": 1.86, "halo": 0, "engines": [] },
    "glacia_crystal": { "kind": "sprite", "file": "fleet-glacia_crystal.webp", "scale": 1.86, "halo": 0, "engines": [] },
    "gravida_lens": { "kind": "sprite", "file": "fleet-gravida_lens.webp", "scale": 1.4, "halo": 0, "engines": [] },
    "hive_mouth": { "kind": "sprite", "file": "fleet-hive_mouth.webp", "scale": 1.26, "halo": 0, "engines": [] },
    "kesh_coffer": { "kind": "sprite", "file": "fleet-kesh_coffer.webp", "scale": 1.22, "halo": 0, "engines": [] },
    "moon_battery": { "kind": "sprite", "file": "fleet-moon_battery.webp", "scale": 1.92, "halo": 0, "engines": [] },
    "moon_generator": { "kind": "sprite", "file": "fleet-moon_generator.webp", "scale": 1.12, "halo": 0, "engines": [] },
    "moon_hangar": { "kind": "sprite", "file": "fleet-moon_hangar.webp", "scale": 1.54, "halo": 0, "engines": [] },
    "nemesia_magnet": { "kind": "sprite", "file": "fleet-nemesia_magnet.webp", "scale": 1.2, "halo": 0, "engines": [] },
    "nemesia_plate": { "kind": "sprite", "file": "fleet-nemesia_plate.webp", "scale": 1.78, "halo": 0, "engines": [] },
    "talasa_tentacle": { "kind": "sprite", "file": "fleet-talasa_tentacle.webp", "scale": 8.0, "halo": 0, "engines": [] },
    "tess_turret": { "kind": "sprite", "file": "fleet-tess_turret.webp", "scale": 1.72, "halo": 0, "engines": [] },
    "volta_unit": { "kind": "sprite", "file": "fleet-volta_unit.webp", "scale": 1.7, "halo": 0, "engines": [] },
    "chimera_copy": { "kind": "sprite", "file": "fleet-chimera.webp", "scale": 1.95, "halo": 0, "engines": [] },
    "drone_gun": { "kind": "sprite", "file": "fleet-drone_gun.webp", "scale": 1.84, "halo": 0.2, "engines": [ [ -1.081, 0, 0.17 ] ] },
    "drone_collector": { "kind": "sprite", "file": "fleet-drone_collector.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -0.942, 0.3, 0.14 ], [ -0.942, -0.3, 0.14 ] ] },
    "drone_miner": { "kind": "sprite", "file": "fleet-drone_miner.webp", "scale": 1.3, "halo": 0.2, "engines": [ [ -1.115, 0.32, 0.15 ], [ -1.115, -0.32, 0.15 ] ] },
    "drone_mender": { "kind": "sprite", "file": "fleet-drone_mender.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -1.028, 0, 0.16 ] ] },
    "drone_bulwark": { "kind": "sprite", "file": "fleet-drone_bulwark.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -1.048, 0.3, 0.16 ], [ -1.048, -0.3, 0.16 ] ] },
    "drone_mantis": { "kind": "sprite", "file": "fleet-drone_mantis.webp", "scale": 1.92, "halo": 0.2, "engines": [ [ -1.061, 0, 0.17 ] ] },
    "drone_termite": { "kind": "sprite", "file": "fleet-drone_termite.webp", "scale": 1.42, "halo": 0.2, "engines": [ [ -1.075, 0.34, 0.15 ], [ -1.075, -0.34, 0.15 ] ] },
    "drone_heron": { "kind": "sprite", "file": "fleet-drone_heron.webp", "scale": 1.52, "halo": 0.2, "engines": [ [ -1.255, 0, 0.15 ] ] },
    "drone_pangolin": { "kind": "sprite", "file": "fleet-drone_pangolin.webp", "scale": 1.38, "halo": 0.2, "engines": [ [ -1.188, 0.3, 0.16 ], [ -1.188, -0.3, 0.16 ] ] },
    "drone_hummingbird": { "kind": "sprite", "file": "fleet-drone_hummingbird.webp", "scale": 1.74, "halo": 0.2, "engines": [ [ -1.022, 0, 0.14 ] ] },
    "drone_pelican": { "kind": "sprite", "file": "fleet-drone_pelican.webp", "scale": 2.0, "halo": 0.2, "engines": [ [ -1.281, 0.36, 0.17 ], [ -1.281, -0.36, 0.17 ] ] },
    "drone_scorpion": { "kind": "sprite", "file": "fleet-drone_scorpion.webp", "scale": 1.82, "halo": 0.2, "engines": [ [ -1.341, 0, 0.17 ] ] },
    "drone_ibis": { "kind": "sprite", "file": "fleet-drone_ibis.webp", "scale": 1.82, "halo": 0.2, "engines": [ [ -1.215, 0, 0.15 ] ] },
    "drone_tortoise": { "kind": "sprite", "file": "fleet-drone_tortoise.webp", "scale": 1.34, "halo": 0.2, "engines": [ [ -1.068, 0.28, 0.16 ], [ -1.068, -0.28, 0.16 ] ] },
    "ally_battleship": { "kind": "sprite", "file": "fleet-ally_battleship.webp", "scale": 1.7, "halo": 0.2, "engines": [ [ -1.295, 0.2, 0.15 ], [ -1.295, -0.2, 0.15 ] ] },
    "ally_chispazo": { "kind": "sprite", "file": "fleet-ally_chispazo.webp", "scale": 1.66, "halo": 0.2, "engines": [ [ -1.082, 0.18, 0.14 ], [ -1.082, -0.18, 0.14 ] ] },
    "ally_choir": { "kind": "sprite", "file": "fleet-ally_choir.webp", "scale": 1.46, "halo": 0.2, "engines": [ [ -1.055, 0.22, 0.15 ], [ -1.055, -0.22, 0.15 ] ] },
    "ally_fishers": { "kind": "sprite", "file": "fleet-ally_fishers.webp", "scale": 1.34, "halo": 0.2, "engines": [ [ -1.135, 0.24, 0.15 ], [ -1.135, -0.24, 0.15 ] ] },
    "ally_forgers": { "kind": "sprite", "file": "fleet-ally_forgers.webp", "scale": 1.36, "halo": 0.2, "engines": [ [ -1.181, 0.34, 0.17 ], [ -1.181, -0.34, 0.17 ] ] },
    "ally_korva": { "kind": "sprite", "file": "fleet-ally_korva.webp", "scale": 1.54, "halo": 0.2, "engines": [ [ -1.009, 0.18, 0.13 ], [ -1.009, -0.18, 0.13 ] ] },
    "ally_ledo": { "kind": "sprite", "file": "fleet-ally_ledo.webp", "scale": 1.54, "halo": 0.2, "engines": [ [ -1.095, 0.24, 0.15 ], [ -1.095, -0.24, 0.15 ] ] },
    "ally_miners": { "kind": "sprite", "file": "fleet-ally_miners.webp", "scale": 1.54, "halo": 0.2, "engines": [ [ -1.261, 0.34, 0.17 ], [ -1.261, -0.34, 0.17 ] ] },
    "ally_nox": { "kind": "sprite", "file": "fleet-ally_nox.webp", "scale": 1.44, "halo": 0.2, "engines": [ [ -1.156, 0.2, 0.12 ], [ -1.156, -0.2, 0.12 ] ] },
    "ally_ondra": { "kind": "sprite", "file": "fleet-ally_ondra.webp", "scale": 1.72, "halo": 0.2, "engines": [ [ -1.148, 0.28, 0.16 ], [ -1.148, -0.28, 0.16 ] ] },
    "ally_remendada": { "kind": "sprite", "file": "fleet-ally_remendada.webp", "scale": 1.5, "halo": 0.2, "engines": [ [ -1.301, 0.36, 0.17 ], [ -1.301, -0.36, 0.17 ] ] },
    "ally_toaster": { "kind": "sprite", "file": "fleet-ally_toaster.webp", "scale": 1.64, "halo": 0.2, "engines": [ [ -1.068, 0.34, 0.16 ], [ -1.068, -0.34, 0.16 ] ] },
    "moon_ally": { "kind": "sprite", "file": "fleet-moon_ally.webp", "scale": 1.62, "halo": 0.2, "engines": [ [ -1.001, 0, 0.17 ] ] },
    "hauler": { "kind": "sprite", "file": "fleet-hauler.webp", "scale": 1.42, "halo": 0.2, "engines": [ [ -1.242, 0.2, 0.14 ], [ -1.242, -0.2, 0.14 ] ] },
    "msn_bier": { "kind": "sprite", "file": "fleet-msn_bier.webp", "scale": 1.32, "halo": 0.2, "engines": [ [ -1.208, 0.34, 0.16 ], [ -1.208, -0.34, 0.16 ] ] },
    "msn_choir": { "kind": "sprite", "file": "fleet-msn_choir.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -1.015, 0.24, 0.15 ], [ -1.015, -0.24, 0.15 ] ] },
    "msn_clutch": { "kind": "sprite", "file": "fleet-msn_clutch.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -1.068, 0.3, 0.16 ], [ -1.068, -0.3, 0.16 ] ] },
    "msn_dreadnought": { "kind": "sprite", "file": "fleet-msn_dreadnought.webp", "scale": 1.5, "halo": 0.2, "engines": [ [ -1.308, 0.24, 0.16 ], [ -1.308, -0.24, 0.16 ] ] },
    "msn_foundry": { "kind": "sprite", "file": "fleet-msn_foundry.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -1.021, 0.28, 0.17 ], [ -1.021, -0.28, 0.17 ] ] },
    "msn_freighter": { "kind": "sprite", "file": "fleet-msn_freighter.webp", "scale": 1.36, "halo": 0.2, "engines": [ [ -1.235, 0.22, 0.15 ], [ -1.235, -0.22, 0.15 ] ] },
    "msn_nets": { "kind": "sprite", "file": "fleet-msn_nets.webp", "scale": 1.2, "halo": 0.2, "engines": [ [ -1.055, 0.2, 0.15 ], [ -1.055, -0.2, 0.15 ] ] },
    "msn_skiff": { "kind": "sprite", "file": "fleet-msn_skiff.webp", "scale": 1.275, "halo": 0.2, "engines": [ [ -1.161, 0, 0.17 ] ] },
    "msn_toaster": { "kind": "sprite", "file": "fleet-msn_toaster.webp", "scale": 1.22, "halo": 0.2, "engines": [ [ -1.108, 0.36, 0.16 ], [ -1.108, -0.36, 0.16 ] ] },
    "msn_tower": { "kind": "sprite", "file": "fleet-msn_tower.webp", "scale": 1.62, "halo": 0.2, "engines": [ [ -0.962, 0.2, 0.14 ], [ -0.962, -0.2, 0.14 ] ] }
  },
  "bosses": {
    "ondra": { "kind": "sprite", "file": "ondra-forge.webp", "scale": 1.72, "halo": 0.16, "engines": [ [ -1.1, 0.48, 0.16 ], [ -1.1, -0.48, 0.16 ] ] },
    "gatecrasher": { "kind": "sprite", "file": "fleet-gatecrasher.webp", "scale": 1.65, "halo": 0.16, "engines": [ [ -1.175, 0.34, 0.15 ], [ -1.175, -0.34, 0.15 ], [ -1.143, 0, 0.11 ] ] },
    "glacia": { "kind": "sprite", "file": "fleet-glacia.webp", "scale": 1.3, "halo": 0.16, "engines": [] },
    "hive": { "kind": "sprite", "file": "fleet-hive.webp", "scale": 1.3, "halo": 0.16, "engines": [] },
    "kesh": { "kind": "sprite", "file": "fleet-kesh.webp", "scale": 1.75, "halo": 0.16, "engines": [ [ -1.255, 0.26, 0.15 ], [ -1.255, -0.26, 0.15 ] ] },
    "archivist": { "kind": "sprite", "file": "fleet-archivist.webp", "scale": 1.1, "halo": 0.16, "engines": [] },
    "corona": { "kind": "sprite", "file": "fleet-corona.webp", "scale": 1.6, "halo": 0.16, "engines": [] },
    "leviathan": { "kind": "sprite", "file": "fleet-leviathan.webp", "scale": 1.9, "halo": 0.16, "engines": [ [ -1.149, 0.2, 0.13 ], [ -1.149, -0.2, 0.13 ], [ -1.149, 0.56, 0.13 ], [ -1.149, -0.56, 0.13 ] ] },
    "pira": { "kind": "sprite", "file": "fleet-pira.webp", "scale": 1.85, "halo": 0.16, "engines": [] },
    "volta": { "kind": "sprite", "file": "fleet-volta.webp", "scale": 1.2, "halo": 0.16, "engines": [] },
    "ferro": { "kind": "sprite", "file": "fleet-ferro.webp", "scale": 3.3, "halo": 0.16, "engines": [ [ -2.92, 0.0, 0.2 ], [ -2.92, 0.42, 0.2 ], [ -2.92, -0.42, 0.2 ] ] },
    "collector": { "kind": "sprite", "file": "fleet-collector.webp", "scale": 1.75, "halo": 0.16, "engines": [ [ -1.289, 0.3, 0.13 ], [ -1.289, -0.3, 0.13 ] ] },
    "tessellate": { "kind": "sprite", "file": "fleet-tessellate.webp", "scale": 1.2, "halo": 0.16, "engines": [] },
    "talasa": { "kind": "sprite", "file": "fleet-talasa.webp", "scale": 1.35, "halo": 0.16, "engines": [] },
    "chimera": { "kind": "sprite", "file": "fleet-chimera.webp", "scale": 1.95, "halo": 0.16, "engines": [] },
    "nemesia": { "kind": "sprite", "file": "fleet-nemesia.webp", "scale": 1.35, "halo": 0.16, "engines": [] },
    "gravida": { "kind": "sprite", "file": "fleet-gravida.webp", "scale": 1.55, "halo": 0.16, "engines": [] },
    "moon": { "kind": "sprite", "file": "fleet-moon.webp", "scale": 2.3, "halo": 0.16, "engines": [] },
    "architect": { "kind": "sprite", "file": "fleet-architect.webp", "scale": 1.85, "halo": 0.16, "engines": [ [ -1.081, 0, 0.17 ] ] },
    "galaiko": { "kind": "sprite", "file": "fleet-galaiko.webp", "scale": 1.6, "halo": 0.16, "engines": [] },
    "mott": { "kind": "sprite", "file": "fleet-mott.webp", "scale": 1.75, "halo": 0.16, "engines": [ [ -1.295, 0.46, 0.15 ], [ -1.295, -0.46, 0.15 ] ] },
    "harrier": { "kind": "sprite", "file": "fleet-harrier.webp", "scale": 1.4, "halo": 0.16, "engines": [ [ -0.717, 0.12, 0.09 ], [ -0.717, -0.12, 0.09 ] ] },
    "sleepless_eye": { "kind": "sprite", "file": "fleet-sleepless_eye.webp", "scale": 1.4, "halo": 0.16, "engines": [] },
    "talon_sisters": { "kind": "sprite", "file": "fleet-talon_sisters.webp", "scale": 1.75, "halo": 0.16, "engines": [ [ -1.029, 0.3, 0.13 ], [ -1.029, -0.3, 0.13 ] ] },
    "widowed_hammer": { "kind": "sprite", "file": "fleet-widowed_hammer.webp", "scale": 1.5, "halo": 0.16, "engines": [ [ -1.368, 0, 0.16 ] ] },
    "glass_shark": { "kind": "sprite", "file": "fleet-glass_shark.webp", "scale": 2.0, "halo": 0.16, "engines": [] },
    "iris_twins": { "kind": "sprite", "file": "fleet-iris_twins.webp", "scale": 1.4, "halo": 0.16, "engines": [ [ -0.869, 0.5, 0.13 ], [ -0.869, -0.5, 0.13 ] ] },
    "raider_ripper": { "kind": "sprite", "file": "fleet-raider_ripper.webp", "scale": 1.7, "halo": 0.16, "engines": [ [ -0.869, 0.26, 0.13 ], [ -0.869, -0.26, 0.13 ] ] },
    "herald": { "kind": "sprite", "file": "fleet-herald.webp", "scale": 1.7, "halo": 0.16, "engines": [ [ -1.24, 0, 0.2 ] ] },
    "faceless_warden": { "kind": "sprite", "file": "fleet-faceless_warden.webp", "scale": 1.45, "halo": 0.16, "engines": [ [ -1.269, 0.42, 0.13 ], [ -1.269, -0.42, 0.13 ] ] },
    "the_toll": { "kind": "sprite", "file": "fleet-the_toll.webp", "scale": 1.405, "halo": 0.16, "engines": [ [ -1.295, 0.5, 0.15 ], [ -1.295, -0.5, 0.15 ] ] },
    "will_o_wisp": { "kind": "sprite", "file": "fleet-will_o_wisp.webp", "scale": 1.8, "halo": 0.16, "engines": [] },
    "ball_lightning": { "kind": "sprite", "file": "fleet-ball_lightning.webp", "scale": 1.3, "halo": 0.16, "engines": [] },
    "nox_1": { "kind": "sprite", "file": "fleet-nox.webp", "scale": 1.55, "halo": 0.16, "engines": [ [ -1.136, 0.2, 0.12 ], [ -1.136, -0.2, 0.12 ] ] },
    "nox_2": { "kind": "sprite", "file": "fleet-nox.webp", "scale": 1.55, "halo": 0.16, "engines": [ [ -1.136, 0.2, 0.12 ], [ -1.136, -0.2, 0.12 ] ] },
    "nox_3": { "kind": "sprite", "file": "fleet-nox.webp", "scale": 1.55, "halo": 0.16, "engines": [ [ -1.136, 0.2, 0.12 ], [ -1.136, -0.2, 0.12 ] ] },
    "nox_4": { "kind": "sprite", "file": "fleet-nox_titan.webp", "scale": 1.45, "halo": 0.16, "engines": [] },
    "echoes": { "kind": "sprite", "file": "vanguard.webp", "scale": 1.88, "halo": 0.55 }
  },
  "props": {
    "rock": { "kind": "sprite", "file": "uv-cobalt.webp", "scale": 1.13, "variants": [ "uv-fuchsia.webp", "uv-quartz.webp" ] },
    "rock_volatile": { "kind": "sprite", "file": "uv-molten.webp", "scale": 1.12 },
    "rock_giant": { "kind": "sprite", "file": "uv-geode.webp", "scale": 1.09 },
    "monolith": { "kind": "sprite", "file": "uv-monolith.webp", "scale": 1.08 },
    "geode": { "kind": "sprite", "file": "uv-geode.webp", "scale": 1.07 },
    "meteor": { "kind": "sprite", "file": "uv-molten.webp", "scale": 1.12 },
    "comet_shard": { "kind": "sprite", "file": "uv-quartz.webp", "scale": 1.08 },
    "comet_head": { "kind": "sprite", "file": "uv-monolith.webp", "scale": 1.05 },
    "port": { "kind": "sprite", "file": "uv-port.webp", "scale": 1.08 },
    "port_mine": { "kind": "sprite", "file": "vesper-refinery.webp", "scale": 1.42 },
    "refuge": { "kind": "sprite", "file": "uv-port.webp", "scale": 1.1 },
    "loot_crate": { "kind": "sprite", "file": "fleet-loot_crate.webp", "scale": 1.2, "tint": true },
    "loot_credits": { "kind": "sprite", "file": "fleet-loot_credits.webp", "scale": 1.2, "tint": true },
    "loot_drone": { "kind": "sprite", "file": "fleet-loot_drone.webp", "scale": 1.2, "tint": true },
    "loot_essence": { "kind": "sprite", "file": "fleet-loot_essence.webp", "scale": 1.2, "tint": true },
    "loot_goods": { "kind": "sprite", "file": "fleet-loot_goods.webp", "scale": 1.2, "tint": true },
    "loot_material": { "kind": "sprite", "file": "fleet-loot_material.webp", "scale": 1.2, "tint": true },
    "loot_pod": { "kind": "sprite", "file": "fleet-loot_pod.webp", "scale": 1.2, "tint": true },
    "loot_scrap": { "kind": "sprite", "file": "fleet-loot_scrap.webp", "scale": 1.2, "tint": true },
    "loot_survivor": { "kind": "sprite", "file": "fleet-loot_survivor.webp", "scale": 1.2, "tint": true },
    "loot_treasure": { "kind": "sprite", "file": "fleet-loot_treasure.webp", "scale": 1.2, "tint": true },
    "loot_weapon": { "kind": "sprite", "file": "fleet-loot_weapon.webp", "scale": 1.2, "tint": true },
    "poi_beacon": { "kind": "sprite", "file": "fleet-poi_beacon.webp", "scale": 1.15 },
    "poi_derelict": { "kind": "sprite", "file": "fleet-poi_derelict.webp", "scale": 1.1 },
    "poi_machinery": { "kind": "sprite", "file": "fleet-poi_machinery.webp", "scale": 1.1 },
    "poi_pod": { "kind": "sprite", "file": "fleet-poi_pod.webp", "scale": 1.24 },
    "poi_cache": { "kind": "sprite", "file": "fleet-poi_cache.webp", "scale": 1.15 },
    "poi_challenge": { "kind": "sprite", "file": "fleet-poi_challenge.webp", "scale": 1.29 }
  },
  "shots": {
    "archstar": { "kind": "sprite", "file": "fleet-shot_archstar.webp", "scale": 1.12 },
    "ash": { "kind": "sprite", "file": "fleet-shot_ash.webp", "scale": 1.12 },
    "barb": { "kind": "sprite", "file": "fleet-shot_barb.webp", "scale": 1.12 },
    "cinder": { "kind": "sprite", "file": "fleet-shot_cinder.webp", "scale": 1.12 },
    "coinmine": { "kind": "sprite", "file": "fleet-shot_coinmine.webp", "scale": 1.12 },
    "doubloon": { "kind": "sprite", "file": "fleet-shot_doubloon.webp", "scale": 1.12 },
    "echo": { "kind": "sprite", "file": "fleet-shot_echo.webp", "scale": 1.12 },
    "echoshard": { "kind": "sprite", "file": "fleet-shot_echoshard.webp", "scale": 1.12 },
    "facet": { "kind": "sprite", "file": "fleet-shot_facet.webp", "scale": 1.12 },
    "galaikomote": { "kind": "sprite", "file": "fleet-shot_galaikomote.webp", "scale": 1.12 },
    "jelly": { "kind": "sprite", "file": "fleet-shot_jelly.webp", "scale": 1.12 },
    "mine": { "kind": "sprite", "file": "fleet-shot_mine.webp", "scale": 1.12 },
    "missile": { "kind": "sprite", "file": "fleet-shot_missile.webp", "scale": 1.13 },
    "moonshell": { "kind": "sprite", "file": "fleet-shot_moonshell.webp", "scale": 1.12 },
    "page": { "kind": "sprite", "file": "fleet-shot_page.webp", "scale": 1.12 },
    "pagerain": { "kind": "sprite", "file": "fleet-shot_pagerain.webp", "scale": 1.12 },
    "pellet": { "kind": "sprite", "file": "fleet-shot_pellet.webp", "scale": 1.12 },
    "refract": { "kind": "sprite", "file": "fleet-shot_refract.webp", "scale": 1.12 },
    "rivet": { "kind": "sprite", "file": "fleet-shot_rivet.webp", "scale": 1.12 },
    "rock": { "kind": "sprite", "file": "fleet-shot_rock.webp", "scale": 1.12 },
    "rocket": { "kind": "sprite", "file": "fleet-shot_rocket.webp", "scale": 1.12 },
    "scrap": { "kind": "sprite", "file": "fleet-shot_scrap.webp", "scale": 1.12 },
    "shard": { "kind": "sprite", "file": "fleet-shot_shard.webp", "scale": 1.12 },
    "shardfan": { "kind": "sprite", "file": "fleet-shot_shardfan.webp", "scale": 1.12 },
    "shell": { "kind": "sprite", "file": "fleet-shot_shell.webp", "scale": 1.12 },
    "spore": { "kind": "sprite", "file": "fleet-shot_spore.webp", "scale": 1.12 },
    "talon": { "kind": "sprite", "file": "fleet-shot_talon.webp", "scale": 1.12 },
    "tear": { "kind": "sprite", "file": "fleet-shot_tear.webp", "scale": 1.12 },
    "tile": { "kind": "sprite", "file": "fleet-shot_tile.webp", "scale": 1.12 },
    "torpedo": { "kind": "sprite", "file": "fleet-shot_torpedo.webp", "scale": 1.12 },
    "umbra": { "kind": "sprite", "file": "fleet-shot_umbra.webp", "scale": 1.12 },
    "wreck": { "kind": "sprite", "file": "fleet-shot_wreck.webp", "scale": 1.12 },
    "writ": { "kind": "sprite", "file": "fleet-shot_writ.webp", "scale": 1.12 }
  }
}
`,s=`{
  "inks": ["#3fe9ff", "#ff45dc", "#6a4bff"],
  "lamp": { "radius": 520, "strength": 1, "color": "#7b4dff", "ahead": 0.14, "speedBoost": 0.3, "dashBoost": 0.9 },
  "shots": { "radius": 190, "strength": 0.75 },
  "blasts": { "radius": 1.25, "strength": 2.2 },
  "rocks": {
    "lit": true, "ambient": 0.42, "rest": 0.95, "rim": 1.1, "body": 1.15, "glow": 1.1, "vivid": 1.25, "marks": 0.45, "zoneInk": 0.35, "inside": 1,
    "chargeUp": 0.18, "chargeDown": 2.6, "sway": 0.16, "swaySpeed": [0.16, 0.5], "beat": 0.3, "beatSpeed": 1.5, "push": 9
  },
  "sky": { "ribbons": 0.92, "planet": 1, "fight": 0.62, "ribbonFight": 0.4, "vivid": 1.2, "flow": 0.55, "haze": 0.42, "inside": 1 },
  "zones": {
    "haven": { "life": 1, "moon": [1.75, 0.13, 2.6] },
    "rust": { "life": 0.35, "ribbon": 0.85, "inks": ["#ff5fb0", "#b43cff", "#3d2ab8", "#ff8a2a"] },
    "ember": { "life": 1, "inks": ["#ff7a2a", "#ff2a86", "#5a1690", "#ffb13a"] },
    "frost": { "life": 0.8, "ribbon": 0.95, "moon": [1.6, 0.16, 0.5], "inks": ["#4fe8ff", "#a03cff", "#1a3cff", "#ff45dc"] },
    "storm": { "life": 1, "ribbon": 1.42, "moon": [1.8, 0.12, 5.6], "inks": ["#3fd0ff", "#c832ff", "#3a10ff", "#c8ff3a"] },
    "plasma": { "life": 1, "inks": ["#ff8af0", "#ff2fb0", "#7a1fff", "#3fe9ff"] },
    "void": { "life": 0.08, "ribbon": 0.5, "inks": ["#3f8aff", "#8a2bff", "#3318ff", "#ff8a2a"] },
    "gold": { "life": 0.8, "moon": [1.7, 0.15, 0.5], "inks": ["#ffa51e", "#ff2fa8", "#5a1cff", "#ffe07a"] },
    "iron": { "life": 0.35, "ribbon": 1.1, "inks": ["#4fc4ff", "#4a62ff", "#2a34e8", "#ff8a2a"] },
    "reef": { "life": 1, "moon": [1.55, 0.14, 2.4], "inks": ["#3fffd0", "#ff4fc8", "#1f6dff", "#a8ff3a"] },
    "prism": { "life": 1, "ribbon": 1.1, "moon": [1.8, 0.12, 0.4], "inks": ["#3fe9ff", "#ff3fe0", "#6a1cff", "#a8ff3a"] },
    "graveyard": { "life": 0.04, "ribbon": 0.9, "inks": ["#3fe8a8", "#8a3bff", "#1a3cf0", "#b8ff3a"] },
    "maw": { "life": 1, "inks": ["#ff5f9a", "#d62fff", "#5a1fd8", "#ff8a2a"] },
    "sanctum": { "life": 0.9, "ribbon": 0.9, "inks": ["#7dffe8", "#e08aff", "#3f5fe0", "#ffd76a"] },
    "veil": { "life": 0.55, "ribbon": 0.95, "inks": ["#c596ff", "#a04cff", "#4a2cf0", "#ff7ad8"] }
  },
  "sun": { "surface": true, "halo": 0.5 },
  "fog": { "thickness": 0.24, "light": 0.06 },
  "front": { "alpha": 0.78, "rim": 1 },
  "station": {
    "center": [0.504, 0.529], "hub": 0.132, "rings": [0.1875, 0.2715],
    "lamps": [[-0.25, 0.45], [0.088, 0.455], [0.412, 0.455], [-0.083, 0.432], [0.25, 0.425], [0.583, 0.42]]
  },
  "farLife": { "alpha": 0.7, "battleEvery": 13 },
  "grid": { "calm": 0.05, "fight": 0.17 },
  "quality": { "full": { "dust": 700 } },
  "dust": { "size": [1.2, 3.2], "rest": 0.17, "lit": 1.2 }
}
`,c=`# Style pack biomes: id plus the look columns that differ from src/data/tables/biomes.csv. Empty = the Default.
id,nebulaA,nebulaB,base,nebula,stars,dust,grid,silhouette,rock,rockCore,rockHot,map,ambientColor,weatherColor
haven,#3f00ae,#018aae,#080324,0.81,,#b4c8ff,#0d2378,#8da3ff,#b88eff,#f8f4ff,#ffb46d,#4ff2ff,,
rust,#9c4403,#1c3b44,#16091b,0.71,#ffefdf,#e99850,#4d2b19,#db8031,#f38d39,#ffead6,#ffe57c,#e3863a,#b88f71,#d98b45
ember,#cd3601,#51010d,#1e021a,0.9,#ffcaac,#ff843f,#5d1a0d,#ff6e2e,#ff6e35,#ffdcbd,#ffec82,#ff7739,#ff8739,#ff7022
frost,#3c86ff,#012e8f,#070f3f,1,#f4fcff,#dbf6ff,#073da4,#9ec5ff,#a2c9ff,#ffffff,,#7cb3ff,#ffffff,#f7fbff
storm,#9b46ff,#012ec5,#11023e,0.92,#fdfcff,#d4b9ff,#591dd0,#c8a4ff,#c3a0ff,#ffffff,#fff58d,#c9a0ff,#fff8bd,#ffffff
plasma,#c70096,#390070,#180235,0.83,#ffebfa,#ff93e5,#5f065a,#ff72dc,#ff7cde,#fffcfe,#fff8fe,#ff6bdb,#ffaeec,#ff7ce5
void,#41415d,#0f1227,#0c0621,0.71,#aeb8cc,#78839b,#1a1b37,#6a738a,#9098ad,#dfe5ef,#ffcc8d,#8d97b4,#8c96ab,
gold,#c49f02,#361162,#13081c,0.81,#fffae3,#ffdf59,#4e3e12,#ffd62f,#ffd840,#fff8d6,#fff9b5,#ffdf5a,#ffee9e,#ffe472
iron,#284676,#5a2305,#0b0723,0.69,#edf2f9,#8ca3c2,#202e51,#7d99bf,#90a7c6,#f7f9fd,#ff9d4c,#9dbadf,#ffb372,#8ca3c2
reef,#00bbd3,#5f00a9,#080829,0.94,#f8feff,#7df4ff,#044e67,#49ecff,#64f2ff,#ffffff,#ff9ee5,#4bf2ff,#aef7ff,#ffaeea
prism,#d78cff,#24deff,#0e0526,0.9,,#f3dfff,#491c77,#e2b5ff,#e9d6ff,,#93faff,#dea4ff,#fff8fe,#d6f8ff
graveyard,#3c817b,#874722,#0b0823,0.81,#d2e3df,#7ca69c,#1c2b37,#69978d,#9fc4bb,#eef9f7,#ffb982,#56fae0,#a4ded6,#93ffea
maw,#4b008f,#ff711c,#0b0221,0.98,#ffe0c6,#bf82ff,#29074c,#ff944a,#cfa4ff,#fffbf8,#ff7a28,#b272ff,#ffb982,#ff9150
sanctum,#efd972,#27fcf9,#0c0823,0.83,#fffdf0,#fff2a5,#3a3224,#fde97d,#fdf4b8,,#62fffd,#ffe982,#fff8d6,#b5fffc
veil,#ffffff,#bba0eb,#0c0621,0.69,,#f8f9ff,#2a2c51,#d4d9fa,#ffffff,,,#dac6ff,#ffffff,
`,l=`# Style pack colours: only the rows that differ from src/data/look/colors.csv. Deleting a row restores the Default.
table,key,color
rarity,broken,#878f9f
rarity,normal,#f4f0ff
rarity,magic,#2f6cff
rarity,rare,#ff4fe6
rarity,set,#8ee02a
rarity,unique,#ff9a00
delta,gain,#5dffdb
delta,loss,#ff5a7b
palette,background,#07021a
palette,grid,#2a0f72
palette,gridMajor,#5a1fe0
palette,player,#00f0ff
palette,playerCore,#eafcff
palette,thruster,#ff7a00
palette,shot,#fff01f
palette,asteroid,#b04bff
palette,asteroidHot,#ff9a1a
palette,spark,#fff01f
palette,debris,#9d5cff
palette,hostile,#ff1f6e
palette,hostileCore,#ffd6ec
palette,magic,#2f6cff
palette,magicCore,#dfe8ff
palette,elite,#c43bff
palette,eliteCore,#f6e0ff
palette,uniqueMuted,#c9a03a
palette,uniqueCore,#fff6c0
palette,giant,#3ddcff
palette,giantPlate,#1f8fd8
palette,shield,#2f9bff
palette,hull,#ff2a55
palette,playerHull,#ff4a2a
palette,telegraph,#ff1a3a
palette,bolt,#ff2bd6
palette,lance,#ff1040
palette,heavy,#ff7a1a
palette,alert,#fff01f
palette,rankNormal,#c4bce0
palette,rankMagic,#4f7dff
palette,rankElite,#cf6bff
palette,rankBoss,#ff3a4a
palette,civil,#f4f0ff
palette,friendly,#3dffa8
palette,gold,#ffd21a
palette,credits,#ffe01a
palette,useDrone,#c6ff3a
palette,useCore,#ff2bd6
palette,contract,#4dffe0
palette,safe,#4aa8ff
palette,notice,#ff8a1a
palette,uiAccent,#00f0ff
palette,uiText,#ece6ff
palette,uiDim,#6a4cc0
palette,uiMuted,#a493e0
codex,enemy,#f46b85
marker,unknown,#b2c1de
marker,resource,#b76cff
marker,field,#8f71b9
marker,done,#7786a6
marker,wreck,#d79961
marker,refuge,#7dffea
marker,singular,#ffed8a
marker,star,#ff843a
marker,monolith,#98a0aa
marker,phenomenon,#cc9bff
zone,safe,#00e5ff
zone,easy,#3dff9a
zone,hard,#ff8a1a
zone,deadly,#ff1f5a
hullLayers,1,#ff943d
hullLayers,2,#b76cff
hullLayers,3,#ffa8c3
hullLayers,4,#7f012c
bossArchitect,white,#fffdf0
bossArchitect,gold,#ffde41
bossArchitect,goldSoft,#fff2a8
bossArchitect,slate,#0f092a
bossArchivist,paper,#fa9430
bossArchivist,paperCore,#fff6c8
bossArchivist,echo,#f5e893
bossArkSegment,plate,#5de8e4
bossArkSegment,plateCore,#e9fffd
bossArkSegment,seam,#1c8790
bossArkSegment,gun,#ff4d75
bossBallLightning,volt,#cc9bff
bossBallLightning,voltCore,#f7eeff
bossBallLightning,dark,#160535
bossChimeraPrism,ice,#aef5ff
bossChimeraPrism,white,#e8fcff
bossChimera,cyan,#5fefff
bossChimera,magenta,#ff6adc
bossChimera,amber,#ffe66a
bossChimera,violet,#c08cff
bossChimera,glass,#0b0e3a
bossCoffer,gold,#ffdc3a
bossCoffer,goldCore,#fff5b0
bossCoffer,wood,#5a0526
bossCollectorParts,brass,#ebcf49
bossCollectorParts,brassCore,#fff6b8
bossCollectorParts,glass,#9fedff
bossCollector,ivory,#f7f2d3
bossCollector,brass,#ebcf49
bossCollector,brassCore,#fff6b8
bossCollector,plum,#16092e
bossCollector,glass,#9fedff
bossCorona,sun,#ff862a
bossCorona,sunCore,#fff9d6
bossCorona,flare,#ffbc70
bossCrystal,frost,#b486ff
bossCrystal,frostCore,#f1e6ff
bossCrystal,song,#ff6fa5
bossEcho,white,#f2fcff
bossEcho,slate,#0d082b
bossEgg,ash,#9e897e
bossEgg,flame,#ff6c1a
bossEgg,flameCore,#ffd9b0
bossEgg,gold,#ffbc70
bossFacelessWarden,ash,#d4d9f0
bossFacelessWarden,grid,#75759b
bossFacelessWarden,mark,#ff7a9c
bossFacelessWarden,plate,#130d2d
bossFerroParts,steel,#5f94ff
bossFerroParts,steelCore,#d6e5ff
bossFerroParts,navy,#0c0a2f
bossFerroParts,red,#ff4a64
bossFerroParts,belt,#7eaaff
bossFerro,steel,#5f94ff
bossFerro,steelCore,#d6e5ff
bossFerro,navy,#0c0a2f
bossFerro,plate,#1b3577
bossFerro,amber,#ffb76a
bossFerro,red,#ff4a64
bossGalaiko,violet,#c7a2ff
bossGalaiko,gold,#ffef94
bossGalaiko,white,#fff8f0
bossGalaiko,slate,#0d082a
bossGlacia,frost,#b486ff
bossGlacia,frostCore,#f1e6ff
bossGlacia,song,#ff6fa5
bossGlassShark,glass,#a8fffd
bossGlassShark,glassCore,#f2fffe
bossGlassShark,deep,#00c7f3
bossGlassShark,plate,#0a1735
bossGravidaLens,void,#0d0425
bossGravidaLens,violet,#c08cff
bossGravidaLens,blue,#8cbaff
bossGravidaLens,hot,#ffecd6
bossGravida,void,#0d0425
bossGravida,violet,#c08cff
bossGravida,blue,#8cbaff
bossGravida,amber,#ffad6a
bossGravida,hot,#ffecd6
bossHarrier,ice,#d6e7ff
bossHarrier,plate,#0c0e38
bossHarrier,rose,#ff5a80
bossHarrier,note,#ffc5a0
bossHerald,orchid,#c95cff
bossHerald,orchidCore,#f0d0ff
bossHerald,pearl,#eef3ff
bossHerald,plate,#170732
bossHive,bronze,#99541b
bossHive,bronzeCore,#ffd6a8
bossHive,amber,#ff8e1f
bossHive,cellLine,#3f221e
bossHive,cellCore,#896545
bossHive,hollowLine,#7f3e0d
bossIrisTwins,indigo,#7a98ff
bossIrisTwins,indigoCore,#dde5ff
bossIrisTwins,plate,#0d0c38
bossIrisTwins,iris,#ff9d3a
bossIrisTwins,irisCore,#fff6c8
bossIrisTwins,pupil,#140423
bossKesh,gold,#ffdc3a
bossKesh,goldCore,#fff5b0
bossKesh,crimson,#ea0635
bossKesh,crimsonCore,#ff8aa0
bossKesh,lacquer,#230523
bossKesh,bubble,#6fa5ff
bossLeviathan,plate,#5de8e4
bossLeviathan,plateCore,#e9fffd
bossLeviathan,seam,#1c8790
bossLeviathan,eye,#ff4d75
bossMoonParts,gold,#ffea7d
bossMoonParts,goldCore,#fffadc
bossMoonParts,slate,#0d082b
bossMoonParts,blue,#7fe5ff
bossMoonParts,hot,#ff7d3a
bossMoon,gold,#ffea7d
bossMoon,goldCore,#fffadc
bossMoon,slate,#0d082b
bossMoon,blue,#7fe5ff
bossMoon,hot,#fffce8
bossMott,rust,#ff7f2a
bossMott,rustCore,#ffc08a
bossMott,hazard,#ffe33a
bossMott,plate,#220d1d
bossMott,cap,#f41e38
bossMott,capRib,#6c0721
bossMott,bobble,#ffecd6
bossMouth,bronze,#99541b
bossMouth,bronzeCore,#ffd6a8
bossMouth,amber,#ff8e1f
bossMouth,slate,#3c425c
bossMouth,slateCore,#8694a4
bossNemesiaParts,rust,#2e1822
bossNemesiaParts,rustLight,#4b2822
bossNemesiaParts,amber,#ff9b4a
bossNemesiaParts,amberCore,#ffecd6
bossNemesiaParts,violet,#b56bff
bossNemesiaParts,poleRed,#ff4a64
bossNemesiaParts,stripe,#ffe44a
bossNemesia,rust,#2e1822
bossNemesia,rustLight,#4b2822
bossNemesia,amber,#ff9b4a
bossNemesia,amberCore,#ffecd6
bossNemesia,void,#0f0526
bossNemesia,violet,#b56bff
bossNemesia,heartLate,#ffad6a
bossNoxTitan,rust,#bf5a15
bossNoxTitan,oxide,#9df743
bossNoxTitan,oxideCore,#e2ffc0
bossNoxTitan,plate,#151124
bossNoxTitan,gold,#ffe14a
bossNox,gold,#ffe14a
bossNox,goldCore,#fff6c0
bossNox,stung,#ff7d3a
bossNox,plate,#22101c
bossPira,flame,#ff6c1a
bossPira,flameCore,#ffd9b0
bossPira,ash,#9e897e
bossPira,whiteHot,#ffd0a0
bossRaiderRipper,acid,#baff2a
bossRaiderRipper,acidCore,#eeffc0
bossRaiderRipper,plate,#131022
bossShelf,paper,#fa9430
bossShelf,paperCore,#fff6c8
bossSleeplessEye,sclera,#ffece4
bossSleeplessEye,red,#ff7b4a
bossSleeplessEye,redDeep,#c1011d
bossSleeplessEye,pupil,#190422
bossSleeplessEye,lid,#1a0a37
bossSleeplessEye,violet,#c59cff
bossTalasaTentacle,teal,#23fcfa
bossTalasaTentacle,tealCore,#bafffc
bossTalasaTentacle,deep,#0a1835
bossTalasa,teal,#23fcfa
bossTalasa,tealCore,#bafffc
bossTalasa,deep,#0a1835
bossTalasa,frill,#c78bff
bossTalasa,heartLate,#ff6fa5
bossTalonSisters,ruda,#ff6a8e
bossTalonSisters,rudaCore,#ffd0da
bossTalonSisters,pia,#8ae7ff
bossTalonSisters,piaCore,#e6faff
bossTalonSisters,plate,#18082a
bossTessellate,pink,#ff4fdb
bossTessellate,pinkCore,#ffd0f4
bossTessellate,cyan,#3fe6ff
bossTessellate,gold,#ffeb4a
bossTheToll,emerald,#51f60d
bossTheToll,emeraldCore,#d8ffc8
bossTheToll,coin,#ffe33a
bossTheToll,coinCore,#fff8c0
bossTheToll,plate,#0c1029
bossVolta,violet,#ac6bff
bossVolta,violetDark,#1b063f
bossVolta,cyan,#5ff1ff
bossWidowedHammer,steel,#b2c1de
bossWidowedHammer,ember,#ff9420
bossWidowedHammer,emberCore,#fff6c0
bossWidowedHammer,plate,#100d2e
bossWillOWisp,flame,#ff782a
bossWillOWisp,flameCore,#ffe0c8
bossWillOWisp,heart,#fff7b0
bossWillOWisp,coal,#210b1d
renderBackground,lightSky,#9fc8ff
renderBackground,lightOrange,#ffcfa8
renderNebula,deepIndigo,#2c0a6a
renderNebula,deepSky,#065172
renderNebula,darkGrey,#0c0526
renderRegionBackdrop,dustTint,#293e8b
renderRegionBackdrop,silhouetteTint,#1e2856
renderResourceIcon,dark,#0c0526
viewBossBroadsideWarning,safe,#7ffff1
viewBossCurveWarning,safe,#8affea
viewBossFormationWarning,safe,#7ffff1
viewBossLens,field,#c08cff
viewBossMendWarning,debris,#ffad6a
viewBossNotice,white,#fffdf0
viewBossNotice,gold,#ffde41
viewBossNotice,hot,#ff763c
viewBossNotice,paleOrange,#ffddc0
viewBossNotice,text,#fffdf0
viewBossNotice,textStroke,#190b1f
viewBossPrismWarning,shuffle,#aef5ff
viewBossPrismWarning,cyan,#5fefff
viewBossPrismWarning,lightMagenta,#ff6adc
viewBossPrismWarning,lightAmber,#ffe66a
viewBossTelegraphs,warm,#ff933c
viewBossTelegraphs,summon,#a1b8e0
viewBossTelegraphs,echo,#f5e893
viewBossTelegraphs,paleSky,#cdf5ff
viewBossTelegraphs,lightOrange,#ffd4b0
viewBossWallWarning,safe,#7ffff1
viewBossWallWarning,borderPink,#ff4fdb
viewBossWallWarning,borderCyan,#3fe6ff
bossArkSegment,darkGrey,#0d102c
bossChimera,lightBlue,#7aa4ff
bossChimera,lightGreen,#b9ff9d
bossChimera,paleIndigo,#ecdcff
bossChimera,paleCyan,#e8fcff
bossChimera,darkGrey,#0d0426
bossCollector,amber,#ffe43c
bossCollector,paleAmber,#fff7b8
bossCollector,magenta,#ff5ad9
bossCollector,paleMagenta,#ffd0f3
bossCollector,lightIndigo,#b386ff
bossCollector,paleIndigo,#e7d8ff
bossCorona,darkGrey,#0e0522
bossCorona,lightSky,#6fa5ff
bossEcho,lightCyan,#7febff
bossEcho,lightViolet,#d0a8ff
bossEcho,lightMint,#a8ffef
bossEgg,darkGrey,#190e25
bossEgg,red,#ff6a2a
bossFerro,paleRed,#ffd0d7
bossFerro,orange,#ff933a
bossHarrier,darkGrey,#0c072b
bossHive,darkGrey,#110722
bossLeviathan,darkGrey,#0d102c
bossMoonParts,paleOrange,#ffddc0
bossMott,darkOrange,#2e161f
bossMouth,darkGrey,#0f0927
bossMouth,darkGrey2,#130e2b
bossNemesiaParts,darkGrey,#100628
bossNemesiaParts,paleGrey,#e7e8f1
bossNoxTitan,darkGrey,#100b23
bossNoxTitan,darkAmber,#22101c
bossNoxTitan,paleAmber,#fff6c0
bossPira,darkGrey,#140822
bossPira,darkGrey2,#180a21
bossTalonSisters,paleViolet,#dbb8ff
bossVoltaUnit,lightOrange,#ffd0a0
bossVolta,paleIndigo,#dfc4ff
viewHulk,darkGrey,#0e0726
viewHulk,grey,#878f9f
viewJamLook,grey,#8d97a8
viewLeviathanHorizon,dark,#0c0b28
viewLeviathanHorizon,rim,#5de8e4
viewLeviathanHorizon,seam,#1c8790
viewLeviathanHorizon,eye,#ff4d75
viewMeteorLines,orange,#ff8c3d
viewPhenomenon,darkGrey,#0e0526
viewPoi,hulk,#b0c1ee
viewPort,paleCyan,#e8feff
viewPort,paleAmber,#fff8d0
viewRockShapes,paleIndigo,#ebdcff
viewRockShapes,darkGrey,#0f0928
viewLandmarks,darkGrey,#0e0827
viewLandmarks,hull,#161230
viewShotTexturesB10,cyan,#23fcfa
viewShotTexturesB10,lightCyan,#72fffd
viewShotTexturesB10,paleMint,#bafffc
viewShotTexturesB10,lightViolet,#c78bff
viewShotTexturesB10,paleViolet,#efdcff
viewShotTexturesB11,cyan,#5fefff
viewShotTexturesB11,lightMagenta,#ff6adc
viewShotTexturesB12,orange,#ff8b3a
viewShotTexturesB12,darkOrange,#2e1822
viewShotTexturesB12,orange2,#ff9b4a
viewShotTexturesB12,orange3,#e27321
viewShotTexturesB12,paleOrange,#ffecd6
viewShotTexturesB12,orange4,#d79d6c
viewShotTexturesB12,darkOrange2,#2e1e2a
viewShotTexturesB12,orange5,#f5a055
viewShotTexturesB13,lightIndigo,#c08cff
viewShotTexturesB13,paleIndigo,#dfc4ff
viewShotTexturesB13,lightSky,#8cbaff
viewShotTexturesB13,darkGrey,#0d0425
viewShotTexturesB14,red,#ff7d3a
viewShotTexturesB14,paleAmber,#fff6c8
viewShotTexturesB14,red2,#ff3d59
viewShotTexturesB14,lightAmber,#fff2a8
viewShotTexturesB15,white,#fffdf0
viewShotTexturesB15,gold,#ffde41
viewShotTexturesB16,cyan,#9fefff
viewShotTexturesB16,violet,#d0a8ff
viewShotTexturesB16,ghost,#e8faff
viewShotTexturesB16,gold,#ffef94
viewShotTexturesB9,amber,#ffdc3a
viewShotTexturesB9,amber2,#ffe43c
viewShotTexturesB9,deepOrange,#7a350e
viewShotTexturesB9,paleAmber,#fff9d0
viewShotTexturesB9,pink,#ff3a73
viewShotTexturesB9,magenta,#ff5ad9
viewShotTexturesB9,lightIndigo,#b386ff
viewShotTexturesB9,paleIndigo,#e7d8ff
viewShotTexturesB9,indigo,#803bf9
viewShotTexturesB9,magenta2,#ff4fdb
viewShotTexturesB9,lightMagenta,#ff6adc
viewShotTexturesB9,paleMagenta,#ffd0f4
viewShotTexturesB9,orange,#ff7f2a
viewShotTexturesB9,lightOrange,#ffd0a0
viewShotTexturesSemiboss,hot,#ff7f2a
viewShotTexturesSemiboss,hotCore,#ffd8b0
viewShotTexturesSemiboss,glass,#d6e7ff
viewShotTexturesSemiboss,talonRose,#ff5a80
viewShotTexturesSemiboss,eyeRed,#ff7b4a
viewShotTexturesSemiboss,eyeHot,#ffd8c8
viewShotTexturesSemiboss,dream,#c59cff
viewShotTexturesSemiboss,deepOrange,#622311
viewShotTexturesSemiboss,deepRed,#6c031d
viewShotTexturesSemiboss,deepIndigo,#4c278b
viewShotTexturesSemiboss,paleGrey,#f4ecff
viewVolatileWarning,warm,#ff933c
viewWorld,lightIndigo,#b486ff
viewWorld,lightIndigo2,#c8a6ff
viewWorld,orange,#fa9430
viewWorld,orange2,#ffb261
viewWorld,darkOrange,#4a2416
viewWorld,lightAmber,#f5e893
viewWorld,red,#ff4d75
viewWorld,lightRed,#ff6b8d
viewWorld,darkCyan,#14293e
viewWorld,mint,#5de8e4
viewWorld,lime,#befa30
viewWorld,paleLime,#f2ffd0
viewWorld,orange4,#ff933c
viewWorld,paleAmber,#fff7d0
viewWorld,red2,#ff641a
viewWorld,darkRed,#220f21
viewWorld,orange5,#ff782a
viewWorld,lightAmber2,#ffd3a0
viewWorld,darkRed2,#2e0e1a
viewWorld,orange6,#ff7f2a
viewWorld,orange7,#ffa960
viewWorld,lightOrange,#ffd0a0
viewWorld,amber,#ffdc3a
viewWorld,amber2,#ffe55a
viewWorld,red3,#ea0635
viewWorld,deepOrange,#622f11
viewWorld,deepOrange2,#7a3d0e
viewWorld,red4,#ff5a7b
viewWorld,indigo,#a05cff
viewWorld,lightIndigo3,#bf8cff
viewWorld,paleCyan,#e8fcff
viewWorld,red5,#ff3a57
viewWorld,lightBlue,#beceec
viewWorld,blue,#657fb2
viewWorld,red6,#ff405c
viewWorld,cyan,#3fe6ff
viewWorld,paleSky,#e6efff
viewWorld,cyan2,#11d5f6
uiAbilityHud,darkGrey,#0b0627
uiCodexCard,dimText,#a1b7de
uiCodexIcons,shadow,#0d0a2f
uiCodexIcons,shadowRim,#25315b
uiCodexStoryCard,bodyText,#a1b7de
uiCodexStorySpecs,rough,#ffa247
uiJournalList,lightSky,#a1b7de
uiJournalStoryList,body,#a1b7de
uiMapBackground,darkGrey,#0c0628
uiMapBackground,lightBlue,#8aa9ff
uiMapCard,lightSky,#a1b7de
uiMapExplored,cyan,#3ff0ff
uiMapExplored,lightSky,#8febff
uiMapExplored,lightBlue,#6f97ff
uiMapExplored,paleSky,#cfe1ff
uiMapFrame,lightBlue,#7fa9f8
uiMapHazardMarkers,lightViolet,#cc9bff
uiMapJumpNet,color,#8cf5ff
uiMapLegend,paleBlue,#dbe6fb
uiMapLegend,lightSky,#a1b7de
uiMapLegend,darkGrey,#0c0526
uiMapPanel,lightSky,#a1b7de
uiMapZoneLabels,darkGrey,#0c0628
uiMenuGlyphs,green,#5dffdb
uiMenuGlyphs,red,#ff5a7b
uiMenuGlyphs,sky,#5a98ff
uiMenuGlyphs,amber,#ffe43f
uiMenuGlyphs,lightBlue,#6fa0ff
uiMenuGlyphs,lightPink,#ff8ae1
uiShipHullCard,lightSky,#a1b7de
uiShipHull,blue,#1f65ff
uiShipHull,darkSky,#092140
uiShipPanel,lightSky,#a1b7de
uiShipSummary,label,#a1b7de
uiShipSummary,green,#5dffdb
uiShipSummary,red,#ff5a7b
uiSlotCard,lightSky,#a1b7de
uiTooltip,lightSky,#a1b7de
uiTrackerStyle,orange,#ff8c3d
uiTrackerStyle,red,#ff3b60
uiTreeBackdrop,darkGrey,#0c0628
uiTreeDraw,sky,#819cc9
uiTreeHud,red,#ff5a7b
uiTreeHud,lightSky,#a1b7de
uiTreeHud,cyan,#3ff0ff
uiTreeLabels,darkGrey,#0c0526
uiTreeNodes,red,#ff5a7b
uiTreePanel,good,#5dffdb
uiTreePanel,bad,#ff5a7b
uiTreePanel,lightSky,#a1b7de
uiTreeSections,cyan,#3ff0ff
uiTreeSections,orange,#ff8c3d
uiTreeSections,green,#5dffdb
uiTreeSections,lightViolet,#b97bff
uiTreeSections,sky,#6279a1
uiTreeSummary,lightSky,#a1b7de
uiTreeSummary,green,#5dffdb
fxArchitect,gold,#ffde41
fxArchitect,white,#fffdf0
fxChimera,glass,#e8fcff
fxChimera,cyan,#5fefff
fxChimera,lightMagenta,#ff6adc
fxChimera,lightAmber,#ffe66a
fxEchoes,cyan,#9fefff
fxEchoes,violet,#d0a8ff
fxGalaiko,light,#ebd8ff
fxGravida,violet,#c08cff
fxGravida,blue,#8cbaff
fxMoon,gold,#ffea7d
fxMoon,fleet,#7fe5ff
fxNemesia,scrap,#ffad6a
fxNemesia,hot,#ffecd6
fxNemesia,push,#9feaff
fxThreat,lightCyan,#72fffd
fxHazardScene,lightViolet,#cc9bff
fxHazardScene,lightBlue,#b2c1de
fxHazardScene,grey,#98a0aa
fxPhenomenonScene,lightViolet,#cc9bff
fxPhenomenonScene,paleGrey,#cfd7e7
fxRivalScene,nox,#ffe14a
fxStressLoad,lightCyan,#7af8ff
screenReveal,paleGrey,#f6f0ff
uiMapTextures,hatch,#9db7ff
temperament,sanctuary,#d8e7ff
temperament,calm,#afcbf7
temperament,tense,#e0bda0
temperament,warfront,#edac8b
farSun,haven,#fff7d0
farSun,rust,#ffc390
farSun,ember,#ff9d5a
farSun,frost,#a8eaff
farSun,storm,#d2b0ff
farSun,plasma,#ff90e5
farSun,void,#e1d0ff
farSun,gold,#ffec80
farSun,iron,#d4e0f4
farSun,reef,#81f8ff
farSun,prism,#eac8ff
farSun,graveyard,#a8e8dd
farSun,maw,#ffa160
farSun,sanctum,#fff5b0
farSun,veil,#f0f2ff
beltShade,edge,#8299c0
beltShade,label,#afcbf7
cometShard,edge,#a8eeff
cometShard,core,#eafbff
cometShard,fill,#5bdeff
cometShard,spark,#cff5ff
`,u=`{
  "name": "V1 - Vector Neon",
  "format": 1
}
`,d=`{
  "bloom": {
    "threshold": 0.18,
    "bloomScale": 1.25,
    "brightness": 1.05,
    "blur": 6
  }
}
`,f=`# Style pack biomes: id plus the look columns that differ from src/data/tables/biomes.csv. Empty = the Default.
id,nebulaA,nebulaB,base,nebula,stars,dust,grid,silhouette,rock,rockCore,rockHot,map,ambientColor,weatherColor
haven,#3f00ae,#018aae,#080324,0.81,,#b4c8ff,#0d2378,#8da3ff,#b88eff,#f8f4ff,#ffb46d,#4ff2ff,,
rust,#9c4403,#1c3b44,#16091b,0.71,#ffefdf,#e99850,#4d2b19,#db8031,#f38d39,#ffead6,#ffe57c,#e3863a,#b88f71,#d98b45
ember,#cd3601,#51010d,#1e021a,0.9,#ffcaac,#ff843f,#5d1a0d,#ff6e2e,#ff6e35,#ffdcbd,#ffec82,#ff7739,#ff8739,#ff7022
frost,#3c86ff,#012e8f,#070f3f,1,#f4fcff,#dbf6ff,#073da4,#9ec5ff,#a2c9ff,#ffffff,,#7cb3ff,#ffffff,#f7fbff
storm,#9b46ff,#012ec5,#11023e,0.92,#fdfcff,#d4b9ff,#591dd0,#c8a4ff,#c3a0ff,#ffffff,#fff58d,#c9a0ff,#fff8bd,#ffffff
plasma,#c70096,#390070,#180235,0.83,#ffebfa,#ff93e5,#5f065a,#ff72dc,#ff7cde,#fffcfe,#fff8fe,#ff6bdb,#ffaeec,#ff7ce5
void,#41415d,#0f1227,#0c0621,0.71,#aeb8cc,#78839b,#1a1b37,#6a738a,#9098ad,#dfe5ef,#ffcc8d,#8d97b4,#8c96ab,
gold,#c49f02,#361162,#13081c,0.81,#fffae3,#ffdf59,#4e3e12,#ffd62f,#ffd840,#fff8d6,#fff9b5,#ffdf5a,#ffee9e,#ffe472
iron,#284676,#5a2305,#0b0723,0.69,#edf2f9,#8ca3c2,#202e51,#7d99bf,#90a7c6,#f7f9fd,#ff9d4c,#9dbadf,#ffb372,#8ca3c2
reef,#00bbd3,#5f00a9,#080829,0.94,#f8feff,#7df4ff,#044e67,#49ecff,#64f2ff,#ffffff,#ff9ee5,#4bf2ff,#aef7ff,#ffaeea
prism,#d78cff,#24deff,#0e0526,0.9,,#f3dfff,#491c77,#e2b5ff,#e9d6ff,,#93faff,#dea4ff,#fff8fe,#d6f8ff
graveyard,#3c817b,#874722,#0b0823,0.81,#d2e3df,#7ca69c,#1c2b37,#69978d,#9fc4bb,#eef9f7,#ffb982,#56fae0,#a4ded6,#93ffea
maw,#4b008f,#ff711c,#0b0221,0.98,#ffe0c6,#bf82ff,#29074c,#ff944a,#cfa4ff,#fffbf8,#ff7a28,#b272ff,#ffb982,#ff9150
sanctum,#efd972,#27fcf9,#0c0823,0.83,#fffdf0,#fff2a5,#3a3224,#fde97d,#fdf4b8,,#62fffd,#ffe982,#fff8d6,#b5fffc
veil,#ffffff,#bba0eb,#0c0621,0.69,,#f8f9ff,#2a2c51,#d4d9fa,#ffffff,,,#dac6ff,#ffffff,
`,p=`# Style pack colours: only the rows that differ from src/data/look/colors.csv. Deleting a row restores the Default.
table,key,color
rarity,broken,#878f9f
rarity,normal,#f4f0ff
rarity,magic,#2f6cff
rarity,rare,#ff4fe6
rarity,set,#8ee02a
rarity,unique,#ff9a00
delta,gain,#5dffdb
delta,loss,#ff5a7b
palette,background,#07021a
palette,grid,#2a0f72
palette,gridMajor,#5a1fe0
palette,player,#00f0ff
palette,playerCore,#eafcff
palette,thruster,#ff7a00
palette,shot,#fff01f
palette,asteroid,#b04bff
palette,asteroidHot,#ff9a1a
palette,spark,#fff01f
palette,debris,#9d5cff
palette,hostile,#ff1f6e
palette,hostileCore,#ffd6ec
palette,magic,#2f6cff
palette,magicCore,#dfe8ff
palette,elite,#c43bff
palette,eliteCore,#f6e0ff
palette,uniqueMuted,#c9a03a
palette,uniqueCore,#fff6c0
palette,giant,#3ddcff
palette,giantPlate,#1f8fd8
palette,shield,#2f9bff
palette,hull,#ff2a55
palette,playerHull,#ff4a2a
palette,telegraph,#ff1a3a
palette,bolt,#ff2bd6
palette,lance,#ff1040
palette,heavy,#ff7a1a
palette,alert,#fff01f
palette,rankNormal,#c4bce0
palette,rankMagic,#4f7dff
palette,rankElite,#cf6bff
palette,rankBoss,#ff3a4a
palette,civil,#f4f0ff
palette,friendly,#3dffa8
palette,gold,#ffd21a
palette,credits,#ffe01a
palette,useDrone,#c6ff3a
palette,useCore,#ff2bd6
palette,contract,#4dffe0
palette,safe,#4aa8ff
palette,notice,#ff8a1a
palette,uiAccent,#00f0ff
palette,uiText,#ece6ff
palette,uiDim,#6a4cc0
palette,uiMuted,#a493e0
codex,enemy,#f46b85
marker,unknown,#b2c1de
marker,resource,#b76cff
marker,field,#8f71b9
marker,done,#7786a6
marker,wreck,#d79961
marker,refuge,#7dffea
marker,singular,#ffed8a
marker,star,#ff843a
marker,monolith,#98a0aa
marker,phenomenon,#cc9bff
zone,safe,#00e5ff
zone,easy,#3dff9a
zone,hard,#ff8a1a
zone,deadly,#ff1f5a
hullLayers,1,#ff943d
hullLayers,2,#b76cff
hullLayers,3,#ffa8c3
hullLayers,4,#7f012c
bossArchitect,white,#fffdf0
bossArchitect,gold,#ffde41
bossArchitect,goldSoft,#fff2a8
bossArchitect,slate,#0f092a
bossArchivist,paper,#fa9430
bossArchivist,paperCore,#fff6c8
bossArchivist,echo,#f5e893
bossArkSegment,plate,#5de8e4
bossArkSegment,plateCore,#e9fffd
bossArkSegment,seam,#1c8790
bossArkSegment,gun,#ff4d75
bossBallLightning,volt,#cc9bff
bossBallLightning,voltCore,#f7eeff
bossBallLightning,dark,#160535
bossChimeraPrism,ice,#aef5ff
bossChimeraPrism,white,#e8fcff
bossChimera,cyan,#5fefff
bossChimera,magenta,#ff6adc
bossChimera,amber,#ffe66a
bossChimera,violet,#c08cff
bossChimera,glass,#0b0e3a
bossCoffer,gold,#ffdc3a
bossCoffer,goldCore,#fff5b0
bossCoffer,wood,#5a0526
bossCollectorParts,brass,#ebcf49
bossCollectorParts,brassCore,#fff6b8
bossCollectorParts,glass,#9fedff
bossCollector,ivory,#f7f2d3
bossCollector,brass,#ebcf49
bossCollector,brassCore,#fff6b8
bossCollector,plum,#16092e
bossCollector,glass,#9fedff
bossCorona,sun,#ff862a
bossCorona,sunCore,#fff9d6
bossCorona,flare,#ffbc70
bossCrystal,frost,#b486ff
bossCrystal,frostCore,#f1e6ff
bossCrystal,song,#ff6fa5
bossEcho,white,#f2fcff
bossEcho,slate,#0d082b
bossEgg,ash,#9e897e
bossEgg,flame,#ff6c1a
bossEgg,flameCore,#ffd9b0
bossEgg,gold,#ffbc70
bossFacelessWarden,ash,#d4d9f0
bossFacelessWarden,grid,#75759b
bossFacelessWarden,mark,#ff7a9c
bossFacelessWarden,plate,#130d2d
bossFerroParts,steel,#5f94ff
bossFerroParts,steelCore,#d6e5ff
bossFerroParts,navy,#0c0a2f
bossFerroParts,red,#ff4a64
bossFerroParts,belt,#7eaaff
bossFerro,steel,#5f94ff
bossFerro,steelCore,#d6e5ff
bossFerro,navy,#0c0a2f
bossFerro,plate,#1b3577
bossFerro,amber,#ffb76a
bossFerro,red,#ff4a64
bossGalaiko,violet,#c7a2ff
bossGalaiko,gold,#ffef94
bossGalaiko,white,#fff8f0
bossGalaiko,slate,#0d082a
bossGlacia,frost,#b486ff
bossGlacia,frostCore,#f1e6ff
bossGlacia,song,#ff6fa5
bossGlassShark,glass,#a8fffd
bossGlassShark,glassCore,#f2fffe
bossGlassShark,deep,#00c7f3
bossGlassShark,plate,#0a1735
bossGravidaLens,void,#0d0425
bossGravidaLens,violet,#c08cff
bossGravidaLens,blue,#8cbaff
bossGravidaLens,hot,#ffecd6
bossGravida,void,#0d0425
bossGravida,violet,#c08cff
bossGravida,blue,#8cbaff
bossGravida,amber,#ffad6a
bossGravida,hot,#ffecd6
bossHarrier,ice,#d6e7ff
bossHarrier,plate,#0c0e38
bossHarrier,rose,#ff5a80
bossHarrier,note,#ffc5a0
bossHerald,orchid,#c95cff
bossHerald,orchidCore,#f0d0ff
bossHerald,pearl,#eef3ff
bossHerald,plate,#170732
bossHive,bronze,#99541b
bossHive,bronzeCore,#ffd6a8
bossHive,amber,#ff8e1f
bossHive,cellLine,#3f221e
bossHive,cellCore,#896545
bossHive,hollowLine,#7f3e0d
bossIrisTwins,indigo,#7a98ff
bossIrisTwins,indigoCore,#dde5ff
bossIrisTwins,plate,#0d0c38
bossIrisTwins,iris,#ff9d3a
bossIrisTwins,irisCore,#fff6c8
bossIrisTwins,pupil,#140423
bossKesh,gold,#ffdc3a
bossKesh,goldCore,#fff5b0
bossKesh,crimson,#ea0635
bossKesh,crimsonCore,#ff8aa0
bossKesh,lacquer,#230523
bossKesh,bubble,#6fa5ff
bossLeviathan,plate,#5de8e4
bossLeviathan,plateCore,#e9fffd
bossLeviathan,seam,#1c8790
bossLeviathan,eye,#ff4d75
bossMoonParts,gold,#ffea7d
bossMoonParts,goldCore,#fffadc
bossMoonParts,slate,#0d082b
bossMoonParts,blue,#7fe5ff
bossMoonParts,hot,#ff7d3a
bossMoon,gold,#ffea7d
bossMoon,goldCore,#fffadc
bossMoon,slate,#0d082b
bossMoon,blue,#7fe5ff
bossMoon,hot,#fffce8
bossMott,rust,#ff7f2a
bossMott,rustCore,#ffc08a
bossMott,hazard,#ffe33a
bossMott,plate,#220d1d
bossMott,cap,#f41e38
bossMott,capRib,#6c0721
bossMott,bobble,#ffecd6
bossMouth,bronze,#99541b
bossMouth,bronzeCore,#ffd6a8
bossMouth,amber,#ff8e1f
bossMouth,slate,#3c425c
bossMouth,slateCore,#8694a4
bossNemesiaParts,rust,#2e1822
bossNemesiaParts,rustLight,#4b2822
bossNemesiaParts,amber,#ff9b4a
bossNemesiaParts,amberCore,#ffecd6
bossNemesiaParts,violet,#b56bff
bossNemesiaParts,poleRed,#ff4a64
bossNemesiaParts,stripe,#ffe44a
bossNemesia,rust,#2e1822
bossNemesia,rustLight,#4b2822
bossNemesia,amber,#ff9b4a
bossNemesia,amberCore,#ffecd6
bossNemesia,void,#0f0526
bossNemesia,violet,#b56bff
bossNemesia,heartLate,#ffad6a
bossNoxTitan,rust,#bf5a15
bossNoxTitan,oxide,#9df743
bossNoxTitan,oxideCore,#e2ffc0
bossNoxTitan,plate,#151124
bossNoxTitan,gold,#ffe14a
bossNox,gold,#ffe14a
bossNox,goldCore,#fff6c0
bossNox,stung,#ff7d3a
bossNox,plate,#22101c
bossPira,flame,#ff6c1a
bossPira,flameCore,#ffd9b0
bossPira,ash,#9e897e
bossPira,whiteHot,#ffd0a0
bossRaiderRipper,acid,#baff2a
bossRaiderRipper,acidCore,#eeffc0
bossRaiderRipper,plate,#131022
bossShelf,paper,#fa9430
bossShelf,paperCore,#fff6c8
bossSleeplessEye,sclera,#ffece4
bossSleeplessEye,red,#ff7b4a
bossSleeplessEye,redDeep,#c1011d
bossSleeplessEye,pupil,#190422
bossSleeplessEye,lid,#1a0a37
bossSleeplessEye,violet,#c59cff
bossTalasaTentacle,teal,#23fcfa
bossTalasaTentacle,tealCore,#bafffc
bossTalasaTentacle,deep,#0a1835
bossTalasa,teal,#23fcfa
bossTalasa,tealCore,#bafffc
bossTalasa,deep,#0a1835
bossTalasa,frill,#c78bff
bossTalasa,heartLate,#ff6fa5
bossTalonSisters,ruda,#ff6a8e
bossTalonSisters,rudaCore,#ffd0da
bossTalonSisters,pia,#8ae7ff
bossTalonSisters,piaCore,#e6faff
bossTalonSisters,plate,#18082a
bossTessellate,pink,#ff4fdb
bossTessellate,pinkCore,#ffd0f4
bossTessellate,cyan,#3fe6ff
bossTessellate,gold,#ffeb4a
bossTheToll,emerald,#51f60d
bossTheToll,emeraldCore,#d8ffc8
bossTheToll,coin,#ffe33a
bossTheToll,coinCore,#fff8c0
bossTheToll,plate,#0c1029
bossVolta,violet,#ac6bff
bossVolta,violetDark,#1b063f
bossVolta,cyan,#5ff1ff
bossWidowedHammer,steel,#b2c1de
bossWidowedHammer,ember,#ff9420
bossWidowedHammer,emberCore,#fff6c0
bossWidowedHammer,plate,#100d2e
bossWillOWisp,flame,#ff782a
bossWillOWisp,flameCore,#ffe0c8
bossWillOWisp,heart,#fff7b0
bossWillOWisp,coal,#210b1d
renderBackground,lightSky,#9fc8ff
renderBackground,lightOrange,#ffcfa8
renderNebula,deepIndigo,#2c0a6a
renderNebula,deepSky,#065172
renderNebula,darkGrey,#0c0526
renderRegionBackdrop,dustTint,#293e8b
renderRegionBackdrop,silhouetteTint,#1e2856
renderResourceIcon,dark,#0c0526
viewBossBroadsideWarning,safe,#7ffff1
viewBossCurveWarning,safe,#8affea
viewBossFormationWarning,safe,#7ffff1
viewBossLens,field,#c08cff
viewBossMendWarning,debris,#ffad6a
viewBossNotice,white,#fffdf0
viewBossNotice,gold,#ffde41
viewBossNotice,hot,#ff763c
viewBossNotice,paleOrange,#ffddc0
viewBossNotice,text,#fffdf0
viewBossNotice,textStroke,#190b1f
viewBossPrismWarning,shuffle,#aef5ff
viewBossPrismWarning,cyan,#5fefff
viewBossPrismWarning,lightMagenta,#ff6adc
viewBossPrismWarning,lightAmber,#ffe66a
viewBossTelegraphs,warm,#ff933c
viewBossTelegraphs,summon,#a1b8e0
viewBossTelegraphs,echo,#f5e893
viewBossTelegraphs,paleSky,#cdf5ff
viewBossTelegraphs,lightOrange,#ffd4b0
viewBossWallWarning,safe,#7ffff1
viewBossWallWarning,borderPink,#ff4fdb
viewBossWallWarning,borderCyan,#3fe6ff
bossArkSegment,darkGrey,#0d102c
bossChimera,lightBlue,#7aa4ff
bossChimera,lightGreen,#b9ff9d
bossChimera,paleIndigo,#ecdcff
bossChimera,paleCyan,#e8fcff
bossChimera,darkGrey,#0d0426
bossCollector,amber,#ffe43c
bossCollector,paleAmber,#fff7b8
bossCollector,magenta,#ff5ad9
bossCollector,paleMagenta,#ffd0f3
bossCollector,lightIndigo,#b386ff
bossCollector,paleIndigo,#e7d8ff
bossCorona,darkGrey,#0e0522
bossCorona,lightSky,#6fa5ff
bossEcho,lightCyan,#7febff
bossEcho,lightViolet,#d0a8ff
bossEcho,lightMint,#a8ffef
bossEgg,darkGrey,#190e25
bossEgg,red,#ff6a2a
bossFerro,paleRed,#ffd0d7
bossFerro,orange,#ff933a
bossHarrier,darkGrey,#0c072b
bossHive,darkGrey,#110722
bossLeviathan,darkGrey,#0d102c
bossMoonParts,paleOrange,#ffddc0
bossMott,darkOrange,#2e161f
bossMouth,darkGrey,#0f0927
bossMouth,darkGrey2,#130e2b
bossNemesiaParts,darkGrey,#100628
bossNemesiaParts,paleGrey,#e7e8f1
bossNoxTitan,darkGrey,#100b23
bossNoxTitan,darkAmber,#22101c
bossNoxTitan,paleAmber,#fff6c0
bossPira,darkGrey,#140822
bossPira,darkGrey2,#180a21
bossTalonSisters,paleViolet,#dbb8ff
bossVoltaUnit,lightOrange,#ffd0a0
bossVolta,paleIndigo,#dfc4ff
viewHulk,darkGrey,#0e0726
viewHulk,grey,#878f9f
viewJamLook,grey,#8d97a8
viewLeviathanHorizon,dark,#0c0b28
viewLeviathanHorizon,rim,#5de8e4
viewLeviathanHorizon,seam,#1c8790
viewLeviathanHorizon,eye,#ff4d75
viewMeteorLines,orange,#ff8c3d
viewPhenomenon,darkGrey,#0e0526
viewPoi,hulk,#b0c1ee
viewPort,paleCyan,#e8feff
viewPort,paleAmber,#fff8d0
viewRockShapes,paleIndigo,#ebdcff
viewRockShapes,darkGrey,#0f0928
viewLandmarks,darkGrey,#0e0827
viewLandmarks,hull,#161230
viewShotTexturesB10,cyan,#23fcfa
viewShotTexturesB10,lightCyan,#72fffd
viewShotTexturesB10,paleMint,#bafffc
viewShotTexturesB10,lightViolet,#c78bff
viewShotTexturesB10,paleViolet,#efdcff
viewShotTexturesB11,cyan,#5fefff
viewShotTexturesB11,lightMagenta,#ff6adc
viewShotTexturesB12,orange,#ff8b3a
viewShotTexturesB12,darkOrange,#2e1822
viewShotTexturesB12,orange2,#ff9b4a
viewShotTexturesB12,orange3,#e27321
viewShotTexturesB12,paleOrange,#ffecd6
viewShotTexturesB12,orange4,#d79d6c
viewShotTexturesB12,darkOrange2,#2e1e2a
viewShotTexturesB12,orange5,#f5a055
viewShotTexturesB13,lightIndigo,#c08cff
viewShotTexturesB13,paleIndigo,#dfc4ff
viewShotTexturesB13,lightSky,#8cbaff
viewShotTexturesB13,darkGrey,#0d0425
viewShotTexturesB14,red,#ff7d3a
viewShotTexturesB14,paleAmber,#fff6c8
viewShotTexturesB14,red2,#ff3d59
viewShotTexturesB14,lightAmber,#fff2a8
viewShotTexturesB15,white,#fffdf0
viewShotTexturesB15,gold,#ffde41
viewShotTexturesB16,cyan,#9fefff
viewShotTexturesB16,violet,#d0a8ff
viewShotTexturesB16,ghost,#e8faff
viewShotTexturesB16,gold,#ffef94
viewShotTexturesB9,amber,#ffdc3a
viewShotTexturesB9,amber2,#ffe43c
viewShotTexturesB9,deepOrange,#7a350e
viewShotTexturesB9,paleAmber,#fff9d0
viewShotTexturesB9,pink,#ff3a73
viewShotTexturesB9,magenta,#ff5ad9
viewShotTexturesB9,lightIndigo,#b386ff
viewShotTexturesB9,paleIndigo,#e7d8ff
viewShotTexturesB9,indigo,#803bf9
viewShotTexturesB9,magenta2,#ff4fdb
viewShotTexturesB9,lightMagenta,#ff6adc
viewShotTexturesB9,paleMagenta,#ffd0f4
viewShotTexturesB9,orange,#ff7f2a
viewShotTexturesB9,lightOrange,#ffd0a0
viewShotTexturesSemiboss,hot,#ff7f2a
viewShotTexturesSemiboss,hotCore,#ffd8b0
viewShotTexturesSemiboss,glass,#d6e7ff
viewShotTexturesSemiboss,talonRose,#ff5a80
viewShotTexturesSemiboss,eyeRed,#ff7b4a
viewShotTexturesSemiboss,eyeHot,#ffd8c8
viewShotTexturesSemiboss,dream,#c59cff
viewShotTexturesSemiboss,deepOrange,#622311
viewShotTexturesSemiboss,deepRed,#6c031d
viewShotTexturesSemiboss,deepIndigo,#4c278b
viewShotTexturesSemiboss,paleGrey,#f4ecff
viewVolatileWarning,warm,#ff933c
viewWorld,lightIndigo,#b486ff
viewWorld,lightIndigo2,#c8a6ff
viewWorld,orange,#fa9430
viewWorld,orange2,#ffb261
viewWorld,darkOrange,#4a2416
viewWorld,lightAmber,#f5e893
viewWorld,red,#ff4d75
viewWorld,lightRed,#ff6b8d
viewWorld,darkCyan,#14293e
viewWorld,mint,#5de8e4
viewWorld,lime,#befa30
viewWorld,paleLime,#f2ffd0
viewWorld,orange4,#ff933c
viewWorld,paleAmber,#fff7d0
viewWorld,red2,#ff641a
viewWorld,darkRed,#220f21
viewWorld,orange5,#ff782a
viewWorld,lightAmber2,#ffd3a0
viewWorld,darkRed2,#2e0e1a
viewWorld,orange6,#ff7f2a
viewWorld,orange7,#ffa960
viewWorld,lightOrange,#ffd0a0
viewWorld,amber,#ffdc3a
viewWorld,amber2,#ffe55a
viewWorld,red3,#ea0635
viewWorld,deepOrange,#622f11
viewWorld,deepOrange2,#7a3d0e
viewWorld,red4,#ff5a7b
viewWorld,indigo,#a05cff
viewWorld,lightIndigo3,#bf8cff
viewWorld,paleCyan,#e8fcff
viewWorld,red5,#ff3a57
viewWorld,lightBlue,#beceec
viewWorld,blue,#657fb2
viewWorld,red6,#ff405c
viewWorld,cyan,#3fe6ff
viewWorld,paleSky,#e6efff
viewWorld,cyan2,#11d5f6
uiAbilityHud,darkGrey,#0b0627
uiCodexCard,dimText,#a1b7de
uiCodexIcons,shadow,#0d0a2f
uiCodexIcons,shadowRim,#25315b
uiCodexStoryCard,bodyText,#a1b7de
uiCodexStorySpecs,rough,#ffa247
uiJournalList,lightSky,#a1b7de
uiJournalStoryList,body,#a1b7de
uiMapBackground,darkGrey,#0c0628
uiMapBackground,lightBlue,#8aa9ff
uiMapCard,lightSky,#a1b7de
uiMapExplored,cyan,#3ff0ff
uiMapExplored,lightSky,#8febff
uiMapExplored,lightBlue,#6f97ff
uiMapExplored,paleSky,#cfe1ff
uiMapFrame,lightBlue,#7fa9f8
uiMapHazardMarkers,lightViolet,#cc9bff
uiMapJumpNet,color,#8cf5ff
uiMapLegend,paleBlue,#dbe6fb
uiMapLegend,lightSky,#a1b7de
uiMapLegend,darkGrey,#0c0526
uiMapPanel,lightSky,#a1b7de
uiMapZoneLabels,darkGrey,#0c0628
uiMenuGlyphs,green,#5dffdb
uiMenuGlyphs,red,#ff5a7b
uiMenuGlyphs,sky,#5a98ff
uiMenuGlyphs,amber,#ffe43f
uiMenuGlyphs,lightBlue,#6fa0ff
uiMenuGlyphs,lightPink,#ff8ae1
uiShipHullCard,lightSky,#a1b7de
uiShipHull,blue,#1f65ff
uiShipHull,darkSky,#092140
uiShipPanel,lightSky,#a1b7de
uiShipSummary,label,#a1b7de
uiShipSummary,green,#5dffdb
uiShipSummary,red,#ff5a7b
uiSlotCard,lightSky,#a1b7de
uiTooltip,lightSky,#a1b7de
uiTrackerStyle,orange,#ff8c3d
uiTrackerStyle,red,#ff3b60
uiTreeBackdrop,darkGrey,#0c0628
uiTreeDraw,sky,#819cc9
uiTreeHud,red,#ff5a7b
uiTreeHud,lightSky,#a1b7de
uiTreeHud,cyan,#3ff0ff
uiTreeLabels,darkGrey,#0c0526
uiTreeNodes,red,#ff5a7b
uiTreePanel,good,#5dffdb
uiTreePanel,bad,#ff5a7b
uiTreePanel,lightSky,#a1b7de
uiTreeSections,cyan,#3ff0ff
uiTreeSections,orange,#ff8c3d
uiTreeSections,green,#5dffdb
uiTreeSections,lightViolet,#b97bff
uiTreeSections,sky,#6279a1
uiTreeSummary,lightSky,#a1b7de
uiTreeSummary,green,#5dffdb
fxArchitect,gold,#ffde41
fxArchitect,white,#fffdf0
fxChimera,glass,#e8fcff
fxChimera,cyan,#5fefff
fxChimera,lightMagenta,#ff6adc
fxChimera,lightAmber,#ffe66a
fxEchoes,cyan,#9fefff
fxEchoes,violet,#d0a8ff
fxGalaiko,light,#ebd8ff
fxGravida,violet,#c08cff
fxGravida,blue,#8cbaff
fxMoon,gold,#ffea7d
fxMoon,fleet,#7fe5ff
fxNemesia,scrap,#ffad6a
fxNemesia,hot,#ffecd6
fxNemesia,push,#9feaff
fxThreat,lightCyan,#72fffd
fxHazardScene,lightViolet,#cc9bff
fxHazardScene,lightBlue,#b2c1de
fxHazardScene,grey,#98a0aa
fxPhenomenonScene,lightViolet,#cc9bff
fxPhenomenonScene,paleGrey,#cfd7e7
fxRivalScene,nox,#ffe14a
fxStressLoad,lightCyan,#7af8ff
screenReveal,paleGrey,#f6f0ff
uiMapTextures,hatch,#9db7ff
temperament,sanctuary,#d8e7ff
temperament,calm,#afcbf7
temperament,tense,#e0bda0
temperament,warfront,#edac8b
farSun,haven,#fff7d0
farSun,rust,#ffc390
farSun,ember,#ff9d5a
farSun,frost,#a8eaff
farSun,storm,#d2b0ff
farSun,plasma,#ff90e5
farSun,void,#e1d0ff
farSun,gold,#ffec80
farSun,iron,#d4e0f4
farSun,reef,#81f8ff
farSun,prism,#eac8ff
farSun,graveyard,#a8e8dd
farSun,maw,#ffa160
farSun,sanctum,#fff5b0
farSun,veil,#f0f2ff
beltShade,edge,#8299c0
beltShade,label,#afcbf7
cometShard,edge,#a8eeff
cometShard,core,#eafbff
cometShard,fill,#5bdeff
cometShard,spark,#cff5ff
`,m=`{
  "name": "V2 - Sprites",
  "format": 1,
  "uses": [
    "sprite"
  ]
}
`,h=`{
  "bloom": {
    "threshold": 0.45,
    "bloomScale": 0.5,
    "brightness": 1,
    "blur": 4
  }
}
`,g=`{
  "hulls": {
    "aegis": {
      "kind": "sprite",
      "file": "aegis.png",
      "scale": 1.637,
      "halo": 0.25
    },
    "albatross": {
      "kind": "sprite",
      "file": "albatross.png",
      "scale": 1.482,
      "halo": 0.25
    },
    "ally_battleship": {
      "kind": "sprite",
      "file": "ally_battleship.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "ally_chispazo": {
      "kind": "sprite",
      "file": "ally_chispazo.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "ally_choir": {
      "kind": "sprite",
      "file": "ally_choir.png",
      "scale": 1.482,
      "halo": 0.25
    },
    "ally_fishers": {
      "kind": "sprite",
      "file": "ally_fishers.png",
      "scale": 1.288,
      "halo": 0.25
    },
    "ally_forgers": {
      "kind": "sprite",
      "file": "ally_forgers.png",
      "scale": 1.254,
      "halo": 0.25
    },
    "ally_korva": {
      "kind": "sprite",
      "file": "ally_korva.png",
      "scale": 1.596,
      "halo": 0.25
    },
    "ally_ledo": {
      "kind": "sprite",
      "file": "ally_ledo.png",
      "scale": 1.596,
      "halo": 0.25
    },
    "ally_miners": {
      "kind": "sprite",
      "file": "ally_miners.png",
      "scale": 1.539,
      "halo": 0.25
    },
    "ally_nox": {
      "kind": "sprite",
      "file": "ally_nox.png",
      "scale": 1.477,
      "halo": 0.25
    },
    "ally_ondra": {
      "kind": "sprite",
      "file": "ally_ondra.png",
      "scale": 1.824,
      "halo": 0.25
    },
    "ally_remendada": {
      "kind": "sprite",
      "file": "ally_remendada.png",
      "scale": 1.368,
      "halo": 0.25
    },
    "ally_toaster": {
      "kind": "sprite",
      "file": "ally_toaster.png",
      "scale": 1.653,
      "halo": 0.25
    },
    "archive_shelf": {
      "kind": "sprite",
      "file": "archive_shelf.png",
      "scale": 2.047,
      "halo": 0.5
    },
    "arcship": {
      "kind": "sprite",
      "file": "arcship.png",
      "scale": 1.596,
      "halo": 0.25
    },
    "ark_parasite": {
      "kind": "sprite",
      "file": "ark_parasite.png",
      "scale": 1.596,
      "tint": true,
      "halo": 0.5
    },
    "ark_segment": {
      "kind": "sprite",
      "file": "ark_segment.png",
      "scale": 1.565,
      "halo": 0.5
    },
    "armadillo": {
      "kind": "sprite",
      "file": "armadillo.png",
      "scale": 1.402,
      "halo": 0.25
    },
    "badger": {
      "kind": "sprite",
      "file": "badger.png",
      "scale": 1.337,
      "halo": 0.25
    },
    "behemoth": {
      "kind": "sprite",
      "file": "behemoth.png",
      "scale": 2.052,
      "halo": 0.25
    },
    "boarder": {
      "kind": "sprite",
      "file": "boarder.png",
      "scale": 1.482,
      "tint": true,
      "halo": 0.5
    },
    "breakwater": {
      "kind": "sprite",
      "file": "breakwater.png",
      "scale": 1.565,
      "halo": 0.25
    },
    "chimera_copy": {
      "kind": "sprite",
      "file": "chimera_copy.png",
      "scale": 2.089,
      "halo": 0.5
    },
    "chimera_prism": {
      "kind": "sprite",
      "file": "chimera_prism.png",
      "scale": 2.974,
      "halo": 0.5
    },
    "citadel": {
      "kind": "sprite",
      "file": "citadel.png",
      "scale": 1.482,
      "halo": 0.25
    },
    "collector_vitrine": {
      "kind": "sprite",
      "file": "collector_vitrine.png",
      "scale": 2.372,
      "halo": 0.5
    },
    "colossus": {
      "kind": "sprite",
      "file": "colossus.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "condor": {
      "kind": "sprite",
      "file": "condor.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "dart": {
      "kind": "sprite",
      "file": "dart.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "demolisher": {
      "kind": "sprite",
      "file": "demolisher.png",
      "scale": 1.368,
      "tint": true,
      "halo": 0.5
    },
    "dreadnought": {
      "kind": "sprite",
      "file": "dreadnought.png",
      "scale": 2.052,
      "halo": 0.25
    },
    "drone_bulwark": {
      "kind": "sprite",
      "file": "drone_bulwark.png",
      "scale": 1.118,
      "halo": 0.25
    },
    "drone_collector": {
      "kind": "sprite",
      "file": "drone_collector.png",
      "scale": 0.954,
      "halo": 0.25
    },
    "drone_gun": {
      "kind": "sprite",
      "file": "drone_gun.png",
      "scale": 1.938,
      "halo": 0.25
    },
    "drone_heron": {
      "kind": "sprite",
      "file": "drone_heron.png",
      "scale": 1.503,
      "halo": 0.25
    },
    "drone_hummingbird": {
      "kind": "sprite",
      "file": "drone_hummingbird.png",
      "scale": 1.824,
      "halo": 0.25
    },
    "drone_ibis": {
      "kind": "sprite",
      "file": "drone_ibis.png",
      "scale": 1.938,
      "halo": 0.25
    },
    "drone_mantis": {
      "kind": "sprite",
      "file": "drone_mantis.png",
      "scale": 2.052,
      "halo": 0.25
    },
    "drone_mender": {
      "kind": "sprite",
      "file": "drone_mender.png",
      "scale": 1.078,
      "halo": 0.25
    },
    "drone_miner": {
      "kind": "sprite",
      "file": "drone_miner.png",
      "scale": 1.224,
      "halo": 0.25
    },
    "drone_pangolin": {
      "kind": "sprite",
      "file": "drone_pangolin.png",
      "scale": 1.256,
      "halo": 0.25
    },
    "drone_pelican": {
      "kind": "sprite",
      "file": "drone_pelican.png",
      "scale": 2.166,
      "halo": 0.25
    },
    "drone_scorpion": {
      "kind": "sprite",
      "file": "drone_scorpion.png",
      "scale": 1.938,
      "halo": 0.25
    },
    "drone_termite": {
      "kind": "sprite",
      "file": "drone_termite.png",
      "scale": 1.566,
      "halo": 0.25
    },
    "drone_tortoise": {
      "kind": "sprite",
      "file": "drone_tortoise.png",
      "scale": 1.304,
      "halo": 0.25
    },
    "drover": {
      "kind": "sprite",
      "file": "drover.png",
      "scale": 1.254,
      "tint": true,
      "halo": 0.5
    },
    "empress": {
      "kind": "sprite",
      "file": "empress.png",
      "scale": 1.654,
      "halo": 0.25
    },
    "ferro_belt": {
      "kind": "sprite",
      "file": "ferro_belt.png",
      "scale": 2.309,
      "halo": 0.5
    },
    "ferro_turret": {
      "kind": "sprite",
      "file": "ferro_turret.png",
      "scale": 2.057,
      "halo": 0.5
    },
    "frostlayer": {
      "kind": "sprite",
      "file": "frostlayer.png",
      "scale": 1.338,
      "tint": true,
      "halo": 0.5
    },
    "glacia_crystal": {
      "kind": "sprite",
      "file": "glacia_crystal.png",
      "scale": 2.175,
      "halo": 0.5
    },
    "golem": {
      "kind": "sprite",
      "file": "golem.png",
      "scale": 1.368,
      "halo": 0.25
    },
    "gravida_lens": {
      "kind": "sprite",
      "file": "gravida_lens.png",
      "scale": 2.296,
      "halo": 0.5
    },
    "graviton": {
      "kind": "sprite",
      "file": "graviton.png",
      "scale": 1.254,
      "tint": true,
      "halo": 0.5
    },
    "guardian": {
      "kind": "sprite",
      "file": "guardian.png",
      "scale": 1.063,
      "tint": true,
      "halo": 0.5
    },
    "gunship": {
      "kind": "sprite",
      "file": "gunship.png",
      "scale": 1.938,
      "halo": 0.25
    },
    "hauler": {
      "kind": "sprite",
      "file": "hauler.png",
      "scale": 1.357,
      "halo": 0.25
    },
    "hive_mouth": {
      "kind": "sprite",
      "file": "hive_mouth.png",
      "scale": 1.303,
      "halo": 0.5
    },
    "hunter": {
      "kind": "sprite",
      "file": "hunter.png",
      "scale": 1.482,
      "tint": true,
      "halo": 0.5
    },
    "interceptor": {
      "kind": "sprite",
      "file": "interceptor.png",
      "scale": 1.596,
      "tint": true,
      "halo": 0.5
    },
    "ironclad": {
      "kind": "sprite",
      "file": "ironclad.png",
      "scale": 1.524,
      "tint": true,
      "halo": 0.5
    },
    "kesh_coffer": {
      "kind": "sprite",
      "file": "kesh_coffer.png",
      "scale": 1.45,
      "halo": 0.5
    },
    "leviathan": {
      "kind": "sprite",
      "file": "leviathan.png",
      "scale": 1.904,
      "halo": 0.25
    },
    "linker": {
      "kind": "sprite",
      "file": "linker.png",
      "scale": 1.197,
      "tint": true,
      "halo": 0.5
    },
    "mammoth": {
      "kind": "sprite",
      "file": "mammoth.png",
      "scale": 2.166,
      "halo": 0.25
    },
    "marksman": {
      "kind": "sprite",
      "file": "marksman.png",
      "scale": 2.052,
      "tint": true,
      "halo": 0.5
    },
    "matriarch": {
      "kind": "sprite",
      "file": "matriarch.png",
      "scale": 1.336,
      "halo": 0.25
    },
    "moon_ally": {
      "kind": "sprite",
      "file": "moon_ally.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "moon_battery": {
      "kind": "sprite",
      "file": "moon_battery.png",
      "scale": 2.333,
      "halo": 0.5
    },
    "moon_generator": {
      "kind": "sprite",
      "file": "moon_generator.png",
      "scale": 2.562,
      "halo": 0.5
    },
    "moon_hangar": {
      "kind": "sprite",
      "file": "moon_hangar.png",
      "scale": 1.61,
      "halo": 0.5
    },
    "moonblade": {
      "kind": "sprite",
      "file": "moonblade.png",
      "scale": 1.482,
      "halo": 0.25
    },
    "mothership": {
      "kind": "sprite",
      "file": "mothership.png",
      "scale": 1.646,
      "halo": 0.25
    },
    "msn_bier": {
      "kind": "sprite",
      "file": "msn_bier.png",
      "scale": 1.254,
      "halo": 0.25
    },
    "msn_choir": {
      "kind": "sprite",
      "file": "msn_choir.png",
      "scale": 1.254,
      "halo": 0.25
    },
    "msn_clutch": {
      "kind": "sprite",
      "file": "msn_clutch.png",
      "scale": 1.129,
      "halo": 0.25
    },
    "msn_dreadnought": {
      "kind": "sprite",
      "file": "msn_dreadnought.png",
      "scale": 1.482,
      "halo": 0.25
    },
    "msn_foundry": {
      "kind": "sprite",
      "file": "msn_foundry.png",
      "scale": 1.14,
      "halo": 0.25
    },
    "msn_freighter": {
      "kind": "sprite",
      "file": "msn_freighter.png",
      "scale": 1.304,
      "halo": 0.25
    },
    "msn_nets": {
      "kind": "sprite",
      "file": "msn_nets.png",
      "scale": 1.13,
      "halo": 0.25
    },
    "msn_skiff": {
      "kind": "sprite",
      "file": "msn_skiff.png",
      "scale": 1.272,
      "halo": 0.25
    },
    "msn_toaster": {
      "kind": "sprite",
      "file": "msn_toaster.png",
      "scale": 1.14,
      "halo": 0.25
    },
    "msn_tower": {
      "kind": "sprite",
      "file": "msn_tower.png",
      "scale": 1.596,
      "halo": 0.25
    },
    "nemesia_magnet": {
      "kind": "sprite",
      "file": "nemesia_magnet.png",
      "scale": 2.497,
      "halo": 0.5
    },
    "nemesia_plate": {
      "kind": "sprite",
      "file": "nemesia_plate.png",
      "scale": 1.905,
      "halo": 0.5
    },
    "parhelion": {
      "kind": "sprite",
      "file": "parhelion.png",
      "scale": 2.166,
      "tint": true,
      "halo": 0.5
    },
    "patrol": {
      "kind": "sprite",
      "file": "patrol.png",
      "scale": 1.094,
      "tint": true,
      "halo": 0.5
    },
    "peregrine": {
      "kind": "sprite",
      "file": "peregrine.png",
      "scale": 1.603,
      "halo": 0.25
    },
    "pira_egg": {
      "kind": "sprite",
      "file": "pira_egg.png",
      "scale": 1.271,
      "tint": true,
      "halo": 0.5
    },
    "polyp": {
      "kind": "sprite",
      "file": "polyp.png",
      "scale": 1.482,
      "tint": true,
      "halo": 0.5
    },
    "quetzal": {
      "kind": "sprite",
      "file": "quetzal.png",
      "scale": 1.71,
      "halo": 0.25
    },
    "rammer": {
      "kind": "sprite",
      "file": "rammer.png",
      "scale": 1.368,
      "tint": true,
      "halo": 0.5
    },
    "rapier": {
      "kind": "sprite",
      "file": "rapier.png",
      "scale": 2.052,
      "halo": 0.25
    },
    "reaper": {
      "kind": "sprite",
      "file": "reaper.png",
      "scale": 2.166,
      "halo": 0.25
    },
    "reassembler": {
      "kind": "sprite",
      "file": "reassembler.png",
      "scale": 1.35,
      "tint": true,
      "halo": 0.5
    },
    "rimecaster": {
      "kind": "sprite",
      "file": "rimecaster.png",
      "scale": 1.71,
      "tint": true,
      "halo": 0.5
    },
    "sabre": {
      "kind": "sprite",
      "file": "sabre.png",
      "scale": 2.052,
      "halo": 0.25
    },
    "scarab": {
      "kind": "sprite",
      "file": "scarab.png",
      "scale": 1.48,
      "halo": 0.25
    },
    "scout": {
      "kind": "sprite",
      "file": "scout.png",
      "scale": 1.425,
      "halo": 0.25
    },
    "sentry": {
      "kind": "sprite",
      "file": "sentry.png",
      "scale": 1.71,
      "tint": true,
      "halo": 0.5
    },
    "sexton": {
      "kind": "sprite",
      "file": "sexton.png",
      "scale": 1.304,
      "tint": true,
      "halo": 0.5
    },
    "squall": {
      "kind": "sprite",
      "file": "squall.png",
      "scale": 1.596,
      "tint": true,
      "halo": 0.5
    },
    "stiletto": {
      "kind": "sprite",
      "file": "stiletto.png",
      "scale": 1.938,
      "halo": 0.25
    },
    "stoker": {
      "kind": "sprite",
      "file": "stoker.png",
      "scale": 1.044,
      "tint": true,
      "halo": 0.5
    },
    "sunhammer": {
      "kind": "sprite",
      "file": "sunhammer.png",
      "scale": 2.28,
      "halo": 0.25
    },
    "support_drone": {
      "kind": "sprite",
      "file": "support_drone.png",
      "scale": 1.275,
      "halo": 0.25
    },
    "swarmer": {
      "kind": "sprite",
      "file": "swarmer.png",
      "scale": 1.368,
      "tint": true,
      "halo": 0.5
    },
    "talasa_tentacle": {
      "kind": "sprite",
      "file": "talasa_tentacle.png",
      "scale": 8.991,
      "halo": 0.5
    },
    "tern": {
      "kind": "sprite",
      "file": "tern.png",
      "scale": 1.995,
      "halo": 0.25
    },
    "tess_turret": {
      "kind": "sprite",
      "file": "tess_turret.png",
      "scale": 2,
      "halo": 0.5
    },
    "vanguard": {
      "kind": "sprite",
      "file": "vanguard.png",
      "scale": 1.482,
      "halo": 0.25
    },
    "volta_unit": {
      "kind": "sprite",
      "file": "volta_unit.png",
      "scale": 1.773,
      "halo": 0.5
    },
    "wraith": {
      "kind": "sprite",
      "file": "wraith.png",
      "scale": 1.596,
      "tint": true,
      "halo": 0.5
    }
  },
  "bosses": {
    "architect": {
      "kind": "sprite",
      "file": "boss_architect.png",
      "scale": 1.879,
      "halo": 0.5
    },
    "archivist": {
      "kind": "sprite",
      "file": "boss_archivist.png",
      "scale": 1.242,
      "halo": 0.5
    },
    "ball_lightning": {
      "kind": "sprite",
      "file": "boss_ball_lightning.png",
      "scale": 1.761,
      "halo": 0.5
    },
    "chimera": {
      "kind": "sprite",
      "file": "boss_chimera.png",
      "scale": 2.089,
      "halo": 0.5
    },
    "collector": {
      "kind": "sprite",
      "file": "boss_collector.png",
      "scale": 1.834,
      "halo": 0.5
    },
    "corona": {
      "kind": "sprite",
      "file": "boss_corona.png",
      "scale": 1.558,
      "halo": 0.5
    },
    "echoes": {
      "kind": "sprite",
      "file": "boss_echoes.png",
      "scale": 1.667,
      "halo": 0.5
    },
    "faceless_warden": {
      "kind": "sprite",
      "file": "boss_faceless_warden.png",
      "scale": 1.387,
      "halo": 0.5
    },
    "ferro": {
      "kind": "sprite",
      "file": "boss_ferro.png",
      "scale": 3.534,
      "halo": 0.5
    },
    "galaiko": {
      "kind": "sprite",
      "file": "boss_galaiko.png",
      "scale": 1.694,
      "halo": 0.5
    },
    "gatecrasher": {
      "kind": "sprite",
      "file": "boss_gatecrasher.png",
      "scale": 1.653,
      "halo": 0.5
    },
    "glacia": {
      "kind": "sprite",
      "file": "boss_glacia.png",
      "scale": 1.787,
      "halo": 0.5
    },
    "glass_shark": {
      "kind": "sprite",
      "file": "boss_glass_shark.png",
      "scale": 2.48,
      "halo": 0.5
    },
    "gravida": {
      "kind": "sprite",
      "file": "boss_gravida.png",
      "scale": 2.488,
      "halo": 0.5
    },
    "harrier": {
      "kind": "sprite",
      "file": "boss_harrier.png",
      "scale": 1.653,
      "halo": 0.5
    },
    "herald": {
      "kind": "sprite",
      "file": "boss_herald.png",
      "scale": 4.012,
      "halo": 0.5
    },
    "hive": {
      "kind": "sprite",
      "file": "boss_hive.png",
      "scale": 1.399,
      "halo": 0.5
    },
    "iris_twins": {
      "kind": "sprite",
      "file": "boss_iris_twins.png",
      "scale": 1.487,
      "halo": 0.5
    },
    "kesh": {
      "kind": "sprite",
      "file": "boss_kesh.png",
      "scale": 1.834,
      "halo": 0.5
    },
    "leviathan": {
      "kind": "sprite",
      "file": "boss_leviathan.png",
      "scale": 1.971,
      "halo": 0.5
    },
    "moon": {
      "kind": "sprite",
      "file": "boss_moon.png",
      "scale": 2.583,
      "halo": 0.5
    },
    "mott": {
      "kind": "sprite",
      "file": "boss_mott.png",
      "scale": 2.006,
      "halo": 0.5
    },
    "nemesia": {
      "kind": "sprite",
      "file": "boss_nemesia.png",
      "scale": 1.339,
      "halo": 0.5
    },
    "nox_1": {
      "kind": "sprite",
      "file": "boss_nox_1.png",
      "scale": 1.653,
      "halo": 0.5
    },
    "nox_2": {
      "kind": "sprite",
      "file": "boss_nox_2.png",
      "scale": 1.653,
      "halo": 0.5
    },
    "nox_3": {
      "kind": "sprite",
      "file": "boss_nox_3.png",
      "scale": 1.653,
      "halo": 0.5
    },
    "nox_4": {
      "kind": "sprite",
      "file": "boss_nox_4.png",
      "scale": 1.857,
      "halo": 0.5
    },
    "ondra": {
      "kind": "sprite",
      "file": "boss_ondra.png",
      "scale": 1.529,
      "halo": 0.5
    },
    "pira": {
      "kind": "sprite",
      "file": "boss_pira.png",
      "scale": 1.912,
      "halo": 0.5
    },
    "raider_ripper": {
      "kind": "sprite",
      "file": "boss_raider_ripper.png",
      "scale": 1.851,
      "halo": 0.5
    },
    "sleepless_eye": {
      "kind": "sprite",
      "file": "boss_sleepless_eye.png",
      "scale": 1.44,
      "halo": 0.5
    },
    "talasa": {
      "kind": "sprite",
      "file": "boss_talasa.png",
      "scale": 1.678,
      "halo": 0.5
    },
    "talon_sisters": {
      "kind": "sprite",
      "file": "boss_talon_sisters.png",
      "scale": 1.864,
      "halo": 0.5
    },
    "tessellate": {
      "kind": "sprite",
      "file": "boss_tessellate.png",
      "scale": 1.24,
      "halo": 0.5
    },
    "the_toll": {
      "kind": "sprite",
      "file": "boss_the_toll.png",
      "scale": 1.368,
      "halo": 0.5
    },
    "volta": {
      "kind": "sprite",
      "file": "boss_volta.png",
      "scale": 1.591,
      "halo": 0.5
    },
    "widowed_hammer": {
      "kind": "sprite",
      "file": "boss_widowed_hammer.png",
      "scale": 1.77,
      "halo": 0.5
    },
    "will_o_wisp": {
      "kind": "sprite",
      "file": "boss_will_o_wisp.png",
      "scale": 1.879,
      "halo": 0.5
    }
  },
  "props": {
    "cache": {
      "kind": "sprite",
      "file": "prop_cache_0.png",
      "scale": 0.855
    },
    "comet_head": {
      "kind": "sprite",
      "file": "prop_comet_head_0.png",
      "scale": 1.219
    },
    "comet_shard": {
      "kind": "sprite",
      "file": "prop_comet_shard_0.png",
      "scale": 0.867,
      "variants": [
        "prop_comet_shard_1.png"
      ]
    },
    "geode": {
      "kind": "sprite",
      "file": "prop_geode_0.png",
      "scale": 1.29,
      "tint": true
    },
    "hulk": {
      "kind": "sprite",
      "file": "prop_hulk_0.png",
      "scale": 1.288,
      "variants": [
        "prop_hulk_1.png"
      ]
    },
    "loot_crate": {
      "kind": "sprite",
      "file": "prop_loot_crate_0.png",
      "scale": 0.661,
      "tint": true
    },
    "loot_credits": {
      "kind": "sprite",
      "file": "prop_loot_credits_0.png",
      "scale": 0.912,
      "tint": true
    },
    "loot_drone": {
      "kind": "sprite",
      "file": "prop_loot_drone_0.png",
      "scale": 0.816,
      "tint": true
    },
    "loot_essence": {
      "kind": "sprite",
      "file": "prop_loot_essence_0.png",
      "scale": 0.855,
      "tint": true
    },
    "loot_goods": {
      "kind": "sprite",
      "file": "prop_loot_goods_0.png",
      "scale": 0.749,
      "tint": true
    },
    "loot_material": {
      "kind": "sprite",
      "file": "prop_loot_material_0.png",
      "scale": 0.925,
      "tint": true
    },
    "loot_pod": {
      "kind": "sprite",
      "file": "prop_loot_pod_0.png",
      "scale": 0.941,
      "tint": true
    },
    "loot_scrap": {
      "kind": "sprite",
      "file": "prop_loot_scrap_0.png",
      "scale": 0.732,
      "tint": true
    },
    "loot_survivor": {
      "kind": "sprite",
      "file": "prop_loot_survivor_0.png",
      "scale": 0.912,
      "tint": true
    },
    "loot_treasure": {
      "kind": "sprite",
      "file": "prop_loot_treasure_0.png",
      "scale": 0.741,
      "tint": true
    },
    "loot_weapon": {
      "kind": "sprite",
      "file": "prop_loot_weapon_0.png",
      "scale": 0.912,
      "tint": true
    },
    "meteor": {
      "kind": "sprite",
      "file": "prop_meteor_0.png",
      "scale": 1.182,
      "tint": true,
      "variants": [
        "prop_meteor_1.png"
      ]
    },
    "monolith": {
      "kind": "sprite",
      "file": "prop_monolith_0.png",
      "scale": 1.407,
      "tint": true
    },
    "poi_beacon": {
      "kind": "sprite",
      "file": "prop_poi_beacon_0.png",
      "scale": 0.627
    },
    "poi_derelict": {
      "kind": "sprite",
      "file": "prop_poi_derelict_0.png",
      "scale": 1.292
    },
    "poi_machinery": {
      "kind": "sprite",
      "file": "prop_poi_machinery_0.png",
      "scale": 1.14
    },
    "poi_pod": {
      "kind": "sprite",
      "file": "prop_poi_pod_0.png",
      "scale": 0.992
    },
    "port": {
      "kind": "sprite",
      "file": "prop_port_0.png",
      "scale": 1.229
    },
    "refuge": {
      "kind": "sprite",
      "file": "prop_refuge_0.png",
      "scale": 0.912
    },
    "rock": {
      "kind": "sprite",
      "file": "prop_rock_0.png",
      "scale": 1.402,
      "tint": true,
      "variants": [
        "prop_rock_1.png",
        "prop_rock_2.png",
        "prop_rock_3.png",
        "prop_rock_4.png",
        "prop_rock_5.png"
      ]
    },
    "rock_giant": {
      "kind": "sprite",
      "file": "prop_rock_giant_0.png",
      "scale": 1.094
    },
    "rock_volatile": {
      "kind": "sprite",
      "file": "prop_rock_volatile_0.png",
      "scale": 1.279,
      "variants": [
        "prop_rock_volatile_1.png"
      ]
    },
    "star": {
      "kind": "sprite",
      "file": "prop_star_0.png",
      "scale": 1.14,
      "tint": true
    },
    "star_dark": {
      "kind": "sprite",
      "file": "prop_star_dark_0.png",
      "scale": 2.394,
      "tint": true
    },
    "wreck": {
      "kind": "sprite",
      "file": "prop_wreck_0.png",
      "scale": 1.299,
      "variants": [
        "prop_wreck_1.png"
      ]
    }
  }
}
`,_=`# Style pack biomes: id plus the look columns that differ from src/data/tables/biomes.csv. Empty = the Default.
id,nebulaA,nebulaB,base,nebula,stars,dust,grid,silhouette,rock,rockCore,rockHot,map,ambientColor,weatherColor
haven,#3f00ae,#018aae,#080324,0.81,,#b4c8ff,#0d2378,#8da3ff,#b88eff,#f8f4ff,#ffb46d,#4ff2ff,,
rust,#9c4403,#1c3b44,#16091b,0.71,#ffefdf,#e99850,#4d2b19,#db8031,#f38d39,#ffead6,#ffe57c,#e3863a,#b88f71,#d98b45
ember,#cd3601,#51010d,#1e021a,0.9,#ffcaac,#ff843f,#5d1a0d,#ff6e2e,#ff6e35,#ffdcbd,#ffec82,#ff7739,#ff8739,#ff7022
frost,#3c86ff,#012e8f,#070f3f,1,#f4fcff,#dbf6ff,#073da4,#9ec5ff,#a2c9ff,#ffffff,,#7cb3ff,#ffffff,#f7fbff
storm,#9b46ff,#012ec5,#11023e,0.92,#fdfcff,#d4b9ff,#591dd0,#c8a4ff,#c3a0ff,#ffffff,#fff58d,#c9a0ff,#fff8bd,#ffffff
plasma,#c70096,#390070,#180235,0.83,#ffebfa,#ff93e5,#5f065a,#ff72dc,#ff7cde,#fffcfe,#fff8fe,#ff6bdb,#ffaeec,#ff7ce5
void,#41415d,#0f1227,#0c0621,0.71,#aeb8cc,#78839b,#1a1b37,#6a738a,#9098ad,#dfe5ef,#ffcc8d,#8d97b4,#8c96ab,
gold,#c49f02,#361162,#13081c,0.81,#fffae3,#ffdf59,#4e3e12,#ffd62f,#ffd840,#fff8d6,#fff9b5,#ffdf5a,#ffee9e,#ffe472
iron,#284676,#5a2305,#0b0723,0.69,#edf2f9,#8ca3c2,#202e51,#7d99bf,#90a7c6,#f7f9fd,#ff9d4c,#9dbadf,#ffb372,#8ca3c2
reef,#00bbd3,#5f00a9,#080829,0.94,#f8feff,#7df4ff,#044e67,#49ecff,#64f2ff,#ffffff,#ff9ee5,#4bf2ff,#aef7ff,#ffaeea
prism,#d78cff,#24deff,#0e0526,0.9,,#f3dfff,#491c77,#e2b5ff,#e9d6ff,,#93faff,#dea4ff,#fff8fe,#d6f8ff
graveyard,#3c817b,#874722,#0b0823,0.81,#d2e3df,#7ca69c,#1c2b37,#69978d,#9fc4bb,#eef9f7,#ffb982,#56fae0,#a4ded6,#93ffea
maw,#4b008f,#ff711c,#0b0221,0.98,#ffe0c6,#bf82ff,#29074c,#ff944a,#cfa4ff,#fffbf8,#ff7a28,#b272ff,#ffb982,#ff9150
sanctum,#efd972,#27fcf9,#0c0823,0.83,#fffdf0,#fff2a5,#3a3224,#fde97d,#fdf4b8,,#62fffd,#ffe982,#fff8d6,#b5fffc
veil,#ffffff,#bba0eb,#0c0621,0.69,,#f8f9ff,#2a2c51,#d4d9fa,#ffffff,,,#dac6ff,#ffffff,
`,v=`# Style pack colours: only the rows that differ from src/data/look/colors.csv. Deleting a row restores the Default.
table,key,color
rarity,broken,#878f9f
rarity,normal,#f4f0ff
rarity,magic,#2f6cff
rarity,rare,#ff4fe6
rarity,set,#8ee02a
rarity,unique,#ff9a00
delta,gain,#5dffdb
delta,loss,#ff5a7b
palette,background,#07021a
palette,grid,#2a0f72
palette,gridMajor,#5a1fe0
palette,player,#00f0ff
palette,playerCore,#eafcff
palette,thruster,#ff7a00
palette,shot,#fff01f
palette,asteroid,#b04bff
palette,asteroidHot,#ff9a1a
palette,spark,#fff01f
palette,debris,#9d5cff
palette,hostile,#ff1f6e
palette,hostileCore,#ffd6ec
palette,magic,#2f6cff
palette,magicCore,#dfe8ff
palette,elite,#c43bff
palette,eliteCore,#f6e0ff
palette,uniqueMuted,#c9a03a
palette,uniqueCore,#fff6c0
palette,giant,#3ddcff
palette,giantPlate,#1f8fd8
palette,shield,#2f9bff
palette,hull,#ff2a55
palette,playerHull,#ff4a2a
palette,telegraph,#ff1a3a
palette,bolt,#ff2bd6
palette,lance,#ff1040
palette,heavy,#ff7a1a
palette,alert,#fff01f
palette,rankNormal,#c4bce0
palette,rankMagic,#4f7dff
palette,rankElite,#cf6bff
palette,rankBoss,#ff3a4a
palette,civil,#f4f0ff
palette,friendly,#3dffa8
palette,gold,#ffd21a
palette,credits,#ffe01a
palette,useDrone,#c6ff3a
palette,useCore,#ff2bd6
palette,contract,#4dffe0
palette,safe,#4aa8ff
palette,notice,#ff8a1a
palette,uiAccent,#00f0ff
palette,uiText,#ece6ff
palette,uiDim,#6a4cc0
palette,uiMuted,#a493e0
codex,enemy,#f46b85
marker,unknown,#b2c1de
marker,resource,#b76cff
marker,field,#8f71b9
marker,done,#7786a6
marker,wreck,#d79961
marker,refuge,#7dffea
marker,singular,#ffed8a
marker,star,#ff843a
marker,monolith,#98a0aa
marker,phenomenon,#cc9bff
zone,safe,#00e5ff
zone,easy,#3dff9a
zone,hard,#ff8a1a
zone,deadly,#ff1f5a
hullLayers,1,#ff943d
hullLayers,2,#b76cff
hullLayers,3,#ffa8c3
hullLayers,4,#7f012c
bossArchitect,white,#fffdf0
bossArchitect,gold,#ffde41
bossArchitect,goldSoft,#fff2a8
bossArchitect,slate,#0f092a
bossArchivist,paper,#fa9430
bossArchivist,paperCore,#fff6c8
bossArchivist,echo,#f5e893
bossArkSegment,plate,#5de8e4
bossArkSegment,plateCore,#e9fffd
bossArkSegment,seam,#1c8790
bossArkSegment,gun,#ff4d75
bossBallLightning,volt,#cc9bff
bossBallLightning,voltCore,#f7eeff
bossBallLightning,dark,#160535
bossChimeraPrism,ice,#aef5ff
bossChimeraPrism,white,#e8fcff
bossChimera,cyan,#5fefff
bossChimera,magenta,#ff6adc
bossChimera,amber,#ffe66a
bossChimera,violet,#c08cff
bossChimera,glass,#0b0e3a
bossCoffer,gold,#ffdc3a
bossCoffer,goldCore,#fff5b0
bossCoffer,wood,#5a0526
bossCollectorParts,brass,#ebcf49
bossCollectorParts,brassCore,#fff6b8
bossCollectorParts,glass,#9fedff
bossCollector,ivory,#f7f2d3
bossCollector,brass,#ebcf49
bossCollector,brassCore,#fff6b8
bossCollector,plum,#16092e
bossCollector,glass,#9fedff
bossCorona,sun,#ff862a
bossCorona,sunCore,#fff9d6
bossCorona,flare,#ffbc70
bossCrystal,frost,#b486ff
bossCrystal,frostCore,#f1e6ff
bossCrystal,song,#ff6fa5
bossEcho,white,#f2fcff
bossEcho,slate,#0d082b
bossEgg,ash,#9e897e
bossEgg,flame,#ff6c1a
bossEgg,flameCore,#ffd9b0
bossEgg,gold,#ffbc70
bossFacelessWarden,ash,#d4d9f0
bossFacelessWarden,grid,#75759b
bossFacelessWarden,mark,#ff7a9c
bossFacelessWarden,plate,#130d2d
bossFerroParts,steel,#5f94ff
bossFerroParts,steelCore,#d6e5ff
bossFerroParts,navy,#0c0a2f
bossFerroParts,red,#ff4a64
bossFerroParts,belt,#7eaaff
bossFerro,steel,#5f94ff
bossFerro,steelCore,#d6e5ff
bossFerro,navy,#0c0a2f
bossFerro,plate,#1b3577
bossFerro,amber,#ffb76a
bossFerro,red,#ff4a64
bossGalaiko,violet,#c7a2ff
bossGalaiko,gold,#ffef94
bossGalaiko,white,#fff8f0
bossGalaiko,slate,#0d082a
bossGlacia,frost,#b486ff
bossGlacia,frostCore,#f1e6ff
bossGlacia,song,#ff6fa5
bossGlassShark,glass,#a8fffd
bossGlassShark,glassCore,#f2fffe
bossGlassShark,deep,#00c7f3
bossGlassShark,plate,#0a1735
bossGravidaLens,void,#0d0425
bossGravidaLens,violet,#c08cff
bossGravidaLens,blue,#8cbaff
bossGravidaLens,hot,#ffecd6
bossGravida,void,#0d0425
bossGravida,violet,#c08cff
bossGravida,blue,#8cbaff
bossGravida,amber,#ffad6a
bossGravida,hot,#ffecd6
bossHarrier,ice,#d6e7ff
bossHarrier,plate,#0c0e38
bossHarrier,rose,#ff5a80
bossHarrier,note,#ffc5a0
bossHerald,orchid,#c95cff
bossHerald,orchidCore,#f0d0ff
bossHerald,pearl,#eef3ff
bossHerald,plate,#170732
bossHive,bronze,#99541b
bossHive,bronzeCore,#ffd6a8
bossHive,amber,#ff8e1f
bossHive,cellLine,#3f221e
bossHive,cellCore,#896545
bossHive,hollowLine,#7f3e0d
bossIrisTwins,indigo,#7a98ff
bossIrisTwins,indigoCore,#dde5ff
bossIrisTwins,plate,#0d0c38
bossIrisTwins,iris,#ff9d3a
bossIrisTwins,irisCore,#fff6c8
bossIrisTwins,pupil,#140423
bossKesh,gold,#ffdc3a
bossKesh,goldCore,#fff5b0
bossKesh,crimson,#ea0635
bossKesh,crimsonCore,#ff8aa0
bossKesh,lacquer,#230523
bossKesh,bubble,#6fa5ff
bossLeviathan,plate,#5de8e4
bossLeviathan,plateCore,#e9fffd
bossLeviathan,seam,#1c8790
bossLeviathan,eye,#ff4d75
bossMoonParts,gold,#ffea7d
bossMoonParts,goldCore,#fffadc
bossMoonParts,slate,#0d082b
bossMoonParts,blue,#7fe5ff
bossMoonParts,hot,#ff7d3a
bossMoon,gold,#ffea7d
bossMoon,goldCore,#fffadc
bossMoon,slate,#0d082b
bossMoon,blue,#7fe5ff
bossMoon,hot,#fffce8
bossMott,rust,#ff7f2a
bossMott,rustCore,#ffc08a
bossMott,hazard,#ffe33a
bossMott,plate,#220d1d
bossMott,cap,#f41e38
bossMott,capRib,#6c0721
bossMott,bobble,#ffecd6
bossMouth,bronze,#99541b
bossMouth,bronzeCore,#ffd6a8
bossMouth,amber,#ff8e1f
bossMouth,slate,#3c425c
bossMouth,slateCore,#8694a4
bossNemesiaParts,rust,#2e1822
bossNemesiaParts,rustLight,#4b2822
bossNemesiaParts,amber,#ff9b4a
bossNemesiaParts,amberCore,#ffecd6
bossNemesiaParts,violet,#b56bff
bossNemesiaParts,poleRed,#ff4a64
bossNemesiaParts,stripe,#ffe44a
bossNemesia,rust,#2e1822
bossNemesia,rustLight,#4b2822
bossNemesia,amber,#ff9b4a
bossNemesia,amberCore,#ffecd6
bossNemesia,void,#0f0526
bossNemesia,violet,#b56bff
bossNemesia,heartLate,#ffad6a
bossNoxTitan,rust,#bf5a15
bossNoxTitan,oxide,#9df743
bossNoxTitan,oxideCore,#e2ffc0
bossNoxTitan,plate,#151124
bossNoxTitan,gold,#ffe14a
bossNox,gold,#ffe14a
bossNox,goldCore,#fff6c0
bossNox,stung,#ff7d3a
bossNox,plate,#22101c
bossPira,flame,#ff6c1a
bossPira,flameCore,#ffd9b0
bossPira,ash,#9e897e
bossPira,whiteHot,#ffd0a0
bossRaiderRipper,acid,#baff2a
bossRaiderRipper,acidCore,#eeffc0
bossRaiderRipper,plate,#131022
bossShelf,paper,#fa9430
bossShelf,paperCore,#fff6c8
bossSleeplessEye,sclera,#ffece4
bossSleeplessEye,red,#ff7b4a
bossSleeplessEye,redDeep,#c1011d
bossSleeplessEye,pupil,#190422
bossSleeplessEye,lid,#1a0a37
bossSleeplessEye,violet,#c59cff
bossTalasaTentacle,teal,#23fcfa
bossTalasaTentacle,tealCore,#bafffc
bossTalasaTentacle,deep,#0a1835
bossTalasa,teal,#23fcfa
bossTalasa,tealCore,#bafffc
bossTalasa,deep,#0a1835
bossTalasa,frill,#c78bff
bossTalasa,heartLate,#ff6fa5
bossTalonSisters,ruda,#ff6a8e
bossTalonSisters,rudaCore,#ffd0da
bossTalonSisters,pia,#8ae7ff
bossTalonSisters,piaCore,#e6faff
bossTalonSisters,plate,#18082a
bossTessellate,pink,#ff4fdb
bossTessellate,pinkCore,#ffd0f4
bossTessellate,cyan,#3fe6ff
bossTessellate,gold,#ffeb4a
bossTheToll,emerald,#51f60d
bossTheToll,emeraldCore,#d8ffc8
bossTheToll,coin,#ffe33a
bossTheToll,coinCore,#fff8c0
bossTheToll,plate,#0c1029
bossVolta,violet,#ac6bff
bossVolta,violetDark,#1b063f
bossVolta,cyan,#5ff1ff
bossWidowedHammer,steel,#b2c1de
bossWidowedHammer,ember,#ff9420
bossWidowedHammer,emberCore,#fff6c0
bossWidowedHammer,plate,#100d2e
bossWillOWisp,flame,#ff782a
bossWillOWisp,flameCore,#ffe0c8
bossWillOWisp,heart,#fff7b0
bossWillOWisp,coal,#210b1d
renderBackground,lightSky,#9fc8ff
renderBackground,lightOrange,#ffcfa8
renderNebula,deepIndigo,#2c0a6a
renderNebula,deepSky,#065172
renderNebula,darkGrey,#0c0526
renderRegionBackdrop,dustTint,#293e8b
renderRegionBackdrop,silhouetteTint,#1e2856
renderResourceIcon,dark,#0c0526
viewBossBroadsideWarning,safe,#7ffff1
viewBossCurveWarning,safe,#8affea
viewBossFormationWarning,safe,#7ffff1
viewBossLens,field,#c08cff
viewBossMendWarning,debris,#ffad6a
viewBossNotice,white,#fffdf0
viewBossNotice,gold,#ffde41
viewBossNotice,hot,#ff763c
viewBossNotice,paleOrange,#ffddc0
viewBossNotice,text,#fffdf0
viewBossNotice,textStroke,#190b1f
viewBossPrismWarning,shuffle,#aef5ff
viewBossPrismWarning,cyan,#5fefff
viewBossPrismWarning,lightMagenta,#ff6adc
viewBossPrismWarning,lightAmber,#ffe66a
viewBossTelegraphs,warm,#ff933c
viewBossTelegraphs,summon,#a1b8e0
viewBossTelegraphs,echo,#f5e893
viewBossTelegraphs,paleSky,#cdf5ff
viewBossTelegraphs,lightOrange,#ffd4b0
viewBossWallWarning,safe,#7ffff1
viewBossWallWarning,borderPink,#ff4fdb
viewBossWallWarning,borderCyan,#3fe6ff
bossArkSegment,darkGrey,#0d102c
bossChimera,lightBlue,#7aa4ff
bossChimera,lightGreen,#b9ff9d
bossChimera,paleIndigo,#ecdcff
bossChimera,paleCyan,#e8fcff
bossChimera,darkGrey,#0d0426
bossCollector,amber,#ffe43c
bossCollector,paleAmber,#fff7b8
bossCollector,magenta,#ff5ad9
bossCollector,paleMagenta,#ffd0f3
bossCollector,lightIndigo,#b386ff
bossCollector,paleIndigo,#e7d8ff
bossCorona,darkGrey,#0e0522
bossCorona,lightSky,#6fa5ff
bossEcho,lightCyan,#7febff
bossEcho,lightViolet,#d0a8ff
bossEcho,lightMint,#a8ffef
bossEgg,darkGrey,#190e25
bossEgg,red,#ff6a2a
bossFerro,paleRed,#ffd0d7
bossFerro,orange,#ff933a
bossHarrier,darkGrey,#0c072b
bossHive,darkGrey,#110722
bossLeviathan,darkGrey,#0d102c
bossMoonParts,paleOrange,#ffddc0
bossMott,darkOrange,#2e161f
bossMouth,darkGrey,#0f0927
bossMouth,darkGrey2,#130e2b
bossNemesiaParts,darkGrey,#100628
bossNemesiaParts,paleGrey,#e7e8f1
bossNoxTitan,darkGrey,#100b23
bossNoxTitan,darkAmber,#22101c
bossNoxTitan,paleAmber,#fff6c0
bossPira,darkGrey,#140822
bossPira,darkGrey2,#180a21
bossTalonSisters,paleViolet,#dbb8ff
bossVoltaUnit,lightOrange,#ffd0a0
bossVolta,paleIndigo,#dfc4ff
viewHulk,darkGrey,#0e0726
viewHulk,grey,#878f9f
viewJamLook,grey,#8d97a8
viewLeviathanHorizon,dark,#0c0b28
viewLeviathanHorizon,rim,#5de8e4
viewLeviathanHorizon,seam,#1c8790
viewLeviathanHorizon,eye,#ff4d75
viewMeteorLines,orange,#ff8c3d
viewPhenomenon,darkGrey,#0e0526
viewPoi,hulk,#b0c1ee
viewPort,paleCyan,#e8feff
viewPort,paleAmber,#fff8d0
viewRockShapes,paleIndigo,#ebdcff
viewRockShapes,darkGrey,#0f0928
viewLandmarks,darkGrey,#0e0827
viewLandmarks,hull,#161230
viewShotTexturesB10,cyan,#23fcfa
viewShotTexturesB10,lightCyan,#72fffd
viewShotTexturesB10,paleMint,#bafffc
viewShotTexturesB10,lightViolet,#c78bff
viewShotTexturesB10,paleViolet,#efdcff
viewShotTexturesB11,cyan,#5fefff
viewShotTexturesB11,lightMagenta,#ff6adc
viewShotTexturesB12,orange,#ff8b3a
viewShotTexturesB12,darkOrange,#2e1822
viewShotTexturesB12,orange2,#ff9b4a
viewShotTexturesB12,orange3,#e27321
viewShotTexturesB12,paleOrange,#ffecd6
viewShotTexturesB12,orange4,#d79d6c
viewShotTexturesB12,darkOrange2,#2e1e2a
viewShotTexturesB12,orange5,#f5a055
viewShotTexturesB13,lightIndigo,#c08cff
viewShotTexturesB13,paleIndigo,#dfc4ff
viewShotTexturesB13,lightSky,#8cbaff
viewShotTexturesB13,darkGrey,#0d0425
viewShotTexturesB14,red,#ff7d3a
viewShotTexturesB14,paleAmber,#fff6c8
viewShotTexturesB14,red2,#ff3d59
viewShotTexturesB14,lightAmber,#fff2a8
viewShotTexturesB15,white,#fffdf0
viewShotTexturesB15,gold,#ffde41
viewShotTexturesB16,cyan,#9fefff
viewShotTexturesB16,violet,#d0a8ff
viewShotTexturesB16,ghost,#e8faff
viewShotTexturesB16,gold,#ffef94
viewShotTexturesB9,amber,#ffdc3a
viewShotTexturesB9,amber2,#ffe43c
viewShotTexturesB9,deepOrange,#7a350e
viewShotTexturesB9,paleAmber,#fff9d0
viewShotTexturesB9,pink,#ff3a73
viewShotTexturesB9,magenta,#ff5ad9
viewShotTexturesB9,lightIndigo,#b386ff
viewShotTexturesB9,paleIndigo,#e7d8ff
viewShotTexturesB9,indigo,#803bf9
viewShotTexturesB9,magenta2,#ff4fdb
viewShotTexturesB9,lightMagenta,#ff6adc
viewShotTexturesB9,paleMagenta,#ffd0f4
viewShotTexturesB9,orange,#ff7f2a
viewShotTexturesB9,lightOrange,#ffd0a0
viewShotTexturesSemiboss,hot,#ff7f2a
viewShotTexturesSemiboss,hotCore,#ffd8b0
viewShotTexturesSemiboss,glass,#d6e7ff
viewShotTexturesSemiboss,talonRose,#ff5a80
viewShotTexturesSemiboss,eyeRed,#ff7b4a
viewShotTexturesSemiboss,eyeHot,#ffd8c8
viewShotTexturesSemiboss,dream,#c59cff
viewShotTexturesSemiboss,deepOrange,#622311
viewShotTexturesSemiboss,deepRed,#6c031d
viewShotTexturesSemiboss,deepIndigo,#4c278b
viewShotTexturesSemiboss,paleGrey,#f4ecff
viewVolatileWarning,warm,#ff933c
viewWorld,lightIndigo,#b486ff
viewWorld,lightIndigo2,#c8a6ff
viewWorld,orange,#fa9430
viewWorld,orange2,#ffb261
viewWorld,darkOrange,#4a2416
viewWorld,lightAmber,#f5e893
viewWorld,red,#ff4d75
viewWorld,lightRed,#ff6b8d
viewWorld,darkCyan,#14293e
viewWorld,mint,#5de8e4
viewWorld,lime,#befa30
viewWorld,paleLime,#f2ffd0
viewWorld,orange4,#ff933c
viewWorld,paleAmber,#fff7d0
viewWorld,red2,#ff641a
viewWorld,darkRed,#220f21
viewWorld,orange5,#ff782a
viewWorld,lightAmber2,#ffd3a0
viewWorld,darkRed2,#2e0e1a
viewWorld,orange6,#ff7f2a
viewWorld,orange7,#ffa960
viewWorld,lightOrange,#ffd0a0
viewWorld,amber,#ffdc3a
viewWorld,amber2,#ffe55a
viewWorld,red3,#ea0635
viewWorld,deepOrange,#622f11
viewWorld,deepOrange2,#7a3d0e
viewWorld,red4,#ff5a7b
viewWorld,indigo,#a05cff
viewWorld,lightIndigo3,#bf8cff
viewWorld,paleCyan,#e8fcff
viewWorld,red5,#ff3a57
viewWorld,lightBlue,#beceec
viewWorld,blue,#657fb2
viewWorld,red6,#ff405c
viewWorld,cyan,#3fe6ff
viewWorld,paleSky,#e6efff
viewWorld,cyan2,#11d5f6
uiAbilityHud,darkGrey,#0b0627
uiCodexCard,dimText,#a1b7de
uiCodexIcons,shadow,#0d0a2f
uiCodexIcons,shadowRim,#25315b
uiCodexStoryCard,bodyText,#a1b7de
uiCodexStorySpecs,rough,#ffa247
uiJournalList,lightSky,#a1b7de
uiJournalStoryList,body,#a1b7de
uiMapBackground,darkGrey,#0c0628
uiMapBackground,lightBlue,#8aa9ff
uiMapCard,lightSky,#a1b7de
uiMapExplored,cyan,#3ff0ff
uiMapExplored,lightSky,#8febff
uiMapExplored,lightBlue,#6f97ff
uiMapExplored,paleSky,#cfe1ff
uiMapFrame,lightBlue,#7fa9f8
uiMapHazardMarkers,lightViolet,#cc9bff
uiMapJumpNet,color,#8cf5ff
uiMapLegend,paleBlue,#dbe6fb
uiMapLegend,lightSky,#a1b7de
uiMapLegend,darkGrey,#0c0526
uiMapPanel,lightSky,#a1b7de
uiMapZoneLabels,darkGrey,#0c0628
uiMenuGlyphs,green,#5dffdb
uiMenuGlyphs,red,#ff5a7b
uiMenuGlyphs,sky,#5a98ff
uiMenuGlyphs,amber,#ffe43f
uiMenuGlyphs,lightBlue,#6fa0ff
uiMenuGlyphs,lightPink,#ff8ae1
uiShipHullCard,lightSky,#a1b7de
uiShipHull,blue,#1f65ff
uiShipHull,darkSky,#092140
uiShipPanel,lightSky,#a1b7de
uiShipSummary,label,#a1b7de
uiShipSummary,green,#5dffdb
uiShipSummary,red,#ff5a7b
uiSlotCard,lightSky,#a1b7de
uiTooltip,lightSky,#a1b7de
uiTrackerStyle,orange,#ff8c3d
uiTrackerStyle,red,#ff3b60
uiTreeBackdrop,darkGrey,#0c0628
uiTreeDraw,sky,#819cc9
uiTreeHud,red,#ff5a7b
uiTreeHud,lightSky,#a1b7de
uiTreeHud,cyan,#3ff0ff
uiTreeLabels,darkGrey,#0c0526
uiTreeNodes,red,#ff5a7b
uiTreePanel,good,#5dffdb
uiTreePanel,bad,#ff5a7b
uiTreePanel,lightSky,#a1b7de
uiTreeSections,cyan,#3ff0ff
uiTreeSections,orange,#ff8c3d
uiTreeSections,green,#5dffdb
uiTreeSections,lightViolet,#b97bff
uiTreeSections,sky,#6279a1
uiTreeSummary,lightSky,#a1b7de
uiTreeSummary,green,#5dffdb
fxArchitect,gold,#ffde41
fxArchitect,white,#fffdf0
fxChimera,glass,#e8fcff
fxChimera,cyan,#5fefff
fxChimera,lightMagenta,#ff6adc
fxChimera,lightAmber,#ffe66a
fxEchoes,cyan,#9fefff
fxEchoes,violet,#d0a8ff
fxGalaiko,light,#ebd8ff
fxGravida,violet,#c08cff
fxGravida,blue,#8cbaff
fxMoon,gold,#ffea7d
fxMoon,fleet,#7fe5ff
fxNemesia,scrap,#ffad6a
fxNemesia,hot,#ffecd6
fxNemesia,push,#9feaff
fxThreat,lightCyan,#72fffd
fxHazardScene,lightViolet,#cc9bff
fxHazardScene,lightBlue,#b2c1de
fxHazardScene,grey,#98a0aa
fxPhenomenonScene,lightViolet,#cc9bff
fxPhenomenonScene,paleGrey,#cfd7e7
fxRivalScene,nox,#ffe14a
fxStressLoad,lightCyan,#7af8ff
screenReveal,paleGrey,#f6f0ff
uiMapTextures,hatch,#9db7ff
temperament,sanctuary,#d8e7ff
temperament,calm,#afcbf7
temperament,tense,#e0bda0
temperament,warfront,#edac8b
farSun,haven,#fff7d0
farSun,rust,#ffc390
farSun,ember,#ff9d5a
farSun,frost,#a8eaff
farSun,storm,#d2b0ff
farSun,plasma,#ff90e5
farSun,void,#e1d0ff
farSun,gold,#ffec80
farSun,iron,#d4e0f4
farSun,reef,#81f8ff
farSun,prism,#eac8ff
farSun,graveyard,#a8e8dd
farSun,maw,#ffa160
farSun,sanctum,#fff5b0
farSun,veil,#f0f2ff
beltShade,edge,#8299c0
beltShade,label,#afcbf7
cometShard,edge,#a8eeff
cometShard,core,#eafbff
cometShard,fill,#5bdeff
cometShard,spark,#cff5ff
`,y=`{
  "name": "V3 - 3D",
  "format": 1,
  "uses": [
    "model"
  ]
}
`,b=`{
  "bloom": {
    "threshold": 0.45,
    "bloomScale": 0.5,
    "brightness": 1,
    "blur": 4
  }
}
`,x=`{
  "hulls": {
    "aegis": {
      "kind": "model",
      "file": "aegis.glb",
      "scale": 1.407,
      "halo": 0.25
    },
    "albatross": {
      "kind": "model",
      "file": "albatross.glb",
      "scale": 1.3,
      "halo": 0.25
    },
    "ally_battleship": {
      "kind": "model",
      "file": "ally_battleship.glb",
      "scale": 1.375,
      "halo": 0.25
    },
    "ally_chispazo": {
      "kind": "model",
      "file": "ally_chispazo.glb",
      "scale": 1.263,
      "halo": 0.25
    },
    "ally_choir": {
      "kind": "model",
      "file": "ally_choir.glb",
      "scale": 1.142,
      "halo": 0.25
    },
    "ally_fishers": {
      "kind": "model",
      "file": "ally_fishers.glb",
      "scale": 1.103,
      "halo": 0.25
    },
    "ally_forgers": {
      "kind": "model",
      "file": "ally_forgers.glb",
      "scale": 1.063,
      "halo": 0.25
    },
    "ally_korva": {
      "kind": "model",
      "file": "ally_korva.glb",
      "scale": 1.216,
      "halo": 0.25
    },
    "ally_ledo": {
      "kind": "model",
      "file": "ally_ledo.glb",
      "scale": 1.19,
      "halo": 0.25
    },
    "ally_miners": {
      "kind": "model",
      "file": "ally_miners.glb",
      "scale": 1.238,
      "halo": 0.25
    },
    "ally_nox": {
      "kind": "model",
      "file": "ally_nox.glb",
      "scale": 1.086,
      "halo": 0.25
    },
    "ally_ondra": {
      "kind": "model",
      "file": "ally_ondra.glb",
      "scale": 1.312,
      "halo": 0.25
    },
    "ally_remendada": {
      "kind": "model",
      "file": "ally_remendada.glb",
      "scale": 1.203,
      "halo": 0.25
    },
    "ally_toaster": {
      "kind": "model",
      "file": "ally_toaster.glb",
      "scale": 1.188,
      "halo": 0.25
    },
    "archive_shelf": {
      "kind": "model",
      "file": "archive_shelf.glb",
      "scale": 1.795,
      "halo": 0.5
    },
    "arcship": {
      "kind": "model",
      "file": "arcship.glb",
      "scale": 1.338,
      "halo": 0.25
    },
    "ark_parasite": {
      "kind": "model",
      "file": "ark_parasite.glb",
      "scale": 1.162,
      "tint": true,
      "halo": 0.5
    },
    "ark_segment": {
      "kind": "model",
      "file": "ark_segment.glb",
      "scale": 1.373,
      "halo": 0.5
    },
    "armadillo": {
      "kind": "model",
      "file": "armadillo.glb",
      "scale": 1.109,
      "halo": 0.25
    },
    "badger": {
      "kind": "model",
      "file": "badger.glb",
      "scale": 1.049,
      "halo": 0.25
    },
    "behemoth": {
      "kind": "model",
      "file": "behemoth.glb",
      "scale": 1.498,
      "halo": 0.25
    },
    "boarder": {
      "kind": "model",
      "file": "boarder.glb",
      "scale": 1.199,
      "tint": true,
      "halo": 0.5
    },
    "breakwater": {
      "kind": "model",
      "file": "breakwater.glb",
      "scale": 1.154,
      "halo": 0.25
    },
    "chimera_copy": {
      "kind": "model",
      "file": "chimera_copy.glb",
      "scale": 1.439,
      "halo": 0.5
    },
    "chimera_prism": {
      "kind": "model",
      "file": "chimera_prism.glb",
      "scale": 2.516,
      "halo": 0.5
    },
    "citadel": {
      "kind": "model",
      "file": "citadel.glb",
      "scale": 1.163,
      "halo": 0.25
    },
    "collector_vitrine": {
      "kind": "model",
      "file": "collector_vitrine.glb",
      "scale": 1.486,
      "halo": 0.5
    },
    "colossus": {
      "kind": "model",
      "file": "colossus.glb",
      "scale": 1.306,
      "halo": 0.25
    },
    "condor": {
      "kind": "model",
      "file": "condor.glb",
      "scale": 1.493,
      "halo": 0.25
    },
    "dart": {
      "kind": "model",
      "file": "dart.glb",
      "scale": 1.117,
      "halo": 0.25
    },
    "demolisher": {
      "kind": "model",
      "file": "demolisher.glb",
      "scale": 1.2,
      "tint": true,
      "halo": 0.5
    },
    "dreadnought": {
      "kind": "model",
      "file": "dreadnought.glb",
      "scale": 1.492,
      "halo": 0.25
    },
    "drone_bulwark": {
      "kind": "model",
      "file": "drone_bulwark.glb",
      "scale": 0.978,
      "halo": 0.25
    },
    "drone_collector": {
      "kind": "model",
      "file": "drone_collector.glb",
      "scale": 0.847,
      "halo": 0.25
    },
    "drone_gun": {
      "kind": "model",
      "file": "drone_gun.glb",
      "scale": 1.288,
      "halo": 0.25
    },
    "drone_heron": {
      "kind": "model",
      "file": "drone_heron.glb",
      "scale": 1.315,
      "halo": 0.25
    },
    "drone_hummingbird": {
      "kind": "model",
      "file": "drone_hummingbird.glb",
      "scale": 1.292,
      "halo": 0.25
    },
    "drone_ibis": {
      "kind": "model",
      "file": "drone_ibis.glb",
      "scale": 1.381,
      "halo": 0.25
    },
    "drone_mantis": {
      "kind": "model",
      "file": "drone_mantis.glb",
      "scale": 1.323,
      "halo": 0.25
    },
    "drone_mender": {
      "kind": "model",
      "file": "drone_mender.glb",
      "scale": 0.952,
      "halo": 0.25
    },
    "drone_miner": {
      "kind": "model",
      "file": "drone_miner.glb",
      "scale": 1,
      "halo": 0.25
    },
    "drone_pangolin": {
      "kind": "model",
      "file": "drone_pangolin.glb",
      "scale": 1.071,
      "halo": 0.25
    },
    "drone_pelican": {
      "kind": "model",
      "file": "drone_pelican.glb",
      "scale": 1.559,
      "halo": 0.25
    },
    "drone_scorpion": {
      "kind": "model",
      "file": "drone_scorpion.glb",
      "scale": 1.501,
      "halo": 0.25
    },
    "drone_termite": {
      "kind": "model",
      "file": "drone_termite.glb",
      "scale": 1.15,
      "halo": 0.25
    },
    "drone_tortoise": {
      "kind": "model",
      "file": "drone_tortoise.glb",
      "scale": 1.049,
      "halo": 0.25
    },
    "drover": {
      "kind": "model",
      "file": "drover.glb",
      "scale": 1.063,
      "tint": true,
      "halo": 0.5
    },
    "empress": {
      "kind": "model",
      "file": "empress.glb",
      "scale": 1.446,
      "halo": 0.25
    },
    "ferro_belt": {
      "kind": "model",
      "file": "ferro_belt.glb",
      "scale": 2.025,
      "halo": 0.5
    },
    "ferro_turret": {
      "kind": "model",
      "file": "ferro_turret.glb",
      "scale": 1.418,
      "halo": 0.5
    },
    "frostlayer": {
      "kind": "model",
      "file": "frostlayer.glb",
      "scale": 1.021,
      "tint": true,
      "halo": 0.5
    },
    "glacia_crystal": {
      "kind": "model",
      "file": "glacia_crystal.glb",
      "scale": 1.397,
      "halo": 0.5
    },
    "golem": {
      "kind": "model",
      "file": "golem.glb",
      "scale": 1.2,
      "halo": 0.25
    },
    "gravida_lens": {
      "kind": "model",
      "file": "gravida_lens.glb",
      "scale": 1.582,
      "halo": 0.5
    },
    "graviton": {
      "kind": "model",
      "file": "graviton.glb",
      "scale": 1.105,
      "tint": true,
      "halo": 0.5
    },
    "guardian": {
      "kind": "model",
      "file": "guardian.glb",
      "scale": 0.945,
      "tint": true,
      "halo": 0.5
    },
    "gunship": {
      "kind": "model",
      "file": "gunship.glb",
      "scale": 1.392,
      "halo": 0.25
    },
    "hauler": {
      "kind": "model",
      "file": "hauler.glb",
      "scale": 1.2,
      "halo": 0.25
    },
    "hive_mouth": {
      "kind": "model",
      "file": "hive_mouth.glb",
      "scale": 1.143,
      "halo": 0.5
    },
    "hunter": {
      "kind": "model",
      "file": "hunter.glb",
      "scale": 1.089,
      "tint": true,
      "halo": 0.5
    },
    "interceptor": {
      "kind": "model",
      "file": "interceptor.glb",
      "scale": 1.142,
      "tint": true,
      "halo": 0.5
    },
    "ironclad": {
      "kind": "model",
      "file": "ironclad.glb",
      "scale": 1.255,
      "tint": true,
      "halo": 0.5
    },
    "kesh_coffer": {
      "kind": "model",
      "file": "kesh_coffer.glb",
      "scale": 1.096,
      "halo": 0.5
    },
    "leviathan": {
      "kind": "model",
      "file": "leviathan.glb",
      "scale": 1.46,
      "halo": 0.25
    },
    "linker": {
      "kind": "model",
      "file": "linker.glb",
      "scale": 1.057,
      "tint": true,
      "halo": 0.5
    },
    "mammoth": {
      "kind": "model",
      "file": "mammoth.glb",
      "scale": 1.631,
      "halo": 0.25
    },
    "marksman": {
      "kind": "model",
      "file": "marksman.glb",
      "scale": 1.363,
      "tint": true,
      "halo": 0.5
    },
    "matriarch": {
      "kind": "model",
      "file": "matriarch.glb",
      "scale": 1.164,
      "halo": 0.25
    },
    "moon_ally": {
      "kind": "model",
      "file": "moon_ally.glb",
      "scale": 1.162,
      "halo": 0.25
    },
    "moon_battery": {
      "kind": "model",
      "file": "moon_battery.glb",
      "scale": 1.425,
      "halo": 0.5
    },
    "moon_generator": {
      "kind": "model",
      "file": "moon_generator.glb",
      "scale": 1.685,
      "halo": 0.5
    },
    "moon_hangar": {
      "kind": "model",
      "file": "moon_hangar.glb",
      "scale": 1.211,
      "halo": 0.5
    },
    "moonblade": {
      "kind": "model",
      "file": "moonblade.glb",
      "scale": 1.3,
      "halo": 0.25
    },
    "mothership": {
      "kind": "model",
      "file": "mothership.glb",
      "scale": 1.41,
      "halo": 0.25
    },
    "msn_bier": {
      "kind": "model",
      "file": "msn_bier.glb",
      "scale": 1.113,
      "halo": 0.25
    },
    "msn_choir": {
      "kind": "model",
      "file": "msn_choir.glb",
      "scale": 1.033,
      "halo": 0.25
    },
    "msn_clutch": {
      "kind": "model",
      "file": "msn_clutch.glb",
      "scale": 0.963,
      "halo": 0.25
    },
    "msn_dreadnought": {
      "kind": "model",
      "file": "msn_dreadnought.glb",
      "scale": 1.253,
      "halo": 0.25
    },
    "msn_foundry": {
      "kind": "model",
      "file": "msn_foundry.glb",
      "scale": 1,
      "halo": 0.25
    },
    "msn_freighter": {
      "kind": "model",
      "file": "msn_freighter.glb",
      "scale": 1.135,
      "halo": 0.25
    },
    "msn_nets": {
      "kind": "model",
      "file": "msn_nets.glb",
      "scale": 0.991,
      "halo": 0.25
    },
    "msn_skiff": {
      "kind": "model",
      "file": "msn_skiff.glb",
      "scale": 1.093,
      "halo": 0.25
    },
    "msn_toaster": {
      "kind": "model",
      "file": "msn_toaster.glb",
      "scale": 0.963,
      "halo": 0.25
    },
    "msn_tower": {
      "kind": "model",
      "file": "msn_tower.glb",
      "scale": 1.163,
      "halo": 0.25
    },
    "nemesia_magnet": {
      "kind": "model",
      "file": "nemesia_magnet.glb",
      "scale": 1.564,
      "halo": 0.5
    },
    "nemesia_plate": {
      "kind": "model",
      "file": "nemesia_plate.glb",
      "scale": 1.671,
      "halo": 0.5
    },
    "parhelion": {
      "kind": "model",
      "file": "parhelion.glb",
      "scale": 1.442,
      "tint": true,
      "halo": 0.5
    },
    "patrol": {
      "kind": "model",
      "file": "patrol.glb",
      "scale": 0.918,
      "tint": true,
      "halo": 0.5
    },
    "peregrine": {
      "kind": "model",
      "file": "peregrine.glb",
      "scale": 1.405,
      "halo": 0.25
    },
    "pira_egg": {
      "kind": "model",
      "file": "pira_egg.glb",
      "scale": 1.085,
      "tint": true,
      "halo": 0.5
    },
    "polyp": {
      "kind": "model",
      "file": "polyp.glb",
      "scale": 1.142,
      "tint": true,
      "halo": 0.5
    },
    "quetzal": {
      "kind": "model",
      "file": "quetzal.glb",
      "scale": 1.409,
      "halo": 0.25
    },
    "rammer": {
      "kind": "model",
      "file": "rammer.glb",
      "scale": 1.044,
      "tint": true,
      "halo": 0.5
    },
    "rapier": {
      "kind": "model",
      "file": "rapier.glb",
      "scale": 1.384,
      "halo": 0.25
    },
    "reaper": {
      "kind": "model",
      "file": "reaper.glb",
      "scale": 1.437,
      "halo": 0.25
    },
    "reassembler": {
      "kind": "model",
      "file": "reassembler.glb",
      "scale": 1.195,
      "tint": true,
      "halo": 0.5
    },
    "rimecaster": {
      "kind": "model",
      "file": "rimecaster.glb",
      "scale": 1.207,
      "tint": true,
      "halo": 0.5
    },
    "sabre": {
      "kind": "model",
      "file": "sabre.glb",
      "scale": 1.413,
      "halo": 0.25
    },
    "scarab": {
      "kind": "model",
      "file": "scarab.glb",
      "scale": 1.176,
      "halo": 0.25
    },
    "scout": {
      "kind": "model",
      "file": "scout.glb",
      "scale": 1.037,
      "halo": 0.25
    },
    "sentry": {
      "kind": "model",
      "file": "sentry.glb",
      "scale": 1.163,
      "tint": true,
      "halo": 0.5
    },
    "sexton": {
      "kind": "model",
      "file": "sexton.glb",
      "scale": 1.1,
      "tint": true,
      "halo": 0.5
    },
    "squall": {
      "kind": "model",
      "file": "squall.glb",
      "scale": 1.185,
      "tint": true,
      "halo": 0.5
    },
    "stiletto": {
      "kind": "model",
      "file": "stiletto.glb",
      "scale": 1.339,
      "halo": 0.25
    },
    "stoker": {
      "kind": "model",
      "file": "stoker.glb",
      "scale": 0.921,
      "tint": true,
      "halo": 0.5
    },
    "sunhammer": {
      "kind": "model",
      "file": "sunhammer.glb",
      "scale": 1.62,
      "halo": 0.25
    },
    "support_drone": {
      "kind": "model",
      "file": "support_drone.glb",
      "scale": 0.996,
      "halo": 0.25
    },
    "swarmer": {
      "kind": "model",
      "file": "swarmer.glb",
      "scale": 1,
      "tint": true,
      "halo": 0.5
    },
    "talasa_tentacle": {
      "kind": "model",
      "file": "talasa_tentacle.glb",
      "scale": 4.366,
      "halo": 0.5
    },
    "tern": {
      "kind": "model",
      "file": "tern.glb",
      "scale": 1.663,
      "halo": 0.25
    },
    "tess_turret": {
      "kind": "model",
      "file": "tess_turret.glb",
      "scale": 1.128,
      "halo": 0.5
    },
    "vanguard": {
      "kind": "model",
      "file": "vanguard.glb",
      "scale": 1.067,
      "halo": 0.25
    },
    "volta_unit": {
      "kind": "model",
      "file": "volta_unit.glb",
      "scale": 1.222,
      "halo": 0.5
    },
    "wraith": {
      "kind": "model",
      "file": "wraith.glb",
      "scale": 1.3,
      "tint": true,
      "halo": 0.5
    }
  },
  "bosses": {
    "architect": {
      "kind": "model",
      "file": "boss_architect.glb",
      "scale": 1.595,
      "halo": 0.5
    },
    "archivist": {
      "kind": "model",
      "file": "boss_archivist.glb",
      "scale": 0.973,
      "halo": 0.5
    },
    "ball_lightning": {
      "kind": "model",
      "file": "boss_ball_lightning.glb",
      "scale": 1.071,
      "halo": 0.5
    },
    "chimera": {
      "kind": "model",
      "file": "boss_chimera.glb",
      "scale": 1.439,
      "halo": 0.5
    },
    "collector": {
      "kind": "model",
      "file": "boss_collector.glb",
      "scale": 1.379,
      "halo": 0.5
    },
    "corona": {
      "kind": "model",
      "file": "boss_corona.glb",
      "scale": 1.346,
      "halo": 0.5
    },
    "echoes": {
      "kind": "model",
      "file": "boss_echoes.glb",
      "scale": 1.201,
      "halo": 0.5
    },
    "faceless_warden": {
      "kind": "model",
      "file": "boss_faceless_warden.glb",
      "scale": 1.195,
      "halo": 0.5
    },
    "ferro": {
      "kind": "model",
      "file": "boss_ferro.glb",
      "scale": 2.879,
      "halo": 0.5
    },
    "galaiko": {
      "kind": "model",
      "file": "boss_galaiko.glb",
      "scale": 1.486,
      "halo": 0.5
    },
    "gatecrasher": {
      "kind": "model",
      "file": "boss_gatecrasher.glb",
      "scale": 1.191,
      "halo": 0.5
    },
    "glacia": {
      "kind": "model",
      "file": "boss_glacia.glb",
      "scale": 1.092,
      "halo": 0.5
    },
    "glass_shark": {
      "kind": "model",
      "file": "boss_glass_shark.glb",
      "scale": 1.864,
      "halo": 0.5
    },
    "gravida": {
      "kind": "model",
      "file": "boss_gravida.glb",
      "scale": 1.362,
      "halo": 0.5
    },
    "harrier": {
      "kind": "model",
      "file": "boss_harrier.glb",
      "scale": 1.218,
      "halo": 0.5
    },
    "herald": {
      "kind": "model",
      "file": "boss_herald.glb",
      "scale": 2.011,
      "halo": 0.5
    },
    "hive": {
      "kind": "model",
      "file": "boss_hive.glb",
      "scale": 1.096,
      "halo": 0.5
    },
    "iris_twins": {
      "kind": "model",
      "file": "boss_iris_twins.glb",
      "scale": 1.094,
      "halo": 0.5
    },
    "kesh": {
      "kind": "model",
      "file": "boss_kesh.glb",
      "scale": 1.408,
      "halo": 0.5
    },
    "leviathan": {
      "kind": "model",
      "file": "boss_leviathan.glb",
      "scale": 1.389,
      "halo": 0.5
    },
    "moon": {
      "kind": "model",
      "file": "boss_moon.glb",
      "scale": 2.185,
      "halo": 0.5
    },
    "mott": {
      "kind": "model",
      "file": "boss_mott.glb",
      "scale": 1.383,
      "halo": 0.5
    },
    "nemesia": {
      "kind": "model",
      "file": "boss_nemesia.glb",
      "scale": 1.175,
      "halo": 0.5
    },
    "nox_1": {
      "kind": "model",
      "file": "boss_nox_1.glb",
      "scale": 1.243,
      "halo": 0.5
    },
    "nox_2": {
      "kind": "model",
      "file": "boss_nox_2.glb",
      "scale": 1.243,
      "halo": 0.5
    },
    "nox_3": {
      "kind": "model",
      "file": "boss_nox_3.glb",
      "scale": 1.243,
      "halo": 0.5
    },
    "nox_4": {
      "kind": "model",
      "file": "boss_nox_4.glb",
      "scale": 1.28,
      "halo": 0.5
    },
    "ondra": {
      "kind": "model",
      "file": "boss_ondra.glb",
      "scale": 1.341,
      "halo": 0.5
    },
    "pira": {
      "kind": "model",
      "file": "boss_pira.glb",
      "scale": 1.438,
      "halo": 0.5
    },
    "raider_ripper": {
      "kind": "model",
      "file": "boss_raider_ripper.glb",
      "scale": 1.363,
      "halo": 0.5
    },
    "sleepless_eye": {
      "kind": "model",
      "file": "boss_sleepless_eye.glb",
      "scale": 1.218,
      "halo": 0.5
    },
    "talasa": {
      "kind": "model",
      "file": "boss_talasa.glb",
      "scale": 1.341,
      "halo": 0.5
    },
    "talon_sisters": {
      "kind": "model",
      "file": "boss_talon_sisters.glb",
      "scale": 1.343,
      "halo": 0.5
    },
    "tessellate": {
      "kind": "model",
      "file": "boss_tessellate.glb",
      "scale": 1.029,
      "halo": 0.5
    },
    "the_toll": {
      "kind": "model",
      "file": "boss_the_toll.glb",
      "scale": 1.179,
      "halo": 0.5
    },
    "volta": {
      "kind": "model",
      "file": "boss_volta.glb",
      "scale": 0.997,
      "halo": 0.5
    },
    "widowed_hammer": {
      "kind": "model",
      "file": "boss_widowed_hammer.glb",
      "scale": 1.276,
      "halo": 0.5
    },
    "will_o_wisp": {
      "kind": "model",
      "file": "boss_will_o_wisp.glb",
      "scale": 1.324,
      "halo": 0.5
    }
  },
  "props": {
    "cache": {
      "kind": "model",
      "file": "prop_cache_0.glb",
      "scale": 0.75
    },
    "comet_head": {
      "kind": "model",
      "file": "prop_comet_head_0.glb",
      "scale": 1.067
    },
    "comet_shard": {
      "kind": "model",
      "file": "prop_comet_shard_0.glb",
      "scale": 0.756,
      "variants": [
        "prop_comet_shard_1.glb"
      ]
    },
    "geode": {
      "kind": "model",
      "file": "prop_geode_0.glb",
      "scale": 1.126,
      "tint": true
    },
    "hulk": {
      "kind": "model",
      "file": "prop_hulk_0.glb",
      "scale": 1.129,
      "variants": [
        "prop_hulk_1.glb"
      ]
    },
    "loot_crate": {
      "kind": "model",
      "file": "prop_loot_crate_0.glb",
      "scale": 0.58,
      "tint": true
    },
    "loot_credits": {
      "kind": "model",
      "file": "prop_loot_credits_0.glb",
      "scale": 0.8,
      "tint": true
    },
    "loot_drone": {
      "kind": "model",
      "file": "prop_loot_drone_0.glb",
      "scale": 0.716,
      "tint": true
    },
    "loot_essence": {
      "kind": "model",
      "file": "prop_loot_essence_0.glb",
      "scale": 0.75,
      "tint": true
    },
    "loot_goods": {
      "kind": "model",
      "file": "prop_loot_goods_0.glb",
      "scale": 0.657,
      "tint": true
    },
    "loot_material": {
      "kind": "model",
      "file": "prop_loot_material_0.glb",
      "scale": 0.798,
      "tint": true
    },
    "loot_pod": {
      "kind": "model",
      "file": "prop_loot_pod_0.glb",
      "scale": 0.825,
      "tint": true
    },
    "loot_scrap": {
      "kind": "model",
      "file": "prop_loot_scrap_0.glb",
      "scale": 0.639,
      "tint": true
    },
    "loot_survivor": {
      "kind": "model",
      "file": "prop_loot_survivor_0.glb",
      "scale": 0.8,
      "tint": true
    },
    "loot_treasure": {
      "kind": "model",
      "file": "prop_loot_treasure_0.glb",
      "scale": 0.65,
      "tint": true
    },
    "loot_weapon": {
      "kind": "model",
      "file": "prop_loot_weapon_0.glb",
      "scale": 0.8,
      "tint": true
    },
    "meteor": {
      "kind": "model",
      "file": "prop_meteor_0.glb",
      "scale": 1.032,
      "tint": true,
      "variants": [
        "prop_meteor_1.glb"
      ]
    },
    "monolith": {
      "kind": "model",
      "file": "prop_monolith_0.glb",
      "scale": 1.231,
      "tint": true
    },
    "poi_beacon": {
      "kind": "model",
      "file": "prop_poi_beacon_0.glb",
      "scale": 0.55
    },
    "poi_derelict": {
      "kind": "model",
      "file": "prop_poi_derelict_0.glb",
      "scale": 1.132
    },
    "poi_machinery": {
      "kind": "model",
      "file": "prop_poi_machinery_0.glb",
      "scale": 0.996
    },
    "poi_pod": {
      "kind": "model",
      "file": "prop_poi_pod_0.glb",
      "scale": 0.87
    },
    "port": {
      "kind": "model",
      "file": "prop_port_0.glb",
      "scale": 1.078
    },
    "refuge": {
      "kind": "model",
      "file": "prop_refuge_0.glb",
      "scale": 0.8
    },
    "rock": {
      "kind": "model",
      "file": "prop_rock_0.glb",
      "scale": 1.226,
      "tint": true,
      "variants": [
        "prop_rock_1.glb",
        "prop_rock_2.glb",
        "prop_rock_3.glb",
        "prop_rock_4.glb",
        "prop_rock_5.glb"
      ]
    },
    "rock_giant": {
      "kind": "model",
      "file": "prop_rock_giant_0.glb",
      "scale": 0.96
    },
    "rock_volatile": {
      "kind": "model",
      "file": "prop_rock_volatile_0.glb",
      "scale": 1.121,
      "variants": [
        "prop_rock_volatile_1.glb"
      ]
    },
    "star": {
      "kind": "model",
      "file": "prop_star_0.glb",
      "scale": 1,
      "tint": true
    },
    "star_dark": {
      "kind": "model",
      "file": "prop_star_dark_0.glb",
      "scale": 2.1,
      "tint": true
    },
    "wreck": {
      "kind": "model",
      "file": "prop_wreck_0.glb",
      "scale": 1.138,
      "variants": [
        "prop_wreck_1.glb"
      ]
    }
  }
}
`,S=new URL(`aegis-DwDveKoM.webp`,import.meta.url).href,C=new URL(`albatross-mpUv6QgT.webp`,import.meta.url).href,w=new URL(`arcship-BKL6A8O4.webp`,import.meta.url).href,T=new URL(`armadillo-BPqcWJC3.webp`,import.meta.url).href,E=new URL(`badger-DsjZDWal.webp`,import.meta.url).href,D=new URL(`behemoth-DWoKtrCN.webp`,import.meta.url).href,O=new URL(`breakwater-DpZ1K5Kd.webp`,import.meta.url).href,k=new URL(`citadel-DCw_hhAQ.webp`,import.meta.url).href,A=new URL(`colossus-DpflV2uw.webp`,import.meta.url).href,j=new URL(`condor-CHNhMicg.webp`,import.meta.url).href,M=new URL(`dart-B9tRqYfb.webp`,import.meta.url).href,N=new URL(`dreadnought-CAEurKXW.webp`,import.meta.url).href,P=new URL(`empress-CR5-TJjZ.webp`,import.meta.url).href,F=new URL(`fleet-ally_battleship-CaK4Qa9k.webp`,import.meta.url).href,I=new URL(`fleet-ally_chispazo-CcU1gSRr.webp`,import.meta.url).href,L=new URL(`fleet-ally_choir-DMza95EY.webp`,import.meta.url).href,R=new URL(`fleet-ally_fishers-B352Qzl9.webp`,import.meta.url).href,z=new URL(`fleet-ally_forgers-CG76JEzs.webp`,import.meta.url).href,B=new URL(`fleet-ally_korva-BXy-26ly.webp`,import.meta.url).href,V=new URL(`fleet-ally_ledo-CUV-JJAh.webp`,import.meta.url).href,H=new URL(`fleet-ally_miners-CNR0lUCo.webp`,import.meta.url).href,U=new URL(`fleet-ally_nox-BiiJv7ZT.webp`,import.meta.url).href,W=new URL(`fleet-ally_ondra-Cu_HPlWQ.webp`,import.meta.url).href,G=new URL(`fleet-ally_remendada-7WhmDLaP.webp`,import.meta.url).href,K=new URL(`fleet-ally_toaster-8xK9JjnY.webp`,import.meta.url).href,q=new URL(`fleet-architect-C-99F5pW.webp`,import.meta.url).href,J=new URL(`fleet-archive_shelf-BCgNt3Gu.webp`,import.meta.url).href,Y=new URL(`fleet-archivist-07CQcPV6.webp`,import.meta.url).href,X=new URL(`fleet-ark_parasite-B88lkKny.webp`,import.meta.url).href,Z=new URL(`fleet-ark_segment-BK2GVRRG.webp`,import.meta.url).href,Q=new URL(`fleet-ball_lightning-CCdGnjlT.webp`,import.meta.url).href,$=new URL(`fleet-boarder-B84_g1J-.webp`,import.meta.url).href,ee=new URL(`fleet-chimera-BkkQnSVL.webp`,import.meta.url).href,te=new URL(`fleet-chimera_prism-LF-6aOuE.webp`,import.meta.url).href,ne=new URL(`fleet-collector-BqezDHa9.webp`,import.meta.url).href,re=new URL(`fleet-collector_vitrine-qTpf9ZCb.webp`,import.meta.url).href,ie=new URL(`fleet-corona-CdaBD4To.webp`,import.meta.url).href,ae=new URL(`fleet-demolisher-BktoTkoE.webp`,import.meta.url).href,oe=new URL(`fleet-drone_bulwark-CeH0z1kH.webp`,import.meta.url).href,se=new URL(`fleet-drone_collector-C5DJbAHK.webp`,import.meta.url).href,ce=new URL(`fleet-drone_gun-BLLeYPo-.webp`,import.meta.url).href,le=new URL(`fleet-drone_heron-CzGZpYrF.webp`,import.meta.url).href,ue=new URL(`fleet-drone_hummingbird-HtMLwRKB.webp`,import.meta.url).href,de=new URL(`fleet-drone_ibis-DXvm1tZ_.webp`,import.meta.url).href,fe=new URL(`fleet-drone_mantis-tLZw8fmq.webp`,import.meta.url).href,pe=new URL(`fleet-drone_mender-DX2S2xkT.webp`,import.meta.url).href,me=new URL(`fleet-drone_miner-BqMcBcan.webp`,import.meta.url).href,he=new URL(`fleet-drone_pangolin-7Xv7hxTq.webp`,import.meta.url).href,ge=new URL(`fleet-drone_pelican-DiwrlEuR.webp`,import.meta.url).href,_e=new URL(`fleet-drone_scorpion-BpMvRRqx.webp`,import.meta.url).href,ve=new URL(`fleet-drone_termite-DXREybRO.webp`,import.meta.url).href,ye=new URL(`fleet-drone_tortoise-n70c-jUH.webp`,import.meta.url).href,be=new URL(`fleet-drover-JWiAcRMg.webp`,import.meta.url).href,xe=new URL(`fleet-faceless_warden-BmV2AfVd.webp`,import.meta.url).href,Se=new URL(`fleet-ferro-BgxzXjji.webp`,import.meta.url).href,Ce=new URL(`fleet-ferro_belt-bQjJRMyy.webp`,import.meta.url).href,we=new URL(`fleet-ferro_turret-BFDf7j_i.webp`,import.meta.url).href,Te=new URL(`fleet-frostlayer-ooxh27XV.webp`,import.meta.url).href,Ee=new URL(`fleet-galaiko-99Yl5536.webp`,import.meta.url).href,De=new URL(`fleet-gatecrasher-DOwQxaqI.webp`,import.meta.url).href,Oe=new URL(`fleet-glacia-pCnDBWj6.webp`,import.meta.url).href,ke=new URL(`fleet-glacia_crystal-CLG1Qo4_.webp`,import.meta.url).href,Ae=new URL(`fleet-glass_shark-4ycGnzA4.webp`,import.meta.url).href,je=new URL(`fleet-gravida-DbCUMTWO.webp`,import.meta.url).href,Me=new URL(`fleet-gravida_lens-D6R83PHS.webp`,import.meta.url).href,Ne=new URL(`fleet-graviton-DFstzcrr.webp`,import.meta.url).href,Pe=new URL(`fleet-guardian-B4_gBJPH.webp`,import.meta.url).href,Fe=new URL(`fleet-harrier-DFWW1MOk.webp`,import.meta.url).href,Ie=new URL(`fleet-hauler-CsxLIdJ8.webp`,import.meta.url).href,Le=new URL(`fleet-herald-BK9qoiaC.webp`,import.meta.url).href,Re=new URL(`fleet-hive-DiPIZkAY.webp`,import.meta.url).href,ze=new URL(`fleet-hive_mouth-Zj-LM0v0.webp`,import.meta.url).href,Be=new URL(`fleet-hunter-CKo6Sjls.webp`,import.meta.url).href,Ve=new URL(`fleet-interceptor-xFUBOxqm.webp`,import.meta.url).href,He=new URL(`fleet-iris_twins-Cuyo4O_D.webp`,import.meta.url).href,Ue=new URL(`fleet-ironclad-Bytw-R3y.webp`,import.meta.url).href,We=new URL(`fleet-kesh-BRsSzbY1.webp`,import.meta.url).href,Ge=new URL(`fleet-kesh_coffer-D_EgI2rZ.webp`,import.meta.url).href,Ke=new URL(`fleet-leviathan-COYZRkCA.webp`,import.meta.url).href,qe=new URL(`fleet-linker-BBRrDsxV.webp`,import.meta.url).href,Je=`data:image/webp;base64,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`,Ye=new URL(`fleet-loot_credits-sn7KxcSZ.webp`,import.meta.url).href,Xe=new URL(`fleet-loot_drone-CH5heWSZ.webp`,import.meta.url).href,Ze=`data:image/webp;base64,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`,Qe=`data:image/webp;base64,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`,$e=new URL(`fleet-loot_material-DUFiNvP8.webp`,import.meta.url).href,et=`data:image/webp;base64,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`,tt=new URL(`fleet-loot_scrap-CTqLpb90.webp`,import.meta.url).href,nt=`data:image/webp;base64,UklGRnAOAABXRUJQVlA4WAoAAAAQAAAAcQAAfwAAQUxQSKUGAAABL+Q2kiRFuqxjUB/99/RPewciIgf/rEYITe7TdDBhdLvWxygWyq8kwmHqa0wwiCQpDstScEfGv2G+SIjo/wSUVZelFBtgtEPattoYm5q5idixEfWniCVzZ8CfoHepGLTtvTWVtHdShJK8IFTxzXyaXFVmgM5khh7h69q2tW22bVtXOdR2XMGezMzn9fuvaWZmLHNDbc8Y4mObkOw40nHhVERMAP8z9AKpnqw29ZK2LTvSCu1USQARBAQCBEIAUh0BEREFJEBCCCFAKgOCEZGIwRAJIQbBmgiCIAg0MRJDgEAAROsBKKCImCYGA4QQEhTAagiIQoOIEQkQQigQWmI1FBpUREEIQiAhJBGUmqrYIfubO/uh7eHJ5JB0SVXtRt14bz+ToycEkOt7mx4+PkxCy4rQopH9d3duPn5SWLa5/tIrkxuHBKmjuGjUjK5++NYGqy23f/m8GakLHJC4RDN6+7WG1U9/N2qWweEAi5rNrTUutRxsNovCcEUIEPDthktuDoQAAXAgopgEkF4KJBDAYQBqSikJPU1KCYEwTBEkKWXytC9PJ6UkIYBD6NR5KeWw9KUczktKEsIQRQDV0av2BQ7nKoDYvyWdrEt/bz+WwYqLrnyLHpenLBT71hkCL67bJ86/gRAGGiCZn47o98k8ATIM0n5W6HmelSSh/0I6yni7b9vjlFbAfrWTUsqLh/bNhy9KSsIAjYAUev/GfQJg74wgOO3flWkgiH1rC66v92/3bBYIgzSa66P+bew8Idg7AWOQIQoQAfu0WDIEJAzWMFQzmDiYOBiCgwjS/wAxDDQABkifOmPgybR/05PrDDeQ6dP+HW9tiEMI7cDN/p1tgpCkb0Ag4S/9u/MayjBjAvlz6dv0+EDQ9C5AIOEnt/p2f3cDpZ1+dYpN42y7X9szm0Ykof+iimcj++ToTFQZYFABcbrdp+2pCCikb0hb4GxkfxydAQKE/osgQJ5c7c/VJwEQZMjJfGJfnMwTFmYAYitJDh+lH3l0mCQtGXRSytHMPjg7KiWhO0MJCST5/cfXLq/cffKZCooDIpAkTH/y5gfNJZXfTz7bEBVkIIZ2CBSmN8vnXkr+eO11UUSGajAIhJBw7963ty5h/KvX3kBpQTD9kyASjAESTv908O7ais5v3B1vo4AxSADsk4AACkYSSM4f3d99dwV58fDJZHauiEAgAQTsDwiCIBowKTGzk9t/OTzLMhmf3ZmWWTmf2UhnCARA+iqIgoIiws7ba/Ocz3NeNjMejydpZRrIQkfnt04grUBoC/bAIIKIytr6+vpLH7zZ0Mdy5++PZ4TOSE8lAiINoqyvv/zBmw19LXf+fgaEhQHBywEREVHFax991NDnsnY0p50WHT1UsEHR9ffeX6fnXm1OSzoSLj0dokojbrzz2j8Z4GjHZ3MgCUlXVtWpooob77164++zIcBox9N5uu24XLFz473X/vn3GYMd7XgyT0kJlxkSiNKoe1/c+duMQY+uPv2mlDKHQEJWIQIG8OD9K1Sw3P7L/cm0UUBcxcJS8vKHbzXUsdz88y1l5SKIpeSdhnqW7zSKIF5s8fze96nqd7+Ry0zr/J836nLjlHZWRZJMf/CoLo/ups0qXeL707pM7y/hxRJSSnn+Myp7el5KCQkXF6J4+rw2e6eERLwYoMBjanv9KEASLiogoLfOamNDAgRcDjAiPNuqzb5HEMIKjSA+tjbN1iQQsoIIRl5Q3d1TCysUQFBSn/2TEEjAZQCJAmf1USAJKxQje6U++x4BAXA5g4ib1LfZmiRAvIAICC9XiFcfQWgvIyACbNXo6pjFLgKMoOubNdqZzJJVIAgHxzVa330KuZBKB6VGNHTpMm0FX75fpdceBZKwpIAAsnlWpSsTQrddgIiwl8Mq7XsEuYgI4ua4VKnZmqTDJUQxsn1MnXdPCQEWCCAIu4eV2j+GhLCsorCxdVwpbQXBBSDgwfGsUvseJSEspSAJlW42JyS0F0gQePV+rXhNIUjoNEh766xaV1oQTMfi9WvH1dpdZ7V59WharY1X4goCSL0T8CKBvH2nYm8WwaUCJNfGFduaK+CCYEiwqViZoxhsiWCSx8U2YjVCSLu5DoJLCFB+/GhtNGpsELAGIUlJmc/PX9oFcEF3QqEkAUI1Q0BtaMLSoq0kJCQGqxAIoqgJil3dCYXEgoFYgQBEozSEVSYkxFDVgChyUYEAgUAAqxA6BSGAywCBAKE7VVgsYOuCERCwq6oBAuQigHRandAZVmur0uH/QwEAVlA4IKQHAACQKwCdASpyAIAAPjEUiEMiISESyjdkIAMEtIALaH8Y/y38Jf1r8BPhz5n/P/sdzJds3cse4/lN/RdJ5/evmj30nqT5OP1v/S/mN4x3If/pv+E/Iz1ZvFroB/w/+h/5H8nf9h8bP+z/h/xu9xP5H/af+L/f/8J/2foG/iv85/zn9q/wf/S/wX//8V365eyN+vqVzMZznXR4FpAzu1L9ub/3b0OL3larWH38ajmrDzU3QoT1KRtIxXr02QxFQ690ROw9RH2Rsk8o9Oqfx64OLuaQ5Yp1aoLqcduczyHjtfJR79zro2oRzLM+xSBhutNEIEda9ADmOiS4ynao/HuN0xy9yBb+0C9Mp0uBW3NePD2mWzXtOQuTpihhRCsoN1dX4Ty8pE07wUkc6XAPamQnn1x61bNeKO+s5JnnCI3qYI6vrn6Coe61o4JSt9IvoX/HpnLebwY03ZFcNjnxiFPq8VCtFw4cGuAA/v8NkL+G5R/w3FG9thv0eTFQERKagj2Hha1/e2PhMfyRQe12pE2BohxQRONqjKZnP/XD/hUlG+bd18Nokv/QBvNizJbIJc9MV5wvu3T/y7EIj/Dcdx3OFkvv/YI/G1jXUNWo/BtotxN2sjBX0ebOVbZDF9BGTm39yPdryQ4Xb/vdjmfBhToNAo/2wWedd8HDxHt3b6vhlk6buX8Nvp/xw17Spwl9HquAfmkNp27Pmiene0hZQrWbTWP54yPfnDn5lXdJvutwRpU3hJXV5nHTplpU/p8TA4TT8uugtVFTJXE2brV4mGWAVw3ZyGjFkLo5Ga9MSb/0prhr+ZAYrEgN19LvpVhz5Wi5RYklPiwID7eRq3R3iyobByL2lYedLwWxcPxgAf7m0U4eWjvRltBads51zJ9eEPPpWHpvfd3Ofhhu932ANk0XDV7/11AmOYxU1kzeeKugKou8/wB1EJy24OTWOinu47KkSTKah5ILWWgP0oSozBHT4L98qTctxdreSaSnHYbOg3brExJAKQmi6eEFjZPX9VhK5xNDQG3LxPyov1O91PSP023EUszpy9WNp483zdPL6WFVAMbydciL9OIxBV9XZBuM3/Kh4V+/5nIBvAPlz4whKvHvqAyt9f5czb5BuSj7GsoLvPcY6SiY68Yij1fNbLFKrif/vzdrT7hJdjqkflLn/kup744Nr07KKuY6t65xarljfX9OecUEFKqfaN757K5JJvqFuLu0Xu/LbObZXttnrNE0j0DTxykkSUT35uoEvEWLXpm08plPTrbKkoX52KR3LRiiyqJkvRI3A0e3ZDBz6npPRxe7OQtW9ORzQD9bGcL4Alq/BWl/pb7JSMH2bWihfJBdDf8jMmcLJqJDGQHFvKOF4o/IAP48Ysk+UtHQK5aaaufYJdkygxIoojERp4i3pSDbcXYBjYd3JJISTOTXjbGcgQrJk5HFxzpJdCwaGjYIfiO13EYQRBkieA9W4h92lde7+VVt5pkrODoF7XlDekV/9rq2dgqLpMsAUW9rLMSSPJTaQGonLkjzpH/DcuPyfNsfGTbM9EzJ1wyfqaJeWtNq1/Nfac5gnMMGMedCDwGjuuyXm2FeXlHf9UQu65cb/W9+qg7g5lT7YETVn0SERMNAdxNYItoOksjLMtu/kt7GDwDCQH3EI+7ly2VDmqSLB2k2BmZl334lLg9J9r23YrOye7xo82t1HnkC2LMkSAK2s2hSt4X4dJdaRu183H+xfVbVoIPc9WOzmDGgtJA9z0eIdL3LXUlAry6HtUVMJx90tYefTEh7TSotOYQM/xAi/F0UFy4TA9bsOlvAv3/jPIGvocdA1//+5xVHl538PDliVQ76ybO3ZMScyngXjwosY/v8p81CC1lD+340yjOa/EXU0dU3aLRIo3zmJ1lObaBrHGcjdziLhIUq/HZ3hPxm23nT4D93HwNzNN77Z+qCSLbIYX2CuDH7+oznz/+0ySlhS9sASOIoFTCB6UtCrdkhqc0QrSDaZf7xM9PxSvAxncJBpIM/YnYqMgkns5jTXREMYnTDYfkY8px6adtVpczBfRxOsbOmeE56sSFng1RestdH38IdjMxoLElyq0++chwV9KqvjMQHP+GLs1Hku6781F2ZpWwFZBuMn+wGQgIYWMb8vzZjiOrKJ3sGpWQO1h5luTLEfcXgcQTZIQ0wgTlEAKVT9LPkg2dQHC/BL125pAw+PDyeZLMgSq3f/CC9TJrh6jZL/hL/vZD7rWsqfE7TSi3Ub66DV26zJ+JxuSG5jWU/KmYsZHYYhqIGtYAcGx25AiYslbxhEF+4+EAzwbj9iHV2KsLauquwo3gtSVYWVANRgb7+NEcXDWi8kBCJ2kTdtsyefOQdM8nDrsXU3pPCZXu3aQUFWRMjmw+PN22dpCScNVKi7hQqDSSp00mzEsvFFccKuIIEKVHAfCrzoGTY6WuRe6img7ztEEdG57txGD8QufGsgBDA5R9fUi79kIG/P27c/tf/9DovzG1LbA6bbINgz7kiSn/7pO+38pI2JUYbjHDts/ctrCXZkxvPoVYqdkIXu5Pz+/6Crfk3m//5i/wlts91AoAAAxV9j+a6g7RiDA+M6GqXxMRNILq0wBO06Z3AAAA=`,rt=`data:image/webp;base64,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`,it=`data:image/webp;base64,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`,at=new URL(`fleet-marksman-CT10hAPJ.webp`,import.meta.url).href,ot=new URL(`fleet-moon-NOQSGCQ-.webp`,import.meta.url).href,st=new URL(`fleet-moon_ally-BFGM4aeZ.webp`,import.meta.url).href,ct=new URL(`fleet-moon_battery-C05KNGrt.webp`,import.meta.url).href,lt=new URL(`fleet-moon_generator-DJDLj6w7.webp`,import.meta.url).href,ut=new URL(`fleet-moon_hangar-Cz5Lnydi.webp`,import.meta.url).href,dt=new URL(`fleet-mott-e3eJiDor.webp`,import.meta.url).href,ft=new URL(`fleet-msn_bier-DzV3fZiR.webp`,import.meta.url).href,pt=new URL(`fleet-msn_choir-Uyx51XJf.webp`,import.meta.url).href,mt=new URL(`fleet-msn_clutch-DMxSXorK.webp`,import.meta.url).href,ht=new URL(`fleet-msn_dreadnought-CEGesWwI.webp`,import.meta.url).href,gt=new URL(`fleet-msn_foundry-DfCx1i47.webp`,import.meta.url).href,_t=new URL(`fleet-msn_freighter-B44W5r6j.webp`,import.meta.url).href,vt=new URL(`fleet-msn_nets-JBZh7eLG.webp`,import.meta.url).href,yt=new URL(`fleet-msn_skiff-DuFea75o.webp`,import.meta.url).href,bt=new URL(`fleet-msn_toaster-gC0ledjx.webp`,import.meta.url).href,xt=new URL(`fleet-msn_tower-Bj86kjTs.webp`,import.meta.url).href,St=new URL(`fleet-nemesia-Bv66zCpL.webp`,import.meta.url).href,Ct=new URL(`fleet-nemesia_magnet-JxaIFH_7.webp`,import.meta.url).href,wt=new URL(`fleet-nemesia_plate-BNJJ2hiW.webp`,import.meta.url).href,Tt=new URL(`fleet-nox-CFBdLPNQ.webp`,import.meta.url).href,Et=new URL(`fleet-nox_titan-CK1ZTv2c.webp`,import.meta.url).href,Dt=new URL(`fleet-parhelion-Bn_XTh5f.webp`,import.meta.url).href,Ot=new URL(`fleet-patrol-BxMBI8xM.webp`,import.meta.url).href,kt=new URL(`fleet-pira-AEw99mTV.webp`,import.meta.url).href,At=new URL(`fleet-pira_egg-CbjiQfh4.webp`,import.meta.url).href,jt=new URL(`fleet-poi_beacon-BAULpj0V.webp`,import.meta.url).href,Mt=new URL(`fleet-poi_cache-BJBvA5qK.webp`,import.meta.url).href,Nt=new URL(`fleet-poi_challenge-ClaLEhtm.webp`,import.meta.url).href,Pt=new URL(`fleet-poi_derelict-Bi4VV71W.webp`,import.meta.url).href,Ft=new URL(`fleet-poi_machinery-CRDRgZjY.webp`,import.meta.url).href,It=new URL(`fleet-poi_pod-BzV43x9h.webp`,import.meta.url).href,Lt=new URL(`fleet-polyp-wC7Nu2nx.webp`,import.meta.url).href,Rt=new URL(`fleet-raider_ripper-sTx0vaer.webp`,import.meta.url).href,zt=new URL(`fleet-rammer-RJzeyfbl.webp`,import.meta.url).href,Bt=new URL(`fleet-reassembler-DDEOhg8u.webp`,import.meta.url).href,Vt=new URL(`fleet-rimecaster-CI1u6HS-.webp`,import.meta.url).href,Ht=new URL(`fleet-sentry-Br94zWxp.webp`,import.meta.url).href,Ut=new URL(`fleet-sexton-CmQfDZvV.webp`,import.meta.url).href,Wt=`data:image/webp;base64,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`,Gt=`data:image/webp;base64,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`,Kt=`data:image/webp;base64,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`,qt=`data:image/webp;base64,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`,Jt=new URL(`fleet-shot_coinmine-D_tpsIlm.webp`,import.meta.url).href,Yt=new URL(`fleet-shot_doubloon-CKBha7gn.webp`,import.meta.url).href,Xt=`data:image/webp;base64,UklGRlgFAABXRUJQVlA4WAoAAAAQAAAAfwAAUwAAQUxQSHsAAAABcBSAbdzkVxJmoAARhDEbiJIpHn3029JDu4+ImID2jJ4wso5g6iNP89DFI8UNFC4+zwMX71tcreSDF9eCD19MZzGdxXQW01lMZzGdxXQW01lMZzGdxXRWpTOeEf3uw9eP/vTDfdXj4e+/IaUkqhGtcHUHgL5NbL7aCzEAVlA4ILYEAACwHACdASqAAFQAPikQhkKhoQ9+CgAMAUJZTtdhwAY+xVNu/9b7ffX60vSp4IHWN57vTK/2A4HD/G/pLWHNfszKGSBfN/7p+VXiZ/iBRpfsZ9s3yQf0r/c/k98GfUAfqqNxQ8PpYda26BNllSeOzbf682kjGlH1wh708XxAIxPD5CcHii9HMHNnYwlKwqnQjVBE+6l0EZc1D5gYJ+ksP2LhzED0EV6GYH0j0PyRSU8On39YLvSdWwdk1LtGX9PphqUZmwsqIWPJwFDatf3w6n7Oa8D2Ug9o0U/oVugxkHy9uKys5qZODCNF6pFyUPsAAP7//hit9jLjE1Ia/bFUSZsYgoFR9CP/ggVfw+8IbIX5NxdGvMcE39yslevM4lfZgXSmopytar6Uz3/zd2ov4jJq3pAOgFBQcvq53pUr/CJ2joRWGSPs46b/qSG+qGrJ//sTth//QGG5XQ+PBmsXj/witJUTkaOc/ExDGETKNuTeDJIVmQO1Kw7/50YNO0ktNDA069PDQymKvVboQd++gu1CSvJ0H4+Skoi+4mEEZUz/TYu+1Ygi+EKvEAh07/z+wgz1X9f/z7yw35spjDjKGeP/1SIHOf/JF91yQ/34XGQ2LDt2NgRnlzU+semp57LF6HdyrJZjbSUruyQHcO/80he7NrlSlWsAY/kVRc30ptLwUIU7/3L4TkNXGvCIbf7Fdukav/lqX6Vxq1JPCHdnERk/GsWQZSoGVgkvO50vDhPRe3xND3vGt4G3JspfQzp6/pSSUKQqtYhH5CyUTwjt/JBwJf39iaFtD8vELwbRBsMlb3/rbh7Z5qKo4KlSQ1KhWL2LERMhNZLFPi+pnHY43OBuDHL8cAqU4fkhEb4sQkG6cY88fTLe7GAx2VkLBCkrOCPUTjBFq+yDOYJ2aYh6qwLIrFMJhRZAHmorx9Y3DeODfs8/qESWyG+9r+ohDN3+4FNug4Sl75R3mKZvD6LZPrf/ZYYovPMJh/VelAYIvPdpRfm1GFABIArCItUq+yI0uawDN6eS6ztUdvvpZmHsb8/PqbXpaWxLKiEEw8G0XeU4Sf6SyGH8BYDiJzxxQ3Z7QElSAegFDwY9mIUFfM0GAQlumxTcxOxYzkcfi2uqi8IX7PDUEqxoJGOnxLea51xLzE2FKwkBXA8VQabAH4LCK92jt0oaWr8ORPzEeh7r9ETEkxk352b+xLuH5+XCMxVq2PCft+3OEtg/HlI94OFsBbvVuJSGhamBM5zRjEmo+I/x4t5/6uo+ipy3SvmvO8OWbXNbjcffNxfMh6I0Uwp3pqKpqJX0IrXOOBhRLttKmHcZ92xKtNIoGs7LKiRBz/Son7foGzxVZbgx1oUudV7bmtsyUl7Bij2D/m/bUlAx1EFaPNxVGUAAQejAMnKqqMwV6fpJ/qgEU90c85caedmFUVec40PCrVrVyi9+5KTG7dVf12OBptz39G/StnU13UxZnUbbvMfhfwXqJrFjpd30mdw2SpOshCdnhYgGiMbLAaDEHDvHNNcldeeE9QRBqlj/8M1NRSUnJjQPZUM0CoJcpsvIIto8+b5FrLs0sr/HYgOr/sYDxcmXrx7gPrBMzZqc0AAAAAAAAAA=`,Zt=`data:image/webp;base64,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`,Qt=`data:image/webp;base64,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`,$t=`data:image/webp;base64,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`,en=new URL(`fleet-shot_jelly-CDb6H1av.webp`,import.meta.url).href,tn=new URL(`fleet-shot_mine-DQgsYrTJ.webp`,import.meta.url).href,nn=`data:image/webp;base64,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`,rn=`data:image/webp;base64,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`,an=`data:image/webp;base64,UklGRpwGAABXRUJQVlA4WAoAAAAQAAAAfwAAUwAAQUxQSHAAAAABcBRJslS9GybGwSCkHSANEZhBT1/6Rryt/75ExASUZ/SSNWMGS9bcjqqnahIdRF7ej4qnxiaaBTV5olVq+oQ7Ee5EuBPhToQ7Ee5EuBPhToQ7Ee5EuBPDnfIXmdVePtdWe/n3X5WgE0aNEmk0ygsxVlA4IAYGAACwIgCdASqAAFQAPi0Sh0KhoQ4sp3IMAWJRPlSmjoBgqYsdZpql3v49lP8GftV7Z+4D56PooOpj9ADy0fZa/cT0mM18tL8mPOK/2/JL/nH9x/gH7SfjN6N34gUbX6q/8/8IPg7/3n5mfDN1AH6zGsYe+oMZWavmRJpd3Pq831wOV8njEK7h4N9lrLYClL/5BalLZ4Qy/r2i1B/9GwtGeRX9Assp/4NDhSPAVz4RIPTdolgzhetrkb7bKR524+AoF66mw1IU9OU8CNpwbhDYdJw8PsOm9A+DlZLQ2erPOb4i0uStqCo1NSVPbtUkC3bX8tTUoqsF8smDxUE48lHpHvzUr0BeJYGQDeBHyZvYl//s12eSd49ymjZBOjRblIcAAP7/+TlOsMopT86+2Ng5p3giWCA9g+Y9imLQIxyzIJeTdCclW5s+f5d0/nyJBJ3aMkEJMZUFQJ6V/q6D/54Vex37NnIqV+K4F7KaulJhRIwWxhK0cvS/45mnJc73v/+sLl//6AMn7+X4PmrP4wc9q+cNRkp+RkE85CqdbFHLn8rThIHPtgaJowwfQsHWqO2Ohy6uFEa8TUU/z/NJQWzPuX36zDvRUanjDbLNFhL/Fdi7gipzpIrSdcn5A1Pj8/FYTxbSaj5A+emL91BXEH0Wv6rIvRvbiSTS083Jy/GFYgvmFJ9+IFrcHYkAx61UzHFyD1MGsyGF1RZzqRpTtU4JZhZn5//8EcMJtDIs6ZA/TWmR0OkO94K/zRvDgYcw65pCforUMHJeAT4X+Sd/XqckFtgCpr4bN7ZYDh1e2jbkn9yQJK8Id/9gocgpOh9WbEPct29z62RX/ce1Uv3AfJuuZByFEH2Vicp2Z6ZH2nc2Pr1+v4Ga4680UUx2vF+coRrEQ5pNXeJrAipJVxKH3jRZMqHKgET39n1KUYTjSnDldfgJA8usv071u/x4d7ruDMGvrCdYtXzXFLj87iCkT9105jkp922OvBt59kIvJOiiKHPd926N8yFdUHbpyZ2MdaTbacj6ALH8Vg/zOiSNslqgOqWJfUtAja/QX4zHZFEfBz4OaSl4i0zhIrIVO2UAPDYcm8/30f5pzywZVmanzXbf+w/qlK/AD53UEe5APvmH7P/bWlUIet1cp7YU5de554I55omyaCK6MMJbnSN8O5pUA/9WP1G79D6s6Y1AQhk1qn//g8P/2vcunkV7O6AByQWuHFcMxfq/QLmNpUwTL4jPnsSxfXOAYqXaUIJdMcwofQx8FAeerP75MMjreWr6WOrcM+rdOXjYah03f9+BVxaHkWJng6dR82miFAtAqlmCoiGWBbCXoHNo2CCpmb94UwwXbSJf0p2wT/0NmQmvog9A18vaL5MN+r5E//uQcXA3DrHx3uBG300unBMogzrACDp/HVMHBp6QpKvv2VrOqN3UbiwVh0FEXlofZ6OzozNbBjyjWCNLp+qQMPEFIPJxxbceqOne//EyNihbG30TKxxdKvsPBNqbkkhb9wGlFRMf6vDlN9L4/cM4dkkSJtTIQEaxs4eaKKaGPtOTD+X0L+zodg+ynWAVV3UGfhQcl1a/v2e8DHU9qgjN0+GKiODNpAGImrcQNZ6v4vzvPgUJH+GWnfsnN//91uvpBD2RpfSAb4lFoUqT+zYiBFdKsjGp4XG0sYvxuzGPRvw00TirLdcfTrYccOVgfM2+jxAcB/vX19p+f9YWaJuml1BY3JU05vlieaofAU5bq7TEFvvxN+3JF0gPsmQRRmZ2BbXrTFAjTf+lMN3QW/6GVS9l2FW36zoSRhxEVv3qjX1+2ZS7Nwt561Z1tL1S8rUDQWR1Hdz30p5OKRiJbwVNlUiIGFJP56IufxwSVzQ3uNQCaxwpRvEAvem6cnobqXapWzn4+e2By3bN0Uql2S9Jl/8GqyiraRgNmbBd11Y9XE26/Q+tJZDDG+MbfYVPBY9GTUvXF5w0Wcd8zaf6DHlBtUBKo7UtrcQ6yxYO0C4HlA2AwFdDKjeX5cESNLxD/4M62SZZfDWnN2aKL3dNcsr2Li/tqCsv1/YAAAAAAAAAAAA=`,on=`data:image/webp;base64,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`,sn=`data:image/webp;base64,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`,cn=`data:image/webp;base64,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`,ln=`data:image/webp;base64,UklGRkAIAABXRUJQVlA4WAoAAAAQAAAAfwAARwAAQUxQSAcBAAABgFTbdtsqs0ciQiADcRDIzARCFBwOD4/b/b0oOi6ziGDkto0jaXu9zczG+4LbpdRiTOWLOcZouHOpuH7WS7pzuCfXn5xKMsZWnvR3Pbd/uX1s/c+p8Qssuf6v9y3Po6o4ZWv2maNqOTY69ZPq6T18lqa+zbnyBJ8lt8aeVn+WntbuW4nvyXqNw79a71LZ6UVM4e9EQcx4pgcdudFRhyfjmQIdDXgKHjc66vAMeMrpZwp01F19pnD1273h6Pv9KRz9uG84+nF/PvrvPreD/+7P/LoPvu5Fr/s9DV/3xNd98XVvfN0fn3vgcx987kXP/fC5Jz33Jefe8mTs3D8a9r+HkuLHuUvkDQBWUDggEgcAANAiAJ0BKoAASAA+MRSIQqIhIRhpjlAgAwS0AGiDAK7/TjNDwweE/BHK/mz6/v0H3X9pj85ewB+jf99/kvXw8yv6n/tJ7vv+u6gD+df2v//9hB+uXsAftJ6X37X/CH+3H7pfAR+xOYc9Xnl9D8hFz+l2RQtTuPHz2fmTz4/TvsFfqf1hvSHVncALl9ppUbyvrLPOsqOuknFFWxkd3cE2RVZQRAf2JJ12Ue+rGh0HPzBbUyUCQjaDDXM9I8WeqI44YAqbqJss0NAX2dnYgz45UKT1u8B2Mg/KME5kkbrhFVosx3dem2crKXFKlx+IY9mF2ZJor38HyrRgqk37hCrpZc9FsSbMcod9W8clK8iTR8t90BWMsI3jOaT9UAJZ0MTQAP7/DWQT3tU5oOCxjiDLxNWqaR3e6HbV4aScDCJ/L0HJ9pJi16N/waPFlZZOIjk31cDGj+3NoSs2s2w+mtOKpO/RtGlU2cPdXmlqHDgsN1V/s6tf9DTbKSJ6M6iq7VJMCSpJll5mix5wStlY/xOGwiwIR+Vpnm8Tr/7Fbyfed3+FCMXPCUlXHoWIJalIqFhVI3VA19/Dy4UBaJMHfQdsGAMx06ktdSRUZ43X7QO+jh/LY8N+XoBvEcj8HzWqxqBay0DsUjrWZ6shlSEVs+Hb6zVmnXntD5SX+q1oG2jTrYyzKcpSlA8zUH6STvx/fwrfNd9BiQQucfXA2Tb3rA9xPGu0HSnU/QYsCaKFQlYWcM9wlAzngaWG+wiqbRkOZYgJFNKnf5/0JeB84ylBhNo33NNsjtTngvnO6i6AgHLIh37TRe91cyxQS8RXF/+DpNpblnMSpWsk3hOSObT/7Fh0BIAdzispSIAfplOy17OgHJHwiC2EMcJE6JwcuZXeoK55RV9/a+K/+Xjp1WUs1vmgxFHdhzORISl/uOAkqgtNvTgl28neZ72uwBcfyfJ+QW2Ev7KfaCFs/6L3kmMeuoPyZ+GbVPjgJokHJjDopklU9Ulv8GH8PKquqs0njGIqJUm6KkybS9oz6fm0pUmoVXUwVEK/2C9hmxyQW6faj55nub5e6O5txdcUXVhS2Q3+UAsANpzAeQQRmcv7ejG5CoxqquaVOT/tPxzmm31X46m40NA7ntkp3oVTYXIR4DcDDW3LJUtpYAhlQENBou42y0YdjKFRG3R5j1fa6B57BZt2CDU5w/WJIo7MRZN7sZIYQYHjrEIHpac1HGuHubPsnGAoRFHiFDDft9R5pBcS9CR2ZA5elF8VFNzvut1WrfgH/yv+rKGmr27OkxYWhd6AzPKN1HftUOJTBXZDN8pzDOecC+9DUhDDL8hBTur9XZ1nn+DD2+L0P+GIE8IrpOpB99I5Acf0Xe0IkYkn64d3vv4Hc7mHgtEQJGh7/9Rq5YyG+R4LI95ziXf6fyj8nFHpFdOP6f/MjDf5/K5AbNYCXbnXF0XPAhIM+UW4iM/fS+0etjT1WR0C5gcYBVsCHOOPAv2UT/NhG+R3pFjdLgMmuZxegxTknODHTzASaYjr/XqhDNjOqh6pRKc2uicI3zlynpBnIPu5Gbk08PNOs8G82F8BxbPUAd7/q/8vQFfLZZYBktoZagcNjCqpbCsYdtJnON/2fL09Ly2Dh7mdLJhMIxgZo1Al92bx5Zxb04aCTegm/RcDp1jm3a/hQQRVpVnlKqZweT8RBsxK4tNUh+Gf4G9tRNi9n83/Om2evS7lEeV/h/zD/P16IwTafzLB+EJVBG7XAtZalGLZv3zv/MGpnY+tPstw5x48fpnn81vpqOlpbMh0/glqFpy8DQVc/OmJW8vgSl89a8Ic865liMsA27O53hoWA/g6KpGGmylUfi5ZuYy1Hk1hadA2naAK5yxM/ZSJ+ba36Tt5jmkqPx5rxPB7fq2jJ+xfv467asseIjy+87qL66tu3NtZzlEzvRK0cAwweH4OdmPp5T+ex+6wTq9uERZhTb4iKSvmC2paQQ8CIl3ckOQeH1z2W0k6vA2wQnKUf/PsNweXBDG7wRV7YbN1Fh8LCqKvV6an9kKuRU7IdULTm8BiQn0lkvwsPI+5OPvfH6USWoFivp32H5JWLqztGoaeYzpKO2lsJ51/r7Ongva/Mp3OzzW0WB27vl3y+68mAT3soLz2kE2TvNEPG4K01ncMFSaHyQzcxGv5Vfzvld3rzbvBDKof9SX8db9v/7SeyRzcDibn0wwjheeePS5ydasrIAEW1EJrDARc6mS2IwHAmtH77nyIP/BcHmMXHvBXKrQL3VOIFH7vGzteQWX8MePiY8wwqxjFyLKHoU3gyl0/PnzOzw1Rod7UfgVZcweqbiI5mCAhi/x1O+qqCm/9U5ZNQj+kJvBqUl3CqaO6jY4upvrggwQ/Vc//2hy/jLmIlg4gvic10IUpkYlC2q6IggAgAAA=`,un=`data:image/webp;base64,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`,dn=`data:image/webp;base64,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`,fn=`data:image/webp;base64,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`,pn=`data:image/webp;base64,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`,mn=`data:image/webp;base64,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`,hn=`data:image/webp;base64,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`,gn=`data:image/webp;base64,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`,_n=`data:image/webp;base64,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`,vn=`data:image/webp;base64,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`,yn=`data:image/webp;base64,UklGRkoFAABXRUJQVlA4WAoAAAAQAAAAbwAAfwAAQUxQSDcAAAABYBRJkqIR0g56/YtjPL7+HUTEBNgjLXh1x5NiAb6I9JixyOTvv99/H/CcHM7gVXjMDBQJe6QFAFZQOCDsBAAAECAAnQEqcACAAD4lEIVCoaGPtuAMASJamuWsA1v4Sfxm708inrt9D7ufjB1UyFuuP7p9lfz0/QD8M+oA/pu6A/iP9J/YD3sekA/WbrXvQl8s/2i/24/YD2S6QB+QGPN8EmWYLghrlX+74CUorCDpE7rh1uVw0XWQbRBD91PM3zMg2IHglbReORoH/+3xfIsRtDpdWp2CvGgD9JXMkcuI/Ug3zc07dl1AUnGdhZdD8DRhRez+3pmhAuNB3BP32a0r/E4CVwKGvX1WI6N90sYFr/AZVZws1SV+3a45qxWWkRGXwKUl+1ynT3IO5y5Cg2Qdss6sDH3/TUyAE0No8eRKwMXpqcR9n+z0AAD+//5OGwaO2+uvw9/PonIZupWxEdlCa/Ljfv/Hf8GX/GL/1YaoxxIGVHzx/4Kmag4ti93OKcoPl8bIWbqzMc9b2i/kaMWjkvm3VqufHcNaguHJle+dDtMNicUQFPaynIz07svV5sFBlHGhZHLQJsmYv2h+qgBfYsKvDt/Tp9HXP8fL977/+tP/3r/BjkGpanAPi3bgtMvG/IncDT77Lh94kxXSfDm6ToU2diJs7hwCHXMWW7AvsPb96xsH1J8R98rp1U942Z+Rp4zM30IfSdEds4oYsx0KrwCVQqV+v8C4HHX50HEGiEIq5Ngv1SmCfKqgwlHOMt1NHFbnjDBhLuWsOpdJHMOcWgIgNzySNIx9VzgDURLM1DQ0u0KqXrII058SvbTG0PxkGy07eQJaim7Jf4r2tqXk/4XITKe8HDCllvT7QMgVIV/3hJsgl7/9IshotHl5nD1X73PZ1D/WPJozfRm+LR7E9lzK7xruKLKzjhS1uAwwTAMn0UzKIKmRdOLcMC3Sz6MR3mv6SCNDHVwTjnt8lllDgs/q2E7lWz7BUf4uHVh5fmtgH55bYd3VqTd896fl3kWzNlzA2ygueh8qS25rtDIcEP/A8gxVpJKlUXiwwijGzsL9rp6Vlb602MELBUIYC6IHpF79cVBuL9MFBmqVrHxTww9pW7kcprvdRGyMUQoLN1HBQg/Y9hWPcDCSOIIJWRZAp77IDb9iwgDRcMD91whM8igZBWpuzp4xert9el9LGeFPnF5orL4S44+1k+KciGoxdN4o3vDPr8qBrs7nA+OxkGhgpLzY9dWobZzhfKk4ohZ8b1HnN8HVWs7WI89gYhlf4IGXwVbwMt1lQRYNYLXhLE5Ng1iBTxG9L9+NWpYdnaa3Nyvwk/xd0Q8wJelJ7M78SQbE3xBd4ACYxn2/jmV1cpeKft719V4eYdNOiObAOAt5CHYzD5KjQUcnxbpwrf858jkUeWE9/njI/kE35IZ/9fQ2XEXVCVoO+IhK77R4RfuyrlFd4Xlq7bC7maQM00JmdoP9cpWlgK+4vjsjhLhSJ1h3yUaJ7JqwpRp16v4mRVOCctsxAZhoxRFdTBmzd/P2JEZHwucIJx8474wk9ij297Du7s3gjm/u+G9qFHqBr7l/sU1adzS9oWbHY/U3WWtec1uilNRKdgLH/9q5L3MON6a2AM6sK2K5Jmj0vxcmGE0tm91nNRjASwV/00xqO7bgDqpovc7DO2sQ2eIGKSzLXW+oCyGW6ZiAaTWEJ3s3Yl2zV6lVNoyE9/1d5S0V92mQP3Lbq7oZm4euNUL+hziZb3vCx/Va9pj7GKAA`,bn=`data:image/webp;base64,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`,xn=new URL(`fleet-shot_umbra-BWfVHs4U.webp`,import.meta.url).href,Sn=`data:image/webp;base64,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`,Cn=`data:image/webp;base64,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`,wn=new URL(`fleet-sleepless_eye-DyaxA5nV.webp`,import.meta.url).href,Tn=new URL(`fleet-squall-D9cTGthZ.webp`,import.meta.url).href,En=new URL(`fleet-stoker-XxyJGdNz.webp`,import.meta.url).href,Dn=new URL(`fleet-support_drone-XrJHwqBV.webp`,import.meta.url).href,On=new URL(`fleet-swarmer-CaArVKm_.webp`,import.meta.url).href,kn=new URL(`fleet-talasa-DtqFOHap.webp`,import.meta.url).href,An=new URL(`fleet-talasa_tentacle-C0ny5-is.webp`,import.meta.url).href,jn=new URL(`fleet-talon_sisters-FVaMCUje.webp`,import.meta.url).href,Mn=new URL(`fleet-tess_turret-CdajWXgL.webp`,import.meta.url).href,Nn=new URL(`fleet-tessellate-C52029I7.webp`,import.meta.url).href,Pn=new URL(`fleet-the_toll-yET0jNIc.webp`,import.meta.url).href,Fn=new URL(`fleet-volta-DJMqH8j7.webp`,import.meta.url).href,In=new URL(`fleet-volta_unit-CzVzAMBG.webp`,import.meta.url).href,Ln=new URL(`fleet-widowed_hammer-aCInCiP0.webp`,import.meta.url).href,Rn=new URL(`fleet-will_o_wisp-Dw8MRECr.webp`,import.meta.url).href,zn=new URL(`fleet-wraith-Ce3ZNuV0.webp`,import.meta.url).href,Bn=new URL(`golem-Dza3j1uU.webp`,import.meta.url).href,Vn=new URL(`gunship-SbcPIei7.webp`,import.meta.url).href,Hn=new URL(`leviathan-3Rk_8GdK.webp`,import.meta.url).href,Un=new URL(`mammoth-2BCWmf_f.webp`,import.meta.url).href,Wn=new URL(`matriarch-BtSc4Eog.webp`,import.meta.url).href,Gn=new URL(`moonblade-iE2Gcjc-.webp`,import.meta.url).href,Kn=new URL(`mothership-ppDsnYwn.webp`,import.meta.url).href,qn=new URL(`ondra-forge-BixNbiHT.webp`,import.meta.url).href,Jn=new URL(`peregrine-DK1IHsz_.webp`,import.meta.url).href,Yn=new URL(`quetzal-BJs7GfK-.webp`,import.meta.url).href,Xn=new URL(`rapier-nnaW8Xa6.webp`,import.meta.url).href,Zn=new URL(`reaper-SqkInGMF.webp`,import.meta.url).href,Qn=new URL(`sabre-W2ebgT88.webp`,import.meta.url).href,$n=new URL(`scarab-BVYlXC8e.webp`,import.meta.url).href,er=new URL(`scout-C4PTSEh6.webp`,import.meta.url).href,tr=new URL(`stiletto-C8tVCIgv.webp`,import.meta.url).href,nr=new URL(`sunhammer-Br-cCbRL.webp`,import.meta.url).href,rr=new URL(`tern-DlIarWv_.webp`,import.meta.url).href,ir=new URL(`uv-cobalt-6te7B4BG.webp`,import.meta.url).href,ar=new URL(`uv-fuchsia-tt8qnxjH.webp`,import.meta.url).href,or=new URL(`uv-geode-DKyrwmJf.webp`,import.meta.url).href,sr=new URL(`uv-molten-DDdvDbXf.webp`,import.meta.url).href,cr=new URL(`uv-monolith-BhHQYvte.webp`,import.meta.url).href,lr=new URL(`uv-port-B0CYivnn.webp`,import.meta.url).href,ur=new URL(`uv-quartz-B4__Q5M6.webp`,import.meta.url).href,dr=new URL(`vanguard-Bg_1wqyU.webp`,import.meta.url).href,fr=new URL(`vesper-refinery-ynywWC6B.webp`,import.meta.url).href;export{mn as $,pe as $n,p as $r,pt as $t,Ln as A,Ie as An,I as Ar,It as At,Dn as B,Ee as Bn,E as Br,Et as Bt,Wn as C,Ue as Cn,U as Cr,Ut as Ct,Bn as D,ze as Dn,z as Dr,zt as Dt,Vn as E,Be as En,B as Er,Bt as Et,Mn as F,je as Fn,j as Fr,jt as Ft,Sn as G,xe as Gn,x as Gr,xt as Gt,Tn as H,we as Hn,w as Hr,wt as Ht,jn as I,Ae as In,A as Ir,At as It,yn as J,ve as Jn,v as Jr,vt as Jt,xn as K,be as Kn,b as Kr,bt as Kt,An as L,ke as Ln,k as Lr,kt as Lt,Fn as M,Pe as Mn,P as Mr,Pt as Mt,Pn as N,Ne as Nn,N as Nr,Nt,zn as O,Re as On,R as Or,Rt as Ot,Nn as P,Me as Pn,M as Pr,Mt as Pt,hn as Q,me as Qn,m as Qr,mt as Qt,kn as R,Oe as Rn,O as Rr,Ot as Rt,Gn as S,We as Sn,W as Sr,Wt as St,Hn as T,Ve as Tn,V as Tr,Vt as Tt,wn as U,Ce as Un,C as Ur,Ct as Ut,En as V,Te as Vn,T as Vr,Tt as Vt,Cn as W,Se as Wn,S as Wr,St as Wt,_n as X,ge as Xn,g as Xr,gt as Xt,vn as Y,_e as Yn,_ as Yr,_t as Yt,gn as Z,he as Zn,h as Zr,ht as Zt,Xn as _,Ye as _n,Y as _r,Yt as _t,cr as a,s as ai,st as an,se as ar,cn as at,qn as b,Ke as bn,K as br,Kt as bt,ar as c,i as ci,it as cn,ie as cr,an as ct,nr as d,t as di,tt as dn,te as dr,tn as dt,f as ei,ft as en,fe as er,pn as et,tr as f,e as fi,et as fn,ee as fr,en as ft,Zn as g,Xe as gn,X as gr,Xt as gt,Qn as h,Ze as hn,Z as hr,Zt as ht,lr as i,c as ii,ct as in,ce as ir,ln as it,In as j,Fe as jn,F as jr,Ft as jt,Rn as k,Le as kn,L as kr,Lt as kt,ir as l,r as li,rt as ln,re as lr,rn as lt,$n as m,Qe as mn,Q as mr,Qt as mt,dr as n,u as ni,ut as nn,ue as nr,dn as nt,sr as o,o as oi,ot as on,oe as or,sn as ot,er as p,$e as pn,$ as pr,$t as pt,bn as q,ye as qn,y as qr,yt as qt,ur as r,l as ri,lt as rn,le as rr,un as rt,or as s,a as si,at as sn,ae as sr,on as st,fr as t,d as ti,dt as tn,de as tr,fn as tt,rr as u,n as ui,nt as un,ne as ur,nn as ut,Yn as v,Je as vn,J as vr,Jt as vt,Un as w,He as wn,H as wr,Ht as wt,Kn as x,Ge as xn,G as xr,Gt as xt,Jn as y,qe as yn,q as yr,qt as yt,On as z,De as zn,D as zr,Dt as zt};