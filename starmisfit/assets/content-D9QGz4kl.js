var e=`# Colours of the game (LOOK-PACKS P1, ADR-012): the Default style pack, read-only from the editors. render/palette.ts builds
# its tables from this file; a style pack (Game/packs/<id>/colors.csv) lists only the rows it changes, and «restore» deletes them.
# table: palette | rarity | delta | codex | marker | refuge | zone | hullLayers. color: #RRGGBB, or @table.key to reuse another
# row (a pack that changes palette.friendly also changes every row that points at it).
# Rules (tests: xp-color, color-contexts): one meaning, one colour. XP is electric green and nothing else; main missions
# yellow, side blue, tertiary grey; money is the credits gold; colours seen together (ColorContexts) stay perceptually apart.
table,key,color
# Rarity colours (FB11-LOOT-01, FB11-COLOR-01), the one table of the game: loot labels, cards, armory, reveal and pickups.
# Magic deep blue (apart from side-mission blue); set a yellowish lime (apart from XP green and refuge mint); rare an orchid
# lilac (pinker than asteroids); unique deep amber gold (apart from coins and the main-mission yellow).
rarity,broken,#8a909c
rarity,normal,#f2f5ff
rarity,magic,#3f6bff
rarity,rare,#e58cff
rarity,set,#8ed62f
rarity,unique,#ffa800
# Gain and loss against what is equipped (stat deltas, have/need): green better, red worse, on every card.
delta,gain,#5dff9a
delta,loss,#ff5a6e
# The neon palette: art direction lives here, not scattered through views.
palette,background,#02030a
palette,grid,#1a2a6a
palette,gridMajor,#2c46b8
palette,player,#3ff6ff
palette,playerCore,#e8ffff
palette,thruster,#ff7a2f
palette,shot,#fff2a8
palette,shotCore,#ffffff
palette,asteroid,#9b7bff
palette,asteroidHot,#ffb35c
palette,spark,#ffe08a
palette,debris,#9b8bff
palette,hostile,#ff3d6e
palette,hostileCore,#ffe0ea
palette,magic,#5a8cff
palette,magicCore,#e0eaff
# Elite leaders (B3-C): violet, the colour of their third health layer; gold stays the unique's.
palette,elite,#b46cff
palette,eliteCore,#f0e4ff
# Unique weapons (F4-WEAP-02): gold names, aura and flash; the muted gold is their flavour text (a quote, not a stat).
palette,unique,@rarity.unique
palette,uniqueMuted,#b89a4e
palette,uniqueCore,#fff3c4
# Giant rocks (F4-WEAP-06): cold plated steel-blue, distinct from violet rocks and from rarity colours.
palette,giant,#8fe3ff
palette,giantPlate,#4aa0c8
palette,shield,#4aa8ff
palette,hull,#ff4060
# The pilot's own hull bar and heart on the HUD (AAA-HUD-03): a warm white, like Hollow Knight's masks, so it never reads as
# the threat red of enemy bars, also with colour blindness (it is far lighter); the chunk a hit takes off flashes that red.
palette,playerHull,#ff5a48
palette,telegraph,#ff2a4a
palette,bolt,#ff4f9a
palette,lance,#ff2040
palette,heavy,#ff8a3d
palette,alert,#ffd23f
# Diablo II-style name colours.
palette,rankNormal,#b4bcc8
palette,rankMagic,#6f8cff
palette,rankElite,#c58cff
palette,rankBoss,#ff5a4a
palette,civil,#f2f6ff
# Friendly civilians (FB1-CIV).
palette,friendly,#5dff9a
palette,civilCore,#ffffff
# Gold accent: criticals, prompts, notices, pins, unique frames. Not money (credits) and not XP (FB7-XPCOLOR-01).
palette,gold,#ffcc4a
# Money and nothing else: the gold of resources.csv, so the wallet, the HUD, the hold and every price read the same.
palette,credits,#ffd23f
# Item uses on cards and hold tags (FB11-ITEM-01): drone goods lime, cores pink, contract cargo mint.
palette,useDrone,#a6ff5c
palette,useCore,#ff5fd2
palette,contract,#7fffd0
# Experience only (diamond, number and bar, floating XP, level up): electric green, 30+ delta-E from every other colour
# (test/xp-color.test.ts). xpInk is the number inside the XP diamond.
palette,xp,#22ff22
palette,xpInk,#052605
# The secure hold and everything protected: a cool blue, apart from the cyan of the UI frames and the green of friends.
palette,safe,#6ab4ff
# Menu attention that is not a mission («something waits here» dots, level requirements, short of credits): orange.
palette,notice,#ff9a3c
palette,uiAccent,#3ff6ff
palette,uiText,#d8f6ff
# uiDim is for bars, frames and decoration; uiMuted is informative secondary text (contrast >= 4.5:1 on the darkest panel).
palette,uiDim,#5b7a99
palette,uiMuted,#8aa6c4
# Blacklight Print (RH-UI-01), the shapes of the menus. uiInk: the near-black of slabs and of text on a hot plate. uiSlab: a
# slab that must stand out from the ink. uiEdge: neutral outline and the hard offset shadow. uiPaint: pure decoration (the
# keylines, halftone and the shadow of the one loud plate): it never carries information and never comes near an enemy.
palette,uiInk,#020414
palette,uiSlab,#0e1f4c
palette,uiEdge,#3a5fe0
palette,uiPaint,#c23bff
# Codex (Bitácora) categories: tabs, tiles and cards. Enemies a softer red than bosses, weapons blue.
codex,enemy,#e27d86
codex,boss,@palette.rankBoss
codex,drone,@palette.friendly
codex,weapon,@rarity.magic
codex,weaponUnique,@palette.unique
# Place markers (FB7-COLORS-01): the map sockets, objective arrows, off-screen indicators and world labels all read these,
# so a port or a contract is the same colour wherever the pilot meets it.
marker,port,@palette.friendly
marker,portLocked,@palette.hostile
marker,main,#ffc94a
marker,side,#5aa8ff
marker,tertiary,#d2d9e4
marker,boss,@palette.hostile
marker,unknown,#b8c4d8
marker,resource,#b46cff
marker,field,#8a7ab0
marker,done,#7d8aa0
marker,wreck,#c8a070
marker,waypoint,@palette.uiAccent
marker,refuge,#7dffc0
marker,singular,#ffe08a
marker,star,#ff7a3a
marker,monolith,#9aa0a8
# A zone phenomenon (F5-12): neutral violet; its area on the map takes the colour of its biome.
marker,phenomenon,#c79bff
# Goals of story missions: the colours of main and side, so a mission is one colour on every screen.
marker,story,@marker.main
marker,storySide,@marker.side
# A civilian in danger (FB11-MIS-03): ally mint, with its own SOS mark and pulse.
marker,civil,@palette.friendly
# A jump gate between galaxies (GX-4): the cyan of the galaxy rim and the gate in flight (feel.json galaxyRim).
marker,gate,#8cf6ff
# A challenge beacon (FUN-B3): a fight the pilot asks for. Hot pink, apart from the red of what attacks on its own.
marker,challenge,#ff5fc8
# Refuges (FB11-WORLD-03): white until the pilot has been there, green after.
refuge,unreached,#ffffff
refuge,reached,@marker.refuge
# Zone difficulty relative to the pilot (F3-MAP-02); the tier colours of the map are feel.json starMap.zones.tierColors.
zone,safe,#3ff6ff
zone,easy,#5dff9a
zone,hard,#ffa040
zone,deadly,#ff4060
# Layers of a tough enemy's health bar, the last to empty first: red, amber, violet (magic and elite), then pale pink and
# dark crimson for semibosses and bosses. Hostile family only. The last two are PLACEHOLDERS pending ui-artist (D-R2).
hullLayers,0,@palette.hull
hullLayers,1,#ff9a3d
hullLayers,2,#b46cff
hullLayers,3,#ffa8c8
hullLayers,4,#8c1230
# Boss drawings (LOOK-P6): the colours of each boss and semiboss body, one table per drawing in render/views/bosses/
# (boss<Drawing>). Galaiko Studio edits them on its Bosses screen, beside the boss flying.
# architect.ts
bossArchitect,white,#fffbf0
bossArchitect,gold,#f2c14e
bossArchitect,goldSoft,#ffe9a8
bossArchitect,slate,#0b0d16
# archivist.ts
bossArchivist,paper,#e0a24a
bossArchivist,paperCore,#fff0c8
bossArchivist,echo,#e8d9a0
# ark-segment.ts
bossArkSegment,plate,#6fd6c3
bossArkSegment,plateCore,#e9fff8
bossArkSegment,seam,#2f8f86
bossArkSegment,gun,#ff4d6d
# ball-lightning.ts
bossBallLightning,volt,#c79bff
bossBallLightning,voltCore,#f6eeff
bossBallLightning,dark,#150a2a
# chimera-prism.ts
bossChimeraPrism,ice,#aef3ff
bossChimeraPrism,white,#e8fbff
# chimera.ts
bossChimera,cyan,#5ff0ff
bossChimera,magenta,#ff6ad5
bossChimera,amber,#ffd36a
bossChimera,violet,#b58cff
bossChimera,glass,#0a1a33
# coffer.ts
bossCoffer,gold,#ffc23a
bossCoffer,goldCore,#fff0b0
bossCoffer,wood,#6a1420
# collector-parts.ts
bossCollectorParts,brass,#d6b25e
bossCollectorParts,brassCore,#fff0b8
bossCollectorParts,glass,#9fe3ff
# collector.ts
bossCollector,ivory,#f2ecd8
bossCollector,brass,#d6b25e
bossCollector,brassCore,#fff0b8
bossCollector,plum,#160f20
bossCollector,glass,#9fe3ff
# corona.ts
bossCorona,sun,#ff8a2a
bossCorona,sunCore,#fff4d6
bossCorona,flare,#ffcf70
# crystal.ts
bossCrystal,frost,#9d86ff
bossCrystal,frostCore,#eee6ff
bossCrystal,song,#ff6fb8
# echo.ts
bossEcho,white,#f2fbff
bossEcho,slate,#070b16
# egg.ts
bossEgg,ash,#9a8a82
bossEgg,flame,#ff5a1a
bossEgg,flameCore,#ffe2b0
bossEgg,gold,#ffcf70
# faceless-warden.ts
bossFacelessWarden,ash,#d8d8ec
bossFacelessWarden,ashCore,#ffffff
bossFacelessWarden,grid,#7a7a96
bossFacelessWarden,mark,#ff7a9a
bossFacelessWarden,plate,#14141e
# ferro-parts.ts
bossFerroParts,steel,#5f9bff
bossFerroParts,steelCore,#d6e8ff
bossFerroParts,navy,#08111f
bossFerroParts,red,#ff4a4a
bossFerroParts,belt,#8fb4ee
# ferro.ts
bossFerro,steel,#5f9bff
bossFerro,steelCore,#d6e8ff
bossFerro,navy,#08111f
bossFerro,plate,#2b4a7a
bossFerro,amber,#ffc86a
bossFerro,red,#ff4a4a
# galaiko.ts
bossGalaiko,violet,#b9a2ff
bossGalaiko,gold,#f3dfa0
bossGalaiko,white,#fffaf0
bossGalaiko,slate,#080a16
# glacia.ts
bossGlacia,frost,#9d86ff
bossGlacia,frostCore,#eee6ff
bossGlacia,song,#ff6fb8
# glass-shark.ts
bossGlassShark,glass,#a8fff0
bossGlassShark,glassCore,#f2fffc
bossGlassShark,deep,#1fa6d8
bossGlassShark,plate,#06202a
# gravida-lens.ts
bossGravidaLens,void,#020106
bossGravidaLens,violet,#b58cff
bossGravidaLens,blue,#8cc8ff
bossGravidaLens,hot,#fff1d6
# gravida.ts
bossGravida,void,#020106
bossGravida,violet,#b58cff
bossGravida,blue,#8cc8ff
bossGravida,amber,#ffb36a
bossGravida,hot,#fff1d6
# harrier.ts
bossHarrier,ice,#d6ecff
bossHarrier,iceCore,#ffffff
bossHarrier,plate,#0c1830
bossHarrier,rose,#ff5a7a
bossHarrier,note,#ffc2a0
# herald.ts
bossHerald,orchid,#e45cff
bossHerald,orchidCore,#f8d0ff
bossHerald,pearl,#eef2ff
bossHerald,plate,#180c26
# hive.ts
bossHive,bronze,#9a6a2a
bossHive,bronzeCore,#ffe2a8
bossHive,amber,#ffa21f
# The honeycomb is a texture on the rock, not its outline: drawn in muted tones, so the silhouette and the open mouth read first.
bossHive,cellLine,#4e3718
bossHive,cellCore,#8a7450
bossHive,hollowLine,#8a5a14
# iris-twins.ts
bossIrisTwins,indigo,#7a8cff
bossIrisTwins,indigoCore,#dde2ff
bossIrisTwins,plate,#0e1030
bossIrisTwins,iris,#ffb23a
bossIrisTwins,irisCore,#fff0c8
bossIrisTwins,pupil,#120408
# kesh.ts
bossKesh,gold,#ffc23a
bossKesh,goldCore,#fff0b0
bossKesh,crimson,#d1243a
bossKesh,crimsonCore,#ff8a96
bossKesh,lacquer,#2a0a10
bossKesh,bubble,#6fb4ff
# leviathan.ts
bossLeviathan,plate,#6fd6c3
bossLeviathan,plateCore,#e9fff8
bossLeviathan,seam,#2f8f86
bossLeviathan,eye,#ff4d6d
# moon-parts.ts
bossMoonParts,gold,#f2d58a
bossMoonParts,goldCore,#fff6dc
bossMoonParts,slate,#070b16
bossMoonParts,blue,#7fd6ff
bossMoonParts,hot,#ff6a3a
# moon.ts
bossMoon,gold,#f2d58a
bossMoon,goldCore,#fff6dc
bossMoon,slate,#070b16
bossMoon,blue,#7fd6ff
bossMoon,hot,#fffbe8
# mott.ts
bossMott,rust,#ff7a2a
bossMott,rustCore,#ffc58a
bossMott,hazard,#ffd23a
bossMott,plate,#2a1408
bossMott,cap,#d8423a
bossMott,capRib,#7a1a18
bossMott,bobble,#fff1d6
# mouth.ts
bossMouth,bronze,#9a6a2a
bossMouth,bronzeCore,#ffe2a8
bossMouth,amber,#ffa21f
# The colour of a shut mouth: cold and dull, so only the open one is warm.
bossMouth,slate,#4a5460
bossMouth,slateCore,#8a94a0
# nemesia-parts.ts
bossNemesiaParts,rust,#3a2418
bossNemesiaParts,rustLight,#5a3822
bossNemesiaParts,amber,#ffa24a
bossNemesiaParts,amberCore,#fff1d6
bossNemesiaParts,violet,#b06bff
bossNemesiaParts,poleRed,#ff4a4a
bossNemesiaParts,stripe,#ffd24a
# nemesia.ts
bossNemesia,rust,#3a2418
bossNemesia,rustLight,#5a3822
bossNemesia,amber,#ffa24a
bossNemesia,amberCore,#fff1d6
bossNemesia,void,#07040c
bossNemesia,violet,#b06bff
bossNemesia,heartLate,#ffb36a
# nox-titan.ts
bossNoxTitan,rust,#b5652a
bossNoxTitan,oxide,#7fe05a
bossNoxTitan,oxideCore,#d8ffc0
bossNoxTitan,plate,#141a10
bossNoxTitan,gold,#ffcc4a
# nox.ts
bossNox,gold,#ffcc4a
bossNox,goldCore,#fff1c0
bossNox,stung,#ff6a3a
bossNox,plate,#2a1e06
# pira.ts
bossPira,flame,#ff5a1a
bossPira,flameCore,#ffe2b0
bossPira,ash,#9a8a82
bossPira,whiteHot,#ffd9a0
# raider-ripper.ts
bossRaiderRipper,acid,#b8ff2a
bossRaiderRipper,acidCore,#f2ffc0
bossRaiderRipper,plate,#10180a
# shelf.ts
bossShelf,paper,#e0a24a
bossShelf,paperCore,#fff0c8
# sleepless-eye.ts
bossSleeplessEye,sclera,#ffe9e4
bossSleeplessEye,red,#ff5a4a
bossSleeplessEye,redDeep,#c01c14
bossSleeplessEye,pupil,#1a0508
bossSleeplessEye,lid,#1d1230
bossSleeplessEye,violet,#b89cff
# swarm-arcs.ts
bossSwarmArcs,violet,@bossVolta.violet
bossSwarmArcs,cyan,#bff9ff
# talasa-tentacle.ts
bossTalasaTentacle,teal,#3fe0c8
bossTalasaTentacle,tealCore,#bafff0
bossTalasaTentacle,deep,#06242a
# talasa.ts
bossTalasa,teal,#3fe0c8
bossTalasa,tealCore,#bafff0
bossTalasa,deep,#06242a
bossTalasa,frill,#c58bff
bossTalasa,heartLate,#ff6fb8
# talon-sisters.ts
bossTalonSisters,ruda,#ff6a8a
bossTalonSisters,rudaCore,#ffd0d8
bossTalonSisters,pia,#8ad8ff
bossTalonSisters,piaCore,#e6f7ff
bossTalonSisters,plate,#1a0c18
# tessellate.ts
bossTessellate,pink,#ff4fd8
bossTessellate,pinkCore,#ffd0f2
bossTessellate,cyan,#3fe0ff
bossTessellate,gold,#ffe14a
# the-toll.ts
bossTheToll,emerald,#2bd84a
bossTheToll,emeraldCore,#c8ffd2
bossTheToll,coin,#ffd23a
bossTheToll,coinCore,#fff4c0
bossTheToll,plate,#06180c
# volta-unit.ts
bossVoltaUnit,violet,@bossVolta.violet
bossVoltaUnit,violetDark,@bossVolta.violetDark
bossVoltaUnit,cyan,@bossVolta.cyan
# volta.ts
bossVolta,violet,#9b6bff
bossVolta,violetDark,#1c0e3a
bossVolta,cyan,#5ff3ff
# widowed-hammer.ts
bossWidowedHammer,steel,#b8c4d8
bossWidowedHammer,steelCore,#f0f5ff
bossWidowedHammer,ember,#ffb020
bossWidowedHammer,emberCore,#fff0c0
bossWidowedHammer,plate,#10141f
# will-o-wisp.ts
bossWillOWisp,flame,#ff6a2a
bossWillOWisp,flameCore,#ffe2c8
bossWillOWisp,heart,#fff3b0
bossWillOWisp,coal,#2a0d04

# Drawings and screens (LOOK-P3): colours that were written by hand in views, screens and effects, one table per file
# (view…, render…, fx…, ui…, screen…; boss drawings add to their boss<Drawing> table). White and black stay in code.
# render/background.ts
renderBackground,lightSky,#9fd8ff
renderBackground,lightOrange,#ffd2a8
# render/nebula.ts
renderNebula,deepIndigo,#2a1a6e
renderNebula,deepSky,#0e5a7a
renderNebula,darkGrey,#02030a
# render/region-backdrop.ts
renderRegionBackdrop,dustTint,#3a4a8a
renderRegionBackdrop,silhouetteTint,#2a3a5a
# render/resource-icon.ts
renderResourceIcon,dark,#02030a
# render/views/boss-broadside-warning.ts
viewBossBroadsideWarning,safe,#7fffd0
# render/views/boss-curve-warning.ts
viewBossCurveWarning,safe,#8affc1
# render/views/boss-formation-warning.ts
viewBossFormationWarning,safe,#7fffd0
# render/views/boss-lens-view.ts
viewBossLens,field,#b58cff
# render/views/boss-mend-warning.ts
viewBossMendWarning,debris,#ffb36a
# render/views/boss-notice-view.ts
viewBossNotice,white,#fffbf0
viewBossNotice,gold,#f2c14e
viewBossNotice,hot,#ff5a3c
viewBossNotice,paleOrange,#ffe0c0
viewBossNotice,text,#fffbf0
viewBossNotice,textStroke,#1a1204
# render/views/boss-prism-warning.ts
viewBossPrismWarning,shuffle,#aef3ff
viewBossPrismWarning,cyan,#5ff0ff
viewBossPrismWarning,lightMagenta,#ff6ad5
viewBossPrismWarning,lightAmber,#ffd36a
# render/views/boss-telegraphs.ts
viewBossTelegraphs,warm,#ff9a3c
viewBossTelegraphs,summon,#a9bfd8
viewBossTelegraphs,echo,#e8d9a0
viewBossTelegraphs,paleSky,#cdeeff
viewBossTelegraphs,lightOrange,#ffd7b0
# render/views/boss-wall-warning.ts
viewBossWallWarning,safe,#7fffd0
viewBossWallWarning,borderPink,#ff4fd8
viewBossWallWarning,borderCyan,#3fe0ff
# render/views/bosses/ark-segment.ts
bossArkSegment,darkGrey,#08181a
# render/views/bosses/chimera.ts
bossChimera,lightBlue,#7aa8ff
bossChimera,lightGreen,#9dffb0
bossChimera,paleIndigo,#e8dcff
bossChimera,paleCyan,#e8fbff
bossChimera,darkGrey,#03020a
# render/views/bosses/collector.ts
bossCollector,amber,#ffd23c
bossCollector,paleAmber,#fff3b8
bossCollector,magenta,#ff5ad2
bossCollector,paleMagenta,#ffd0f0
bossCollector,lightIndigo,#9b86ff
bossCollector,paleIndigo,#e0d8ff
# render/views/bosses/corona.ts
bossCorona,darkGrey,#050302
bossCorona,lightSky,#6fb4ff
# render/views/bosses/echo.ts
bossEcho,lightCyan,#7fe3ff
bossEcho,lightViolet,#c9a8ff
bossEcho,lightMint,#a8ffd0
# render/views/bosses/egg.ts
bossEgg,darkGrey,#1c1512
bossEgg,red,#ff4a2a
# render/views/bosses/ferro.ts
bossFerro,paleRed,#ffd0d0
bossFerro,orange,#ff9a3a
# render/views/bosses/harrier.ts
bossHarrier,darkGrey,#050b18
# render/views/bosses/hive.ts
bossHive,darkGrey,#0c0905
# render/views/bosses/leviathan.ts
bossLeviathan,darkGrey,#08181a
# render/views/bosses/moon-parts.ts
bossMoonParts,paleOrange,#ffe0c0
# render/views/bosses/mott.ts
bossMott,darkOrange,#3a2412
bossGatecrasher,door,#ff4a5c
bossGatecrasher,doorCore,#ffd8d0
bossGatecrasher,hazard,#ffd23a
bossGatecrasher,plate,#1c0a12
# render/views/bosses/mouth.ts
bossMouth,darkGrey,#0b0d10
bossMouth,darkGrey2,#14171b
# render/views/bosses/nemesia-parts.ts
bossNemesiaParts,darkGrey,#0b0710
bossNemesiaParts,paleGrey,#e8e8f0
# render/views/bosses/nox-titan.ts
bossNoxTitan,lightOrange,#ffb27a
bossNoxTitan,darkGrey,#0b0f08
bossNoxTitan,darkAmber,#2a1e06
bossNoxTitan,paleAmber,#fff1c0
# render/views/bosses/pira.ts
bossPira,darkGrey,#120a08
bossPira,darkGrey2,#1a0e0a
# render/views/bosses/talon-sisters.ts
bossTalonSisters,paleViolet,#d9b8ff
# render/views/bosses/volta-unit.ts
bossVoltaUnit,lightOrange,#ffd9a0
# render/views/bosses/volta.ts
bossVolta,paleIndigo,#d9c4ff
# render/views/hulk-view.ts
viewHulk,darkGrey,#07080c
viewHulk,grey,#8a909c
# render/views/jam-look.ts
viewJamLook,grey,#9098a4
# render/views/leviathan-horizon.ts
viewLeviathanHorizon,dark,#04100f
viewLeviathanHorizon,rim,#6fd6c3
viewLeviathanHorizon,seam,#2f8f86
viewLeviathanHorizon,eye,#ff4d6d
# render/views/meteor-lines.ts
viewMeteorLines,orange,#ff8a3d
# render/views/phenomenon-view.ts
viewPhenomenon,darkGrey,#05040a
# render/views/poi-view.ts
viewPoi,hulk,#b8c4e6
# render/views/port-view.ts
viewPort,paleCyan,#e8ffff
viewPort,paleAmber,#fff4d0
# render/views/rock-shapes.ts
viewRockShapes,paleIndigo,#e6dcff
viewRockShapes,darkGrey,#0b0c12
# render/views/landmark-shapes.ts
viewLandmarks,darkGrey,#090a10
viewLandmarks,hull,#1a1d26
# render/views/shot-textures-b10.ts
viewShotTexturesB10,cyan,#3fe0c8
viewShotTexturesB10,lightCyan,#7cf5e2
viewShotTexturesB10,paleMint,#bafff0
viewShotTexturesB10,lightViolet,#c58bff
viewShotTexturesB10,lightViolet2,#d6a8ff
viewShotTexturesB10,paleViolet,#f0dcff
# render/views/shot-textures-b11.ts
viewShotTexturesB11,cyan,#5ff0ff
viewShotTexturesB11,lightMagenta,#ff6ad5
# render/views/shot-textures-b12.ts
viewShotTexturesB12,orange,#ff8a3a
viewShotTexturesB12,darkOrange,#3a2418
viewShotTexturesB12,orange2,#ffa24a
viewShotTexturesB12,orange3,#c9783a
viewShotTexturesB12,paleOrange,#fff1d6
viewShotTexturesB12,orange4,#c9a27a
viewShotTexturesB12,darkOrange2,#3a2e24
viewShotTexturesB12,orange5,#e0a86a
# render/views/shot-textures-b13.ts
viewShotTexturesB13,lightIndigo,#b58cff
viewShotTexturesB13,paleIndigo,#d9c4ff
viewShotTexturesB13,lightSky,#8cc8ff
viewShotTexturesB13,darkGrey,#020106
# render/views/shot-textures-b14.ts
viewShotTexturesB14,red,#ff6a3a
viewShotTexturesB14,paleAmber,#fff0c8
viewShotTexturesB14,red2,#ff3d3d
viewShotTexturesB14,lightAmber,#ffe9a8
# render/views/shot-textures-b15.ts
viewShotTexturesB15,white,#fffbf0
viewShotTexturesB15,gold,#f2c14e
# render/views/shot-textures-b16.ts
viewShotTexturesB16,cyan,#9fe8ff
viewShotTexturesB16,violet,#c9a8ff
viewShotTexturesB16,ghost,#e8f6ff
viewShotTexturesB16,gold,#f3dfa0
# render/views/shot-textures-b9.ts
viewShotTexturesB9,amber,#ffc23a
viewShotTexturesB9,amber2,#ffd23c
viewShotTexturesB9,deepOrange,#8a4a10
viewShotTexturesB9,paleAmber,#fff6d0
viewShotTexturesB9,pink,#ff3a7a
viewShotTexturesB9,magenta,#ff5ad2
viewShotTexturesB9,lightIndigo,#9b86ff
viewShotTexturesB9,paleIndigo,#e0d8ff
viewShotTexturesB9,indigo,#6a54e0
viewShotTexturesB9,magenta2,#ff4fd8
viewShotTexturesB9,lightMagenta,#ff6ad5
viewShotTexturesB9,paleMagenta,#ffd0f2
viewShotTexturesB9,orange,#ff7a2a
viewShotTexturesB9,lightOrange,#ffd9a0
# render/views/shot-textures-semiboss.ts
viewShotTexturesSemiboss,hot,#ff7a2a
viewShotTexturesSemiboss,hotCore,#ffe0b0
viewShotTexturesSemiboss,glass,#d6ecff
viewShotTexturesSemiboss,talonRose,#ff5a7a
viewShotTexturesSemiboss,eyeRed,#ff5a4a
viewShotTexturesSemiboss,eyeHot,#ffd0c8
viewShotTexturesSemiboss,dream,#b89cff
viewShotTexturesSemiboss,deepOrange,#7a2a08
viewShotTexturesSemiboss,deepRed,#7a1a14
viewShotTexturesSemiboss,deepIndigo,#4a3a8a
viewShotTexturesSemiboss,paleGrey,#f2ecff
# render/views/volatile-warning.ts
viewVolatileWarning,warm,#ff9a3c
# render/views/world-view.ts
viewWorld,lightIndigo,#9d86ff
viewWorld,lightIndigo2,#b9a6ff
viewWorld,orange,#e0a24a
viewWorld,orange2,#f0c070
viewWorld,darkOrange,#5a3a10
viewWorld,lightAmber,#e8d9a0
viewWorld,red,#ff4d6d
viewWorld,lightRed,#ff6b86
viewWorld,darkCyan,#1a3b38
viewWorld,mint,#6fd6c3
viewWorld,lime,#b8e04a
viewWorld,paleLime,#f4ffd0
viewWorld,orange3,#ff7a1a
viewWorld,orange4,#ff9a3c
viewWorld,paleAmber,#fff2d0
viewWorld,red2,#ff4a1a
viewWorld,darkRed,#2a1410
viewWorld,orange5,#ff6a2a
viewWorld,lightAmber2,#ffe0a0
viewWorld,darkRed2,#3a1208
viewWorld,orange6,#ff7a2a
viewWorld,orange7,#ffb060
viewWorld,lightOrange,#ffd9a0
viewWorld,amber,#ffc23a
viewWorld,amber2,#ffd25a
viewWorld,red3,#d1243a
viewWorld,deepOrange,#7a4a08
viewWorld,deepOrange2,#8a5a10
viewWorld,red4,#ff5a6e
viewWorld,indigo,#8a5cff
viewWorld,lightIndigo3,#b48cff
viewWorld,paleCyan,#e8fbff
viewWorld,red5,#ff3a3a
viewWorld,lightBlue,#c4d2e6
viewWorld,blue,#6f86a8
viewWorld,red6,#ff4040
viewWorld,cyan,#3fe0ff
viewWorld,paleSky,#e6f2ff
viewWorld,cyan2,#2fb8d8
# ui/ability-hud.ts
uiAbilityHud,darkGrey,#02060c
# ui/codex/codex-card.ts
uiCodexCard,dimText,#a9bdd6
# ui/codex/codex-icons.ts
uiCodexIcons,shadow,#0a1020
uiCodexIcons,shadowRim,#33465f
# ui/codex/story-card.ts
uiCodexStoryCard,bodyText,#a9bdd6
# ui/codex/story-specs.ts
uiCodexStorySpecs,rough,#ffb347
# ui/journal/journal-list.ts
uiJournalList,lightSky,#a9bdd6
# ui/journal/story-list.ts
uiJournalStoryList,body,#a9bdd6
# ui/map/map-background.ts
uiMapBackground,darkGrey,#03050e
uiMapBackground,lightBlue,#8aa4ff
# ui/map/map-card.ts
uiMapCard,lightSky,#a9bdd6
# ui/map/map-explored.ts
uiMapExplored,cyan,#3ff6ff
uiMapExplored,lightSky,#8fe0ff
uiMapExplored,lightBlue,#6f95ff
uiMapExplored,paleSky,#cfe6ff
# ui/map/map-frame.ts
uiMapFrame,lightBlue,#8fb4e8
# ui/map/map-hazard-markers.ts
uiMapHazardMarkers,lightViolet,#c79bff
# ui/map/map-icons.ts
uiMapIcons,notchColor,#f2f6ff
# ui/map/map-jump-net.ts
uiMapJumpNet,color,#8cf6ff
# ui/map/map-legend.ts
uiMapLegend,paleBlue,#dfe9f7
uiMapLegend,lightSky,#a9bdd6
uiMapLegend,darkGrey,#02030a
# ui/map/map-panel.ts
uiMapPanel,lightSky,#a9bdd6
# ui/map/zone-labels.ts
uiMapZoneLabels,darkGrey,#050810
# ui/menu/glyphs.ts
uiMenuGlyphs,green,#5dff9a
uiMenuGlyphs,red,#ff5a6e
uiMenuGlyphs,sky,#5aa8ff
uiMenuGlyphs,amber,#ffd23f
uiMenuGlyphs,lightBlue,#6fa8ff
uiMenuGlyphs,lightPink,#ff8ad8
# ui/ship/hull-card.ts
uiShipHullCard,lightSky,#a9bdd6
# ui/ship/ship-hull.ts
uiShipHull,blue,#1f6bff
uiShipHull,darkSky,#0a2a3c
# ui/ship/ship-panel.ts
uiShipPanel,lightSky,#a9bdd6
# ui/ship/ship-summary.ts
uiShipSummary,label,#a9bdd6
uiShipSummary,green,#5dff9a
uiShipSummary,red,#ff5a6e
# ui/slot-card.ts
uiSlotCard,lightSky,#a9bdd6
# ui/tooltip.ts
uiTooltip,lightSky,#a9bdd6
# ui/tracker/tracker-style.ts
uiTrackerStyle,orange,#ff8a3d
uiTrackerStyle,red,#ff3b4e
# ui/tree/tree-backdrop.ts
uiTreeBackdrop,darkGrey,#03050e
# ui/tree/tree-draw.ts
uiTreeDraw,sky,#8aa4c0
# ui/tree/tree-hud.ts
uiTreeHud,red,#ff5a6e
uiTreeHud,lightSky,#a9bdd6
uiTreeHud,cyan,#3ff6ff
# ui/tree/tree-labels.ts
uiTreeLabels,darkGrey,#02030a
# ui/tree/tree-nodes.ts
uiTreeNodes,red,#ff5a6e
# ui/tree/tree-panel.ts
uiTreePanel,good,#5dff9a
uiTreePanel,bad,#ff5a6e
uiTreePanel,lightSky,#a9bdd6
# ui/tree/tree-sections.ts
uiTreeSections,cyan,#3ff6ff
uiTreeSections,orange,#ff8a3d
uiTreeSections,green,#5dff9a
uiTreeSections,lightViolet,#b07bff
uiTreeSections,sky,#6a7f99
# ui/tree/tree-summary.ts
uiTreeSummary,lightSky,#a9bdd6
uiTreeSummary,green,#5dff9a
# presentation/feedback-architect.ts
fxArchitect,gold,#f2c14e
fxArchitect,white,#fffbf0
# presentation/feedback-chimera.ts
fxChimera,glass,#e8fbff
fxChimera,cyan,#5ff0ff
fxChimera,lightMagenta,#ff6ad5
fxChimera,lightAmber,#ffd36a
# presentation/feedback-echoes.ts
fxEchoes,cyan,#9fe8ff
fxEchoes,violet,#c9a8ff
# presentation/feedback-galaiko.ts
fxGalaiko,light,#e9d8ff
# presentation/feedback-gravida.ts
fxGravida,violet,#b58cff
fxGravida,blue,#8cc8ff
# presentation/feedback-moon.ts
fxMoon,gold,#f2d58a
fxMoon,fleet,#7fd6ff
# presentation/feedback-nemesia.ts
fxNemesia,scrap,#ffb36a
fxNemesia,hot,#fff1d6
fxNemesia,push,#9fdcff
# presentation/feedback-threat.ts
fxThreat,lightCyan,#7cf5e2
# presentation/hazard-scene.ts
fxHazardScene,lightViolet,#c79bff
fxHazardScene,lightBlue,#b8c4d8
fxHazardScene,grey,#9aa0a8
# presentation/phenomenon-scene.ts
fxPhenomenonScene,lightViolet,#c79bff
fxPhenomenonScene,paleGrey,#d2d9e4
# presentation/rival-scene.ts
fxRivalScene,nox,#ffcc4a
# presentation/stress-load.ts
fxStressLoad,lightCyan,#7affff
# states/reveal-state.ts
screenReveal,paleGrey,#f4f0ff
# ui/map/map-textures.ts
uiMapTextures,hatch,#9db4ff
# ui/map/temperament-glyph.ts (FB11-PACE-01): the pace glyph of a zone and its name on the map. Almost neutral on purpose: the level
# band next to it already runs green to red by difficulty, so a second warm ramp would confuse «warfront» with «deadly».
temperament,sanctuary,#d8ecff
temperament,calm,#b8d4ee
temperament,normal,@palette.rankNormal
temperament,tense,#d8c0a8
temperament,warfront,#e0a898
# render/far-flare.ts (FB11-PACE-03): the flash of a sun that is not in the world, in the colour of the biome under the pilot.
# Warm toward orange and white, never threat red. A biome without a row uses haven.
farSun,haven,#fff2d0
farSun,rust,#ffc890
farSun,ember,#ff9a5a
farSun,frost,#a8dcff
farSun,storm,#c8b0ff
farSun,plasma,#ff90e0
farSun,void,#d8d0ff
farSun,gold,#ffe080
farSun,iron,#d8e4f0
farSun,reef,#90f0f0
farSun,prism,#f0c8ff
farSun,graveyard,#b0e0c8
farSun,maw,#ffa060
farSun,sanctum,#fff0b0
farSun,veil,#f0f0ff
# render/belt-shade-colors.ts (ambient-point4 §3.2): the belt's shadow reads as sunlight cut off, so it is the background colour
# over the glow; its edges and the meter's «SHADE» are a cool grey-blue (radial and cold against the round, sun-coloured heat ring).
beltShade,shade,@palette.background
beltShade,edge,#8aa0b8
beltShade,label,#b8d4ee
# render/views/comet-shard-view.ts (space-hazards §9.2): ice fragments of a comet's tail, pale cyan, apart from the XP green, the
# crystal asteroids' blue and the cold of the ice sun.
cometShard,edge,#a8e4ff
cometShard,core,#eaf8ff
cometShard,fill,#6cc4ee
cometShard,spark,#cfefff

# Film-production slate, intentionally distinct from the game's narrative palette.
cutsceneSlate,board,#161b21
cutsceneSlate,border,#565b60
cutsceneSlate,stripe,#e7e8df
cutsceneSlate,hinge,#858d95
cutsceneSlate,ink,#f5f4ef
cutsceneSlate,muted,#b9c1c6
cutsceneSlate,amber,#ffcb6f
# The opening film (RH-INTRO-03).
filmInk,cyan,#19e6ff
filmInk,pink,#ff2694
filmInk,lime,#c0ff38
filmInk,violet,#8a55ff
filmInk,fire,#ff6a1a
filmInk,spark,#ffe9b0
filmInk,ice,#a6d8ff
filmInk,hostile,#ff2438
filmInk,mist,#7a6cff
filmLight,cold,#cfe4ff
filmLight,warm,#fff0e0
filmLight,shade,#806bf2
filmLight,shadeCold,#4a55c8
filmLight,shadeRed,#a03478
filmLight,shadeDead,#5a5a78
filmLight,rimCold,#1a8cf2
filmLight,rimCyan,#40e6ff
filmLight,rimRed,#ff3a4a
filmLight,rimPink,#ff50c0
filmLight,dead,#7c7c8c
filmSky,night,#030209
filmSky,blue,#050a22
filmSky,ice,#04122a
filmSky,red,#1a0414
filmSky,forge,#2a0c04
filmSky,glacier,#04203a
filmSky,deepSea,#0a0834
filmSky,plum,#1a0628
filmSky,cloudCold,#b3b0ff
filmSky,cloudWarm,#ffc4d8
filmSky,cloudIce,#a8f0ff
filmSky,cloudRed,#ff7a9a
filmPlanet,tint,#d6e4ff
filmPlanet,base,#050a22
filmPlanet,air,#4cc4ff
filmPlanet,city,#ffd27a
`,t={quality:{full:{lights:8,dust:900,motion:!0,sky:!0,fog:!0,far:!0,front:!0},reduced:{lights:4,dust:420,motion:!0,sky:!0,fog:!1,far:!0,front:!1},off:{lights:2,dust:0,motion:!1,sky:!1,fog:!1,far:!1,front:!1}},inks:[`#7fd4ff`,`#b9a2ff`,`#6f7ad8`],zone:{flow:[5,3],turbulence:14,far:.55,front:.5,gust:[.2,9],sway:1,beat:1,life:.8,ribbon:1,moon:null},zones:{haven:{flow:[6,3],turbulence:14,far:.5,front:.4},rust:{flow:[10,-2],turbulence:9,far:.7,front:.6,sway:.8,beat:.7},ember:{flow:[3,-28],turbulence:26,gust:[.45,5],beat:1.8},frost:{flow:[-5,17],turbulence:8,far:.75,gust:[.15,12],sway:.6,beat:.4},storm:{flow:[64,15],turbulence:32,gust:[.8,6],sway:1.5,beat:1.3},plasma:{flow:[2,-4],turbulence:58,gust:[.5,4],sway:1.3,beat:2},void:{flow:[1,0],turbulence:3,far:.15,front:.15,gust:[0,9],sway:.5,beat:.3},gold:{flow:[8,5],turbulence:12,far:.8,beat:.8},iron:{flow:[13,0],turbulence:5,far:.8,front:.65,gust:[0,9],sway:.7,beat:.6},reef:{flow:[5,-6],turbulence:40,far:.6,gust:[.6,8],sway:1.3,beat:1.4},prism:{flow:[-7,4],turbulence:20,far:.65,sway:1.2,beat:1.2},graveyard:{flow:[3,1],turbulence:5,far:.6,front:.65,gust:[0,9],sway:.5,beat:.5},maw:{flow:[-32,-11],turbulence:44,far:.7,gust:[.7,4],sway:1.6,beat:2},sanctum:{flow:[0,-8],turbulence:9,far:.3,front:.25,gust:[0,9],sway:.6,beat:.6},veil:{flow:[11,2],turbulence:28,far:.4,front:.7,gust:[.5,11],beat:.8}},lamp:{radius:430,strength:.5,color:`#9fc4ff`,ahead:.12,speedBoost:.25,dashBoost:.6,ease:.25},shots:{radius:150,strength:.4},blasts:{radius:1,strength:1.2},rocks:{lit:!1,ambient:.6,rest:.7,rim:.3,body:.6,glow:.5,vivid:1,marks:0,zoneInk:0,inside:0,chargeUp:.2,chargeDown:1.5,sway:.06,swaySpeed:[.1,.35],beat:.1,beatSpeed:1,push:6,spring:22,damping:3.4},grid:{calm:1,fight:1},sky:{ribbons:.72,planet:.8,fight:1,ribbonFight:1,vivid:1,flow:0,haze:.3,inside:.5,inks:[`#3fe9ff`,`#ff45dc`,`#4020ff`,`#ff8a2a`]},sun:{surface:!1,halo:1},fog:{thickness:0,light:.12,color:.3,pace:[.3,.55]},far:{cell:420,planes:[{pace:.16,haze:.72,size:[7,22],veins:.12,rim:.5},{pace:.36,haze:.5,size:[12,46],veins:.2,rim:.8}]},front:{pace:1.7,cell:330,size:[40,120],alpha:0,rim:.4,clear:.55,max:5},station:{center:[.5,.5],hub:0,rings:[],lamps:[]},traffic:{ships:6,reach:900,seconds:26,alpha:.6},farLife:{alpha:.5,battleEvery:16},dust:{size:[1.1,2.8],depth:[.7,1.35],rest:.12,lit:.5,streak:.007,wake:26,blast:70}},n={allies:[{id:`base`,role:`base_fleet`,radio:[{speaker:`dagny`,line:`st.alba.radio.010`},{speaker:`dagny`,line:`st.alba.radio.020`,ctx:`Ningún aliado muere (David, 2026-12-07).`}]},{id:`miners`,when:{missionDone:`coal_1`},role:`pierce_plates`,radio:[{speaker:`brea`,line:`st.alba.radio.030`,tags:[`payoff`]}]},{id:`ondra`,when:{all:[{missionDone:`coal_1`},{choice:`ondra`,is:`release`}]},role:`pierce_plates`,radio:[{speaker:`ondra`,line:`st.alba.radio.040`}]},{id:`choir`,when:{missionDone:`coal_2`},role:`detune_shields`,radio:[{speaker:`choir`,line:`st.alba.radio.050`},{speaker:`solfa`,line:`st.alba.radio.060`}]},{id:`forgers`,when:{flag:`ally:forgers`},role:`repair`,radio:[{speaker:`forger`,line:`st.alba.radio.070`}]},{id:`remendada`,when:{flag:`ally:remendada`},role:`hold_breach`,radio:[{speaker:`captain`,line:`st.alba.radio.080`,tags:[`wink:firefly`]},{speaker:`captain`,line:`st.alba.radio.090`,tags:[`payoff`]}]},{id:`chispazo`,when:{flag:`ally:chispazo`},role:`lightning_rod`,radio:[{speaker:`chispazo`,line:`st.alba.radio.100`,tags:[`payoff`]}]},{id:`battleship`,when:{flag:`ally:battleship`},role:`heavy_fire`,radio:[{speaker:`fleet`,line:`st.alba.radio.110`}]},{id:`fishers`,when:{flag:`ally:fishers`},role:`nets`,radio:[{speaker:`fisher`,line:`st.alba.radio.120`}]},{id:`toaster`,when:{missionDone:`coal_0`},role:`open_breach`,radio:[{speaker:`dagny`,line:`st.alba.radio.130`,tags:[`payoff`]},{speaker:`tuerca`,line:`st.alba.radio.140`}]},{id:`korva`,when:{flag:`ally:korva`},role:`hidden_weakpoint`,radio:[{speaker:`korva`,line:`st.alba.radio.150`}]},{id:`nox`,when:{flag:`ally:nox`},role:`compete`,radio:[{speaker:`nox`,line:`st.alba.radio.160`}]},{id:`ledo`,when:{flag:`ally:ledo`},role:`mark_weakpoint`,radio:[{speaker:`ledo`,line:`st.alba.radio.170`}]}]},r={id:`coalition`,title:`st.codex.coalition.010`,phases:[{id:`coal_0`,title:`st.coal.p0.010`,summary:`st.coal.p0.020`,where:`home`,requires:{flag:`met_dagny`}},{id:`coal_1`,title:`st.coal.p1.010`,summary:`st.coal.p1.020`,where:`mine`,requires:{liberated:`mine`}},{id:`coal_2`,title:`st.coal.p2.010`,summary:`st.coal.p2.020`,where:`crystal`,requires:{liberated:`crystal`}},{id:`coal_3`,title:`st.coal.p3.010`,summary:`st.coal.p3.020`,where:`ember`,requires:{liberated:`ember`}},{id:`coal_4`,title:`st.coal.p4.010`,summary:`st.coal.p4.020`,where:`crossing`,requires:{liberated:`crossing`}},{id:`coal_5`,title:`st.coal.p5.010`,summary:`st.coal.p5.020`,where:`tempest`,requires:{liberated:`tempest`}},{id:`coal_6`,title:`st.coal.p6.010`,summary:`st.coal.p6.020`,where:`yards`,requires:{all:[{liberated:`yards`},{any:[{choice:`ferro_fleet`,is:`coalition`},{missionDone:`side_dreadnought`}]}]}},{id:`coal_7`,title:`st.coal.p7.010`,summary:`st.coal.p7.020`,where:`reef`,requires:{liberated:`reef`}}],beats:[{id:`coal_p0_start`,on:{event:`missionAccepted`,mission:`coal_0`},do:[{queueTransmission:`coal_p0_start`}]},{id:`coal_p0_done`,on:{event:`missionDone`,mission:`coal_0`},do:[{codexUnlock:`coalition`},{queueDialog:`coal_p0_close`}]},{id:`coal_p1_start`,on:{event:`missionAccepted`,mission:`coal_1`},do:[{queueTransmission:`coal_p1_start`}]},{id:`coal_p1_done`,on:{event:`missionDone`,mission:`coal_1`},do:[{codexUnlock:`cooperative`},{sendMail:`union`},{sendMail:`ondra`},{queueDialog:`coal_p1_close`}]},{id:`coal_p2_start`,on:{event:`missionAccepted`,mission:`coal_2`},do:[{queueTransmission:`coal_p2_start`}]},{id:`coal_p2_done`,on:{event:`missionDone`,mission:`coal_2`},do:[{codexUnlock:`toaster`},{codexUnlock:`impossible`},{queueDialog:`coal_p2_close`}]}],transmissions:[{id:`coal_p0_start`,nodes:[{id:`070`,speaker:`tuerca`,line:`st.coal.p0.070`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p0_wave`,nodes:[{id:`080`,speaker:`scrapper`,line:`st.coal.p0.080`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p0_hit`,nodes:[{id:`090`,speaker:`tuerca`,line:`st.coal.p0.090`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p0_half`,nodes:[{id:`100`,speaker:`tuerca`,line:`st.coal.p0.100`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p0_last`,nodes:[{id:`110`,speaker:`dagny`,line:`st.coal.p0.110`,kind:`radio`,tags:[`gag`]},{id:`120`,speaker:`tuerca`,line:`st.coal.p0.120`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p1_start`,nodes:[{id:`080`,speaker:`brea`,line:`st.coal.p1.080`,kind:`radio`}]},{id:`coal_p1_ambush`,nodes:[{id:`090`,speaker:`tuerca`,line:`st.coal.p1.090`,kind:`radio`}]},{id:`coal_p1_ondra`,nodes:[{id:`100`,speaker:`ondra`,line:`st.coal.p1.100`,kind:`radio`,when:{choice:`ondra`,is:`release`},tags:[`payoff`]},{id:`110`,speaker:`dagny`,line:`st.coal.p1.110`,kind:`radio`,when:{choice:`ondra`,is:`release`}},{id:`120`,speaker:`ondra`,line:`st.coal.p1.120`,kind:`radio`,when:{choice:`ondra`,is:`release`}},{id:`130`,speaker:`brea`,line:`st.coal.p1.130`,kind:`radio`,when:{choice:`ondra`,is:`seize`}}]},{id:`coal_p2_start`,nodes:[{id:`080`,speaker:`choir`,line:`st.coal.p2.080`,kind:`radio`}]},{id:`coal_p2_wave`,nodes:[{id:`090`,speaker:`tuerca`,line:`st.coal.p2.090`,kind:`radio`}]},{id:`coal_p2_hit`,nodes:[{id:`100`,speaker:`solfa`,line:`st.coal.p2.100`,kind:`radio`}]}],portDialogs:[{id:`coal_p0_offer`,port:`home`,when:{flag:`met_dagny`},nodes:[{id:`040`,speaker:`dagny`,line:`st.coal.p0.040`,tags:[`gag`]},{id:`050`,speaker:`dagny`,line:`st.coal.p0.050`,tags:[`gag`]},{id:`060`,speaker:`tuerca`,line:`st.coal.p0.060`,do:[{startMission:`coal_0`}],tags:[`wink:bsg`],ctx:`La luz roja que barre. No decir «ojo» ni «escáner».`}]},{id:`coal_p0_close`,port:`home`,queued:!0,nodes:[{id:`130`,speaker:`dagny`,line:`st.coal.p0.130`,tags:[`gag`]},{id:`140`,speaker:`tuerca`,line:`st.coal.p0.140`,tags:[`gag`],ctx:`Planta «Tuerca le escribe» (acto III).`}]},{id:`coal_p1_offer`,port:`mine`,nodes:[{id:`030`,speaker:`dagny`,line:`st.coal.p1.030`},{id:`040`,speaker:`brea`,line:`st.coal.p1.040`},{id:`050`,speaker:`dagny`,line:`st.coal.p1.050`},{id:`060`,speaker:`brea`,line:`st.coal.p1.060`,tags:[`gag`]},{id:`070`,speaker:`dagny`,line:`st.coal.p1.070`,do:[{startMission:`coal_1`}]}]},{id:`coal_p1_close`,port:`home`,queued:!0,nodes:[{id:`140`,speaker:`dagny`,line:`st.coal.p1.140`}]},{id:`coal_p2_offer`,port:`crystal`,nodes:[{id:`030`,speaker:`dagny`,line:`st.coal.p2.030`},{id:`040`,speaker:`solfa`,line:`st.coal.p2.040`},{id:`050`,speaker:`dagny`,line:`st.coal.p2.050`},{id:`060`,speaker:`solfa`,line:`st.coal.p2.060`,ctx:`Planta el papel del Coro en la Batalla del Alba.`},{id:`070`,speaker:`dagny`,line:`st.coal.p2.070`,do:[{startMission:`coal_2`}]}]},{id:`coal_p2_close`,port:`crystal`,queued:!0,nodes:[{id:`110`,speaker:`dagny`,line:`st.coal.p2.110`},{id:`120`,speaker:`solfa`,line:`st.coal.p2.120`,tags:[`gag`],ctx:`ES juega con «lo cortés no quita lo valiente»; EN se adapta.`}]}]},i={id:`nox`,title:`st.codex.nox.010`,phases:[{id:`nox_1`,title:`st.codex.nox.010`,summary:`st.nox.e1.020`,where:`deep`},{id:`nox_2`,title:`st.nox.e2.010`,summary:`st.nox.e2.020`,where:`tempest`,requires:{missionDone:`nox_1`}},{id:`nox_3`,title:`st.nox.e3.010`,summary:`st.nox.e3.020`,where:`reef`,requires:{missionDone:`nox_2`}},{id:`nox_4`,title:`st.nox.e4.010`,summary:`st.nox.e4.020`,where:`graveyard`,requires:{missionDone:`nox_3`}}],retorts:[{id:`retort_1`,line:`st.nox.retort.010`,ctx:`Buena para la pulla 1. Canónica.`},{id:`retort_2`,line:`st.nox.retort.020`,ctx:`Buena para la pulla 2.`},{id:`retort_3`,line:`st.nox.retort.030`,ctx:`Buena para la pulla 3. El silencio como fuerza.`},{id:`retort_4`,line:`st.nox.retort.170`,kind:`retort`},{id:`retort_5`,line:`st.nox.retort.180`,kind:`retort`},{id:`retort_6`,line:`st.nox.retort.190`,kind:`retort`},{id:`retort_7`,line:`st.nox.retort.200`,kind:`retort`},{id:`retort_8`,line:`st.nox.retort.210`,kind:`retort`},{id:`retort_9`,line:`st.nox.retort.220`,kind:`retort`,ctx:`Varía la canónica del duelo 1 (R4).`},{id:`retort_10`,line:`st.nox.retort.230`,kind:`retort`},{id:`retort_11`,line:`st.nox.retort.240`,kind:`retort`},{id:`retort_silence`,line:`st.nox.retort.250`,kind:`retort`,ctx:`Solo se ofrece aquí. La primera vez que el silencio del protagonista gana (GDD 16 §3).`}],duels:[{id:`nox_1`,rounds:[{taunt:{speaker:`nox`,line:`st.nox.duel1.010`,tags:[`gag`],ctx:`Buena: retort.r1. Línea canónica.`},good:`retort_1`,reactGood:{speaker:`nox`,line:`st.nox.react.010`},reactBad:{speaker:`nox`,line:`st.nox.react.040`,ctx:`Un Eco no tiene familia. Él no lo sabe.`}},{taunt:{speaker:`nox`,line:`st.nox.duel1.020`,tags:[`gag`],ctx:`Buena: retort.r2.`},good:`retort_2`,reactGood:{speaker:`nox`,line:`st.nox.react.020`},reactBad:{speaker:`nox`,line:`st.nox.react.050`}},{taunt:{speaker:`nox`,line:`st.nox.duel1.030`,tags:[`gag`],ctx:`Buena: retort.r3. Nox interpreta el silencio; no se ríe de él (R5).`},good:`retort_3`,reactGood:{speaker:`nox`,line:`st.nox.react.030`},reactBad:{speaker:`nox`,line:`st.nox.react.060`}}],fillers:[{id:`filler_1`,line:`st.nox.retort.040`,ctx:`Floja.`},{id:`filler_2`,line:`st.nox.retort.050`,ctx:`Floja.`},{id:`filler_3`,line:`st.nox.retort.060`,ctx:`Floja.`}],winAt:2,won:{speaker:`nox`,line:`st.nox.react.070`,ctx:`Nox queda «picado».`},lost:{speaker:`nox`,line:`st.nox.react.080`},onWin:[{setFlag:`nox1_stung`}],fight:{start:[{speaker:`nox`,line:`st.nox.fight1.010`}],stung:[{speaker:`nox`,line:`st.nox.fight1.020`}],rule:[{speaker:`nox`,line:`st.nox.fight1.030`},{speaker:`nox`,line:`st.nox.fight1.040`}],hit:[{speaker:`nox`,line:`st.nox.fight1.050`},{speaker:`nox`,line:`st.nox.fight1.060`}],half:[{speaker:`nox`,line:`st.nox.fight1.070`}]}},{id:`nox_2`,rounds:[{taunt:{speaker:`nox`,line:`st.nox.duel2.010`,tags:[`gag`],ctx:`Canónica (GDD 16 §3).`},good:`retort_4`,reactGood:{speaker:`nox`,line:`st.nox.react2.010`},reactBad:{speaker:`nox`,line:`st.nox.react2.040`}},{taunt:{speaker:`nox`,line:`st.nox.duel2.020`,tags:[`gag`]},good:`retort_5`,reactGood:{speaker:`nox`,line:`st.nox.react2.020`},reactBad:{speaker:`nox`,line:`st.nox.react2.050`}},{taunt:{speaker:`nox`,line:`st.nox.duel2.030`,tags:[`gag`]},good:`retort_6`,reactGood:{speaker:`nox`,line:`st.nox.react2.030`},reactBad:{speaker:`nox`,line:`st.nox.react2.060`}}],fillers:[{id:`filler_4`,line:`st.nox.retort.260`,kind:`retort`,ctx:`Floja.`},{id:`filler_5`,line:`st.nox.retort.270`,kind:`retort`,ctx:`Floja.`},{id:`filler_6`,line:`st.nox.retort.280`,kind:`retort`,ctx:`Floja.`}],winAt:2,won:{speaker:`nox`,line:`st.nox.react2.070`,ctx:`Nox queda «picado».`},lost:{speaker:`nox`,line:`st.nox.react2.080`},onWin:[{setFlag:`nox2_stung`}],fight:{start:[{speaker:`nox`,line:`st.nox.fight2.010`}],stung:[{speaker:`nox`,line:`st.nox.fight2.020`}],rule:[{speaker:`nox`,line:`st.nox.fight2.030`},{speaker:`nox`,line:`st.nox.fight2.040`}],gain:[{speaker:`nox`,line:`st.nox.fight2.090`,tags:[`gag`],ctx:`Guiño a Monkey Island (petición de David): el truco de distracción cuando el piloto le quita la primera baliza.`},{speaker:`nox`,line:`st.nox.fight2.050`},{speaker:`nox`,line:`st.nox.fight2.060`}],hit:[{speaker:`nox`,line:`st.nox.fight2.070`}],half:[{speaker:`nox`,line:`st.nox.fight2.080`}]}},{id:`nox_3`,rounds:[{taunt:{speaker:`nox`,line:`st.nox.duel3.010`,tags:[`gag`]},good:`retort_7`,reactGood:{speaker:`nox`,line:`st.nox.react3.010`},reactBad:{speaker:`nox`,line:`st.nox.react3.040`}},{taunt:{speaker:`nox`,line:`st.nox.duel3.020`,tags:[`gag`]},good:`retort_8`,reactGood:{speaker:`nox`,line:`st.nox.react3.020`},reactBad:{speaker:`nox`,line:`st.nox.react3.050`}},{taunt:{speaker:`nox`,line:`st.nox.duel3.030`,tags:[`gag`],ctx:`Nox es un Eco. Él no lo sabe todavía.`},good:`retort_9`,reactGood:{speaker:`nox`,line:`st.nox.react3.030`},reactBad:{speaker:`nox`,line:`st.nox.react3.060`}}],fillers:[{id:`filler_7`,line:`st.nox.retort.290`,kind:`retort`,ctx:`Floja.`},{id:`filler_8`,line:`st.nox.retort.300`,kind:`retort`,ctx:`Floja.`},{id:`filler_9`,line:`st.nox.retort.310`,kind:`retort`,ctx:`Floja.`}],winAt:2,won:{speaker:`nox`,line:`st.nox.react3.070`,ctx:`Nox queda «picado».`},lost:{speaker:`nox`,line:`st.nox.react3.080`},onWin:[{setFlag:`nox3_stung`}],fight:{start:[{speaker:`nox`,line:`st.nox.fight3.010`}],stung:[{speaker:`nox`,line:`st.nox.fight3.020`}],rule:[{speaker:`nox`,line:`st.nox.fight3.030`},{speaker:`nox`,line:`st.nox.fight3.040`}],hit:[{speaker:`nox`,line:`st.nox.fight3.050`},{speaker:`nox`,line:`st.nox.fight3.060`}],half:[{speaker:`nox`,line:`st.nox.fight3.070`}]}},{id:`nox_4`,rounds:[{taunt:{speaker:`nox`,line:`st.nox.duel4.010`,tags:[`serious`],ctx:`Ya no es una pulla: es miedo.`},good:`retort_10`,reactGood:{speaker:`nox`,line:`st.nox.react4.010`},reactBad:{speaker:`nox`,line:`st.nox.react4.040`}},{taunt:{speaker:`nox`,line:`st.nox.duel4.020`,tags:[`serious`]},good:`retort_11`,reactGood:{speaker:`nox`,line:`st.nox.react4.020`},reactBad:{speaker:`nox`,line:`st.nox.react4.050`}},{taunt:{speaker:`nox`,line:`st.nox.duel4.030`,tags:[`serious`],ctx:`La única ronda cuya buena réplica es el silencio.`},good:`retort_silence`,reactGood:{speaker:`nox`,line:`st.nox.react4.030`},reactBad:{speaker:`nox`,line:`st.nox.react4.060`}}],fillers:[{id:`filler_10`,line:`st.nox.retort.320`,kind:`retort`,ctx:`Floja.`},{id:`filler_11`,line:`st.nox.retort.330`,kind:`retort`,ctx:`Floja.`},{id:`filler_12`,line:`st.nox.retort.340`,kind:`retort`,ctx:`Floja.`}],winAt:2,won:{speaker:`nox`,line:`st.nox.react4.070`,ctx:`Nox queda «picado».`},lost:{speaker:`nox`,line:`st.nox.react4.080`},onWin:[{setFlag:`nox4_stung`}],fight:{start:[{speaker:`nox`,line:`st.nox.fight4.010`,tags:[`serious`]}],stung:[{speaker:`nox`,line:`st.nox.fight4.020`,tags:[`serious`],ctx:`Ganó el silencio: el picado de este duelo duele, no hace gracia.`}],hit:[{speaker:`nox`,line:`st.nox.fight4.030`},{speaker:`nox`,line:`st.nox.fight4.040`}],half:[{speaker:`nox`,line:`st.nox.fight4.050`,tags:[`serious`]}]}}],beats:[{id:`nox_meet`,on:{event:`regionEntered`,region:`deep`},when:{level:{gte:14}},do:[{queueTransmission:`nox_meet`}]},{id:`nox_beacon_1`,on:{event:`missionAccepted`,mission:`nox_1`},do:[{queueTransmission:`nox_beacon`}]},{id:`nox_beacon_2`,on:{event:`missionAccepted`,mission:`nox_2`},do:[{queueTransmission:`nox_beacon`}]},{id:`nox_beacon_3`,on:{event:`missionAccepted`,mission:`nox_3`},do:[{queueTransmission:`nox_beacon`}]},{id:`nox_beacon_4`,on:{event:`missionAccepted`,mission:`nox_4`},do:[{queueTransmission:`nox_beacon`}]},{id:`nox_done`,on:{event:`missionDone`,mission:`nox_1`},do:[{sendMail:`nox`}]},{id:`nox_after_won`,on:{event:`missionDone`,mission:`nox_1`},when:{flag:`nox1_stung`},do:[{queueTransmission:`nox_after_won`}]},{id:`nox_after_lost`,on:{event:`missionDone`,mission:`nox_1`},when:{not:{flag:`nox1_stung`}},do:[{queueTransmission:`nox_after_lost`}]},{id:`nox_after_race`,on:{event:`missionDone`,mission:`nox_2`},do:[{queueTransmission:`nox_after_race`}]},{id:`nox_learn1a`,on:{event:`groupCleared`,region:`mine`},do:[{queueTransmission:`nox_learn1a`},{learnRetort:`retort_1`}]},{id:`nox_learn1b_rescue`,on:{event:`passengerRescued`},when:{not:{flag:`heard_retort_1b`}},do:[{setFlag:`heard_retort_1b`},{queueTransmission:`nox_learn1b`},{learnRetort:`retort_1`}]},{id:`nox_learn1b_civil`,on:{event:`civilResolved`},when:{not:{flag:`heard_retort_1b`}},do:[{setFlag:`heard_retort_1b`},{queueTransmission:`nox_learn1b`},{learnRetort:`retort_1`}]},{id:`nox_learn2a_civil`,on:{event:`civilResolved`,region:`crystal`},when:{not:{flag:`heard_retort_2a`}},do:[{setFlag:`heard_retort_2a`},{queueTransmission:`nox_learn2a`},{learnRetort:`retort_2`}]},{id:`nox_learn2a_sting`,on:{event:`enemyDefeated`,enemy:`interceptor`,region:`crystal`},when:{not:{flag:`heard_retort_2a`}},do:[{setFlag:`heard_retort_2a`},{queueTransmission:`nox_learn2a`},{learnRetort:`retort_2`}]},{id:`nox_learn3a`,on:{event:`enemyAlerted`,region:`deep`},do:[{queueTransmission:`nox_learn3a`},{learnRetort:`retort_3`}]}],transmissions:[{id:`nox_beacon`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.nox.beacon.010`,kind:`radio`,ctx:`Tras cada reto de Nox: el duelo se abre en su baliza, que queda marcada.`}]},{id:`nox_meet`,nodes:[{id:`010`,speaker:`nox`,line:`st.nox.meet.010`,kind:`radio`,do:[{codexUnlock:`nox`},{codexUnlock:`retorts`}],tags:[`gag`]},{id:`020`,speaker:`nox`,line:`st.nox.meet.020`,kind:`radio`,tags:[`gag`],ctx:`Su función en el reparto, dicha en voz alta.`},{id:`030`,speaker:`nox`,line:`st.nox.meet.030`,kind:`radio`,tags:[`gag`],ctx:`Salió cinco años antes que tú.`},{id:`040`,speaker:`nox`,line:`st.nox.meet.040`,kind:`radio`,do:[{startMission:`nox_1`}],tags:[`gag`]},{id:`050`,speaker:`tuerca`,line:`st.nox.meet.050`,kind:`radio`,tags:[`gag`]}]},{id:`nox_after_won`,nodes:[{id:`010`,speaker:`nox`,line:`st.nox.after1.010`,kind:`radio`,tags:[`gag`],ctx:`Línea canónica: aunque pierda.`},{id:`020`,speaker:`tuerca`,line:`st.nox.after1.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`nox`,line:`st.nox.after1.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`tuerca`,line:`st.nox.after1.040`,kind:`radio`,tags:[`gag`]},{id:`050`,speaker:`nox`,line:`st.nox.after1.050`,kind:`radio`,tags:[`gag`]}]},{id:`nox_after_lost`,nodes:[{id:`060`,speaker:`nox`,line:`st.nox.after1.060`,kind:`radio`,tags:[`gag`]},{id:`070`,speaker:`nox`,line:`st.nox.after1.070`,kind:`radio`,tags:[`gag`]}]},{id:`nox_after_race`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.nox.race.010`,tags:[`gag`],ctx:`Remate del guiño a Monkey Island (fight2.090), ya en calma.`},{id:`020`,speaker:`tuerca`,line:`st.nox.race.020`,tags:[`gag`,`payoff`]}]},{id:`nox_learn1a`,nodes:[{id:`010`,speaker:`raider`,line:`st.nox.learn1a.010`,kind:`radio`,tags:[`gag`],ctx:`Brann: nombre de la lista de élites, uso libre.`},{id:`020`,speaker:`raider`,line:`st.nox.learn1a.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.nox.learn1a.030`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn1b`,nodes:[{id:`010`,speaker:`civil`,line:`st.nox.learn1b.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`civil`,line:`st.nox.learn1b.020`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn2a`,nodes:[{id:`010`,speaker:`choir`,line:`st.nox.learn2a.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`choir`,line:`st.nox.learn2a.020`,kind:`radio`,tags:[`gag`],ctx:`Un corista replica a otro. En el duelo Tuerca la tutea.`},{id:`030`,speaker:`tuerca`,line:`st.nox.learn2a.030`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn3a`,nodes:[{id:`010`,speaker:`host`,line:`st.nox.learn3a.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.nox.learn3a.020`,kind:`radio`,tags:[`gag`]}]}],portDialogs:[{id:`nox_learn2b`,port:`home`,when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:1}},nodes:[{id:`010`,speaker:`barista`,line:`st.nox.learn2b.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`barista`,line:`st.nox.learn2b.020`,kind:`radio`,do:[{learnRetort:`retort_2`}],tags:[`gag`]}]},{id:`nox_learn3b`,port:`home`,when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:2}},nodes:[{id:`010`,speaker:`vael`,line:`st.nox.learn3b.010`,tags:[`gag`]},{id:`020`,speaker:`vael`,line:`st.nox.learn3b.020`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.nox.learn3b.030`,do:[{learnRetort:`retort_3`}],tags:[`gag`]}]}]},a={id:`treasures`,title:`st.tre.s1.010`,phases:[{id:`treasure_1`,title:`st.tre.s1.010`,summary:`st.tre.s1.020`,where:`deep`,requires:{flag:`compass`}},{id:`treasure_2`,title:`st.tre.s2.010`,summary:`st.tre.s2.020`,where:`ember`,requires:{missionDone:`treasure_1`}},{id:`treasure_3`,title:`st.tre.s3.010`,summary:`st.tre.s3.020`,where:`crossing`,requires:{missionDone:`treasure_2`}},{id:`treasure_4`,title:`st.tre.s4.010`,summary:`st.tre.s4.020`,where:`tempest`,requires:{missionDone:`treasure_3`}},{id:`treasure_5`,title:`st.tre.s5.010`,summary:`st.tre.s5.020`,where:`reef`,requires:{missionDone:`treasure_4`}},{id:`treasure_6`,title:`st.tre.s6.010`,summary:`st.tre.s6.020`,where:`prism`,requires:{missionDone:`treasure_5`}},{id:`treasure_auction`,title:`st.tre.auction.010`,summary:`st.tre.auction.020`,where:`prism`,requires:{missionDone:`treasure_6`}},{id:`treasure_7`,title:`st.tre.s7.010`,summary:`st.tre.s7.020`,where:`graveyard`,requires:{missionDone:`treasure_auction`}},{id:`treasure_8`,title:`st.tre.s8.010`,summary:`st.tre.s8.020`,where:`maw`,requires:{missionDone:`treasure_7`}},{id:`treasure_9`,title:`st.tre.s9.010`,summary:`st.tre.s9.020`,where:`veil`,requires:{missionDone:`treasure_8`}}],beats:[{id:`tre_start`,on:{event:`regionEntered`,region:`deep`},when:{all:[{flag:`compass`},{level:{gte:15}}]},do:[{startMission:`treasure_1`},{queueTransmission:`tre_start`}]},{id:`tre_found`,on:{event:`treasurePicked`,region:`deep`},when:{all:[{flag:`compass`},{level:{gte:15}},{not:{missionDone:`treasure_1`}}]},do:[{queueTransmission:`tre_chest`},{queueTransmission:`tre_korva`},{queueTransmission:`tre_box`}]}],transmissions:[{id:`tre_start`,nodes:[{id:`030`,speaker:`vael`,line:`st.tre.s1.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`vael`,line:`st.tre.s1.040`,kind:`radio`,tags:[`gag`]}]},{id:`tre_chest`,nodes:[{id:`050`,speaker:`note`,line:`st.tre.s1.050`,kind:`codex`,tags:[`gag`],ctx:`Línea canónica.`},{id:`060`,speaker:`tuerca`,line:`st.tre.s1.060`,kind:`radio`,tags:[`gag`]}]},{id:`tre_korva`,nodes:[{id:`070`,speaker:`korva`,line:`st.tre.s1.070`,kind:`radio`,do:[{codexUnlock:`korva`}],tags:[`gag`]},{id:`080`,speaker:`korva`,line:`st.tre.s1.080`,kind:`radio`,tags:[`gag`]}]},{id:`tre_box`,nodes:[{id:`090`,speaker:`tuerca`,line:`st.tre.s1.090`,kind:`radio`,do:[{queueDialog:`tre_deliver`}],tags:[`gag`]},{id:`100`,speaker:`korva`,line:`st.tre.s1.100`,kind:`radio`,tags:[`gag`]}]}],portDialogs:[{id:`tre_deliver`,port:`home`,queued:!0,nodes:[{id:`110`,speaker:`vael`,line:`st.tre.s1.110`,tags:[`gag`]},{id:`120`,speaker:`vael`,line:`st.tre.s1.120`,do:[{setFlag:`needle_delivered`}],tags:[`serious`]},{id:`130`,speaker:`vael`,line:`st.tre.s1.130`,tags:[`gag`]},{id:`140`,speaker:`tuerca`,line:`st.tre.s1.140`,do:[{codexUnlock:`needle`},{codexUnlock:`korva`},{sendMail:`needle`}],tags:[`gag`]}]}]},o={boards:[{id:`slate`,port:`home`,speaker:`slate`,rows:[{line:`st.r00.slate.010`,tags:[`gag`],ctx:`Siempre.`},{line:`st.r00.slate.020`,when:{missionDone:`coal_0`},tags:[`gag`]},{line:`st.r00.slate.030`,when:{missionDone:`coal_1`},tags:[`gag`]},{line:`st.r00.slate.040`,when:{all:[{missionDone:`coal_1`},{choice:`ondra`,is:`release`}]},tags:[`gag`]},{line:`st.r00.slate.050`,when:{missionDone:`coal_2`},tags:[`gag`]},{line:`st.r00.slate.060`,when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:1}},tags:[`gag`]},{line:`st.coal.p0.030`,when:{all:[{flag:`met_dagny`},{not:{missionDone:`coal_0`}}]},tags:[`gag`],ctx:`Título del tablón (línea canónica, biblia de humor §4.5).`}]},{id:`jobs_mine`,port:`home`,rows:[{line:`st.r01.board.010`,when:{not:{liberated:`mine`}},tags:[`gag`],ctx:`clear_patrols`},{line:`st.r01.board.020`,when:{not:{liberated:`mine`}},tags:[`gag`],ctx:`swarm_cull`},{line:`st.r01.board.030`,when:{not:{liberated:`mine`}},tags:[`gag`],ctx:`iron_run`}]},{id:`jobs_crystal`,port:`home`,rows:[{line:`st.r02.board.010`,when:{not:{liberated:`crystal`}},tags:[`gag`],ctx:`crystal_hunt`},{line:`st.r02.board.020`,when:{not:{liberated:`crystal`}},tags:[`gag`],ctx:`interceptor_bounty`},{line:`st.r02.board.030`,when:{not:{liberated:`crystal`}},tags:[`gag`],ctx:`deep_survey`}]},{id:`jobs_deep`,port:`home`,rows:[{line:`st.r03.board.010`,when:{not:{liberated:`deep`}},tags:[`gag`],ctx:`frontier_bounty`},{line:`st.r03.board.020`,when:{not:{liberated:`deep`}},tags:[`gag`],ctx:`guardian_breaker`},{line:`st.r03.board.030`,when:{not:{liberated:`deep`}},tags:[`gag`],ctx:`recover_core`}]}]},s={entries:[{id:`signal`,shelf:`world`,title:`st.codex.signal.010`,rows:[{line:`st.codex.signal.020`},{line:`st.codex.signal.030`},{line:`st.codex.signal.040`},{line:`st.sig.f1.010`,when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:1}},tags:[`serious`],ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`},{line:`st.sig.f1.040`,when:{all:[{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:1}},{flag:`archive_seen`}]},tags:[`gag`]},{line:`st.sig.f2.010`,when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:2}},tags:[`serious`],ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`},{line:`st.sig.f2.040`,when:{all:[{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:2}},{flag:`archive_seen`}]},tags:[`gag`]},{line:`st.sig.f3.010`,when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:3}},tags:[`serious`],ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`},{line:`st.sig.f3.040`,when:{all:[{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:3}},{flag:`archive_seen`}]}}],note:{line:`st.codex.signal.050`}},{id:`retorts`,shelf:`world`,title:`st.codex.retorts.010`,rows:[{line:`st.codex.retorts.020`},{line:`st.codex.retorts.030`},{line:`st.codex.retorts.040`}],note:{line:`st.codex.retorts.050`}},{id:`cluster`,shelf:`world`,title:`st.codex.cluster.010`,rows:[{line:`st.codex.cluster.020`},{line:`st.codex.cluster.030`},{line:`st.codex.cluster.040`}],note:{line:`st.codex.cluster.050`}},{id:`veil`,shelf:`world`,title:`st.codex.veil.010`,rows:[{line:`st.codex.veil.020`},{line:`st.codex.veil.030`},{line:`st.codex.veil.040`}]},{id:`galaiko`,shelf:`world`,title:`st.codex.galaiko.010`,rows:[{line:`st.codex.galaiko.020`},{line:`st.codex.galaiko.030`},{line:`st.codex.galaiko.040`}]},{id:`precursors`,shelf:`world`,title:`st.codex.precursors.010`,rows:[{line:`st.codex.precursors.020`},{line:`st.codex.precursors.030`},{line:`st.codex.precursors.040`}],note:{line:`st.codex.precursors.050`}},{id:`monoliths`,shelf:`world`,title:`st.codex.monoliths.010`,rows:[{line:`st.codex.monoliths.020`},{line:`st.codex.monoliths.030`},{line:`st.codex.monoliths.040`,ctx:`Línea canónica (§6.3).`},{line:`st.codex.monoliths.050`}]},{id:`silence`,shelf:`world`,title:`st.codex.silence.010`,rows:[{line:`st.codex.silence.020`},{line:`st.codex.silence.030`},{line:`st.codex.silence.040`}]},{id:`lock_rocks`,shelf:`world`,title:`st.codex.lock_rocks.010`,rows:[{line:`st.codex.lock_rocks.020`},{line:`st.codex.lock_rocks.030`},{line:`st.codex.lock_rocks.040`}],note:{line:`st.codex.lock_rocks.050`}},{id:`relic`,shelf:`world`,title:`st.codex.relic.010`,rows:[{line:`st.codex.relic.020`},{line:`st.codex.relic.030`},{line:`st.codex.relic.040`,ctx:`Pista de §6.3.`}],note:{line:`st.codex.relic.050`}},{id:`sealed`,shelf:`world`,title:`st.codex.sealed.010`,rows:[{line:`st.codex.sealed.020`},{line:`st.codex.sealed.030`},{line:`st.codex.sealed.040`}]},{id:`nodes`,shelf:`world`,title:`st.codex.nodes.010`,rows:[{line:`st.codex.nodes.020`},{line:`st.codex.nodes.030`},{line:`st.codex.nodes.040`}],note:{line:`st.codex.nodes.050`}},{id:`compass`,shelf:`world`,title:`st.codex.compass.010`,rows:[{line:`st.codex.compass.020`},{line:`st.codex.compass.030`},{line:`st.codex.compass.040`,when:{not:{missionDone:`treasure_1`}}},{line:`st.codex.compass.050`,when:{missionDone:`treasure_1`}}],note:{line:`st.codex.compass.060`}},{id:`needle`,shelf:`world`,title:`st.codex.needle.010`,rows:[{line:`st.codex.needle.020`},{line:`st.codex.needle.030`},{line:`st.codex.needle.040`},{line:`st.tre.s1.150`,tags:[`gag`]},{line:`st.tre.s1.160`,tags:[`gag`]}],note:{line:`st.codex.needle.050`}},{id:`registry`,shelf:`world`,title:`st.codex.registry.010`,rows:[{line:`st.codex.registry.020`},{line:`st.codex.registry.030`},{line:`st.codex.registry.040`}],note:{line:`st.codex.registry.050`}},{id:`impossible`,shelf:`world`,title:`st.codex.impossible.010`,rows:[{line:`st.codex.impossible.020`},{line:`st.codex.impossible.030`},{line:`st.codex.impossible.040`}],note:{line:`st.codex.impossible.050`,tags:[`payoff`],ctx:`Línea canónica (§6.3, Ley de la Tercera Ronda).`}},{id:`singing_ore`,shelf:`world`,title:`st.codex.singing_ore.010`,rows:[{line:`st.codex.singing_ore.020`},{line:`st.codex.singing_ore.030`},{line:`st.codex.singing_ore.040`}],note:{line:`st.codex.singing_ore.050`}},{id:`toaster`,shelf:`world`,title:`st.codex.toaster.010`,rows:[{line:`st.codex.toaster.020`},{line:`st.codex.toaster.030`,tags:[`wink:bsg`]},{line:`st.codex.toaster.040`}],note:{line:`st.codex.toaster.050`}},{id:`plagiarism`,shelf:`world`,title:`st.codex.plagiarism.010`,rows:[{line:`st.codex.plagiarism.020`},{line:`st.codex.plagiarism.030`},{line:`st.codex.plagiarism.040`}],note:{line:`st.codex.plagiarism.050`}},{id:`archive`,shelf:`world`,title:`st.codex.archive.010`,rows:[{line:`st.codex.archive.020`},{line:`st.codex.archive.030`,tags:[`serious`]},{line:`st.codex.archive.040`,tags:[`serious`]}],note:{line:`st.codex.archive.050`,tags:[`serious`]}},{id:`origin`,shelf:`places`,title:`st.codex.origin.010`,rows:[{line:`st.codex.origin.020`},{line:`st.codex.origin.030`},{line:`st.codex.origin.040`}],note:{line:`st.codex.origin.050`,tags:[`wink:friends`]}},{id:`seams`,shelf:`places`,title:`st.codex.seams.010`,rows:[{line:`st.codex.seams.020`},{line:`st.codex.seams.030`},{line:`st.codex.seams.040`}]},{id:`rim`,shelf:`places`,title:`st.codex.rim.010`,rows:[{line:`st.codex.rim.020`},{line:`st.codex.rim.030`},{line:`st.codex.rim.040`}]},{id:`trench`,shelf:`places`,title:`st.codex.trench.010`,rows:[{line:`st.codex.trench.020`},{line:`st.codex.trench.030`},{line:`st.codex.trench.040`}]},{id:`tuerca`,shelf:`characters`,title:`st.codex.tuerca.010`,rows:[{line:`st.codex.tuerca.020`},{line:`st.codex.tuerca.030`},{line:`st.codex.tuerca.040`}],note:{line:`st.codex.tuerca.050`}},{id:`vael`,shelf:`characters`,title:`st.codex.vael.010`,rows:[{line:`st.codex.vael.020`},{line:`st.codex.vael.030`},{line:`st.codex.vael.040`}],note:{line:`st.codex.vael.050`}},{id:`dagny`,shelf:`characters`,title:`st.codex.dagny.010`,rows:[{line:`st.codex.dagny.020`},{line:`st.codex.dagny.030`},{line:`st.codex.dagny.040`}]},{id:`architect`,shelf:`characters`,title:`st.codex.architect.010`,rows:[{line:`st.codex.architect.020`},{line:`st.codex.architect.030`},{line:`st.codex.architect.040`},{line:`st.codex.architect.050`,when:{flag:`archive_seen`},tags:[`serious`]}],note:{line:`st.codex.architect.060`}},{id:`ondra`,shelf:`characters`,title:`st.codex.ondra.010`,rows:[{line:`st.codex.ondra.020`},{line:`st.codex.ondra.030`},{line:`st.codex.ondra.040`,when:{choice:`ondra`,is:`release`}},{line:`st.codex.ondra.050`,when:{choice:`ondra`,is:`seize`}}],note:{line:`st.codex.ondra.060`}},{id:`mott`,shelf:`characters`,title:`st.codex.mott.010`,rows:[{line:`st.codex.mott.020`},{line:`st.codex.mott.030`,when:{missionDone:`side_mott`}},{line:`st.codex.mott.040`,when:{missionDone:`side_mott`}}],note:{line:`st.codex.mott.050`}},{id:`glacia`,shelf:`characters`,title:`st.codex.glacia.010`,rows:[{line:`st.codex.glacia.020`},{line:`st.codex.glacia.030`},{line:`st.codex.glacia.040`,when:{liberated:`crystal`}}]},{id:`archivist`,shelf:`characters`,title:`st.codex.archivist.010`,rows:[{line:`st.codex.archivist.020`},{line:`st.codex.archivist.030`},{line:`st.codex.archivist.040`}]},{id:`nox`,shelf:`characters`,title:`st.codex.nox.010`,rows:[{line:`st.codex.nox.020`},{line:`st.codex.nox.030`},{line:`st.codex.nox.040`}],note:{line:`st.codex.nox.050`}},{id:`korva`,shelf:`characters`,title:`st.codex.korva.010`,rows:[{line:`st.codex.korva.020`},{line:`st.codex.korva.030`},{line:`st.codex.korva.040`}],note:{line:`st.codex.korva.050`}},{id:`harrier`,shelf:`characters`,title:`st.codex.harrier.010`,rows:[{line:`st.codex.harrier.020`},{line:`st.codex.harrier.030`},{line:`st.codex.harrier.040`,when:{missionDone:`side_soloist`}}],note:{line:`st.codex.harrier.050`}},{id:`eye`,shelf:`characters`,title:`st.codex.eye.010`,rows:[{line:`st.codex.eye.020`},{line:`st.codex.eye.030`},{line:`st.codex.eye.040`}],note:{line:`st.codex.eye.050`}},{id:`cooperative`,shelf:`factions`,title:`st.codex.cooperative.010`,rows:[{line:`st.codex.cooperative.020`},{line:`st.codex.cooperative.030`},{line:`st.codex.cooperative.040`}]},{id:`raiders`,shelf:`factions`,title:`st.codex.raiders.010`,rows:[{line:`st.codex.raiders.020`},{line:`st.codex.raiders.030`},{line:`st.codex.raiders.040`}],note:{line:`st.codex.raiders.050`}},{id:`choir`,shelf:`factions`,title:`st.codex.choir.010`,rows:[{line:`st.codex.choir.020`},{line:`st.codex.choir.030`},{line:`st.codex.choir.040`}],note:{line:`st.codex.choir.050`}},{id:`host`,shelf:`factions`,title:`st.codex.host.010`,rows:[{line:`st.codex.host.020`},{line:`st.codex.host.030`},{line:`st.codex.host.040`,tags:[`wink:guide`],ctx:`El número, de pasada. Fuera de la ESCENA 2.`}],note:{line:`st.codex.host.050`}},{id:`coalition`,shelf:`factions`,title:`st.codex.coalition.010`,rows:[{line:`st.codex.coalition.020`},{line:`st.codex.coalition.030`},{line:`st.codex.coalition.040`}]},{id:`ember`,shelf:`places`,title:`st.codex.ember.010`,rows:[{line:`st.codex.ember.020`},{line:`st.codex.ember.030`},{line:`st.codex.ember.040`}]},{id:`ashborn`,shelf:`factions`,title:`st.codex.ashborn.010`,rows:[{line:`st.codex.ashborn.020`},{line:`st.codex.ashborn.030`},{line:`st.codex.ashborn.040`}],note:{line:`st.codex.ashborn.050`}},{id:`pira`,shelf:`characters`,title:`st.codex.pira.010`,rows:[{line:`st.codex.pira.020`},{line:`st.codex.pira.030`},{line:`st.codex.pira.040`}]},{id:`crossing`,shelf:`places`,title:`st.codex.crossing.010`,rows:[{line:`st.codex.crossing.020`},{line:`st.codex.crossing.030`},{line:`st.codex.crossing.040`}]},{id:`toll`,shelf:`factions`,title:`st.codex.toll.010`,rows:[{line:`st.codex.toll.020`},{line:`st.codex.toll.030`},{line:`st.codex.toll.040`}],note:{line:`st.codex.toll.050`}},{id:`kesh`,shelf:`characters`,title:`st.codex.kesh.010`,rows:[{line:`st.codex.kesh.020`},{line:`st.codex.kesh.030`},{line:`st.codex.kesh.040`,when:{flag:`architect_named`}}]},{id:`price`,shelf:`world`,title:`st.codex.price.010`,rows:[{line:`st.codex.price.020`},{line:`st.codex.price.030`},{line:`st.codex.price.040`}]},{id:`tempest`,shelf:`places`,title:`st.codex.tempest.010`,rows:[{line:`st.codex.tempest.020`},{line:`st.codex.tempest.030`},{line:`st.codex.tempest.040`}]},{id:`stormcallers`,shelf:`factions`,title:`st.codex.stormcallers.010`,rows:[{line:`st.codex.stormcallers.020`},{line:`st.codex.stormcallers.030`},{line:`st.codex.stormcallers.040`}]},{id:`volta`,shelf:`characters`,title:`st.codex.volta.010`,rows:[{line:`st.codex.volta.020`},{line:`st.codex.volta.030`},{line:`st.codex.volta.040`}]},{id:`yards`,shelf:`places`,title:`st.codex.yards.010`,rows:[{line:`st.codex.yards.020`},{line:`st.codex.yards.030`},{line:`st.codex.yards.040`}]},{id:`fleet`,shelf:`factions`,title:`st.codex.fleet.010`,rows:[{line:`st.codex.fleet.020`},{line:`st.codex.fleet.030`},{line:`st.codex.fleet.040`}]},{id:`ferro`,shelf:`characters`,title:`st.codex.ferro.010`,rows:[{line:`st.codex.ferro.020`},{line:`st.codex.ferro.030`},{line:`st.codex.ferro.040`}]},{id:`echoes`,shelf:`factions`,title:`st.codex.echoes.010`,rows:[{line:`st.codex.echoes.020`},{line:`st.codex.echoes.030`},{line:`st.codex.echoes.040`}],note:{line:`st.codex.echoes.050`}},{id:`reef`,shelf:`places`,title:`st.codex.reef.010`,rows:[{line:`st.codex.reef.020`},{line:`st.codex.reef.030`},{line:`st.codex.reef.040`}]},{id:`reefborn`,shelf:`factions`,title:`st.codex.reefborn.010`,rows:[{line:`st.codex.reefborn.020`},{line:`st.codex.reefborn.030`},{line:`st.codex.reefborn.040`}]},{id:`talasa`,shelf:`characters`,title:`st.codex.talasa.010`,rows:[{line:`st.codex.talasa.020`},{line:`st.codex.talasa.030`},{line:`st.codex.talasa.040`}]},{id:`prism`,shelf:`places`,title:`st.codex.prism.010`,rows:[{line:`st.codex.prism.020`},{line:`st.codex.prism.030`},{line:`st.codex.prism.040`}]},{id:`refractors`,shelf:`factions`,title:`st.codex.refractors.010`,rows:[{line:`st.codex.refractors.020`},{line:`st.codex.refractors.030`},{line:`st.codex.refractors.040`}]},{id:`chimera`,shelf:`characters`,title:`st.codex.chimera.010`,rows:[{line:`st.codex.chimera.020`},{line:`st.codex.chimera.030`},{line:`st.codex.chimera.040`}]},{id:`graveyard`,shelf:`places`,title:`st.codex.graveyard.010`,rows:[{line:`st.codex.graveyard.020`},{line:`st.codex.graveyard.030`},{line:`st.codex.graveyard.040`}]},{id:`scavengers`,shelf:`factions`,title:`st.codex.scavengers.010`,rows:[{line:`st.codex.scavengers.020`},{line:`st.codex.scavengers.030`},{line:`st.codex.scavengers.040`}],note:{line:`st.codex.scavengers.050`}},{id:`nemesia`,shelf:`characters`,title:`st.codex.nemesia.010`,rows:[{line:`st.codex.nemesia.020`},{line:`st.codex.nemesia.030`},{line:`st.codex.nemesia.040`}]},{id:`maw`,shelf:`places`,title:`st.codex.maw.010`,rows:[{line:`st.codex.maw.020`},{line:`st.codex.maw.030`},{line:`st.codex.maw.040`}]},{id:`faithful`,shelf:`factions`,title:`st.codex.faithful.010`,rows:[{line:`st.codex.faithful.020`},{line:`st.codex.faithful.030`},{line:`st.codex.faithful.040`}]},{id:`gravida`,shelf:`characters`,title:`st.codex.gravida.010`,rows:[{line:`st.codex.gravida.020`},{line:`st.codex.gravida.030`},{line:`st.codex.gravida.040`}]},{id:`sanctum`,shelf:`places`,title:`st.codex.sanctum.010`,rows:[{line:`st.codex.sanctum.020`},{line:`st.codex.sanctum.030`},{line:`st.codex.sanctum.040`}]},{id:`automata`,shelf:`factions`,title:`st.codex.automata.010`,rows:[{line:`st.codex.automata.020`},{line:`st.codex.automata.030`},{line:`st.codex.automata.040`,when:{flag:`architect_named`}}]},{id:`moon`,shelf:`world`,title:`st.codex.moon.010`,rows:[{line:`st.codex.moon.020`},{line:`st.codex.moon.030`},{line:`st.codex.moon.040`}],note:{line:`st.codex.moon.050`}},{id:`architect_truth`,shelf:`world`,title:`st.codex.architect_truth.010`,rows:[{line:`st.codex.architect_truth.020`},{line:`st.codex.architect_truth.030`},{line:`st.codex.architect_truth.040`},{line:`st.codex.architect_truth.050`}],note:{line:`st.codex.architect_truth.060`}},{id:`photo`,shelf:`world`,title:`st.codex.photo.010`,rows:[{line:`st.codex.photo.020`},{line:`st.codex.photo.030`},{line:`st.codex.photo.040`}],note:{line:`st.codex.photo.050`}},{id:`abyss_drift`,shelf:`world`,title:`st.codex.abyss_drift.010`,rows:[{line:`st.codex.abyss_drift.020`},{line:`st.codex.abyss_drift.030`},{line:`st.codex.abyss_drift.040`}],note:{line:`st.codex.abyss_drift.050`}},{id:`garra`,shelf:`characters`,title:`st.codex.garra.010`,rows:[{line:`st.codex.garra.020`},{line:`st.codex.garra.030`},{line:`st.codex.garra.040`}]},{id:`bolt_record`,shelf:`world`,title:`st.codex.bolt_record.010`,rows:[{line:`st.codex.bolt_record.020`},{line:`st.codex.bolt_record.030`},{line:`st.codex.bolt_record.040`}],note:{line:`st.codex.bolt_record.050`}},{id:`dreadnought`,shelf:`world`,title:`st.codex.dreadnought.010`,rows:[{line:`st.codex.dreadnought.020`},{line:`st.codex.dreadnought.030`},{line:`st.codex.dreadnought.040`}]},{id:`widow`,shelf:`characters`,title:`st.codex.widow.010`,rows:[{line:`st.codex.widow.020`},{line:`st.codex.widow.030`},{line:`st.codex.widow.040`}]},{id:`clutch`,shelf:`world`,title:`st.codex.clutch.010`,rows:[{line:`st.codex.clutch.020`},{line:`st.codex.clutch.030`},{line:`st.codex.clutch.040`}]},{id:`glass_shark`,shelf:`world`,title:`st.codex.glass_shark.010`,rows:[{line:`st.codex.glass_shark.020`},{line:`st.codex.glass_shark.030`}],note:{line:`st.codex.glass_shark.040`}},{id:`selfie`,shelf:`world`,title:`st.codex.selfie.010`,rows:[{line:`st.codex.selfie.020`},{line:`st.codex.selfie.030`}]},{id:`iris_twins`,shelf:`characters`,title:`st.codex.iris_twins.010`,rows:[{line:`st.codex.iris_twins.020`},{line:`st.codex.iris_twins.030`}]},{id:`titan_funeral`,shelf:`world`,title:`st.codex.titan_funeral.010`,rows:[{line:`st.codex.titan_funeral.020`},{line:`st.codex.titan_funeral.030`},{line:`st.codex.titan_funeral.040`}],note:{line:`st.codex.titan_funeral.050`}},{id:`ledo`,shelf:`characters`,title:`st.codex.ledo.010`,rows:[{line:`st.codex.ledo.020`},{line:`st.codex.ledo.030`},{line:`st.codex.ledo.040`}]},{id:`herald`,shelf:`characters`,title:`st.codex.herald.010`,rows:[{line:`st.codex.herald.020`},{line:`st.codex.herald.030`}]},{id:`beacon_letters`,shelf:`world`,title:`st.codex.beacon_letters.010`,rows:[{line:`st.codex.beacon_letters.020`},{line:`st.codex.beacon_letters.030`},{line:`st.codex.beacon_letters.040`}]},{id:`faceless`,shelf:`characters`,title:`st.codex.faceless.010`,rows:[{line:`st.codex.faceless.020`},{line:`st.codex.faceless.030`}]},{id:`star_score`,shelf:`world`,title:`st.codex.star_score.010`,rows:[{line:`st.codex.star_score.020`},{line:`st.codex.star_score.030`},{line:`st.codex.star_score.040`}]},{id:`corsair_mask`,shelf:`world`,title:`st.codex.corsair_mask.010`,rows:[{line:`st.codex.corsair_mask.020`},{line:`st.codex.corsair_mask.030`}]},{id:`sextant`,shelf:`world`,title:`st.codex.sextant.010`,rows:[{line:`st.codex.sextant.020`},{line:`st.codex.sextant.030`}]},{id:`leviathan_egg`,shelf:`world`,title:`st.codex.leviathan_egg.010`,rows:[{line:`st.codex.leviathan_egg.020`},{line:`st.codex.leviathan_egg.030`}]},{id:`music_box`,shelf:`world`,title:`st.codex.music_box.010`,rows:[{line:`st.codex.music_box.020`},{line:`st.codex.music_box.030`}]},{id:`hatchling`,shelf:`characters`,title:`st.codex.hatchling.010`,rows:[{line:`st.codex.hatchling.020`},{line:`st.codex.hatchling.030`},{line:`st.codex.hatchling.040`}],note:{line:`st.codex.hatchling.050`}},{id:`nebula_tear`,shelf:`world`,title:`st.codex.nebula_tear.010`,rows:[{line:`st.codex.nebula_tear.020`},{line:`st.codex.nebula_tear.030`}]},{id:`horizon_shard`,shelf:`world`,title:`st.codex.horizon_shard.010`,rows:[{line:`st.codex.horizon_shard.020`},{line:`st.codex.horizon_shard.030`}]},{id:`galaiko_husk`,shelf:`world`,title:`st.codex.galaiko_husk.010`,rows:[{line:`st.codex.galaiko_husk.020`},{line:`st.codex.galaiko_husk.030`}]}],enemyNotes:[{enemy:`patrol`,line:`st.codex.enemynote.010`,tags:[`gag`]},{enemy:`interceptor`,line:`st.codex.enemynote.020`,tags:[`gag`]},{enemy:`guardian`,line:`st.codex.enemynote.030`,tags:[`gag`]},{enemy:`swarmer`,line:`st.codex.enemynote.040`,tags:[`gag`],ctx:`Línea canónica (biblia de humor §4.1).`},{enemy:`linker`,line:`st.codex.enemynote.050`,tags:[`gag`]},{enemy:`support_drone`,line:`st.codex.enemynote.060`,tags:[`gag`]},{enemy:`warden`,line:`st.codex.enemynote.070`,tags:[`gag`]},{enemy:`civilian`,line:`st.codex.enemynote.080`,tags:[`gag`]}]},c={draft:!0,ending:{scene:`scene_reading`,choice:`ending`,paths:{plant:`a`,replace:`b`},music:{a:`ending_a`,b:`ending_b`},motif:`tuerca_resolved`},cards:[{id:`coalition`,when:{count:{of:[{missionDone:`coal_0`},{missionDone:`coal_1`},{missionDone:`coal_2`},{flag:`ally:forgers`},{flag:`ally:remendada`},{flag:`ally:chispazo`},{flag:`ally:battleship`},{flag:`ally:fishers`}],gte:8}},a:{line:`st.epilogue.coalition.010`},b:{line:`st.epilogue.coalition.020`}},{id:`no_coalition`,when:{not:{count:{of:[{missionDone:`coal_0`},{missionDone:`coal_1`},{missionDone:`coal_2`},{flag:`ally:forgers`},{flag:`ally:remendada`},{flag:`ally:chispazo`},{flag:`ally:battleship`},{flag:`ally:fishers`}],gte:8}}},a:{line:`st.epilogue.no_coalition.010`},b:{line:`st.epilogue.no_coalition.020`}},{id:`treasures`,when:{flag:`shell_found`},a:{line:`st.epilogue.treasures.010`},b:{line:`st.epilogue.treasures.020`}},{id:`korva`,when:{choice:`korva_debt`,is:`forgive`},a:{line:`st.epilogue.korva.010`},b:{line:`st.epilogue.korva.020`}},{id:`nox_spared`,when:{choice:`nox`,is:`spare`},a:{line:`st.epilogue.nox_spared.010`},b:{line:`st.epilogue.nox_spared.020`}},{id:`nox_dropped`,when:{choice:`nox`,is:`drop`},a:{line:`st.epilogue.nox_dropped.010`},b:{line:`st.epilogue.nox_dropped.020`}},{id:`ondra`,when:{choice:`ondra`,is:`release`},a:{line:`st.epilogue.ondra.010`},b:{line:`st.epilogue.ondra.020`}},{id:`battleship`,when:{choice:`ferro_fleet`,is:`coalition`},a:{line:`st.epilogue.battleship.010`},b:{line:`st.epilogue.battleship.020`}},{id:`talasa`,when:{missionDone:`side_clutch`},a:{line:`st.epilogue.talasa.010`},b:{line:`st.epilogue.talasa.020`}},{id:`architect`,when:{choice:`architect`,is:`listen`},a:{line:`st.epilogue.architect.010`},b:{line:`st.epilogue.architect.020`}},{id:`kesh`,a:{line:`st.epilogue.kesh.010`},b:{line:`st.epilogue.kesh.020`}},{id:`outside`,a:{line:`st.epilogue.outside.010`},b:{line:`st.epilogue.outside.020`}}]},l={flags:[{id:`docked:first`,by:`sim`,note:`The pilot has docked at least once (sim/first-port.ts).`},{id:`delivered:*`,by:`sim`,note:`A deliver contract was handed in, by mission id (sim/missions.ts).`},{id:`vein:*`,by:`sim`,note:`The hidden vein of a region was found, by region id (sim/veins.ts).`},{id:`seen:hangar:*`,by:`sim`,note:"A hull on sale was seen in the hangar, by hull id (sim/hangar.ts). The old flag `seen:hangar` is ignored: saves that have it just see the hulls as new once."},{id:`firstWreckMap`,by:`sim`,note:`The first wreck opened the map (sim/wrecks.ts).`},{id:`firstRewardCrate`,by:`sim`,note:`The first reward crate was chosen (sim/missions.ts).`},{id:`epilogue_seen`,by:`sim`,note:`The epilogue, the credits and the way out after the reading were shown (order epilogueSeen, sim/epilogue.ts). Until then the flight opens the epilogue as soon as the reading scene is done.`},{id:`cycle_plus`,by:`sim`,note:`This game began as a Ciclo+ from a finished game on path A (sim/postgame.ts inheritCycle): codex and uniques inherited, one cycle step harder.`},{id:`reborn:*`,by:`sim`,note:`Ciclo+: an ally of the Dawn (alba.json id) that the previous cycle earned is reborn and half-remembers the pilot (sim/postgame.ts).`},{id:`mark`,by:`sim`,note:`The pilot left their mark in the mist (SCENE 6, order leaveMark).`},{id:`story:started`,by:`sim`,note:"The story engine ran its first step in this game (sim/story.ts): `newGame` fires once."},{id:`ally:*`,by:`sim`,note:`An ally joined, by ally id (effect allyJoin).`},{id:`architect_duel`,by:`sim`,note:`The Architect waits to be fought (BOSS-B15, worldgen optionals, storyFlag): his duel shows itself on the map and in the world. The Sanctum story sets it with a setFlag effect after the Battle of the Dawn; until then the dev tools set it. The sim only reads it.`},{id:`three_echoes`,by:`sim`,note:`The Three Echoes wait to be fought (BOSS-B16, worldgen optionals, storyFlag): their duel shows itself on the map and in the world. The Veil story sets it on entering the region (r13_arrive); the dev tools can set it too. The sim only reads it.`},{id:`galaiko_echo`,by:`sim`,note:`The Echo of Galaiko waits to be fought (BOSS-B16b, worldgen optionals, storyFlag): the last fight of the story shows itself on the map and in the world. The Veil story sets it once the Three Echoes are down (r13_echoes_down); the dev tools can set it too. The sim only reads it.`},{id:`moon_dawn`,by:`sim`,note:`The Battle of the Dawn is on: the Architect's Moon shows itself (worldgen optionals, storyFlag). The Sanctum story sets it once the region's objectives are done (r12_ready); the dev tools can set it too. The sim only reads it.`},{id:`duel_won:*`,by:`sim`,note:`A banter duel was won, by duel id (sim/story-duels.ts).`},{id:`left_freed:*`,note:`The pilot left a liberated region, by region id (rNN_left_freed): the next time they come back, a local tells how life goes on there (rNN_return, F5-07).`},{id:`compass`,note:`Vael gave the pilot the compass (r00.compass). Half of main_home; opens treasure_1.`},{id:`met_dagny`,note:`The pilot spoke with Commander Dagny (r00.dagny). Half of main_home; opens coal_0.`},{id:`needle_delivered`,note:`The Needle was handed to Vael (tre.s1): completes treasure_1.`},{id:`architect_named`,note:`Kesh names the Architect when the Lumen Market is freed (act II, region 5, midpoint turn 2; Q17). Until then he is «Unknown» everywhere (FB11-START-02).`},{id:`met_architect`,note:`SCENE 1 was played or skipped.`,keep:`Record of the opening: the act I tests and the dev saves check it.`},{id:`registered`,note:`The capsule was entered in Origin's registry (r00.registry). Reserved for the turn of act IV.`,keep:`Seed of the turn of act IV: the registry is now an optional dialog on the second visit (lore pacing, 2026-12-18).`},{id:`freighter_seen`,note:`The same freighter crossed twice (r00.freighter): Tuerca brings it up on a jump.`},{id:`met_raiders`,note:`The pilot entered the Vesper Seams (r01.arrive): opens the lunch-break line of an overheated weapon.`},{id:`ore_offered`,note:`Tolo offered the singing ore race (side_ore) by radio: the first new sector or entry into the Vesper Seams from level 2 (act1-script, r01.ore).`},{id:`loan_offered`,note:`The Host warned of the overdue book (side_loan) by radio: the first new sector or entry into the Deep from level 12 (act1-script, r03.book).`},{id:`serial_offered`,note:`The Sanctum beacons asked for the serial number (side_serial) by radio: a claimed point of interest or the first new sector of the Sanctum from level 92.`},{id:`lock_note`,note:`The note inside the lock rock was read (r01.lock).`,keep:`Seed of the cycle (GDD 15 §2): its payoff belongs to the ending, which David decides (Q2).`},{id:`sued`,note:`The Choir's plagiarism claim arrived (r02.plagiarism): Tuerca brings it up on a jump.`},{id:`archive_seen`,note:`The Archive (SCENE 2): from here the fragments read straight. Set when the Archivist falls and again when the scene closes.`},{id:`act1_done`,note:`The third port of act I is free (sig.lib3).`,keep:"Record of act I: the tests and the dev save «story_act1_done» check it; the script reads `act` instead."},{id:`nox1_stung`,note:`Nox lost the first banter duel: the after-duel lines tell it (nox_after_won / nox_after_lost). The edge in the fight is for game-designer.`},{id:`met_ondra`,note:"Ondra was met once: her next entrance uses the `again` line (boss.mine.030)."},{id:`met_glacia`,note:`Glacia was met once (boss.crystal.030).`},{id:`met_archivist`,note:`The Mute Archivist was met once (boss.deep.030).`},{id:`heard_retort_1b`,note:`A rescued pilot already told retort 1 (nox.learn1b): two events lead to the same lines.`},{id:`heard_retort_2a`,note:`The Choir already traded retort 2 on the radio (nox.learn2a): two events lead to the same lines.`},{id:`met_pira`,note:"Pira was met once: her next entrance uses the `again` line (boss.ember.030)."},{id:`met_kesh`,note:`Baron Kesh was met once (boss.crossing.030).`},{id:`met_volta`,note:`Volta was met once (boss.tempest.030).`},{id:`met_ferro`,note:`Admiral Ferro was met once (boss.yards.030).`},{id:`met_talasa`,note:`Thalassa was met once (boss.reef.030).`},{id:`shark_rumor_1`,keep:`Read by the sim, not the story: boss-scripts.json glass_shark grow.`,note:`The pilot heard the first rumour of the Glass Shark in the Reef port (side_shark offer, node 090). Each rumour is a size step of the shark (boss-scripts.json glass_shark grow, ranks-and-semibosses.md 7.1).`},{id:`shark_rumor_2`,keep:`Read by boss-scripts.json glass_shark grow.`,note:`The second rumour of the Glass Shark (accepting side_shark): sixty metres now.`},{id:`shark_rumor_3`,keep:`Read by boss-scripts.json glass_shark grow.`,note:`The third rumour of the Glass Shark (meeting it with side_shark open): it swallowed a station. It grows from its next appearance on.`},{id:`met_chimera`,note:`The Prismatic Chimera was met once (boss.prism.030).`},{id:`met_nemesia`,note:`Nemesia was met once (boss.graveyard.030).`},{id:`nox_capsule`,note:`SCENE «the capsule» was seen: Nox knows he is an Echo (midpoint turn 4). Read by the Veil.`},{id:`met_gravida`,note:`Gravida was met once (boss.maw.030).`},{id:`moon_hangars`,note:`The Architect's Moon reached its hangar phase (Battle of Dawn, phase 2).`},{id:`moon_down`,note:`The last weak point of the Architect's Moon fell: the Dawn Gate opens and the Architect comes out.`},{id:`echoes_down`,note:`The Three Echoes fell: the next boss of the Veil is the Echo of Galaiko.`},{id:`shell_found`,note:`The Shell of Galaiko, last step of the Treasure Trail, was picked up in the Veil. Read by the epilogue.`},{id:`score_delivered`,note:`Treasure route: step 2 done (The Star Score).`},{id:`mask_delivered`,note:`Treasure route: step 3 done (The Corsair's Mask).`},{id:`sextant_delivered`,note:`Treasure route: step 4 done (The Livecrystal Sextant).`},{id:`egg_found`,note:`Treasure route: step 5 done (The Leviathan Egg).`},{id:`musicbox_found`,note:`Treasure route: step 6 done (The Precursor Music Box).`},{id:`tear_delivered`,note:`Treasure route: step 7 done (The Nebula Tear).`},{id:`horizon_delivered`,note:`Treasure route: step 8 done (The Horizon Shard).`},{id:`nox2_stung`,note:`Nox lost banter duel 2: he makes an excuse before his score (nox2_after). The edge in the fight is for game-designer.`},{id:`nox3_stung`,note:`Nox lost banter duel 3: he makes an excuse before his score (nox3_after). The edge in the fight is for game-designer.`},{id:`nox4_stung`,note:`Nox lost banter duel 4: he makes an excuse before his score (nox4_after). The edge in the fight is for game-designer.`},{id:`heard_retort_4`,note:`Retort 4 already heard (it is learnt once).`},{id:`heard_retort_5`,note:`Retort 5 already heard (it is learnt once).`},{id:`heard_retort_6`,note:`Retort 6 already heard (it is learnt once).`},{id:`heard_retort_7`,note:`Retort 7 already heard (it is learnt once).`},{id:`heard_retort_8`,note:`Retort 8 already heard (it is learnt once).`},{id:`heard_retort_9`,note:`Retort 9 already heard (it is learnt once).`},{id:`heard_retort_10`,note:`Retort 10 already heard (it is learnt once).`},{id:`heard_retort_11`,note:`Retort 11 already heard (it is learnt once).`}],choices:[{id:`ondra`,note:`Act I, Vesper Seams: let Ondra go or seize her refinery.`,options:[{id:`release`,action:`st.r01.choice.010`,effect:`st.r01.choice.020`},{id:`seize`,action:`st.r01.choice.030`,effect:`st.r01.choice.040`,do:[{credits:`ondra_seize_credits`}]}]},{id:`korva_debt`,note:`Treasure route: forgive Korva's debt or keep it.`,options:[{id:`forgive`,action:`st.r05.choice.010`,effect:`st.r05.choice.020`},{id:`keep`,action:`st.r05.choice.030`,effect:`st.r05.choice.040`,do:[{credits:`korva_keep_credits`}]}]},{id:`ferro_fleet`,note:`Act II, Blackiron Yards: sink Ferro's fleet or hand it to the coalition.`,options:[{id:`sink`,action:`st.r07.choice.010`,effect:`st.r07.choice.020`},{id:`coalition`,action:`st.r07.choice.030`,effect:`st.r07.choice.040`,do:[{allyJoin:`battleship`}]}]},{id:`architect`,note:`Sanctum: listen to the Architect or shoot.`,options:[{id:`listen`,action:`st.r12.choice.010`,effect:`st.r12.choice.020`},{id:`shoot`,action:`st.r12.choice.030`,effect:`st.r12.choice.040`}]},{id:`nox`,note:`Duel at the Graveyard: spare Nox or let him fall.`,options:[{id:`spare`,action:`st.r10.choice.010`,effect:`st.r10.choice.020`,do:[{allyJoin:`nox`}]},{id:`drop`,action:`st.r10.choice.030`,effect:`st.r10.choice.040`}]},{id:`garra_sisters`,note:`The Garra sisters: which one is left standing. Rue (elder) or Pip (younger).`,options:[{id:`elder`,action:`st.r05.garra.choice.010`,effect:`st.r05.garra.choice.020`},{id:`younger`,action:`st.r05.garra.choice.030`,effect:`st.r05.garra.choice.040`}]},{id:`ending`,note:`The Veil: plant the Seed (path A) or take the Architect's place (path B).`,options:[{id:`plant`,action:`st.r13.choice.010`,effect:`st.r13.choice.020`},{id:`replace`,action:`st.r13.choice.030`,effect:`st.r13.choice.040`}]},{id:`first_broadcast`,note:`Path B: which first warning the pilot broadcasts.`,options:[{id:`1`,action:`st.r13b.choice.010`,effect:`st.r13b.choice.020`},{id:`2`,action:`st.r13b.choice.030`,effect:`st.r13b.choice.040`},{id:`3`,action:`st.r13b.choice.050`,effect:`st.r13b.choice.060`}]}]},u={mail:[{id:`registry`,subject:`st.mail.registry.010`,signature:`st.mail.registry.050`,rows:[{line:`st.mail.registry.020`,tags:[`gag`]},{line:`st.mail.registry.030`,tags:[`gag`]},{line:`st.mail.registry.040`,tags:[`gag`]}]},{id:`tow`,subject:`st.mail.tow.010`,signature:`st.mail.tow.050`,rows:[{line:`st.mail.tow.020`,tags:[`gag`],ctx:`Línea canónica: «Remolque: 40 cr.»`},{line:`st.mail.tow.030`,tags:[`gag`]},{line:`st.mail.tow.040`,tags:[`gag`]}]},{id:`vael2`,subject:`st.mail.vael2.010`,signature:`st.mail.vael2.050`,rows:[{line:`st.mail.vael2.020`,tags:[`gag`]},{line:`st.mail.vael2.030`,tags:[`gag`]},{line:`st.mail.vael2.040`,tags:[`gag`]}]},{id:`needle`,subject:`st.mail.needle.010`,signature:`st.mail.needle.050`,rows:[{line:`st.mail.needle.020`,tags:[`gag`]},{line:`st.mail.needle.030`,tags:[`gag`]},{line:`st.mail.needle.040`,tags:[`gag`]}]},{id:`plagiarism`,subject:`st.mail.plagiarism.010`,signature:`st.mail.plagiarism.060`,rows:[{line:`st.mail.plagiarism.020`,tags:[`gag`]},{line:`st.mail.plagiarism.030`,tags:[`gag`]},{line:`st.mail.plagiarism.040`,tags:[`gag`]},{line:`st.mail.plagiarism.050`,tags:[`gag`]}]},{id:`plagiarism2`,subject:`st.mail.plagiarism2.010`,signature:`st.mail.plagiarism2.050`,rows:[{line:`st.mail.plagiarism2.020`,tags:[`gag`]},{line:`st.mail.plagiarism2.030`,tags:[`gag`]},{line:`st.mail.plagiarism2.040`,tags:[`gag`]}]},{id:`mott`,subject:`st.mail.mott.010`,signature:`st.mail.mott.050`,rows:[{line:`st.mail.mott.020`,tags:[`serious`]},{line:`st.mail.mott.030`,tags:[`serious`]},{line:`st.mail.mott.040`,tags:[`serious`]}]},{id:`union`,subject:`st.mail.union.010`,signature:`st.mail.union.050`,rows:[{line:`st.mail.union.020`,tags:[`gag`]},{line:`st.mail.union.030`,tags:[`gag`]},{line:`st.mail.union.040`,tags:[`gag`]}]},{id:`ondra`,subject:`st.mail.ondra.010`,signature:`st.mail.ondra.050`,when:{choice:`ondra`,is:`release`},rows:[{line:`st.mail.ondra.020`,tags:[`payoff`]},{line:`st.mail.ondra.030`,tags:[`payoff`]},{line:`st.mail.ondra.040`,tags:[`payoff`]}]},{id:`nox`,subject:`st.mail.nox.010`,signature:`st.mail.nox.050`,rows:[{line:`st.mail.nox.020`,tags:[`gag`]},{line:`st.mail.nox.030`,tags:[`gag`]},{line:`st.mail.nox.040`,tags:[`gag`]}]},{id:`loan`,subject:`st.mail.loan.010`,signature:`st.mail.loan.050`,rows:[{line:`st.mail.loan.020`,tags:[`gag`]},{line:`st.mail.loan.030`,tags:[`gag`]},{line:`st.mail.loan.040`,tags:[`gag`]}]},{id:`dagny`,subject:`st.mail.dagny.010`,signature:`st.mail.dagny.060`,rows:[{line:`st.mail.dagny.020`,when:{missionDone:`coal_1`},tags:[`gag`]},{line:`st.mail.dagny.030`,when:{not:{missionDone:`coal_1`}},tags:[`gag`]},{line:`st.mail.dagny.040`,tags:[`gag`]},{line:`st.mail.dagny.050`,tags:[`gag`]}]},{id:`invoice2`,subject:`st.mail.invoice2.010`,signature:`st.mail.invoice2.050`,rows:[{line:`st.mail.invoice2.020`,tags:[`gag`]},{line:`st.mail.invoice2.030`,tags:[`gag`]},{line:`st.mail.invoice2.040`,tags:[`gag`]}]},{id:`invoice3`,subject:`st.mail.invoice3.010`,signature:`st.mail.invoice3.050`,rows:[{line:`st.mail.invoice3.020`,tags:[`gag`]},{line:`st.mail.invoice3.030`,tags:[`gag`]},{line:`st.mail.invoice3.040`,tags:[`gag`]}]},{id:`invoice4`,subject:`st.mail.invoice4.010`,signature:`st.mail.invoice4.050`,rows:[{line:`st.mail.invoice4.020`,tags:[`gag`]},{line:`st.mail.invoice4.030`,tags:[`gag`]},{line:`st.mail.invoice4.040`,tags:[`gag`]}]},{id:`korva_auction`,subject:`st.mail.korva_auction.010`,signature:`st.mail.korva_auction.050`,rows:[{line:`st.mail.korva_auction.020`,tags:[`gag`]},{line:`st.mail.korva_auction.030`,tags:[`gag`]},{line:`st.mail.korva_auction.040`,tags:[`gag`]}]},{id:`postcard`,subject:`st.mail.postcard.010`,signature:`st.mail.postcard.050`,rows:[{line:`st.mail.postcard.020`,tags:[`gag`]},{line:`st.mail.postcard.030`,tags:[`gag`]},{line:`st.mail.postcard.040`,tags:[`gag`]}]},{id:`pg_kesh_invoice`,subject:`st.mail.pg_kesh_invoice.010`,signature:`st.mail.pg_kesh_invoice.050`,rows:[{line:`st.mail.pg_kesh_invoice.020`,tags:[`gag`]},{line:`st.mail.pg_kesh_invoice.030`,tags:[`gag`]},{line:`st.mail.pg_kesh_invoice.040`,tags:[`gag`]}]},{id:`pg_dagny_report`,subject:`st.mail.pg_dagny_report.010`,signature:`st.mail.pg_dagny_report.050`,rows:[{line:`st.mail.pg_dagny_report.020`,tags:[`gag`]},{line:`st.mail.pg_dagny_report.030`,tags:[`gag`]},{line:`st.mail.pg_dagny_report.040`,tags:[`gag`]}]}]},d={region:`home`,act:1,mission:{id:`main_home`,title:`st.r00.main.010`,summary:`st.r00.main.020`},beats:[{id:`r00_raid_alarm`,on:{event:`raid`,option:`alarm`},do:[{queueTransmission:`r00_raid_alarm`}]},{id:`r00_raid_wave`,on:{event:`raid`,option:`wave`,n:1},do:[{queueTransmission:`r00_raid_wave`}]},{id:`r00_raid_wing`,on:{event:`raid`,option:`wing`},do:[{queueTransmission:`r00_raid_wing`}]},{id:`r00_raid_captain`,on:{event:`bossMet`,enemy:`gatecrasher`},do:[{queueScene:`scene_gatecrasher`},{queueTransmission:`r00_raid_captain`}]},{id:`r00_raid_door`,on:{event:`bossPhase`,enemy:`gatecrasher`},do:[{queueTransmission:`r00_raid_door`}]},{id:`r00_raid_won`,on:{event:`raid`,option:`won`},do:[{queueScene:`scene_raid_won`},{queueTransmission:`r00_raid_won`}]},{id:`r00_raid_held`,on:{event:`raid`,option:`held`},do:[{queueTransmission:`r00_raid_held`}]},{id:`r00_raid_signal`,on:{event:`raid`,option:`signal`},do:[{queueScene:`scene_raid_signal`},{queueTransmission:`r00_raid_signal`}]},{id:`r00_wake`,on:{event:`newGame`},do:[{queueScene:`scene_wake`}]},{id:`r00_origin`,on:{event:`docked`,port:`home`},do:[{codexUnlock:`origin`}]},{id:`r00_log`,on:{event:`enemyDefeated`},do:[{queueTransmission:`r00_log`}]},{id:`r00_freighter`,on:{event:`freighterTwice`},do:[{queueTransmission:`r00_freighter`}]},{id:`r00_joke`,on:{event:`jumpStarted`,region:`home`},do:[{queueTransmission:`r00_joke`}]},{id:`r00_leave`,on:{event:`regionLeft`,region:`home`},do:[{codexUnlock:`cluster`},{queueTransmission:`r00_leave`}]}],transmissions:[{id:`r00_raid_alarm`,chatter:`story`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r00.raid_alarm.010`},{id:`020`,speaker:`dagny`,line:`st.r00.raid_alarm.020`},{id:`030`,speaker:`tuerca`,line:`st.r00.raid_alarm.030`,tags:[`gag`]}]},{id:`r00_raid_wave`,chatter:`story`,nodes:[{id:`010`,speaker:`raider`,line:`st.r00.raid_wave.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r00.raid_wave.020`,tags:[`gag`]}]},{id:`r00_raid_wing`,chatter:`story`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r00.raid_wing.010`},{id:`020`,speaker:`tuerca`,line:`st.r00.raid_wing.020`,tags:[`gag`]}]},{id:`r00_raid_captain`,chatter:`story`,nodes:[{id:`010`,speaker:`gatecrasher`,line:`st.r00.raid_captain.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r00.raid_captain.020`,tags:[`gag`]}]},{id:`r00_raid_door`,chatter:`story`,nodes:[{id:`010`,speaker:`gatecrasher`,line:`st.r00.raid_door.010`,tags:[`gag`]}]},{id:`r00_raid_won`,chatter:`story`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r00.raid_won.010`},{id:`020`,speaker:`dagny`,line:`st.r00.raid_won.020`,tags:[`gag`]}]},{id:`r00_raid_held`,chatter:`story`,nodes:[{id:`010`,speaker:`raider`,line:`st.r00.raid_held.010`,tags:[`gag`]},{id:`020`,speaker:`dagny`,line:`st.r00.raid_held.020`,tags:[`gag`]}]},{id:`r00_raid_signal`,chatter:`story`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r00.raid_signal.010`},{id:`020`,speaker:`tuerca`,line:`st.r00.raid_signal.020`},{id:`030`,speaker:`architect`,line:`st.r00.raid_signal.030`,tags:[`gag`]}]},{id:`r00_log`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r00.log.010`,tags:[`gag`]}]},{id:`r00_freighter`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r00.freighter.010`,do:[{setFlag:`freighter_seen`}]},{id:`020`,speaker:`tuerca`,line:`st.r00.freighter.020`,tags:[`gag`]}]},{id:`r00_joke`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r00.joke.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r00.joke.020`,tags:[`gag`]}]},{id:`r00_leave`,nodes:[{id:`010`,speaker:`vael`,line:`st.r00.leave.010`},{id:`020`,speaker:`architect`,line:`st.r00.leave.020`},{id:`030`,speaker:`architect`,line:`st.r00.leave.030`,tags:[`gag`],ctx:`Línea canónica (biblia de humor §4.8), partida en dos tarjetas.`},{id:`040`,speaker:`tuerca`,line:`st.r00.leave.040`}]}],portDialogs:[{id:`r00_registry`,port:`home`,visit:2,nodes:[{id:`010`,speaker:`clerk`,line:`st.r00.registry.010`,tags:[`gag`]},{id:`020`,speaker:`clerk`,line:`st.r00.registry.020`,do:[{setFlag:`registered`}],tags:[`gag`],ctx:`«Como siempre» es la pista; no subrayar.`},{id:`030`,speaker:`tuerca`,line:`st.r00.registry.030`,tags:[`gag`]},{id:`040`,speaker:`clerk`,line:`st.r00.registry.040`,do:[{codexUnlock:`registry`},{sendMail:`registry`}],tags:[`gag`]}]},{id:`r00_compass`,port:`home`,auto:!0,nodes:[{id:`010`,speaker:`vael`,line:`st.r00.compass.010`,tags:[`serious`],ctx:`Dos pistas en una (§6.3). Lo dice sin darle importancia.`},{id:`020`,speaker:`vael`,line:`st.r00.compass.020`,do:[{setFlag:`compass`},{codexUnlock:`compass`}]},{id:`030`,speaker:`vael`,line:`st.r00.compass.030`},{id:`040`,speaker:`vael`,line:`st.r00.compass.040`,tags:[`gag`,`payoff`],ctx:`Línea canónica (GDD 15 §1.2). No tocar el ritmo.`},{id:`050`,speaker:`tuerca`,line:`st.r00.compass.050`},{id:`060`,speaker:`vael`,line:`st.r00.compass.060`,do:[{codexUnlock:`vael`},{sendMail:`tow`}],tags:[`gag`]}]},{id:`r00_dagny`,port:`home`,auto:!0,when:{flag:`compass`},nodes:[{id:`010`,speaker:`dagny`,line:`st.r00.dagny.010`,do:[{setFlag:`met_dagny`},{codexUnlock:`dagny`}],tags:[`gag`],ctx:`Línea canónica.`},{id:`020`,speaker:`tuerca`,line:`st.r00.dagny.020`},{id:`030`,speaker:`dagny`,line:`st.r00.dagny.030`},{id:`040`,speaker:`dagny`,line:`st.r00.dagny.040`},{id:`050`,speaker:`dagny`,line:`st.r00.dagny.050`}]},{id:`r00_cafe`,port:`home`,nodes:[{id:`010`,speaker:`barista`,line:`st.r00.cafe.010`,tags:[`gag`]},{id:`020`,speaker:`barista`,line:`st.r00.cafe.020`,tags:[`gag`],ctx:`El recuerdo más fuerte del primer piloto: no cambia entre ciclos.`},{id:`030`,speaker:`tuerca`,line:`st.r00.cafe.030`,tags:[`gag`]}]},{id:`r00_cafe_usual`,port:`home`,visit:4,nodes:[{id:`040`,speaker:`barista`,line:`st.r00.cafe.040`,tags:[`gag`],ctx:`Variante rara (1 de cada 4 visitas).`}]}],scenes:[{id:`scene_gatecrasher`,slate:{act:1,region:`home`,subjectKey:`enemy.gatecrasher`,kind:`encounter`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`scene_raid_won`,slate:{act:1,region:`home`,subjectKey:`raid.won`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`scene_raid_signal`,slate:{act:1,region:`home`,subjectKey:`raid.signal`,kind:`signal`,seconds:6},steps:[{type:`wait`,s:6}]},{id:`scene_wake`,do:[{setFlag:`met_architect`},{codexUnlock:`tuerca`}],steps:[{type:`fade`,film:`told`,to:`black`,s:0},{type:`fx`,film:`told`,cue:`pod_hum`},{type:`wait`,film:`told`,s:1.5},{type:`camera`,film:`told`,to:`pod`,zoom:2.2,ease:`out`,s:0},{type:`fade`,film:`told`,to:`clear`,s:2},{type:`actor`,film:`told`,id:`pod`,shape:`pod`,from:`drift_a`,to:`drift_b`,s:6},{type:`fx`,film:`told`,cue:`pod_open`,at:`pod`},{type:`actor`,film:`told`,id:`ship`,shape:`scout`,from:`pod`,to:`pod`,s:1},{type:`line`,film:`told`,speaker:`tuerca`,line:`st.r00.wake.010`,tags:[`gag`],ctx:`Primera línea del juego. Tono de formulario alegre.`},{type:`waitInput`,film:`told`},{type:`line`,film:`told`,speaker:`tuerca`,line:`st.r00.wake.020`,tags:[`payoff`]},{type:`waitInput`,film:`told`},{type:`camera`,film:`told`,to:`ilo`,zoom:.8,ease:`inOut`,s:3},{type:`fx`,film:`told`,cue:`signal_motif`},{type:`wait`,film:`told`,s:2},{type:`line`,film:`told`,speaker:`tuerca`,line:`st.r00.wake.030`,tags:[`payoff`],ctx:`Suena el motivo de 4 notas (fx signal_motif).`},{type:`waitInput`,film:`told`},{type:`fx`,film:`told`,cue:`architect_glitch`},{type:`line`,film:`told`,speaker:`architect`,line:`st.r00.wake.040`,tags:[`payoff`],ctx:`Glitch; corta la señal. Número alto sin explicar (§6.3).`},{type:`waitInput`,film:`told`},{type:`line`,film:`told`,speaker:`architect`,line:`st.r00.wake.050`,tags:[`payoff`],ctx:`Sorna de hermano mayor. Repite la lista de Tuerca: sabe lo que ella acaba de decir.`},{type:`waitInput`,film:`told`},{type:`fx`,film:`told`,cue:`signal_resume`},{type:`actor`,film:`after`,id:`ship`,shape:`scout`,from:`player`,to:`player`,s:0},{type:`fade`,film:`after`,to:`clear`,s:1},{type:`camera`,to:`ship`,zoom:1.4,ease:`inOut`,s:2},{type:`line`,speaker:`tuerca`,line:`st.r00.wake.060`,tags:[`gag`]},{type:`waitInput`},{type:`actor`,id:`tug`,shape:`hauler`,from:`edge_e`,to:`ship_side`,s:3},{type:`line`,speaker:`vael`,line:`st.r00.wake.070`,tags:[`payoff`],ctx:`«Otra»: ya hubo una. Seca, no hostil.`},{type:`waitInput`},{type:`line`,speaker:`vael`,line:`st.r00.wake.080`,tags:[`gag`],ctx:`Planta el gag de las facturas.`},{type:`waitInput`},{type:`fx`,cue:`tow_beam`,at:`ship`},{type:`actor`,id:`tug`,to:`port_home`,s:4},{type:`actor`,id:`ship`,to:`port_home`,s:4},{type:`camera`,to:`port_home`,zoom:1,ease:`inOut`,s:4},{type:`line`,speaker:`tuerca`,line:`st.r00.wake.090`,tags:[`payoff`]},{type:`waitInput`},{type:`fade`,to:`black`,s:1.5}]}],stories:[{id:`side_home`,title:`st.r00.scrap.010`,missions:[{id:`scrap_wings`,title:`st.r00.scrap.010`,summary:`st.r00.scrap.020`}],beats:[{id:`scrap_start`,on:{event:`sceneDone`,scene:`scene_wake`},do:[{startMission:`scrap_wings`},{queueTransmission:`scrap_offer`}]},{id:`scrap_done`,on:{event:`missionDone`,mission:`scrap_wings`},do:[{queueTransmission:`scrap_done`}]}],transmissions:[{id:`scrap_offer`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.r00.scrap.030`,ctx:`FB11-START-04: la primera misión, en calma.`},{id:`040`,speaker:`tuerca`,line:`st.r00.scrap.040`,tags:[`gag`]}]},{id:`scrap_done`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.r00.scrap.050`},{id:`060`,speaker:`tuerca`,line:`st.r00.scrap.060`,tags:[`gag`]}]}]}]},f={region:`mine`,act:1,mission:{id:`main_mine`,title:`st.r01.main.010`,summary:`st.r01.main.020`},beats:[{id:`r01_arrive`,on:{event:`regionEntered`,region:`mine`},do:[{queueTransmission:`r01_arrive`}]},{id:`r01_lock`,on:{event:`lockRockOpened`,region:`mine`},do:[{queueTransmission:`r01_lock`}]},{id:`r01_hum`,on:{event:`calm`,region:`mine`},do:[{queueTransmission:`r01_hum`}]},{id:`r01_ready`,on:{event:`liberationReady`,region:`mine`},do:[{queueTransmission:`r01_ready`}]},{id:`r01_boss_again`,on:{event:`bossMet`,port:`mine`},when:{flag:`met_ondra`},once:!1,order:-1,do:[{queueTransmission:`boss_mine_again`}]},{id:`r01_boss_met`,on:{event:`bossMet`,port:`mine`},do:[{setFlag:`met_ondra`},{queueTransmission:`boss_mine_intro`}]},{id:`r01_boss_phase`,on:{event:`bossPhase`,port:`mine`},do:[{queueTransmission:`boss_mine_phase`}]},{id:`r01_boss_reset`,on:{event:`bossReset`,port:`mine`},once:!1,do:[{queueTransmission:`boss_mine_reset`}]},{id:`r01_boss_down`,on:{event:`bossDefeated`,port:`mine`},do:[{codexUnlock:`ondra`},{queueTransmission:`boss_mine_defeat`},{queueScene:`scene_ondra`}]},{id:`r01_released`,on:{event:`choiceMade`,choice:`ondra`,option:`release`},do:[{queueTransmission:`r01_released`}]},{id:`r01_seized`,on:{event:`choiceMade`,choice:`ondra`,option:`seize`},do:[{queueTransmission:`r01_seized`}]},{id:`r01_freed`,on:{event:`portLiberated`,port:`mine`},order:40,do:[{queueTransmission:`r01_freed`}]},{id:`r01_left_freed`,on:{event:`regionLeft`,region:`mine`},when:{liberated:`mine`},do:[{setFlag:`left_freed:mine`}]},{id:`r01_return`,on:{event:`regionEntered`,region:`mine`},when:{flag:`left_freed:mine`},do:[{codexUnlock:`raiders`},{queueTransmission:`r01_return`}]}],transmissions:[{id:`r01_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r01.arrive.010`,do:[{setFlag:`met_raiders`},{codexUnlock:`seams`}],tags:[`gag`]},{id:`020`,speaker:`dagny`,line:`st.r01.arrive.020`}]},{id:`r01_hum`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r01.hum.010`}]},{id:`r01_lock`,nodes:[{id:`010`,speaker:`note`,line:`st.r01.lock.010`,kind:`codex`,do:[{setFlag:`lock_note`},{codexUnlock:`lock_rocks`}],tags:[`serious`],ctx:`Texto canónico. Sin firma.`},{id:`020`,speaker:`tuerca`,line:`st.r01.lock.020`}]},{id:`r01_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r01.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r01.ready.020`}]},{id:`boss_mine_intro`,nodes:[{id:`020`,speaker:`ondra`,line:`st.boss.mine.020`,kind:`radio`,tags:[`gag`]}]},{id:`boss_mine_again`,nodes:[{id:`030`,speaker:`ondra`,line:`st.boss.mine.030`,kind:`radio`}]},{id:`boss_mine_phase`,nodes:[{id:`040`,speaker:`ondra`,line:`st.boss.mine.040`,kind:`radio`}]},{id:`boss_mine_reset`,nodes:[{id:`050`,speaker:`ondra`,line:`st.boss.mine.050`,kind:`radio`}]},{id:`boss_mine_defeat`,nodes:[{id:`060`,speaker:`ondra`,line:`st.boss.mine.060`,kind:`radio`}]},{id:`r01_released`,nodes:[{id:`010`,speaker:`ondra`,line:`st.r01.released.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r01.released.020`}]},{id:`r01_seized`,nodes:[{id:`010`,speaker:`ondra`,line:`st.r01.seized.010`},{id:`020`,speaker:`tuerca`,line:`st.r01.seized.020`}]},{id:`r01_freed`,nodes:[{id:`010`,speaker:`architect`,line:`st.r01.freed.010`},{id:`020`,speaker:`architect`,line:`st.r01.freed.020`,tags:[`gag`]}]},{id:`r01_return`,nodes:[{id:`010`,speaker:`tolo`,line:`st.r01.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r01.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r01_port`,port:`mine`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`brea`,line:`st.r01.port.010`},{id:`020`,speaker:`brea`,line:`st.r01.port.020`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r01.port.030`,do:[{codexUnlock:`singing_ore`}]}]},{id:`r01_node`,port:`mine`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`brea`,line:`st.r01.node.010`},{id:`020`,speaker:`brea`,line:`st.r01.node.020`},{id:`030`,speaker:`tuerca`,line:`st.r01.node.030`,do:[{codexUnlock:`nodes`}]}]},{id:`r01_after`,port:`mine`,auto:!0,visit:3,nodes:[{id:`010`,speaker:`brea`,line:`st.r01.after.010`,when:{choice:`ondra`,is:`release`},tags:[`payoff`]},{id:`020`,speaker:`brea`,line:`st.r01.after.020`,when:{choice:`ondra`,is:`seize`},tags:[`serious`]},{id:`030`,speaker:`brea`,line:`st.r01.after.030`,when:{not:{missionDone:`side_mott`}},do:[{startMission:`side_mott`}]}]}],scenes:[{id:`scene_ondra`,slate:{act:1,region:`mine`,subjectKey:`st.boss.mine.010`,kind:`victory`,seconds:6,continueScene:!0},steps:[{type:`actor`,id:`ondra`,shape:`warden`,s:0},{type:`camera`,to:`ondra`,zoom:1.5,ease:`out`,s:1},{type:`line`,speaker:`ondra`,line:`st.r01.plea.010`},{type:`waitInput`},{type:`actor`,id:`cargo`,shape:`hauler`,from:`port_mine`,to:`ondra_side`,s:2},{type:`line`,speaker:`ondra`,line:`st.r01.plea.020`,tags:[`serious`],ctx:`La verdad que sale: no es mala, es empresaria.`},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r01.plea.030`},{type:`waitInput`},{type:`choice`,id:`ondra`},{type:`actor`,id:`ondra`,to:`edge_w`,s:2,when:{choice:`ondra`,is:`release`}},{type:`actor`,id:`cargo`,to:`edge_w`,s:2,when:{choice:`ondra`,is:`release`}},{type:`actor`,id:`cargo`,to:`ship`,s:2,when:{choice:`ondra`,is:`seize`}},{type:`fade`,to:`clear`,s:.5}]}],stories:[{id:`side_ore`,title:`st.r01.ore.010`,missions:[{id:`side_ore`,title:`st.r01.ore.010`,summary:`st.r01.ore.020`}],beats:[{id:`side_ore_heard_sector`,on:{event:`sectorDiscovered`,region:`mine`},when:{all:[{level:{gte:2}},{not:{flag:`ore_offered`}},{not:{missionDone:`side_ore`}}]},do:[{setFlag:`ore_offered`},{queueTransmission:`ore_offer`}]},{id:`side_ore_heard_enter`,on:{event:`regionEntered`,region:`mine`},when:{all:[{level:{gte:2}},{not:{flag:`ore_offered`}},{not:{missionDone:`side_ore`}}]},do:[{setFlag:`ore_offered`},{queueTransmission:`ore_offer`}]}],transmissions:[{id:`ore_offer`,nodes:[{id:`030`,speaker:`tolo`,line:`st.r01.ore.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`tolo`,line:`st.r01.ore.040`,kind:`radio`,tags:[`gag`],ctx:`El silencio del Eco, interpretado a su favor (R5).`},{id:`050`,speaker:`tolo`,line:`st.r01.ore.050`,kind:`radio`,do:[{startMission:`side_ore`}],tags:[`gag`]}]},{id:`ore_first`,nodes:[{id:`060`,speaker:`tuerca`,line:`st.r01.ore.060`,kind:`radio`,tags:[`gag`]}]},{id:`ore_raiders`,nodes:[{id:`070`,speaker:`raider`,line:`st.r01.ore.070`,kind:`radio`,tags:[`gag`]}]},{id:`ore_half`,nodes:[{id:`080`,speaker:`tuerca`,line:`st.r01.ore.080`,kind:`radio`,tags:[`gag`]}]},{id:`ore_close`,nodes:[{id:`090`,speaker:`tolo`,line:`st.r01.ore.090`,kind:`radio`,do:[{codexUnlock:`singing_ore`}],tags:[`gag`]},{id:`100`,speaker:`tuerca`,line:`st.r01.ore.100`,kind:`radio`,tags:[`serious`]},{id:`110`,speaker:`tuerca`,line:`st.r01.ore.110`,kind:`radio`,tags:[`gag`]}]}]},{id:`side_mott`,title:`st.r01.mott.010`,missions:[{id:`side_mott`,title:`st.r01.mott.010`,summary:`st.r01.mott.020`}],beats:[{id:`mott_accepted`,on:{event:`missionAccepted`,mission:`side_mott`},do:[{queueTransmission:`mott_offer`}]},{id:`mott_fake`,on:{event:`bossMet`,enemy:`mott`},when:{not:{missionDone:`side_mott`}},do:[{queueTransmission:`mott_fake`}]},{id:`mott_crew`,on:{event:`bossPhase`,enemy:`mott`},do:[{queueTransmission:`mott_crew`}]},{id:`mott_done`,on:{event:`missionDone`,mission:`side_mott`},do:[{queueTransmission:`mott_close`},{codexUnlock:`mott`},{queueDialog:`mott_hat`}]}],transmissions:[{id:`mott_offer`,nodes:[{id:`030`,speaker:`mott`,line:`st.r01.mott.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`mott`,line:`st.r01.mott.040`,kind:`radio`,tags:[`gag`]},{id:`050`,speaker:`mott`,line:`st.r01.mott.050`,kind:`radio`,tags:[`gag`]},{id:`060`,speaker:`mott`,line:`st.r01.mott.060`,kind:`radio`,tags:[`wink:firefly`,`serious`],ctx:`Línea canónica. Ternura, no chiste.`}]},{id:`mott_fake`,nodes:[{id:`070`,speaker:`mott`,line:`st.r01.mott.070`,kind:`radio`,tags:[`gag`]},{id:`080`,speaker:`tuerca`,line:`st.r01.mott.080`,kind:`radio`,tags:[`gag`]}]},{id:`mott_crew`,nodes:[{id:`090`,speaker:`raider`,line:`st.r01.mott.090`,kind:`radio`,tags:[`gag`]},{id:`100`,speaker:`mott`,line:`st.r01.mott.100`,kind:`radio`,tags:[`gag`]}]},{id:`mott_close`,nodes:[{id:`110`,speaker:`mott`,line:`st.r01.mott.110`,kind:`radio`,tags:[`gag`]},{id:`120`,speaker:`tuerca`,line:`st.r01.mott.120`,kind:`radio`,tags:[`gag`]}]}],portDialogs:[{id:`mott_hat`,port:`mine`,queued:!0,nodes:[{id:`130`,speaker:`mottmom`,line:`st.r01.mott.130`,tags:[`gag`]},{id:`140`,speaker:`mottmom`,line:`st.r01.mott.140`,do:[{sendMail:`mott`}],tags:[`serious`],ctx:`La verdad que sale. Sin remate.`}]}]}]},p={region:`crystal`,act:1,mission:{id:`main_crystal`,title:`st.r02.main.010`,summary:`st.r02.main.020`},beats:[{id:`r02_arrive`,on:{event:`regionEntered`,region:`crystal`},do:[{queueTransmission:`r02_arrive`}]},{id:`r02_plagiarism`,on:{event:`jumpStarted`,region:`crystal`},do:[{queueTransmission:`r02_plagiarism`}]},{id:`r02_ready`,on:{event:`liberationReady`,region:`crystal`},do:[{queueTransmission:`r02_ready`}]},{id:`r02_boss_again`,on:{event:`bossMet`,port:`crystal`},when:{flag:`met_glacia`},once:!1,order:-1,do:[{queueTransmission:`boss_crystal_again`}]},{id:`r02_boss_met`,on:{event:`bossMet`,port:`crystal`},do:[{setFlag:`met_glacia`},{queueTransmission:`boss_crystal_intro`}]},{id:`r02_boss_phase`,on:{event:`bossPhase`,port:`crystal`},do:[{queueTransmission:`boss_crystal_phase`}]},{id:`r02_boss_reset`,on:{event:`bossReset`,port:`crystal`},once:!1,do:[{queueTransmission:`boss_crystal_reset`}]},{id:`r02_boss_down`,on:{event:`bossDefeated`,port:`crystal`},do:[{codexUnlock:`glacia`},{queueTransmission:`boss_crystal_defeat`}]},{id:`r02_freed`,on:{event:`portLiberated`,port:`crystal`},order:40,do:[{queueTransmission:`r02_freed`},{codexUnlock:`plagiarism`},{sendMail:`plagiarism2`}]},{id:`r02_left_freed`,on:{event:`regionLeft`,region:`crystal`},when:{liberated:`crystal`},do:[{setFlag:`left_freed:crystal`}]},{id:`r02_return`,on:{event:`regionEntered`,region:`crystal`},when:{flag:`left_freed:crystal`},do:[{codexUnlock:`choir`},{queueTransmission:`r02_return`}]}],transmissions:[{id:`r02_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r02.arrive.010`,do:[{codexUnlock:`rim`}]},{id:`020`,speaker:`choir`,line:`st.r02.arrive.020`,tags:[`gag`]}]},{id:`r02_plagiarism`,nodes:[{id:`010`,speaker:`solfa`,line:`st.r02.plagiarism.010`,do:[{setFlag:`sued`},{sendMail:`plagiarism`}]},{id:`020`,speaker:`tuerca`,line:`st.r02.plagiarism.020`},{id:`030`,speaker:`tuerca`,line:`st.r02.plagiarism.030`,tags:[`gag`]}]},{id:`r02_ready`,nodes:[{id:`010`,speaker:`glacia`,line:`st.r02.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r02.ready.020`}]},{id:`boss_crystal_intro`,nodes:[{id:`020`,speaker:`glacia`,line:`st.boss.crystal.020`,kind:`radio`,ctx:`Línea canónica.`}]},{id:`boss_crystal_again`,nodes:[{id:`030`,speaker:`glacia`,line:`st.boss.crystal.030`,kind:`radio`}]},{id:`boss_crystal_phase`,nodes:[{id:`040`,speaker:`glacia`,line:`st.boss.crystal.040`,kind:`radio`}]},{id:`boss_crystal_reset`,nodes:[{id:`050`,speaker:`glacia`,line:`st.boss.crystal.050`,kind:`radio`}]},{id:`boss_crystal_defeat`,nodes:[{id:`060`,speaker:`glacia`,line:`st.boss.crystal.060`,kind:`radio`,tags:[`serious`]}]},{id:`r02_freed`,nodes:[{id:`010`,speaker:`architect`,line:`st.r02.freed.010`},{id:`020`,speaker:`architect`,line:`st.r02.freed.020`,tags:[`gag`]}]},{id:`r02_return`,nodes:[{id:`010`,speaker:`solfa`,line:`st.r02.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r02.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r02_port`,port:`crystal`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`choir`,line:`st.r02.port.010`,tags:[`serious`],ctx:`«Eco» a propósito; es la única vez en el acto I.`},{id:`020`,speaker:`solfa`,line:`st.r02.port.020`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r02.port.030`},{id:`040`,speaker:`solfa`,line:`st.r02.port.040`}]},{id:`r02_node`,port:`crystal`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`choir`,line:`st.r02.node.010`},{id:`020`,speaker:`choir`,line:`st.r02.node.020`},{id:`030`,speaker:`tuerca`,line:`st.r02.node.030`}]},{id:`r02_after`,port:`crystal`,auto:!0,visit:3,nodes:[{id:`010`,speaker:`choir`,line:`st.r02.after.010`},{id:`020`,speaker:`choir`,line:`st.r02.after.020`,tags:[`serious`]}]}],stories:[{id:`side_soloist`,title:`st.r02.solo.010`,missions:[{id:`side_soloist`,title:`st.r02.solo.010`,summary:`st.r02.solo.020`}],beats:[{id:`solo_phase`,on:{event:`bossPhase`,enemy:`harrier`},when:{not:{missionDone:`side_soloist`}},do:[{queueTransmission:`solo_fight`}]},{id:`solo_offer`,on:{event:`docked`,port:`crystal`},when:{all:[{level:{gte:8}},{not:{missionDone:`side_soloist`}}]},do:[{queueTransmission:`solo_offer`}]},{id:`solo_sight`,on:{event:`bossMet`,enemy:`harrier`},when:{not:{missionDone:`side_soloist`}},do:[{queueTransmission:`solo_sight`}]},{id:`solo_done`,on:{event:`missionDone`,mission:`side_soloist`},do:[{queueTransmission:`solo_defeated`},{queueTransmission:`solo_return`}]}],transmissions:[{id:`solo_offer`,nodes:[{id:`030`,speaker:`lira`,line:`st.r02.solo.030`,kind:`radio`},{id:`040`,speaker:`lira`,line:`st.r02.solo.040`,kind:`radio`,tags:[`serious`]},{id:`050`,speaker:`lira`,line:`st.r02.solo.050`,kind:`radio`},{id:`060`,speaker:`tuerca`,line:`st.r02.solo.060`,kind:`radio`,do:[{startMission:`side_soloist`}]}]},{id:`solo_sight`,nodes:[{id:`070`,speaker:`tuerca`,line:`st.r02.solo.070`,kind:`radio`}]},{id:`solo_fight`,nodes:[{id:`080`,speaker:`choir`,line:`st.r02.solo.080`,kind:`radio`}]},{id:`solo_defeated`,nodes:[{id:`090`,speaker:`tuerca`,line:`st.r02.solo.090`,kind:`radio`,do:[{codexUnlock:`harrier`}]}]},{id:`solo_return`,nodes:[{id:`100`,speaker:`lira`,line:`st.r02.solo.100`,kind:`radio`,ctx:`EN: la nota la = A. Única línea hablada.`},{id:`110`,speaker:`lira`,line:`st.r02.solo.110`,kind:`radio`,tags:[`serious`]},{id:`120`,speaker:`tuerca`,line:`st.r02.solo.120`,kind:`radio`}]}]}]},m={region:`deep`,act:1,mission:{id:`main_deep`,title:`st.r03.main.010`,summary:`st.r03.main.020`},beats:[{id:`r03_arrive`,on:{event:`regionEntered`,region:`deep`},do:[{queueTransmission:`r03_arrive`}]},{id:`r03_ready`,on:{event:`liberationReady`,region:`deep`},do:[{queueTransmission:`r03_ready`}]},{id:`r03_boss_again`,on:{event:`bossMet`,port:`deep`},when:{flag:`met_archivist`},once:!1,order:-1,do:[{queueTransmission:`boss_deep_again`}]},{id:`r03_boss_met`,on:{event:`bossMet`,port:`deep`},do:[{setFlag:`met_archivist`},{queueTransmission:`boss_deep_intro`}]},{id:`r03_boss_phase`,on:{event:`bossPhase`,port:`deep`},do:[{queueTransmission:`boss_deep_phase`}]},{id:`r03_boss_reset`,on:{event:`bossReset`,port:`deep`},once:!1,do:[{queueTransmission:`boss_deep_reset`}]},{id:`r03_boss_down`,on:{event:`bossDefeated`,port:`deep`},do:[{codexUnlock:`archivist`},{queueTransmission:`boss_deep_defeat`},{setFlag:`archive_seen`},{queueScene:`scene_archive`}]},{id:`r03_after`,on:{event:`portLiberated`,port:`deep`},order:20,do:[{queueTransmission:`r03_after`}]},{id:`r03_left_freed`,on:{event:`regionLeft`,region:`deep`},when:{liberated:`deep`},do:[{setFlag:`left_freed:deep`}]},{id:`r03_return`,on:{event:`regionEntered`,region:`deep`},when:{flag:`left_freed:deep`},do:[{codexUnlock:`host`},{queueTransmission:`r03_return`}]}],transmissions:[{id:`r03_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r03.arrive.010`,do:[{codexUnlock:`trench`}]},{id:`020`,speaker:`host`,line:`st.r03.arrive.020`,tags:[`gag`],ctx:`Los 900 años se guardan para la ESCENA 2 (paga).`},{id:`030`,speaker:`tuerca`,line:`st.r03.arrive.030`}]},{id:`r03_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r03.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r03.ready.020`}]},{id:`boss_deep_intro`,nodes:[{id:`020`,speaker:`archivist`,line:`st.boss.deep.020`,kind:`radio`}]},{id:`boss_deep_again`,nodes:[{id:`030`,speaker:`archivist`,line:`st.boss.deep.030`,kind:`radio`}]},{id:`boss_deep_phase`,nodes:[{id:`040`,speaker:`archivist`,line:`st.boss.deep.040`,kind:`radio`}]},{id:`boss_deep_reset`,nodes:[{id:`050`,speaker:`archivist`,line:`st.boss.deep.050`,kind:`radio`}]},{id:`boss_deep_defeat`,nodes:[{id:`060`,speaker:`archivist`,line:`st.boss.deep.060`,kind:`radio`,tags:[`serious`],ctx:`Silencio antes del golpe (R6).`}]},{id:`r03_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r03.after.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r03.after.020`,tags:[`serious`],ctx:`Avisa de que las traducciones buenas ya están (sin tutorial de botones).`}]},{id:`r03_return`,nodes:[{id:`010`,speaker:`folio`,line:`st.r03.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r03.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r03_port`,port:`deep`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`sigilo`,line:`st.r03.port.010`,ctx:`El silencio del Eco, por fin una virtud (R5).`},{id:`020`,speaker:`sigilo`,line:`st.r03.port.020`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r03.port.030`},{id:`040`,speaker:`sigilo`,line:`st.r03.port.040`}]},{id:`r03_node`,port:`deep`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`sigilo`,line:`st.r03.node.010`,tags:[`serious`],ctx:`Cada partida, otro mapa.`},{id:`020`,speaker:`sigilo`,line:`st.r03.node.020`},{id:`030`,speaker:`tuerca`,line:`st.r03.node.030`}]},{id:`r03_loan`,port:`deep`,auto:!0,visit:3,nodes:[{id:`010`,speaker:`sigilo`,line:`st.r03.loan.010`,tags:[`gag`]},{id:`020`,speaker:`sigilo`,line:`st.r03.loan.020`,do:[{sendMail:`loan`}],tags:[`gag`]}]}],scenes:[{id:`scene_archive`,slate:{act:1,region:`deep`,subjectKey:`cutscene.subject.archive`,kind:`revelation`,seconds:8,continueScene:!0},do:[{setFlag:`archive_seen`},{codexUnlock:`archive`}],steps:[{type:`fade`,to:`black`,s:.8},{type:`camera`,to:`archivist`,zoom:1.6,ease:`out`,s:0},{type:`fade`,to:`clear`,s:1.2},{type:`fx`,cue:`stamp`},{type:`line`,speaker:`archivist`,line:`st.r03.archive.010`},{type:`waitInput`},{type:`actor`,id:`shelves`,shape:`archive_shelf`,from:`archivist`,to:`archivist`,s:3},{type:`camera`,to:`shelves`,zoom:1,ease:`inOut`,s:3},{type:`line`,speaker:`tuerca`,line:`st.r03.archive.020`},{type:`waitInput`},{type:`fx`,cue:`record_open`},{type:`line`,speaker:`record`,line:`st.r03.archive.030`},{type:`waitInput`},{type:`fx`,cue:`record_open`},{type:`line`,speaker:`record`,line:`st.r03.archive.040`},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r03.archive.050`,tags:[`serious`],ctx:`Aquí se calla el humor.`},{type:`waitInput`},{type:`fx`,cue:`record_open`},{type:`line`,speaker:`record`,line:`st.r03.archive.060`},{type:`waitInput`},{type:`camera`,to:`loan_card`,zoom:2,ease:`in`,s:2},{type:`fx`,cue:`music_out`},{type:`line`,speaker:`record`,line:`st.r03.archive.070`,tags:[`payoff`]},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r03.archive.080`,ctx:`Línea canónica.`},{type:`waitInput`},{type:`wait`,s:2},{type:`line`,speaker:`architect`,line:`st.r03.archive.090`,tags:[`serious`],ctx:`Por primera vez sin bromear. Sin glitch: entra limpio. Sin número de aviso.`},{type:`waitInput`},{type:`wait`,s:1.5},{type:`fade`,to:`black`,s:2}]}],stories:[{id:`side_loan`,title:`st.r03.book.010`,missions:[{id:`side_loan`,title:`st.r03.book.010`,summary:`st.r03.book.020`}],beats:[{id:`side_loan_heard_sector`,on:{event:`sectorDiscovered`,region:`deep`},when:{all:[{level:{gte:12}},{not:{flag:`loan_offered`}},{not:{missionDone:`side_loan`}}]},do:[{setFlag:`loan_offered`},{queueTransmission:`book_offer`}]},{id:`side_loan_heard_enter`,on:{event:`regionEntered`,region:`deep`},when:{all:[{level:{gte:12}},{not:{flag:`loan_offered`}},{not:{missionDone:`side_loan`}}]},do:[{setFlag:`loan_offered`},{queueTransmission:`book_offer`}]}],transmissions:[{id:`book_offer`,nodes:[{id:`030`,speaker:`host`,line:`st.r03.book.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`host`,line:`st.r03.book.040`,kind:`radio`,tags:[`gag`]},{id:`050`,speaker:`tuerca`,line:`st.r03.book.050`,kind:`radio`,do:[{startMission:`side_loan`}],tags:[`gag`]}]},{id:`book_chase`,nodes:[{id:`060`,speaker:`folio`,line:`st.r03.book.060`,kind:`radio`,tags:[`gag`]},{id:`070`,speaker:`tuerca`,line:`st.r03.book.070`,kind:`radio`,tags:[`gag`]}]},{id:`book_caught`,nodes:[{id:`080`,speaker:`folio`,line:`st.r03.book.080`,kind:`radio`,tags:[`gag`]},{id:`090`,speaker:`tuerca`,line:`st.r03.book.090`,kind:`radio`,tags:[`gag`]}]},{id:`book_close`,nodes:[{id:`100`,speaker:`host`,line:`st.r03.book.100`,kind:`radio`,tags:[`gag`]}]}]},{id:`side_eye`,title:`st.r03.eye.010`,missions:[{id:`side_eye`,title:`st.r03.eye.010`,summary:`st.r03.eye.020`}],beats:[{id:`eye_sleeps`,on:{event:`bossPhase`,enemy:`sleepless_eye`},when:{not:{missionDone:`side_eye`}},do:[{queueTransmission:`eye_joke`},{queueTransmission:`eye_asleep`}]},{id:`eye_met`,on:{event:`bossMet`,enemy:`sleepless_eye`},when:{not:{missionDone:`side_eye`}},do:[{queueTransmission:`eye_entry`},{queueTransmission:`eye_phase1`}]},{id:`eye_done`,on:{event:`missionDone`,mission:`side_eye`},do:[{queueTransmission:`eye_defeat`}]}],transmissions:[{id:`eye_entry`,nodes:[{id:`030`,speaker:`eye`,line:`st.r03.eye.030`,kind:`radio`,do:[{startMission:`side_eye`}]}]},{id:`eye_phase1`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.r03.eye.040`,kind:`radio`}]},{id:`eye_joke`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.r03.eye.050`,kind:`radio`}]},{id:`eye_asleep`,nodes:[{id:`060`,speaker:`eye`,line:`st.r03.eye.060`,kind:`radio`},{id:`070`,speaker:`tuerca`,line:`st.r03.eye.070`,kind:`radio`,tags:[`gag`]}]},{id:`eye_defeat`,nodes:[{id:`090`,speaker:`eye`,line:`st.r03.eye.090`,kind:`radio`,do:[{codexUnlock:`eye`}],tags:[`serious`]},{id:`100`,speaker:`tuerca`,line:`st.r03.eye.100`,kind:`radio`}]}]}]},h={region:`ember`,act:2,mission:{id:`main_ember`,title:`st.r04.main.010`,summary:`st.r04.main.020`},beats:[{id:`r04_arrive`,on:{event:`regionEntered`,region:`ember`},do:[{codexUnlock:`ember`},{codexUnlock:`ashborn`},{queueTransmission:`r04_arrive`}]},{id:`r04_warning`,on:{event:`regionEntered`,region:`ember`},order:10,do:[{queueTransmission:`r04_warning`}]},{id:`r04_list`,on:{event:`groupCleared`,region:`ember`},do:[{queueTransmission:`r04_list`}]},{id:`r04_ready`,on:{event:`liberationReady`,region:`ember`},do:[{queueTransmission:`r04_ready`}]},{id:`r04_boss_again`,on:{event:`bossMet`,port:`ember`},when:{flag:`met_pira`},once:!1,order:-1,do:[{queueTransmission:`boss_ember_again`}]},{id:`r04_boss_met`,on:{event:`bossMet`,port:`ember`},do:[{setFlag:`met_pira`},{codexUnlock:`pira`},{queueTransmission:`boss_ember_intro`}]},{id:`r04_boss_phase`,on:{event:`bossPhase`,port:`ember`},do:[{queueTransmission:`boss_ember_phase`}]},{id:`r04_boss_reset`,on:{event:`bossReset`,port:`ember`},once:!1,do:[{queueTransmission:`boss_ember_reset`}]},{id:`r04_boss_down`,on:{event:`bossDefeated`,port:`ember`},do:[{queueTransmission:`boss_ember_defeat`}]},{id:`r04_after`,on:{event:`portLiberated`,port:`ember`},order:20,do:[{queueTransmission:`r04_after`}]},{id:`sig_f4`,on:{event:`fragmentGained`,n:4},do:[{queueTransmission:`sig_f4`}]},{id:`r04_left_freed`,on:{event:`regionLeft`,region:`ember`},when:{liberated:`ember`},do:[{setFlag:`left_freed:ember`}]},{id:`r04_return`,on:{event:`regionEntered`,region:`ember`},when:{flag:`left_freed:ember`},do:[{queueTransmission:`r04_return`}]}],transmissions:[{id:`r04_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r04.arrive.010`},{id:`020`,speaker:`ashen`,line:`st.r04.arrive.020`,tags:[`gag`]},{id:`030`,speaker:`dagny`,line:`st.r04.arrive.030`}]},{id:`r04_warning`,nodes:[{id:`010`,speaker:`architect`,line:`st.r04.warning.010`,ctx:`No abre numeración nueva: 4.113 queda para Ciclo+ (GDD 15 §11).`,tags:[`gag`]},{id:`020`,speaker:`architect`,line:`st.r04.warning.020`}]},{id:`r04_list`,nodes:[{id:`010`,speaker:`ashen`,line:`st.r04.list.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r04.list.020`,tags:[`gag`]}]},{id:`r04_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r04.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r04.ready.020`,tags:[`gag`]}]},{id:`boss_ember_intro`,nodes:[{id:`020`,speaker:`pira`,line:`st.boss.ember.020`,kind:`radio`}]},{id:`boss_ember_again`,nodes:[{id:`030`,speaker:`pira`,line:`st.boss.ember.030`,kind:`radio`}]},{id:`boss_ember_phase`,nodes:[{id:`040`,speaker:`pira`,line:`st.boss.ember.040`,kind:`radio`}]},{id:`boss_ember_reset`,nodes:[{id:`050`,speaker:`pira`,line:`st.boss.ember.050`,kind:`radio`}]},{id:`boss_ember_defeat`,nodes:[{id:`060`,speaker:`pira`,line:`st.boss.ember.060`,kind:`radio`,ctx:`Pista (GDD 15 §6.3): ya ha vivido este ciclo.`,tags:[`serious`]}]},{id:`r04_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r04.after.010`,tags:[`serious`]},{id:`020`,speaker:`vael`,line:`st.r04.after.020`,tags:[`gag`]}]},{id:`sig_f4`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f4.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f4.020`,tags:[`gag`]}]},{id:`r04_return`,nodes:[{id:`010`,speaker:`forger`,line:`st.r04.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r04.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r04_port`,port:`ember`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`forger`,line:`st.r04.port.010`},{id:`020`,speaker:`forger`,line:`st.r04.port.020`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r04.port.030`},{id:`040`,speaker:`forger`,line:`st.r04.port.040`}]},{id:`r04_ashes`,port:`ember`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`forger`,line:`st.r04.ashes.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r04.ashes.020`},{id:`030`,speaker:`forger`,line:`st.r04.ashes.030`}]}],scenes:[],stories:[{id:`side_photo`,title:`st.r04.photo.010`,missions:[{id:`side_photo`,title:`st.r04.photo.010`,summary:`st.r04.photo.020`}],beats:[{id:`side_photo_done`,on:{event:`missionDone`,mission:`side_photo`},do:[{codexUnlock:`photo`},{queueDialog:`photo_board`}]}],transmissions:[{id:`photo_rain`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.r04.photo.030`,kind:`radio`,tags:[`gag`]}]},{id:`photo_chase`,nodes:[{id:`040`,speaker:`ashen`,line:`st.r04.photo.040`,kind:`radio`,tags:[`gag`]}]},{id:`photo_hit`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.r04.photo.050`,kind:`radio`,tags:[`gag`]}]}],portDialogs:[{id:`photo_offer`,port:`ember`,when:{not:{missionDone:`side_photo`}},nodes:[{id:`060`,speaker:`pavesa`,line:`st.r04.photo.060`},{id:`070`,speaker:`tuerca`,line:`st.r04.photo.070`},{id:`080`,speaker:`pavesa`,line:`st.r04.photo.080`,tags:[`serious`]},{id:`090`,speaker:`pavesa`,line:`st.r04.photo.090`,do:[{startMission:`side_photo`}]}]},{id:`photo_board`,port:`home`,queued:!0,nodes:[{id:`100`,speaker:`dagny`,line:`st.r04.photo.100`},{id:`110`,speaker:`dagny`,line:`st.r04.photo.110`,tags:[`serious`]},{id:`120`,speaker:`tuerca`,line:`st.r04.photo.120`},{id:`130`,speaker:`dagny`,line:`st.r04.photo.130`}]}]},{id:`arc_coal_3`,title:`st.coal.p3.010`,beats:[{id:`coal_p3_start`,on:{event:`missionAccepted`,mission:`coal_3`},do:[{queueTransmission:`coal_p3_start`}]},{id:`coal_p3_done`,on:{event:`missionDone`,mission:`coal_3`},do:[{allyJoin:`forgers`},{codexUnlock:`coalition`},{queueDialog:`coal_p3_close`}]}],transmissions:[{id:`coal_p3_start`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.coal.p3.030`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p3_wave`,nodes:[{id:`040`,speaker:`ashen`,line:`st.coal.p3.040`,kind:`radio`}]},{id:`coal_p3_cool`,nodes:[{id:`050`,speaker:`forger`,line:`st.coal.p3.050`,kind:`radio`,tags:[`serious`]}]}],portDialogs:[{id:`coal_p3_offer`,port:`ember`,when:{all:[{not:{missionDone:`coal_3`}},{missionDone:`coal_2`}]},nodes:[{id:`060`,speaker:`forger`,line:`st.coal.p3.060`},{id:`070`,speaker:`dagny`,line:`st.coal.p3.070`,tags:[`serious`]},{id:`080`,speaker:`forger`,line:`st.coal.p3.080`,do:[{startMission:`coal_3`}]}]},{id:`coal_p3_close`,port:`home`,queued:!0,nodes:[{id:`090`,speaker:`dagny`,line:`st.coal.p3.090`,tags:[`gag`]},{id:`100`,speaker:`tuerca`,line:`st.coal.p3.100`,tags:[`gag`]}]}]},{id:`arc_treasure_2`,title:`st.tre.s2.010`,beats:[{id:`tre2_start`,on:{event:`regionEntered`,region:`ember`},when:{all:[{missionDone:`treasure_1`},{level:{gte:22}},{not:{missionDone:`treasure_2`}}]},do:[{startMission:`treasure_2`},{queueTransmission:`tre2_start`}]},{id:`tre2_found`,on:{event:`treasurePicked`,region:`ember`},when:{all:[{missionDone:`treasure_1`},{not:{missionDone:`treasure_2`}}]},do:[{queueTransmission:`tre2_found`}]},{id:`tre2_done`,on:{event:`missionDone`,mission:`treasure_2`},do:[{codexUnlock:`star_score`}]}],transmissions:[{id:`tre2_start`,nodes:[{id:`030`,speaker:`vael`,line:`st.tre.s2.030`,kind:`radio`,tags:[`gag`]}]},{id:`tre2_found`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.tre.s2.040`,kind:`radio`},{id:`050`,speaker:`tuerca`,line:`st.tre.s2.050`,kind:`radio`,ctx:`Siembra de la nota con tu letra (región 9).`,tags:[`serious`]},{id:`060`,speaker:`korva`,line:`st.tre.s2.060`,kind:`radio`,tags:[`gag`],do:[{queueDialog:`tre2_deliver`}]}]}],portDialogs:[{id:`tre2_deliver`,port:`home`,queued:!0,nodes:[{id:`070`,speaker:`vael`,line:`st.tre.s2.070`},{id:`080`,speaker:`vael`,line:`st.tre.s2.080`,tags:[`gag`],do:[{setFlag:`score_delivered`}]}]}]}]},g={region:`crossing`,act:2,mission:{id:`main_crossing`,title:`st.r05.main.010`,summary:`st.r05.main.020`},beats:[{id:`r05_arrive`,on:{event:`regionEntered`,region:`crossing`},do:[{codexUnlock:`crossing`},{codexUnlock:`toll`},{queueTransmission:`r05_arrive`}]},{id:`r05_warning`,on:{event:`regionEntered`,region:`crossing`},order:10,do:[{queueTransmission:`r05_warning`}]},{id:`r05_complaint`,on:{event:`groupCleared`,region:`crossing`},do:[{queueTransmission:`r05_complaint`}]},{id:`r05_ready`,on:{event:`liberationReady`,region:`crossing`},do:[{queueTransmission:`r05_ready`}]},{id:`r05_boss_again`,on:{event:`bossMet`,port:`crossing`},when:{flag:`met_kesh`},once:!1,order:-1,do:[{queueTransmission:`boss_crossing_again`}]},{id:`r05_boss_met`,on:{event:`bossMet`,port:`crossing`},do:[{setFlag:`met_kesh`},{codexUnlock:`kesh`},{queueTransmission:`boss_crossing_intro`}]},{id:`r05_boss_phase`,on:{event:`bossPhase`,port:`crossing`},do:[{queueTransmission:`boss_crossing_phase`}]},{id:`r05_boss_reset`,on:{event:`bossReset`,port:`crossing`},once:!1,do:[{queueTransmission:`boss_crossing_reset`}]},{id:`r05_boss_down`,on:{event:`bossDefeated`,port:`crossing`},do:[{queueTransmission:`boss_crossing_defeat`},{queueScene:`scene_price`}]},{id:`r05_forgave`,on:{event:`choiceMade`,choice:`korva_debt`,option:`forgive`},do:[{queueTransmission:`r05_forgave`}]},{id:`r05_kept`,on:{event:`choiceMade`,choice:`korva_debt`,option:`keep`},do:[{queueTransmission:`r05_kept`}]},{id:`r05_after`,on:{event:`portLiberated`,port:`crossing`},order:20,do:[{queueTransmission:`r05_after`},{sendMail:`invoice2`}]},{id:`sig_f5`,on:{event:`fragmentGained`,n:5},do:[{queueTransmission:`sig_f5`}]},{id:`r05_left_freed`,on:{event:`regionLeft`,region:`crossing`},when:{liberated:`crossing`},do:[{setFlag:`left_freed:crossing`}]},{id:`r05_return`,on:{event:`regionEntered`,region:`crossing`},when:{flag:`left_freed:crossing`},do:[{queueTransmission:`r05_return`}]}],transmissions:[{id:`r05_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r05.arrive.010`,tags:[`gag`]},{id:`020`,speaker:`tollman`,line:`st.r05.arrive.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r05.arrive.030`,tags:[`gag`]}]},{id:`r05_warning`,nodes:[{id:`010`,speaker:`architect`,line:`st.r05.warning.010`,ctx:`Pista antes del giro 2: él paga.`}]},{id:`r05_complaint`,nodes:[{id:`010`,speaker:`tollman`,line:`st.r05.complaint.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r05.complaint.020`,tags:[`gag`]}]},{id:`r05_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r05.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r05.ready.020`,tags:[`gag`]}]},{id:`boss_crossing_intro`,nodes:[{id:`020`,speaker:`kesh`,line:`st.boss.crossing.020`,kind:`radio`,tags:[`gag`]}]},{id:`boss_crossing_again`,nodes:[{id:`030`,speaker:`kesh`,line:`st.boss.crossing.030`,kind:`radio`}]},{id:`boss_crossing_phase`,nodes:[{id:`040`,speaker:`kesh`,line:`st.boss.crossing.040`,kind:`radio`,tags:[`gag`]}]},{id:`boss_crossing_reset`,nodes:[{id:`050`,speaker:`kesh`,line:`st.boss.crossing.050`,kind:`radio`}]},{id:`boss_crossing_defeat`,nodes:[{id:`060`,speaker:`kesh`,line:`st.boss.crossing.060`,kind:`radio`,tags:[`serious`]}]},{id:`r05_named`,nodes:[{id:`010`,speaker:`architect`,line:`st.r05.named.010`,ctx:`Primera línea con su nombre visible (architect_named, Q17).`},{id:`020`,speaker:`architect`,line:`st.r05.named.020`}]},{id:`r05_forgave`,nodes:[{id:`010`,speaker:`korva`,line:`st.r05.forgave.010`}]},{id:`r05_kept`,nodes:[{id:`010`,speaker:`korva`,line:`st.r05.kept.010`,ctx:`Korva le llama «Eco» por el casco gris, sin saber lo que dice.`}]},{id:`r05_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r05.after.010`,tags:[`serious`]}]},{id:`sig_f5`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f5.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f5.020`,tags:[`gag`]}]},{id:`r05_return`,nodes:[{id:`010`,speaker:`barkeep`,line:`st.r05.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r05.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r05_bar`,port:`crossing`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`barkeep`,line:`st.r05.bar.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r05.bar.020`},{id:`030`,speaker:`barkeep`,line:`st.r05.bar.030`,ctx:`Ley de la Tercera Ronda (R1), sin nombrarla.`},{id:`040`,speaker:`barkeep`,line:`st.r05.bar.040`}]},{id:`r05_tab`,port:`crossing`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`barkeep`,line:`st.r05.tab.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r05.tab.020`},{id:`030`,speaker:`barkeep`,line:`st.r05.tab.030`,tags:[`gag`]}]}],scenes:[{id:`scene_price`,slate:{act:2,region:`crossing`,subjectKey:`cutscene.subject.price`,kind:`revelation`,seconds:8,continueScene:!0},steps:[{type:`fade`,to:`black`,s:.6},{type:`camera`,to:`kesh`,zoom:1.5,ease:`out`,s:0},{type:`fade`,to:`clear`,s:1},{type:`line`,speaker:`kesh`,line:`st.r05.price.010`},{type:`waitInput`},{type:`fx`,cue:`ledger_open`},{type:`line`,speaker:`record`,line:`st.r05.price.020`},{type:`waitInput`},{type:`line`,speaker:`kesh`,line:`st.r05.price.030`},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r05.price.040`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`kesh`,line:`st.r05.price.050`,ctx:`Giro intermedio 2 (GDD 15 §6.1). Desde aquí su nombre se ve (architect_named).`},{type:`waitInput`},{type:`line`,speaker:`kesh`,line:`st.r05.price.060`,ctx:`Línea canónica.`,tags:[`serious`]},{type:`waitInput`},{type:`actor`,id:`korva`,shape:`ally_korva`,from:`port`,to:`kesh`,s:2},{type:`line`,speaker:`korva`,line:`st.r05.price.070`},{type:`waitInput`},{type:`line`,speaker:`kesh`,line:`st.r05.price.080`},{type:`waitInput`},{type:`choice`,id:`korva_debt`}],do:[{setFlag:`architect_named`},{codexUnlock:`price`},{queueTransmission:`r05_named`}]}],stories:[{id:`side_exit`,title:`st.r05.exit.010`,missions:[{id:`side_exit`,title:`st.r05.exit.010`,summary:`st.r05.exit.020`}],beats:[{id:`side_exit_done`,on:{event:`missionDone`,mission:`side_exit`},do:[{codexUnlock:`abyss_drift`},{queueTransmission:`exit_close`}]}],transmissions:[{id:`exit_turrets`,nodes:[{id:`030`,speaker:`tollman`,line:`st.r05.exit.030`,kind:`radio`}]},{id:`exit_child`,nodes:[{id:`040`,speaker:`civil`,line:`st.r05.exit.040`,kind:`radio`,tags:[`serious`]},{id:`050`,speaker:`merced`,line:`st.r05.exit.050`,kind:`radio`,tags:[`serious`]}]},{id:`exit_half`,nodes:[{id:`060`,speaker:`tuerca`,line:`st.r05.exit.060`,kind:`radio`,tags:[`serious`]}]},{id:`exit_close`,nodes:[{id:`070`,speaker:`merced`,line:`st.r05.exit.070`,kind:`radio`,tags:[`serious`]},{id:`080`,speaker:`tuerca`,line:`st.r05.exit.080`,kind:`radio`,ctx:`Eco de Kesh («lo tuyo ya está pagado»), dado la vuelta.`,tags:[`payoff`,`serious`]}]}],portDialogs:[{id:`exit_offer`,port:`crossing`,when:{not:{missionDone:`side_exit`}},nodes:[{id:`090`,speaker:`merced`,line:`st.r05.exit.090`,tags:[`serious`]},{id:`100`,speaker:`tollman`,line:`st.r05.exit.100`},{id:`110`,speaker:`merced`,line:`st.r05.exit.110`,tags:[`serious`]},{id:`120`,speaker:`tuerca`,line:`st.r05.exit.120`,tags:[`serious`],do:[{startMission:`side_exit`}]}]}]},{id:`side_garra`,title:`st.r05.garra.010`,missions:[{id:`side_garra`,title:`st.r05.garra.010`,summary:`st.r05.garra.020`}],beats:[{id:`garra_truce`,on:{event:`bossMet`,enemy:`talon_sisters`},when:{not:{missionDone:`side_garra`}},do:[{queueTransmission:`garra_truce`}]},{id:`garra_both`,on:{event:`bossPhase`,enemy:`talon_sisters`},do:[{queueTransmission:`garra_both`}]},{id:`side_garra_done`,on:{event:`missionDone`,mission:`side_garra`},do:[{queueScene:`garra_pick`}]},{id:`garra_elder`,on:{event:`choiceMade`,choice:`garra_sisters`,option:`elder`},do:[{queueTransmission:`garra_elder`},{codexUnlock:`garra`}]},{id:`garra_younger`,on:{event:`choiceMade`,choice:`garra_sisters`,option:`younger`},do:[{queueTransmission:`garra_younger`},{codexUnlock:`garra`}]}],transmissions:[{id:`garra_truce`,nodes:[{id:`030`,speaker:`pia`,line:`st.r05.garra.030`,kind:`radio`,ctx:`Canónica. Como una ruptura de pareja.`,tags:[`gag`]},{id:`040`,speaker:`ruda`,line:`st.r05.garra.040`,kind:`radio`,tags:[`gag`]}]},{id:`garra_both`,nodes:[{id:`050`,speaker:`pia`,line:`st.r05.garra.050`,kind:`radio`,tags:[`gag`]},{id:`060`,speaker:`tuerca`,line:`st.r05.garra.060`,kind:`radio`,tags:[`gag`]}]},{id:`garra_elder`,nodes:[{id:`070`,speaker:`pia`,line:`st.r05.garra.070`,kind:`radio`}]},{id:`garra_younger`,nodes:[{id:`080`,speaker:`ruda`,line:`st.r05.garra.080`,kind:`radio`}]}],portDialogs:[{id:`garra_offer`,port:`crossing`,when:{not:{missionDone:`side_garra`}},nodes:[{id:`090`,speaker:`ruda`,line:`st.r05.garra.090`,tags:[`gag`]},{id:`100`,speaker:`pia`,line:`st.r05.garra.100`,tags:[`gag`]},{id:`110`,speaker:`tuerca`,line:`st.r05.garra.110`,tags:[`gag`],do:[{startMission:`side_garra`}]}]}],scenes:[{id:`garra_pick`,slate:{act:2,region:`crossing`,subjectKey:`cutscene.subject.garra`,kind:`revelation`,seconds:6,continueScene:!0},steps:[{type:`line`,speaker:`ruda`,line:`st.r05.garra.120`},{type:`waitInput`},{type:`line`,speaker:`pia`,line:`st.r05.garra.130`},{type:`waitInput`},{type:`choice`,id:`garra_sisters`}]}]},{id:`arc_coal_4`,title:`st.coal.p4.010`,beats:[{id:`coal_p4_start`,on:{event:`missionAccepted`,mission:`coal_4`},do:[{queueTransmission:`coal_p4_start`}]},{id:`coal_p4_done`,on:{event:`missionDone`,mission:`coal_4`},do:[{allyJoin:`remendada`},{codexUnlock:`coalition`},{queueDialog:`coal_p4_close`}]}],transmissions:[{id:`coal_p4_start`,nodes:[{id:`030`,speaker:`captain`,line:`st.coal.p4.030`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p4_toll`,nodes:[{id:`040`,speaker:`tollman`,line:`st.coal.p4.040`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p4_crush`,nodes:[{id:`050`,speaker:`captain`,line:`st.coal.p4.050`,kind:`radio`,tags:[`gag`]},{id:`060`,speaker:`tuerca`,line:`st.coal.p4.060`,kind:`radio`,ctx:`Tuerca, celosa.`,tags:[`gag`]}]}],portDialogs:[{id:`coal_p4_offer`,port:`crossing`,when:{all:[{not:{missionDone:`coal_4`}},{missionDone:`coal_2`}]},nodes:[{id:`070`,speaker:`captain`,line:`st.coal.p4.070`},{id:`080`,speaker:`tuerca`,line:`st.coal.p4.080`,tags:[`gag`]},{id:`090`,speaker:`captain`,line:`st.coal.p4.090`,ctx:`Canónica. Se repite en todo el arco y paga en la Batalla del Alba.`,tags:[`wink:firefly`],do:[{startMission:`coal_4`}]}]},{id:`coal_p4_close`,port:`home`,queued:!0,nodes:[{id:`100`,speaker:`dagny`,line:`st.coal.p4.100`,tags:[`gag`]},{id:`110`,speaker:`tuerca`,line:`st.coal.p4.110`,tags:[`gag`]}]}]},{id:`arc_treasure_3`,title:`st.tre.s3.010`,beats:[{id:`tre3_start`,on:{event:`regionEntered`,region:`crossing`},when:{all:[{missionDone:`treasure_2`},{level:{gte:30}},{not:{missionDone:`treasure_3`}}]},do:[{startMission:`treasure_3`},{queueTransmission:`tre3_start`}]},{id:`tre3_found`,on:{event:`treasurePicked`,region:`crossing`},when:{all:[{missionDone:`treasure_2`},{not:{missionDone:`treasure_3`}}]},do:[{queueTransmission:`tre3_found`}]},{id:`tre3_done`,on:{event:`missionDone`,mission:`treasure_3`},do:[{codexUnlock:`corsair_mask`}]}],transmissions:[{id:`tre3_start`,nodes:[{id:`030`,speaker:`korva`,line:`st.tre.s3.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`korva`,line:`st.tre.s3.040`,kind:`radio`,tags:[`gag`]}]},{id:`tre3_found`,nodes:[{id:`050`,speaker:`tollman`,line:`st.tre.s3.050`,kind:`radio`,tags:[`gag`]},{id:`060`,speaker:`korva`,line:`st.tre.s3.060`,kind:`radio`,tags:[`gag`],do:[{queueDialog:`tre3_deliver`}]}]}],portDialogs:[{id:`tre3_deliver`,port:`home`,queued:!0,nodes:[{id:`070`,speaker:`vael`,line:`st.tre.s3.070`},{id:`080`,speaker:`vael`,line:`st.tre.s3.080`,do:[{setFlag:`mask_delivered`}]}]}]}]},_={region:`tempest`,act:2,mission:{id:`main_tempest`,title:`st.r06.main.010`,summary:`st.r06.main.020`},beats:[{id:`r06_arrive`,on:{event:`regionEntered`,region:`tempest`},do:[{codexUnlock:`tempest`},{codexUnlock:`stormcallers`},{queueTransmission:`r06_arrive`}]},{id:`r06_favourite`,on:{event:`regionEntered`,region:`tempest`},order:10,do:[{queueTransmission:`r06_favourite`}]},{id:`r06_ready`,on:{event:`liberationReady`,region:`tempest`},do:[{queueTransmission:`r06_ready`}]},{id:`r06_boss_again`,on:{event:`bossMet`,port:`tempest`},when:{flag:`met_volta`},once:!1,order:-1,do:[{queueTransmission:`boss_tempest_again`}]},{id:`r06_boss_met`,on:{event:`bossMet`,port:`tempest`},do:[{setFlag:`met_volta`},{codexUnlock:`volta`},{queueTransmission:`boss_tempest_intro`}]},{id:`r06_boss_phase`,on:{event:`bossPhase`,port:`tempest`},do:[{queueTransmission:`boss_tempest_phase`}]},{id:`r06_boss_reset`,on:{event:`bossReset`,port:`tempest`},once:!1,do:[{queueTransmission:`boss_tempest_reset`}]},{id:`r06_boss_down`,on:{event:`bossDefeated`,port:`tempest`},do:[{queueTransmission:`boss_tempest_defeat`}]},{id:`r06_after`,on:{event:`portLiberated`,port:`tempest`},order:20,do:[{queueTransmission:`r06_after`}]},{id:`sig_f6`,on:{event:`fragmentGained`,n:6},do:[{queueTransmission:`sig_f6`}]},{id:`r06_left_freed`,on:{event:`regionLeft`,region:`tempest`},when:{liberated:`tempest`},do:[{setFlag:`left_freed:tempest`}]},{id:`r06_return`,on:{event:`regionEntered`,region:`tempest`},when:{flag:`left_freed:tempest`},do:[{queueTransmission:`r06_return`}]}],transmissions:[{id:`r06_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r06.arrive.010`},{id:`020`,speaker:`chispazo`,line:`st.r06.arrive.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r06.arrive.030`,tags:[`gag`]}]},{id:`r06_favourite`,nodes:[{id:`010`,speaker:`architect`,line:`st.r06.favourite.010`,ctx:`Dato real: el arma con más daño de la partida (GDD 15 §5, pista «me conoce demasiado»).`},{id:`020`,speaker:`architect`,line:`st.r06.favourite.020`}]},{id:`r06_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r06.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r06.ready.020`,tags:[`gag`]}]},{id:`boss_tempest_intro`,nodes:[{id:`020`,speaker:`volta`,line:`st.boss.tempest.020`,kind:`radio`}]},{id:`boss_tempest_again`,nodes:[{id:`030`,speaker:`volta`,line:`st.boss.tempest.030`,kind:`radio`}]},{id:`boss_tempest_phase`,nodes:[{id:`040`,speaker:`volta`,line:`st.boss.tempest.040`,kind:`radio`,ctx:`Línea canónica (GDD 15 §5, región 6).`,tags:[`serious`]}]},{id:`boss_tempest_reset`,nodes:[{id:`050`,speaker:`volta`,line:`st.boss.tempest.050`,kind:`radio`}]},{id:`boss_tempest_defeat`,nodes:[{id:`060`,speaker:`volta`,line:`st.boss.tempest.060`,kind:`radio`,tags:[`serious`]}]},{id:`r06_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r06.after.010`,tags:[`serious`]},{id:`020`,speaker:`chispazo`,line:`st.r06.after.020`,tags:[`gag`]}]},{id:`sig_f6`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f6.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f6.020`,tags:[`gag`]}]},{id:`r06_return`,nodes:[{id:`010`,speaker:`chispazo`,line:`st.r06.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r06.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r06_port`,port:`tempest`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`chispazo`,line:`st.r06.port.010`},{id:`020`,speaker:`chispazo`,line:`st.r06.port.020`},{id:`030`,speaker:`tuerca`,line:`st.r06.port.030`},{id:`040`,speaker:`chispazo`,line:`st.r06.port.040`,tags:[`gag`]}]},{id:`r06_greys`,port:`tempest`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`chispazo`,line:`st.r06.greys.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r06.greys.020`},{id:`030`,speaker:`chispazo`,line:`st.r06.greys.030`}]}],scenes:[],stories:[{id:`side_rod`,title:`st.r06.rod.010`,missions:[{id:`side_rod`,title:`st.r06.rod.010`,summary:`st.r06.rod.020`}],beats:[{id:`side_rod_done`,on:{event:`missionDone`,mission:`side_rod`},do:[{codexUnlock:`bolt_record`},{queueTransmission:`rod_close`}]}],transmissions:[{id:`rod_bolt`,nodes:[{id:`030`,speaker:`chispazo`,line:`st.r06.rod.030`,kind:`radio`,tags:[`gag`]}]},{id:`rod_us`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.r06.rod.040`,kind:`radio`,tags:[`gag`]},{id:`050`,speaker:`chispazo`,line:`st.r06.rod.050`,kind:`radio`,tags:[`gag`]}]},{id:`rod_close`,nodes:[{id:`060`,speaker:`chispazo`,line:`st.r06.rod.060`,kind:`radio`},{id:`070`,speaker:`chispazo`,line:`st.r06.rod.070`,kind:`radio`,tags:[`serious`]},{id:`080`,speaker:`tuerca`,line:`st.r06.rod.080`,kind:`radio`,tags:[`serious`]}]}],portDialogs:[{id:`rod_offer`,port:`tempest`,when:{not:{missionDone:`side_rod`}},nodes:[{id:`090`,speaker:`chispazo`,line:`st.r06.rod.090`,tags:[`gag`]},{id:`100`,speaker:`chispazo`,line:`st.r06.rod.100`,ctx:`Interpreta el silencio a su favor (R5). Guiño a R1: en el Cúmulo todo se exagera.`,tags:[`gag`]},{id:`110`,speaker:`tuerca`,line:`st.r06.rod.110`,tags:[`gag`],do:[{startMission:`side_rod`}]}]}]},{id:`arc_coal_5`,title:`st.coal.p5.010`,beats:[{id:`coal_p5_start`,on:{event:`missionAccepted`,mission:`coal_5`},do:[{queueTransmission:`coal_p5_start`}]},{id:`coal_p5_done`,on:{event:`missionDone`,mission:`coal_5`},do:[{allyJoin:`chispazo`},{codexUnlock:`coalition`},{queueDialog:`coal_p5_close`}]}],transmissions:[{id:`coal_p5_start`,nodes:[{id:`030`,speaker:`chispazo`,line:`st.coal.p5.030`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p5_strike`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.coal.p5.040`,kind:`radio`,tags:[`gag`]}]}],portDialogs:[{id:`coal_p5_offer`,port:`tempest`,when:{all:[{not:{missionDone:`coal_5`}},{missionDone:`coal_2`}]},nodes:[{id:`050`,speaker:`chispazo`,line:`st.coal.p5.050`},{id:`060`,speaker:`tuerca`,line:`st.coal.p5.060`},{id:`070`,speaker:`chispazo`,line:`st.coal.p5.070`,do:[{startMission:`coal_5`}]}]},{id:`coal_p5_close`,port:`home`,queued:!0,nodes:[{id:`080`,speaker:`dagny`,line:`st.coal.p5.080`,tags:[`gag`]}]}]},{id:`arc_treasure_4`,title:`st.tre.s4.010`,beats:[{id:`tre4_start`,on:{event:`regionEntered`,region:`tempest`},when:{all:[{missionDone:`treasure_3`},{level:{gte:40}},{not:{missionDone:`treasure_4`}}]},do:[{startMission:`treasure_4`},{queueTransmission:`tre4_start`}]},{id:`tre4_found`,on:{event:`treasurePicked`,region:`tempest`},when:{all:[{missionDone:`treasure_3`},{not:{missionDone:`treasure_4`}}]},do:[{queueTransmission:`tre4_found`}]},{id:`tre4_done`,on:{event:`missionDone`,mission:`treasure_4`},do:[{codexUnlock:`sextant`}]}],transmissions:[{id:`tre4_start`,nodes:[{id:`030`,speaker:`korva`,line:`st.tre.s4.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`tuerca`,line:`st.tre.s4.040`,kind:`radio`}]},{id:`tre4_found`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.tre.s4.050`,kind:`radio`},{id:`060`,speaker:`korva`,line:`st.tre.s4.060`,kind:`radio`,tags:[`gag`],do:[{queueDialog:`tre4_deliver`}]}]}],portDialogs:[{id:`tre4_deliver`,port:`home`,queued:!0,nodes:[{id:`070`,speaker:`vael`,line:`st.tre.s4.070`},{id:`080`,speaker:`vael`,line:`st.tre.s4.080`,do:[{setFlag:`sextant_delivered`}]}]}]},{id:`arc_nox_2`,title:`st.nox.e2.010`,beats:[{id:`nox2_meet`,on:{event:`regionEntered`,region:`tempest`},when:{all:[{missionDone:`nox_1`},{level:{gte:36}},{not:{missionDone:`nox_2`}}]},do:[{queueTransmission:`nox2_meet`}]},{id:`nox2_done`,on:{event:`missionDone`,mission:`nox_2`},do:[{queueTransmission:`nox2_after`}]},{id:`nox_learn4`,on:{event:`enemyDefeated`,region:`ember`},when:{not:{flag:`heard_retort_4`}},do:[{setFlag:`heard_retort_4`},{queueTransmission:`nox_learn4`},{learnRetort:`retort_4`}]},{id:`nox_learn5`,on:{event:`enemyDefeated`,region:`tempest`},when:{not:{flag:`heard_retort_5`}},do:[{setFlag:`heard_retort_5`},{queueTransmission:`nox_learn5`},{learnRetort:`retort_5`}]},{id:`nox_learn6`,on:{event:`civilResolved`,region:`crossing`},when:{not:{flag:`heard_retort_6`}},do:[{setFlag:`heard_retort_6`},{queueTransmission:`nox_learn6`},{learnRetort:`retort_6`}]}],transmissions:[{id:`nox2_meet`,nodes:[{id:`030`,speaker:`nox`,line:`st.nox.e2.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`nox`,line:`st.nox.e2.040`,kind:`radio`,tags:[`gag`],do:[{startMission:`nox_2`}]}]},{id:`nox2_after`,nodes:[{id:`060`,speaker:`nox`,line:`st.nox.e2.060`,kind:`radio`,when:{flag:`nox2_stung`},ctx:`Solo si perdió el duelo de pullas: la excusa antes del marcador.`,tags:[`gag`]},{id:`070`,speaker:`nox`,line:`st.nox.e2.070`,kind:`radio`,tags:[`gag`]},{id:`080`,speaker:`tuerca`,line:`st.nox.e2.080`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn4`,nodes:[{id:`090`,speaker:`ashen`,line:`st.nox.e2.090`,kind:`radio`,tags:[`gag`]},{id:`100`,speaker:`tuerca`,line:`st.nox.e2.100`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn5`,nodes:[{id:`110`,speaker:`tuerca`,line:`st.nox.e2.110`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn6`,nodes:[{id:`120`,speaker:`civil`,line:`st.nox.e2.120`,kind:`radio`,tags:[`gag`]},{id:`130`,speaker:`tuerca`,line:`st.nox.e2.130`,kind:`radio`,tags:[`gag`]}]}]}]},v={region:`yards`,act:2,mission:{id:`main_yards`,title:`st.r07.main.010`,summary:`st.r07.main.020`},beats:[{id:`r07_arrive`,on:{event:`regionEntered`,region:`yards`},do:[{codexUnlock:`yards`},{codexUnlock:`fleet`},{queueTransmission:`r07_arrive`}]},{id:`r07_warning`,on:{event:`regionEntered`,region:`yards`},order:10,do:[{queueTransmission:`r07_warning`}]},{id:`r07_hulls`,on:{event:`groupCleared`,region:`yards`},do:[{queueTransmission:`r07_hulls`}]},{id:`r07_ready`,on:{event:`liberationReady`,region:`yards`},do:[{queueTransmission:`r07_ready`}]},{id:`r07_boss_again`,on:{event:`bossMet`,port:`yards`},when:{flag:`met_ferro`},once:!1,order:-1,do:[{queueTransmission:`boss_yards_again`}]},{id:`r07_boss_met`,on:{event:`bossMet`,port:`yards`},do:[{setFlag:`met_ferro`},{codexUnlock:`ferro`},{queueTransmission:`boss_yards_intro`}]},{id:`r07_boss_phase`,on:{event:`bossPhase`,port:`yards`},do:[{queueTransmission:`boss_yards_phase`}]},{id:`r07_boss_reset`,on:{event:`bossReset`,port:`yards`},once:!1,do:[{queueTransmission:`boss_yards_reset`}]},{id:`r07_boss_down`,on:{event:`bossDefeated`,port:`yards`},do:[{queueTransmission:`boss_yards_defeat`},{queueScene:`scene_rollcall`}]},{id:`r07_sunk`,on:{event:`choiceMade`,choice:`ferro_fleet`,option:`sink`},do:[{queueTransmission:`r07_sunk`}]},{id:`r07_given`,on:{event:`choiceMade`,choice:`ferro_fleet`,option:`coalition`},do:[{queueTransmission:`r07_given`}]},{id:`r07_after`,on:{event:`portLiberated`,port:`yards`},order:20,do:[{queueTransmission:`r07_after`}]},{id:`sig_f7`,on:{event:`fragmentGained`,n:7},do:[{queueTransmission:`sig_f7`}]},{id:`r07_left_freed`,on:{event:`regionLeft`,region:`yards`},when:{liberated:`yards`},do:[{setFlag:`left_freed:yards`}]},{id:`r07_return`,on:{event:`regionEntered`,region:`yards`},when:{flag:`left_freed:yards`},do:[{queueTransmission:`r07_return`}]}],transmissions:[{id:`r07_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r07.arrive.010`},{id:`020`,speaker:`fleet`,line:`st.r07.arrive.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`fleet`,line:`st.r07.arrive.030`,kind:`radio`,ctx:`Guiño aprobado (biblia de humor §5). Fuera de la ESCENA 3.`,tags:[`wink:battlestar`]}]},{id:`r07_warning`,nodes:[{id:`010`,speaker:`architect`,line:`st.r07.warning.010`,tags:[`serious`]},{id:`020`,speaker:`architect`,line:`st.r07.warning.020`}]},{id:`r07_hulls`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r07.hulls.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r07.hulls.020`}]},{id:`r07_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r07.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r07.ready.020`}]},{id:`boss_yards_intro`,nodes:[{id:`020`,speaker:`ferro`,line:`st.boss.yards.020`,kind:`radio`,ctx:`Línea canónica (GDD 15 §1.2).`}]},{id:`boss_yards_again`,nodes:[{id:`030`,speaker:`ferro`,line:`st.boss.yards.030`,kind:`radio`}]},{id:`boss_yards_phase`,nodes:[{id:`040`,speaker:`ferro`,line:`st.boss.yards.040`,kind:`radio`}]},{id:`boss_yards_reset`,nodes:[{id:`050`,speaker:`ferro`,line:`st.boss.yards.050`,kind:`radio`}]},{id:`boss_yards_defeat`,nodes:[{id:`060`,speaker:`ferro`,line:`st.boss.yards.060`,kind:`radio`,tags:[`serious`]}]},{id:`r07_sunk`,nodes:[{id:`010`,speaker:`ferro`,line:`st.r07.sunk.010`},{id:`020`,speaker:`tuerca`,line:`st.r07.sunk.020`,tags:[`serious`]}]},{id:`r07_given`,nodes:[{id:`010`,speaker:`ferro`,line:`st.r07.given.010`},{id:`020`,speaker:`dagny`,line:`st.r07.given.020`,tags:[`gag`]}]},{id:`r07_after`,nodes:[{id:`010`,speaker:`vael`,line:`st.r07.after.010`,tags:[`serious`]}]},{id:`sig_f7`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f7.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f7.020`,tags:[`serious`]}]},{id:`r07_return`,nodes:[{id:`010`,speaker:`shipwright`,line:`st.r07.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r07.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r07_port`,port:`yards`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`shipwright`,line:`st.r07.port.010`},{id:`020`,speaker:`shipwright`,line:`st.r07.port.020`},{id:`030`,speaker:`tuerca`,line:`st.r07.port.030`,tags:[`serious`]},{id:`040`,speaker:`shipwright`,line:`st.r07.port.040`}]},{id:`r07_list`,port:`yards`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`shipwright`,line:`st.r07.list.010`},{id:`020`,speaker:`tuerca`,line:`st.r07.list.020`},{id:`030`,speaker:`shipwright`,line:`st.r07.list.030`,ctx:`El siguiente Eco.`,tags:[`serious`]}]}],scenes:[{id:`scene_rollcall`,slate:{act:2,region:`yards`,subjectKey:`cutscene.subject.rollcall`,kind:`revelation`,seconds:8,continueScene:!0},steps:[{type:`fade`,to:`black`,s:.8},{type:`camera`,to:`wrecks`,zoom:.8,ease:`out`,s:0},{type:`fade`,to:`clear`,s:1.4},{type:`line`,speaker:`fleet`,line:`st.r07.rollcall.010`},{type:`waitInput`},{type:`line`,speaker:`fleet`,line:`st.r07.rollcall.020`},{type:`waitInput`},{type:`line`,speaker:`fleet`,line:`st.r07.rollcall.030`},{type:`waitInput`},{type:`camera`,to:`player`,zoom:1.4,ease:`inOut`,s:2.5},{type:`line`,speaker:`fleet`,line:`st.r07.rollcall.040`},{type:`wait`,s:1.5},{type:`line`,speaker:`fleet`,line:`st.r07.rollcall.050`,ctx:`El chiste que duele (biblia de humor §2.2, n.º 7). Silencio antes.`,tags:[`serious`]},{type:`waitInput`},{type:`camera`,to:`ferro`,zoom:1.4,ease:`inOut`,s:2},{type:`line`,speaker:`ferro`,line:`st.r07.rollcall.060`},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r07.rollcall.070`},{type:`waitInput`},{type:`line`,speaker:`ferro`,line:`st.r07.rollcall.080`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`ferro`,line:`st.r07.rollcall.090`},{type:`waitInput`},{type:`choice`,id:`ferro_fleet`}],do:[{codexUnlock:`echoes`}]}],stories:[{id:`side_dreadnought`,title:`st.r07.dread.010`,missions:[{id:`side_dreadnought`,title:`st.r07.dread.010`,summary:`st.r07.dread.020`}],beats:[{id:`side_dreadnought_done`,on:{event:`missionDone`,mission:`side_dreadnought`},do:[{codexUnlock:`dreadnought`},{queueDialog:`dread_close`}]}],transmissions:[{id:`dread_wake`,nodes:[{id:`030`,speaker:`gozne`,line:`st.r07.dread.030`,kind:`radio`,tags:[`gag`]}]},{id:`dread_turn`,nodes:[{id:`040`,speaker:`gozne`,line:`st.r07.dread.040`,kind:`radio`,ctx:`Canónica (GDD 16).`,tags:[`gag`]},{id:`050`,speaker:`tuerca`,line:`st.r07.dread.050`,kind:`radio`,tags:[`gag`]}]},{id:`dread_roll`,nodes:[{id:`060`,speaker:`fleet`,line:`st.r07.dread.060`,kind:`radio`,tags:[`serious`]},{id:`070`,speaker:`tuerca`,line:`st.r07.dread.070`,kind:`radio`,tags:[`serious`]}]}],portDialogs:[{id:`dread_offer`,port:`yards`,when:{not:{missionDone:`side_dreadnought`}},nodes:[{id:`080`,speaker:`gozne`,line:`st.r07.dread.080`,tags:[`gag`]},{id:`090`,speaker:`shipwright`,line:`st.r07.dread.090`,tags:[`gag`]},{id:`100`,speaker:`gozne`,line:`st.r07.dread.100`,do:[{startMission:`side_dreadnought`}]}]},{id:`dread_close`,port:`yards`,queued:!0,nodes:[{id:`110`,speaker:`gozne`,line:`st.r07.dread.110`,tags:[`gag`]},{id:`120`,speaker:`gozne`,line:`st.r07.dread.120`}]}]},{id:`side_widow`,title:`st.r07.widow.010`,missions:[{id:`side_widow`,title:`st.r07.widow.010`,summary:`st.r07.widow.020`}],beats:[{id:`widow_turn`,on:{event:`bossPhase`,enemy:`widowed_hammer`},when:{not:{missionDone:`side_widow`}},do:[{queueTransmission:`widow_phase`}]},{id:`widow_accepted`,on:{event:`missionAccepted`,mission:`side_widow`},do:[{queueTransmission:`widow_meet`}]},{id:`side_widow_done`,on:{event:`missionDone`,mission:`side_widow`},do:[{codexUnlock:`widow`},{queueTransmission:`widow_close`}]}],transmissions:[{id:`widow_meet`,nodes:[{id:`030`,speaker:`widow`,line:`st.r07.widow.030`,kind:`radio`,tags:[`serious`]},{id:`040`,speaker:`widow`,line:`st.r07.widow.040`,kind:`radio`}]},{id:`widow_phase`,nodes:[{id:`050`,speaker:`widow`,line:`st.r07.widow.050`,kind:`radio`,tags:[`serious`]}]},{id:`widow_close`,nodes:[{id:`060`,speaker:`widow`,line:`st.r07.widow.060`,kind:`radio`,tags:[`serious`]},{id:`070`,speaker:`tuerca`,line:`st.r07.widow.070`,kind:`radio`,ctx:`Siembra los grafitis de El Velo («— estuvo aquí»).`,tags:[`serious`]}]}],portDialogs:[{id:`widow_offer`,port:`yards`,when:{not:{missionDone:`side_widow`}},nodes:[{id:`080`,speaker:`shipwright`,line:`st.r07.widow.080`,tags:[`serious`]},{id:`090`,speaker:`shipwright`,line:`st.r07.widow.090`,tags:[`serious`]},{id:`100`,speaker:`shipwright`,line:`st.r07.widow.100`,do:[{startMission:`side_widow`}]}]}]},{id:`arc_coal_6`,title:`st.coal.p6.010`,beats:[{id:`coal_p6_start`,on:{event:`missionAccepted`,mission:`coal_6`},do:[{queueTransmission:`coal_p6_start`}]},{id:`coal_p6_done`,on:{event:`missionDone`,mission:`coal_6`},do:[{allyJoin:`battleship`},{codexUnlock:`coalition`},{queueDialog:`coal_p6_close`}]}],transmissions:[{id:`coal_p6_start`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.coal.p6.030`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p6_roll`,nodes:[{id:`040`,speaker:`fleet`,line:`st.coal.p6.040`,kind:`radio`,ctx:`Te pasa lista a ti también.`,tags:[`serious`]}]}],portDialogs:[{id:`coal_p6_offer`,port:`yards`,when:{all:[{not:{missionDone:`coal_6`}},{missionDone:`coal_2`},{all:[{liberated:`yards`},{any:[{choice:`ferro_fleet`,is:`coalition`},{missionDone:`side_dreadnought`}]}]}]},nodes:[{id:`050`,speaker:`shipwright`,line:`st.coal.p6.050`},{id:`060`,speaker:`fleet`,line:`st.coal.p6.060`,tags:[`serious`],do:[{startMission:`coal_6`}]}]},{id:`coal_p6_close`,port:`home`,queued:!0,nodes:[{id:`070`,speaker:`dagny`,line:`st.coal.p6.070`,tags:[`serious`]}]}]}]},y={region:`reef`,act:3,mission:{id:`main_reef`,title:`st.r08.main.010`,summary:`st.r08.main.020`},beats:[{id:`r08_arrive`,on:{event:`regionEntered`,region:`reef`},do:[{codexUnlock:`reef`},{codexUnlock:`reefborn`},{queueTransmission:`r08_arrive`}]},{id:`r08_ready`,on:{event:`liberationReady`,region:`reef`},do:[{queueTransmission:`r08_ready`}]},{id:`r08_boss_again`,on:{event:`bossMet`,port:`reef`},when:{flag:`met_talasa`},once:!1,order:-1,do:[{queueTransmission:`boss_reef_again`}]},{id:`r08_boss_met`,on:{event:`bossMet`,port:`reef`},do:[{setFlag:`met_talasa`},{codexUnlock:`talasa`},{queueTransmission:`boss_reef_intro`}]},{id:`r08_boss_phase`,on:{event:`bossPhase`,port:`reef`},do:[{queueTransmission:`boss_reef_phase`}]},{id:`r08_boss_reset`,on:{event:`bossReset`,port:`reef`},once:!1,do:[{queueTransmission:`boss_reef_reset`}]},{id:`r08_boss_down`,on:{event:`bossDefeated`,port:`reef`},do:[{queueTransmission:`boss_reef_defeat`}]},{id:`r08_after`,on:{event:`portLiberated`,port:`reef`},order:20,do:[{queueTransmission:`r08_after`}]},{id:`r08_postcard`,on:{event:`portLiberated`,port:`reef`},order:30,do:[{queueTransmission:`r08_postcard`}]},{id:`sig_f8`,on:{event:`fragmentGained`,n:8},do:[{queueTransmission:`sig_f8`}]},{id:`r08_left_freed`,on:{event:`regionLeft`,region:`reef`},when:{liberated:`reef`},do:[{setFlag:`left_freed:reef`}]},{id:`r08_return`,on:{event:`regionEntered`,region:`reef`},when:{flag:`left_freed:reef`},do:[{queueTransmission:`r08_return`}]}],transmissions:[{id:`r08_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r08.arrive.010`},{id:`020`,speaker:`reefer`,line:`st.r08.arrive.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r08.arrive.030`,tags:[`gag`]}]},{id:`r08_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r08.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r08.ready.020`}]},{id:`boss_reef_intro`,nodes:[{id:`020`,speaker:`talasa`,line:`st.boss.reef.020`,kind:`radio`}]},{id:`boss_reef_again`,nodes:[{id:`030`,speaker:`talasa`,line:`st.boss.reef.030`,kind:`radio`}]},{id:`boss_reef_phase`,nodes:[{id:`040`,speaker:`talasa`,line:`st.boss.reef.040`,kind:`radio`}]},{id:`boss_reef_reset`,nodes:[{id:`050`,speaker:`talasa`,line:`st.boss.reef.050`,kind:`radio`}]},{id:`boss_reef_defeat`,nodes:[{id:`060`,speaker:`talasa`,line:`st.boss.reef.060`,kind:`radio`,tags:[`serious`]}]},{id:`r08_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r08.after.010`,tags:[`serious`]},{id:`020`,speaker:`dagny`,line:`st.r08.after.020`,tags:[`gag`]}]},{id:`r08_postcard`,nodes:[{id:`010`,speaker:`vael`,line:`st.r08.postcard.010`},{id:`020`,speaker:`vael`,line:`st.r08.postcard.020`,ctx:`Línea canónica (GDD 15 §5, región 8). Pista.`,tags:[`serious`]}]},{id:`sig_f8`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f8.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f8.020`,tags:[`gag`]}]},{id:`r08_return`,nodes:[{id:`010`,speaker:`fisher`,line:`st.r08.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r08.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r08_port`,port:`reef`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`fisher`,line:`st.r08.port.010`},{id:`020`,speaker:`fisher`,line:`st.r08.port.020`},{id:`030`,speaker:`tuerca`,line:`st.r08.port.030`},{id:`040`,speaker:`fisher`,line:`st.r08.port.040`,ctx:`R2: un absurdo establecido es ley.`,tags:[`gag`]}]},{id:`r08_forty`,port:`reef`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`fisher`,line:`st.r08.forty.010`},{id:`020`,speaker:`fisher`,line:`st.r08.forty.020`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r08.forty.030`}]}],scenes:[],stories:[{id:`side_clutch`,title:`st.r08.clutch.010`,missions:[{id:`side_clutch`,title:`st.r08.clutch.010`,summary:`st.r08.clutch.020`}],beats:[{id:`side_clutch_done`,on:{event:`missionDone`,mission:`side_clutch`},do:[{codexUnlock:`clutch`},{queueTransmission:`clutch_close`}]}],transmissions:[{id:`clutch_wave`,nodes:[{id:`030`,speaker:`carrion`,line:`st.r08.clutch.030`,kind:`radio`,tags:[`gag`]}]},{id:`clutch_watch`,nodes:[{id:`040`,speaker:`talasa`,line:`st.r08.clutch.040`,kind:`radio`,ctx:`Talasa susurra. Es la regla que cambiará su combate de puerto (se retira).`,tags:[`serious`]}]},{id:`clutch_close`,nodes:[{id:`050`,speaker:`fisher`,line:`st.r08.clutch.050`,kind:`radio`},{id:`060`,speaker:`tuerca`,line:`st.r08.clutch.060`,kind:`radio`,ctx:`Siembra del Huevo de leviatán (tesoros, paso 5).`}]}],portDialogs:[{id:`clutch_offer`,port:`reef`,when:{not:{missionDone:`side_clutch`}},nodes:[{id:`070`,speaker:`fisher`,line:`st.r08.clutch.070`},{id:`080`,speaker:`tuerca`,line:`st.r08.clutch.080`,tags:[`gag`]},{id:`090`,speaker:`fisher`,line:`st.r08.clutch.090`,tags:[`gag`],do:[{startMission:`side_clutch`}]}]}]},{id:`side_shark`,title:`st.r08.shark.010`,missions:[{id:`side_shark`,title:`st.r08.shark.010`,summary:`st.r08.shark.020`}],beats:[{id:`shark_rumor2`,on:{event:`missionAccepted`,mission:`side_shark`},do:[{setFlag:`shark_rumor_2`},{queueTransmission:`shark_rumor2`}]},{id:`shark_rumor3`,on:{event:`bossMet`,enemy:`glass_shark`},when:{not:{missionDone:`side_shark`}},do:[{setFlag:`shark_rumor_3`},{queueTransmission:`shark_rumor3`}]},{id:`side_shark_done`,on:{event:`missionDone`,mission:`side_shark`},do:[{codexUnlock:`glass_shark`},{queueTransmission:`shark_close`}]}],transmissions:[{id:`shark_rumor2`,nodes:[{id:`030`,speaker:`reefer`,line:`st.r08.shark.030`,kind:`radio`,tags:[`gag`]}]},{id:`shark_rumor3`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.r08.shark.040`,kind:`radio`,tags:[`gag`]}]},{id:`shark_close`,nodes:[{id:`050`,speaker:`fisher`,line:`st.r08.shark.050`,kind:`radio`,tags:[`gag`]},{id:`060`,speaker:`tuerca`,line:`st.r08.shark.060`,kind:`radio`,ctx:`La Ley de la Tercera Ronda alcanza a Tuerca.`,tags:[`payoff`]}]}],portDialogs:[{id:`shark_offer`,port:`reef`,when:{not:{missionDone:`side_shark`}},nodes:[{id:`070`,speaker:`fisher`,line:`st.r08.shark.070`,tags:[`gag`]},{id:`080`,speaker:`reefer`,line:`st.r08.shark.080`,tags:[`gag`]},{id:`090`,speaker:`tuerca`,line:`st.r08.shark.090`,ctx:`R3: Tuerca comenta el absurdo. Ley de la Tercera Ronda.`,tags:[`gag`],do:[{startMission:`side_shark`},{setFlag:`shark_rumor_1`}]}]}]},{id:`arc_coal_7`,title:`st.coal.p7.010`,beats:[{id:`coal_p7_start`,on:{event:`missionAccepted`,mission:`coal_7`},do:[{queueTransmission:`coal_p7_start`}]},{id:`coal_p7_done`,on:{event:`missionDone`,mission:`coal_7`},do:[{allyJoin:`fishers`},{codexUnlock:`coalition`},{queueDialog:`coal_p7_close`}]}],transmissions:[{id:`coal_p7_start`,nodes:[{id:`030`,speaker:`fisher`,line:`st.coal.p7.030`,kind:`radio`,tags:[`gag`]}]},{id:`coal_p7_catch`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.coal.p7.040`,kind:`radio`,tags:[`gag`]}]}],portDialogs:[{id:`coal_p7_offer`,port:`reef`,when:{all:[{not:{missionDone:`coal_7`}},{missionDone:`coal_2`}]},nodes:[{id:`050`,speaker:`fisher`,line:`st.coal.p7.050`},{id:`060`,speaker:`tuerca`,line:`st.coal.p7.060`,tags:[`gag`],do:[{startMission:`coal_7`}]}]},{id:`coal_p7_close`,port:`home`,queued:!0,nodes:[{id:`070`,speaker:`dagny`,line:`st.coal.p7.070`,ctx:`La pizarra, actualizada.`,tags:[`payoff`]}]}]},{id:`arc_treasure_5`,title:`st.tre.s5.010`,beats:[{id:`tre5_start`,on:{event:`regionEntered`,region:`reef`},when:{all:[{missionDone:`treasure_4`},{level:{gte:50}},{not:{missionDone:`treasure_5`}}]},do:[{startMission:`treasure_5`},{queueTransmission:`tre5_start`}]},{id:`tre5_found`,on:{event:`treasurePicked`,region:`reef`},when:{all:[{missionDone:`treasure_4`},{not:{missionDone:`treasure_5`}}]},do:[{queueTransmission:`tre5_found`}]},{id:`tre5_done`,on:{event:`missionDone`,mission:`treasure_5`},do:[{codexUnlock:`leviathan_egg`}]}],transmissions:[{id:`tre5_start`,nodes:[{id:`030`,speaker:`vael`,line:`st.tre.s5.030`,kind:`radio`,tags:[`gag`]}]},{id:`tre5_found`,nodes:[{id:`040`,speaker:`talasa`,line:`st.tre.s5.040`,kind:`radio`,tags:[`payoff`],when:{missionDone:`side_clutch`}},{id:`050`,speaker:`tuerca`,line:`st.tre.s5.050`,kind:`radio`,when:{missionDone:`side_clutch`}},{id:`060`,speaker:`tuerca`,line:`st.tre.s5.060`,kind:`radio`,tags:[`gag`],when:{not:{missionDone:`side_clutch`}}},{id:`070`,speaker:`tuerca`,line:`st.tre.s5.070`,kind:`radio`,ctx:`La cría, de broma a compañera (GDD 16 §1.2).`,tags:[`gag`],do:[{setFlag:`egg_found`}]}]}]},{id:`arc_nox_3`,title:`st.nox.e3.010`,beats:[{id:`nox3_meet`,on:{event:`regionEntered`,region:`reef`},when:{all:[{missionDone:`nox_2`},{level:{gte:56}},{not:{missionDone:`nox_3`}}]},do:[{queueTransmission:`nox3_meet`}]},{id:`nox3_done`,on:{event:`missionDone`,mission:`nox_3`},do:[{queueTransmission:`nox3_after`}]},{id:`nox_learn7`,on:{event:`civilResolved`,region:`reef`},when:{not:{flag:`heard_retort_7`}},do:[{setFlag:`heard_retort_7`},{queueTransmission:`nox_learn7`},{learnRetort:`retort_7`}]},{id:`nox_learn8`,on:{event:`enemyDefeated`,region:`reef`},when:{not:{flag:`heard_retort_8`}},do:[{setFlag:`heard_retort_8`},{queueTransmission:`nox_learn8`},{learnRetort:`retort_8`}]},{id:`nox_learn9`,on:{event:`enemyDefeated`,region:`yards`},when:{not:{flag:`heard_retort_9`}},do:[{setFlag:`heard_retort_9`},{queueTransmission:`nox_learn9`},{learnRetort:`retort_9`}]}],transmissions:[{id:`nox3_meet`,nodes:[{id:`030`,speaker:`nox`,line:`st.nox.e3.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`nox`,line:`st.nox.e3.040`,kind:`radio`,tags:[`gag`],do:[{startMission:`nox_3`}]}]},{id:`nox3_after`,nodes:[{id:`050`,speaker:`nox`,line:`st.nox.e3.050`,kind:`radio`,when:{flag:`nox3_stung`},ctx:`Solo si perdió el duelo de pullas.`,tags:[`gag`]},{id:`070`,speaker:`nox`,line:`st.nox.e3.070`,kind:`radio`,tags:[`serious`]},{id:`080`,speaker:`tuerca`,line:`st.nox.e3.080`,kind:`radio`}]},{id:`nox_learn7`,nodes:[{id:`090`,speaker:`fisher`,line:`st.nox.e3.090`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn8`,nodes:[{id:`100`,speaker:`carrion`,line:`st.nox.e3.100`,kind:`radio`,tags:[`gag`]},{id:`110`,speaker:`tuerca`,line:`st.nox.e3.110`,kind:`radio`,tags:[`gag`]}]},{id:`nox_learn9`,nodes:[{id:`120`,speaker:`fleet`,line:`st.nox.e3.120`,kind:`radio`,ctx:`La Flota da la réplica sin saberlo.`,tags:[`gag`]}]}]}]},b={region:`prism`,act:3,mission:{id:`main_prism`,title:`st.r09.main.010`,summary:`st.r09.main.020`},beats:[{id:`r09_arrive`,on:{event:`regionEntered`,region:`prism`},do:[{codexUnlock:`prism`},{codexUnlock:`refractors`},{queueTransmission:`r09_arrive`}]},{id:`r09_reflections`,on:{event:`groupCleared`,region:`prism`},do:[{queueTransmission:`r09_reflections`}]},{id:`r09_joke`,on:{event:`liberationReady`,region:`prism`},do:[{queueTransmission:`r09_joke`}]},{id:`r09_boss_again`,on:{event:`bossMet`,port:`prism`},when:{flag:`met_chimera`},once:!1,order:-1,do:[{queueTransmission:`boss_prism_again`}]},{id:`r09_boss_met`,on:{event:`bossMet`,port:`prism`},do:[{setFlag:`met_chimera`},{codexUnlock:`chimera`},{queueTransmission:`boss_prism_intro`}]},{id:`r09_boss_phase`,on:{event:`bossPhase`,port:`prism`},do:[{queueTransmission:`boss_prism_phase`}]},{id:`r09_boss_reset`,on:{event:`bossReset`,port:`prism`},once:!1,do:[{queueTransmission:`boss_prism_reset`}]},{id:`r09_boss_down`,on:{event:`bossDefeated`,port:`prism`},do:[{queueTransmission:`boss_prism_defeat`}]},{id:`r09_after`,on:{event:`portLiberated`,port:`prism`},order:20,do:[{queueTransmission:`r09_after`},{sendMail:`invoice3`}]},{id:`sig_f9`,on:{event:`fragmentGained`,n:9},do:[{queueTransmission:`sig_f9`}]},{id:`r09_left_freed`,on:{event:`regionLeft`,region:`prism`},when:{liberated:`prism`},do:[{setFlag:`left_freed:prism`}]},{id:`r09_return`,on:{event:`regionEntered`,region:`prism`},when:{flag:`left_freed:prism`},do:[{queueTransmission:`r09_return`}]}],transmissions:[{id:`r09_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r09.arrive.010`},{id:`020`,speaker:`refractor`,line:`st.r09.arrive.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r09.arrive.030`,tags:[`gag`]}]},{id:`r09_reflections`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r09.reflections.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r09.reflections.020`}]},{id:`r09_joke`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r09.joke.010`,tags:[`gag`]},{id:`020`,speaker:`architect`,line:`st.r09.joke.020`,ctx:`Lo termina casi: el remate se guarda para los finales (biblia de humor §2.1).`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r09.joke.030`},{id:`040`,speaker:`tuerca`,line:`st.r09.joke.040`,tags:[`serious`]}]},{id:`boss_prism_intro`,nodes:[{id:`020`,speaker:`chimera`,line:`st.boss.prism.020`,kind:`radio`}]},{id:`boss_prism_again`,nodes:[{id:`030`,speaker:`chimera`,line:`st.boss.prism.030`,kind:`radio`}]},{id:`boss_prism_phase`,nodes:[{id:`040`,speaker:`chimera`,line:`st.boss.prism.040`,kind:`radio`}]},{id:`boss_prism_reset`,nodes:[{id:`050`,speaker:`chimera`,line:`st.boss.prism.050`,kind:`radio`}]},{id:`boss_prism_defeat`,nodes:[{id:`060`,speaker:`chimera`,line:`st.boss.prism.060`,kind:`radio`,tags:[`serious`]}]},{id:`r09_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r09.after.010`,tags:[`serious`]}]},{id:`sig_f9`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f9.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f9.020`,tags:[`serious`]}]},{id:`r09_return`,nodes:[{id:`010`,speaker:`refractor`,line:`st.r09.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r09.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r09_port`,port:`prism`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`refractor`,line:`st.r09.port.010`},{id:`020`,speaker:`refractor`,line:`st.r09.port.020`},{id:`030`,speaker:`tuerca`,line:`st.r09.port.030`},{id:`040`,speaker:`refractor`,line:`st.r09.port.040`,tags:[`serious`]}]},{id:`r09_note`,port:`prism`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`refractor`,line:`st.r09.note.010`},{id:`020`,speaker:`note`,line:`st.r09.note.020`,kind:`port`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r09.note.030`}]}],scenes:[],stories:[{id:`side_selfie`,title:`st.r09.selfie.010`,missions:[{id:`side_selfie`,title:`st.r09.selfie.010`,summary:`st.r09.selfie.020`}],beats:[{id:`side_selfie_done`,on:{event:`missionDone`,mission:`side_selfie`},do:[{codexUnlock:`selfie`},{queueTransmission:`selfie_close`}]}],transmissions:[{id:`selfie_prism`,nodes:[{id:`030`,speaker:`tourist`,line:`st.r09.selfie.030`,kind:`radio`,tags:[`gag`]}]},{id:`selfie_close_in`,nodes:[{id:`040`,speaker:`tourist`,line:`st.r09.selfie.040`,kind:`radio`,tags:[`gag`]}]},{id:`selfie_close`,nodes:[{id:`050`,speaker:`tourist`,line:`st.r09.selfie.050`,kind:`radio`},{id:`060`,speaker:`tuerca`,line:`st.r09.selfie.060`,kind:`radio`,ctx:`Los reflejos de otros Ecos (región 9).`,tags:[`serious`]}]}],portDialogs:[{id:`selfie_offer`,port:`prism`,when:{not:{missionDone:`side_selfie`}},nodes:[{id:`070`,speaker:`tourist`,line:`st.r09.selfie.070`,tags:[`gag`]},{id:`080`,speaker:`tuerca`,line:`st.r09.selfie.080`,tags:[`gag`]},{id:`090`,speaker:`tourist`,line:`st.r09.selfie.090`,tags:[`gag`],do:[{startMission:`side_selfie`}]}]}]},{id:`side_twins`,title:`st.r09.twins.010`,missions:[{id:`side_twins`,title:`st.r09.twins.010`,summary:`st.r09.twins.020`}],beats:[{id:`twins_turn`,on:{event:`bossPhase`,enemy:`iris_twins`},when:{not:{missionDone:`side_twins`}},do:[{queueTransmission:`twins_swap`}]},{id:`twins_accepted`,on:{event:`missionAccepted`,mission:`side_twins`},do:[{queueTransmission:`twins_meet`}]},{id:`side_twins_done`,on:{event:`missionDone`,mission:`side_twins`},do:[{codexUnlock:`iris_twins`},{queueTransmission:`twins_close`}]}],transmissions:[{id:`twins_meet`,nodes:[{id:`030`,speaker:`twins`,line:`st.r09.twins.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`twins`,line:`st.r09.twins.040`,kind:`radio`,tags:[`gag`]}]},{id:`twins_swap`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.r09.twins.050`,kind:`radio`,tags:[`gag`]}]},{id:`twins_close`,nodes:[{id:`060`,speaker:`twins`,line:`st.r09.twins.060`,kind:`radio`},{id:`070`,speaker:`twins`,line:`st.r09.twins.070`,kind:`radio`},{id:`080`,speaker:`tuerca`,line:`st.r09.twins.080`,kind:`radio`,tags:[`serious`]}]}],portDialogs:[{id:`twins_offer`,port:`prism`,when:{not:{missionDone:`side_twins`}},nodes:[{id:`090`,speaker:`refractor`,line:`st.r09.twins.090`},{id:`100`,speaker:`refractor`,line:`st.r09.twins.100`,ctx:`Interpreta el silencio a su favor (R5).`,tags:[`gag`],do:[{startMission:`side_twins`}]}]}]},{id:`arc_treasure_6`,title:`st.tre.s6.010`,beats:[{id:`tre6_start`,on:{event:`regionEntered`,region:`prism`},when:{all:[{missionDone:`treasure_5`},{level:{gte:62}},{not:{missionDone:`treasure_6`}}]},do:[{startMission:`treasure_6`},{queueTransmission:`tre6_start`}]},{id:`tre6_found`,on:{event:`treasurePicked`,region:`prism`},when:{all:[{missionDone:`treasure_5`},{not:{missionDone:`treasure_6`}}]},do:[{queueTransmission:`tre6_found`}]},{id:`tre6_done`,on:{event:`missionDone`,mission:`treasure_6`},do:[{codexUnlock:`music_box`},{startMission:`treasure_auction`},{queueTransmission:`auction_taken`}]}],transmissions:[{id:`tre6_start`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.tre.s6.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`vael`,line:`st.tre.s6.040`,kind:`radio`,tags:[`gag`]}]},{id:`tre6_found`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.tre.s6.050`,kind:`radio`},{id:`060`,speaker:`tuerca`,line:`st.tre.s6.060`,kind:`radio`,tags:[`serious`],do:[{setFlag:`musicbox_found`}]}]},{id:`auction_taken`,nodes:[{id:`070`,speaker:`tuerca`,line:`st.tre.s6.070`,kind:`radio`},{id:`080`,speaker:`kesh`,line:`st.tre.s6.080`,kind:`codex`}]}]},{id:`arc_treasure_auction`,title:`st.tre.auction.010`,beats:[{id:`auction_open`,on:{event:`bossMet`,enemy:`the_toll`},when:{not:{missionDone:`treasure_auction`}},do:[{queueTransmission:`auction_open`}]},{id:`auction_turn_early`,on:{event:`bossMet`,enemy:`the_toll`},when:{all:[{choice:`korva_debt`,is:`forgive`},{not:{missionDone:`treasure_auction`}}]},order:1,do:[{queueTransmission:`auction_turn_early`}]},{id:`auction_turn_late`,on:{event:`bossPhase`,enemy:`the_toll`},when:{not:{choice:`korva_debt`,is:`forgive`}},do:[{queueTransmission:`auction_turn_late`}]},{id:`auction_done`,on:{event:`missionDone`,mission:`treasure_auction`},do:[{allyJoin:`korva`},{codexUnlock:`hatchling`},{grantItem:`hatchling_auction`},{codexUnlock:`korva`},{queueTransmission:`auction_close`},{sendMail:`korva_auction`}]}],transmissions:[{id:`auction_open`,nodes:[{id:`030`,speaker:`kesh`,line:`st.tre.auction.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`korva`,line:`st.tre.auction.040`,kind:`radio`}]},{id:`auction_turn_early`,nodes:[{id:`050`,speaker:`korva`,line:`st.tre.auction.050`,kind:`radio`,tags:[`payoff`],when:{choice:`korva_debt`,is:`forgive`}}]},{id:`auction_turn_late`,nodes:[{id:`060`,speaker:`korva`,line:`st.tre.auction.060`,kind:`radio`,when:{not:{choice:`korva_debt`,is:`forgive`}}},{id:`070`,speaker:`kesh`,line:`st.tre.auction.070`,kind:`radio`,when:{not:{choice:`korva_debt`,is:`forgive`}}}]},{id:`auction_close`,nodes:[{id:`080`,speaker:`tuerca`,line:`st.tre.auction.080`,kind:`radio`,tags:[`gag`]},{id:`090`,speaker:`korva`,line:`st.tre.auction.090`,kind:`radio`,tags:[`gag`]}]}]}]},x={region:`graveyard`,act:3,mission:{id:`main_graveyard`,title:`st.r10.main.010`,summary:`st.r10.main.020`},beats:[{id:`r10_arrive`,on:{event:`regionEntered`,region:`graveyard`},do:[{codexUnlock:`graveyard`},{codexUnlock:`scavengers`},{queueTransmission:`r10_arrive`}]},{id:`r10_epitaph`,on:{event:`groupCleared`,region:`graveyard`},do:[{queueTransmission:`r10_epitaph`}]},{id:`r10_ready`,on:{event:`liberationReady`,region:`graveyard`},do:[{queueTransmission:`r10_ready`}]},{id:`r10_boss_again`,on:{event:`bossMet`,port:`graveyard`},when:{flag:`met_nemesia`},once:!1,order:-1,do:[{queueTransmission:`boss_graveyard_again`}]},{id:`r10_boss_met`,on:{event:`bossMet`,port:`graveyard`},do:[{setFlag:`met_nemesia`},{codexUnlock:`nemesia`},{queueTransmission:`boss_graveyard_intro`}]},{id:`r10_boss_phase`,on:{event:`bossPhase`,port:`graveyard`},do:[{queueTransmission:`boss_graveyard_phase`}]},{id:`r10_boss_reset`,on:{event:`bossReset`,port:`graveyard`},once:!1,do:[{queueTransmission:`boss_graveyard_reset`}]},{id:`r10_boss_down`,on:{event:`bossDefeated`,port:`graveyard`},do:[{queueTransmission:`boss_graveyard_defeat`}]},{id:`r10_after`,on:{event:`portLiberated`,port:`graveyard`},order:20,do:[{queueTransmission:`r10_after`}]},{id:`r10_spared`,on:{event:`choiceMade`,choice:`nox`,option:`spare`},do:[{queueTransmission:`r10_spared`}]},{id:`r10_dropped`,on:{event:`choiceMade`,choice:`nox`,option:`drop`},do:[{queueTransmission:`r10_dropped`}]},{id:`sig_f10`,on:{event:`fragmentGained`,n:10},do:[{queueTransmission:`sig_f10`}]},{id:`r10_left_freed`,on:{event:`regionLeft`,region:`graveyard`},when:{liberated:`graveyard`},do:[{setFlag:`left_freed:graveyard`}]},{id:`r10_return`,on:{event:`regionEntered`,region:`graveyard`},when:{flag:`left_freed:graveyard`},do:[{queueTransmission:`r10_return`}]}],transmissions:[{id:`r10_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r10.arrive.010`},{id:`020`,speaker:`carrion`,line:`st.r10.arrive.020`,kind:`radio`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r10.arrive.030`,tags:[`gag`]}]},{id:`r10_epitaph`,nodes:[{id:`010`,speaker:`carrion`,line:`st.r10.epitaph.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r10.epitaph.020`,tags:[`gag`]}]},{id:`r10_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r10.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r10.ready.020`},{id:`030`,speaker:`dagny`,line:`st.r10.ready.030`,ctx:`Secreto de Dagny (GDD 15 §3).`,tags:[`serious`]}]},{id:`boss_graveyard_intro`,nodes:[{id:`020`,speaker:`nemesia`,line:`st.boss.graveyard.020`,kind:`radio`}]},{id:`boss_graveyard_again`,nodes:[{id:`030`,speaker:`nemesia`,line:`st.boss.graveyard.030`,kind:`radio`}]},{id:`boss_graveyard_phase`,nodes:[{id:`040`,speaker:`nemesia`,line:`st.boss.graveyard.040`,kind:`radio`}]},{id:`boss_graveyard_reset`,nodes:[{id:`050`,speaker:`nemesia`,line:`st.boss.graveyard.050`,kind:`radio`}]},{id:`boss_graveyard_defeat`,nodes:[{id:`060`,speaker:`nemesia`,line:`st.boss.graveyard.060`,kind:`radio`,tags:[`serious`]}]},{id:`r10_after`,nodes:[{id:`010`,speaker:`nox`,line:`st.r10.after.010`,ctx:`Arco Medialuna: el combate del Duelo en el Cementerio va entre esta línea y la escena cuando exista.`}]},{id:`r10_spared`,nodes:[{id:`010`,speaker:`nox`,line:`st.r10.spared.010`},{id:`020`,speaker:`tuerca`,line:`st.r10.spared.020`,tags:[`serious`]}]},{id:`r10_dropped`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r10.dropped.010`,tags:[`serious`]}]},{id:`sig_f10`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f10.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f10.020`,tags:[`gag`]}]},{id:`r10_return`,nodes:[{id:`010`,speaker:`keeper`,line:`st.r10.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r10.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r10_port`,port:`graveyard`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`keeper`,line:`st.r10.port.010`},{id:`020`,speaker:`keeper`,line:`st.r10.port.020`},{id:`030`,speaker:`tuerca`,line:`st.r10.port.030`},{id:`040`,speaker:`keeper`,line:`st.r10.port.040`,tags:[`serious`]}]},{id:`r10_light`,port:`graveyard`,auto:!0,visit:2,nodes:[{id:`010`,speaker:`keeper`,line:`st.r10.light.010`},{id:`020`,speaker:`keeper`,line:`st.r10.light.020`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r10.light.030`}]}],scenes:[{id:`scene_capsule`,slate:{act:3,region:`graveyard`,subjectKey:`cutscene.subject.capsule`,kind:`revelation`,seconds:8,continueScene:!0},steps:[{type:`fade`,to:`black`,s:.8},{type:`camera`,to:`titan`,zoom:.9,ease:`out`,s:0},{type:`fade`,to:`clear`,s:1.2},{type:`actor`,id:`capsule`,shape:`nox_capsule`,from:`titan`,to:`titan`,s:0},{type:`line`,speaker:`nox`,line:`st.r10.capsule.010`},{type:`waitInput`},{type:`line`,speaker:`nox`,line:`st.r10.capsule.020`},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r10.capsule.030`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`nox`,line:`st.r10.capsule.040`},{type:`waitInput`},{type:`line`,speaker:`nox`,line:`st.r10.capsule.050`,tags:[`serious`]},{type:`waitInput`},{type:`fx`,cue:`silence_wave`},{type:`line`,speaker:`tuerca`,line:`st.r10.capsule.060`,ctx:`Pista (GDD 15 §5, región 10).`,tags:[`serious`]},{type:`waitInput`},{type:`camera`,to:`nox`,zoom:1.6,ease:`inOut`,s:2},{type:`line`,speaker:`nox`,line:`st.r10.capsule.070`,ctx:`Pago del marcador (biblia de humor §2.1).`,tags:[`payoff`]},{type:`waitInput`},{type:`fx`,cue:`titan_collapse`},{type:`line`,speaker:`nox`,line:`st.r10.capsule.080`},{type:`waitInput`},{type:`choice`,id:`nox`}],do:[{setFlag:`nox_capsule`}]}],stories:[{id:`side_funeral`,title:`st.r10.funeral.010`,missions:[{id:`side_funeral`,title:`st.r10.funeral.010`,summary:`st.r10.funeral.020`}],beats:[{id:`side_funeral_done`,on:{event:`missionDone`,mission:`side_funeral`},do:[{codexUnlock:`titan_funeral`},{queueDialog:`funeral_close`}]}],transmissions:[{id:`funeral_speech`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.r10.funeral.030`,kind:`radio`,tags:[`gag`]}]},{id:`funeral_raid`,nodes:[{id:`040`,speaker:`raider`,line:`st.r10.funeral.040`,kind:`radio`,tags:[`gag`]},{id:`050`,speaker:`mourner`,line:`st.r10.funeral.050`,kind:`radio`,tags:[`gag`]}]},{id:`funeral_end`,nodes:[{id:`060`,speaker:`tuerca`,line:`st.r10.funeral.060`,kind:`radio`,ctx:`Frase de la biblia de humor (R7).`,tags:[`payoff`]}]}],portDialogs:[{id:`funeral_offer`,port:`graveyard`,when:{not:{missionDone:`side_funeral`}},nodes:[{id:`070`,speaker:`mourner`,line:`st.r10.funeral.070`},{id:`080`,speaker:`tuerca`,line:`st.r10.funeral.080`,tags:[`gag`],do:[{startMission:`side_funeral`}]}]},{id:`funeral_close`,port:`graveyard`,queued:!0,nodes:[{id:`090`,speaker:`mourner`,line:`st.r10.funeral.090`,tags:[`gag`]},{id:`100`,speaker:`mourner`,line:`st.r10.funeral.100`,tags:[`serious`]}]}]},{id:`side_ledo`,title:`st.r10.ledo.010`,missions:[{id:`side_ledo`,title:`st.r10.ledo.010`,summary:`st.r10.ledo.020`}],beats:[{id:`ledo_read`,on:{event:`missionAccepted`,mission:`side_ledo`},do:[{queueTransmission:`ledo_read`}]},{id:`ledo_found`,on:{event:`bossMet`,enemy:`raider_ripper`},when:{not:{missionDone:`side_ledo`}},do:[{queueTransmission:`ledo_found`}]},{id:`side_ledo_done`,on:{event:`missionDone`,mission:`side_ledo`},do:[{codexUnlock:`ledo`},{allyJoin:`ledo`},{queueTransmission:`ledo_close`}]}],transmissions:[{id:`ledo_read`,nodes:[{id:`030`,speaker:`ledo`,line:`st.r10.ledo.030`,kind:`radio`}]},{id:`ledo_found`,nodes:[{id:`040`,speaker:`ledo`,line:`st.r10.ledo.040`,kind:`radio`}]},{id:`ledo_close`,nodes:[{id:`050`,speaker:`ledo`,line:`st.r10.ledo.050`,kind:`radio`,ctx:`Interpreta el silencio a su favor (R5).`},{id:`060`,speaker:`tuerca`,line:`st.r10.ledo.060`,kind:`radio`,ctx:`Canónica (GDD 16).`,tags:[`gag`]}]}],portDialogs:[{id:`ledo_offer`,port:`graveyard`,when:{not:{missionDone:`side_ledo`}},nodes:[{id:`070`,speaker:`ledo`,line:`st.r10.ledo.070`,tags:[`wink:dexter`]},{id:`080`,speaker:`ledo`,line:`st.r10.ledo.080`,tags:[`wink:dexter`]},{id:`090`,speaker:`tuerca`,line:`st.r10.ledo.090`,tags:[`gag`],do:[{startMission:`side_ledo`}]}]}]},{id:`arc_treasure_7`,title:`st.tre.s7.010`,beats:[{id:`tre7_start`,on:{event:`regionEntered`,region:`graveyard`},when:{all:[{missionDone:`treasure_auction`},{level:{gte:75}},{not:{missionDone:`treasure_7`}}]},do:[{startMission:`treasure_7`},{queueTransmission:`tre7_start`}]},{id:`tre7_found`,on:{event:`treasurePicked`,region:`graveyard`},when:{all:[{missionDone:`treasure_auction`},{not:{missionDone:`treasure_7`}}]},do:[{queueTransmission:`tre7_found`}]},{id:`tre7_done`,on:{event:`missionDone`,mission:`treasure_7`},do:[{codexUnlock:`nebula_tear`}]}],transmissions:[{id:`tre7_start`,nodes:[{id:`030`,speaker:`korva`,line:`st.tre.s7.030`,kind:`radio`}]},{id:`tre7_found`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.tre.s7.040`,kind:`radio`,tags:[`serious`],do:[{queueDialog:`tre7_deliver`}]}]}],portDialogs:[{id:`tre7_deliver`,port:`home`,queued:!0,nodes:[{id:`050`,speaker:`vael`,line:`st.tre.s7.050`},{id:`060`,speaker:`vael`,line:`st.tre.s7.060`,do:[{setFlag:`tear_delivered`}]}]}]},{id:`arc_nox_4`,title:`st.nox.e4.010`,beats:[{id:`nox4_capsule_now`,on:{event:`portLiberated`,port:`graveyard`},when:{not:{missionDone:`nox_3`}},order:21,do:[{queueScene:`scene_capsule`}]},{id:`nox4_meet`,on:{event:`regionEntered`,region:`graveyard`},when:{all:[{missionDone:`nox_3`},{not:{choice:`nox`,is:`drop`}},{level:{gte:76}},{not:{missionDone:`nox_4`}}]},do:[{queueTransmission:`nox4_meet`},{learnRetort:`retort_silence`}]},{id:`nox4_done`,on:{event:`missionDone`,mission:`nox_4`},do:[{queueTransmission:`nox4_after`},{queueScene:`scene_capsule`}]},{id:`nox_learn10`,on:{event:`enemyDefeated`,region:`graveyard`},when:{not:{flag:`heard_retort_10`}},do:[{setFlag:`heard_retort_10`},{queueTransmission:`nox_learn10`},{learnRetort:`retort_10`}]},{id:`nox_learn11`,on:{event:`civilResolved`,region:`prism`},when:{not:{flag:`heard_retort_11`}},do:[{setFlag:`heard_retort_11`},{queueTransmission:`nox_learn11`},{learnRetort:`retort_11`}]}],transmissions:[{id:`nox4_meet`,nodes:[{id:`030`,speaker:`nox`,line:`st.nox.e4.030`,kind:`radio`,when:{not:{flag:`nox_capsule`}},tags:[`serious`]},{id:`040`,speaker:`nox`,line:`st.nox.e4.040`,kind:`radio`,when:{not:{flag:`nox_capsule`}},tags:[`serious`],do:[{startMission:`nox_4`}]},{id:`050`,speaker:`nox`,line:`st.nox.e4.050`,kind:`radio`,when:{flag:`nox_capsule`},ctx:`Ya vio la cápsula (puerto liberado antes): no la descubre otra vez.`,tags:[`serious`],do:[{startMission:`nox_4`}]}]},{id:`nox4_after`,nodes:[{id:`060`,speaker:`nox`,line:`st.nox.e4.060`,kind:`radio`,when:{flag:`nox4_stung`},ctx:`Solo si perdió el duelo de pullas. Ya sabe que es un Eco: dolido, no gracioso.`,tags:[`serious`]},{id:`080`,speaker:`nox`,line:`st.nox.e4.080`,kind:`radio`,when:{flag:`nox_capsule`},ctx:`Canónica (GDD 16 §1.3). Solo si la escena de la cápsula ya se vio; si no, la dice la escena, que sigue.`,tags:[`payoff`]}]},{id:`nox_learn10`,nodes:[{id:`090`,speaker:`carrion`,line:`st.nox.e4.090`,kind:`radio`}]},{id:`nox_learn11`,nodes:[{id:`100`,speaker:`refractor`,line:`st.nox.e4.100`,kind:`radio`},{id:`110`,speaker:`tuerca`,line:`st.nox.e4.110`,kind:`radio`}]}]}]},S={region:`maw`,act:4,mission:{id:`main_maw`,title:`st.r11.main.010`,summary:`st.r11.main.020`},beats:[{id:`r11_arrive`,on:{event:`regionEntered`,region:`maw`},do:[{codexUnlock:`maw`},{codexUnlock:`faithful`},{queueTransmission:`r11_arrive`}]},{id:`r11_warning`,on:{event:`regionEntered`,region:`maw`},order:10,do:[{queueTransmission:`r11_warning`}]},{id:`r11_fans`,on:{event:`groupCleared`,region:`maw`},do:[{queueTransmission:`r11_fans`}]},{id:`r11_ready`,on:{event:`liberationReady`,region:`maw`},do:[{queueTransmission:`r11_ready`}]},{id:`r11_boss_again`,on:{event:`bossMet`,port:`maw`},when:{flag:`met_gravida`},once:!1,order:-1,do:[{queueTransmission:`boss_maw_again`}]},{id:`r11_boss_met`,on:{event:`bossMet`,port:`maw`},do:[{setFlag:`met_gravida`},{codexUnlock:`gravida`},{queueTransmission:`boss_maw_intro`}]},{id:`r11_boss_phase`,on:{event:`bossPhase`,port:`maw`},do:[{queueTransmission:`boss_maw_phase`}]},{id:`r11_boss_reset`,on:{event:`bossReset`,port:`maw`},once:!1,do:[{queueTransmission:`boss_maw_reset`}]},{id:`r11_boss_down`,on:{event:`bossDefeated`,port:`maw`},do:[{queueTransmission:`boss_maw_defeat`},{queueScene:`scene_gravida`}]},{id:`r11_after`,on:{event:`portLiberated`,port:`maw`},order:20,do:[{queueTransmission:`r11_after`}]},{id:`sig_f11`,on:{event:`fragmentGained`,n:11},do:[{queueTransmission:`sig_f11`}]},{id:`r11_left_freed`,on:{event:`regionLeft`,region:`maw`},when:{liberated:`maw`},do:[{setFlag:`left_freed:maw`}]},{id:`r11_return`,on:{event:`regionEntered`,region:`maw`},when:{flag:`left_freed:maw`},do:[{queueTransmission:`r11_return`}]}],transmissions:[{id:`r11_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r11.arrive.010`},{id:`020`,speaker:`devotee`,line:`st.r11.arrive.020`,kind:`radio`,ctx:`Línea canónica (biblia de humor §4).`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r11.arrive.030`,tags:[`serious`]}]},{id:`r11_warning`,nodes:[{id:`010`,speaker:`architect`,line:`st.r11.warning.010`,tags:[`serious`]},{id:`020`,speaker:`architect`,line:`st.r11.warning.020`}]},{id:`r11_fans`,nodes:[{id:`010`,speaker:`devotee`,line:`st.r11.fans.010`,kind:`radio`},{id:`020`,speaker:`tuerca`,line:`st.r11.fans.020`,ctx:`R6: aquí el humor da miedo.`,tags:[`serious`]}]},{id:`r11_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r11.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r11.ready.020`}]},{id:`boss_maw_intro`,nodes:[{id:`020`,speaker:`gravida`,line:`st.boss.maw.020`,kind:`radio`}]},{id:`boss_maw_again`,nodes:[{id:`030`,speaker:`gravida`,line:`st.boss.maw.030`,kind:`radio`}]},{id:`boss_maw_phase`,nodes:[{id:`040`,speaker:`gravida`,line:`st.boss.maw.040`,kind:`radio`}]},{id:`boss_maw_reset`,nodes:[{id:`050`,speaker:`gravida`,line:`st.boss.maw.050`,kind:`radio`}]},{id:`boss_maw_defeat`,nodes:[{id:`060`,speaker:`gravida`,line:`st.boss.maw.060`,kind:`radio`,tags:[`serious`]}]},{id:`r11_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r11.after.010`,ctx:`Respiración después de la ESCENA 4 (R6).`,tags:[`serious`]},{id:`020`,speaker:`vael`,line:`st.r11.after.020`,tags:[`serious`]}]},{id:`sig_f11`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f11.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.sig.f11.020`,tags:[`serious`]}]},{id:`r11_return`,nodes:[{id:`010`,speaker:`devotee`,line:`st.r11.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r11.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r11_summons`,port:`maw`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`dagny`,line:`st.r11.summons.010`},{id:`020`,speaker:`slate`,line:`st.r11.summons.020`,kind:`board`,ctx:`La pizarra se actualiza por última vez.`,tags:[`payoff`]},{id:`030`,speaker:`dagny`,line:`st.r11.summons.030`,tags:[`serious`]},{id:`040`,speaker:`dagny`,line:`st.r11.summons.040`},{id:`050`,speaker:`tuerca`,line:`st.r11.summons.050`},{id:`060`,speaker:`dagny`,line:`st.r11.summons.060`},{id:`070`,speaker:`dagny`,line:`st.r11.summons.070`,ctx:`Guiño aprobado (biblia de humor §5): coalición completa.`,tags:[`wink:lotr`],when:{count:{of:[{missionDone:`coal_0`},{missionDone:`coal_1`},{missionDone:`coal_2`},{flag:`ally:forgers`},{flag:`ally:remendada`},{flag:`ally:chispazo`},{flag:`ally:battleship`},{flag:`ally:fishers`}],gte:8}}},{id:`080`,speaker:`dagny`,line:`st.r11.summons.080`,when:{not:{count:{of:[{missionDone:`coal_0`},{missionDone:`coal_1`},{missionDone:`coal_2`},{flag:`ally:forgers`},{flag:`ally:remendada`},{flag:`ally:chispazo`},{flag:`ally:battleship`},{flag:`ally:fishers`}],gte:8}}}}]}],scenes:[{id:`scene_gravida`,slate:{act:4,region:`maw`,subjectKey:`cutscene.subject.gravida`,kind:`revelation`,seconds:9,continueScene:!0},steps:[{type:`fade`,to:`black`,s:1},{type:`camera`,to:`gravida`,zoom:1.5,ease:`out`,s:0},{type:`fade`,to:`clear`,s:1.4},{type:`line`,speaker:`gravida`,line:`st.r11.gravida.010`},{type:`waitInput`},{type:`line`,speaker:`gravida`,line:`st.r11.gravida.020`,tags:[`serious`]},{type:`waitInput`},{type:`actor`,id:`gravida`,to:`abyss`,s:4},{type:`camera`,to:`abyss`,zoom:1,ease:`inOut`,s:4},{type:`line`,speaker:`gravida`,line:`st.r11.gravida.030`,ctx:`Línea canónica. Sin chiste (R5).`,tags:[`serious`]},{type:`waitInput`},{type:`fx`,cue:`abyss_swallow`},{type:`wait`,s:2.5}]}],stories:[{id:`side_herald`,title:`st.r11.herald.010`,missions:[{id:`side_herald`,title:`st.r11.herald.010`,summary:`st.r11.herald.020`}],beats:[{id:`herald_next`,on:{event:`bossPhase`,enemy:`herald`},do:[{queueTransmission:`herald_next`}]},{id:`herald_accepted`,on:{event:`missionAccepted`,mission:`side_herald`},do:[{queueTransmission:`herald_first`}]},{id:`side_herald_done`,on:{event:`missionDone`,mission:`side_herald`},do:[{codexUnlock:`herald`},{queueTransmission:`herald_close`}]}],transmissions:[{id:`herald_first`,nodes:[{id:`030`,speaker:`herald`,line:`st.r11.herald.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`tuerca`,line:`st.r11.herald.040`,kind:`radio`,tags:[`gag`]}]},{id:`herald_next`,nodes:[{id:`050`,speaker:`herald`,line:`st.r11.herald.050`,kind:`radio`,ctx:`Interpreta el silencio (R5).`,tags:[`gag`]}]},{id:`herald_close`,nodes:[{id:`060`,speaker:`herald`,line:`st.r11.herald.060`,kind:`radio`,tags:[`serious`]},{id:`070`,speaker:`herald`,line:`st.r11.herald.070`,kind:`radio`,tags:[`serious`]}]}],portDialogs:[{id:`herald_offer`,port:`maw`,when:{not:{missionDone:`side_herald`}},nodes:[{id:`080`,speaker:`devotee`,line:`st.r11.herald.080`,do:[{startMission:`side_herald`}]}]}]},{id:`side_letter`,title:`st.r11.letter.010`,missions:[{id:`side_letter`,title:`st.r11.letter.010`,summary:`st.r11.letter.020`}],beats:[{id:`side_letter_done`,on:{event:`missionDone`,mission:`side_letter`},do:[{codexUnlock:`beacon_letters`},{queueTransmission:`letter_close`}]}],transmissions:[{id:`letter_pull`,nodes:[{id:`030`,speaker:`tuerca`,line:`st.r11.letter.030`,kind:`radio`,tags:[`serious`]}]},{id:`letter_read`,nodes:[{id:`040`,speaker:`orio`,line:`st.r11.letter.040`,kind:`radio`,tags:[`serious`]}]},{id:`letter_close`,nodes:[{id:`050`,speaker:`orio`,line:`st.r11.letter.050`,kind:`radio`,tags:[`serious`]},{id:`060`,speaker:`tuerca`,line:`st.r11.letter.060`,kind:`radio`,ctx:`R6: respiración después. Pequeña y amable.`}]}],portDialogs:[{id:`letter_offer`,port:`maw`,when:{not:{missionDone:`side_letter`}},nodes:[{id:`070`,speaker:`orio`,line:`st.r11.letter.070`,tags:[`serious`]},{id:`080`,speaker:`orio`,line:`st.r11.letter.080`,tags:[`serious`]},{id:`090`,speaker:`tuerca`,line:`st.r11.letter.090`,tags:[`serious`],do:[{startMission:`side_letter`}]}]}]},{id:`arc_treasure_8`,title:`st.tre.s8.010`,beats:[{id:`tre8_start`,on:{event:`regionEntered`,region:`maw`},when:{all:[{missionDone:`treasure_7`},{level:{gte:88}},{not:{missionDone:`treasure_8`}}]},do:[{startMission:`treasure_8`},{queueTransmission:`tre8_start`}]},{id:`tre8_found`,on:{event:`treasurePicked`,region:`maw`},when:{all:[{missionDone:`treasure_7`},{not:{missionDone:`treasure_8`}}]},do:[{queueTransmission:`tre8_found`}]},{id:`tre8_done`,on:{event:`missionDone`,mission:`treasure_8`},do:[{codexUnlock:`horizon_shard`}]}],transmissions:[{id:`tre8_start`,nodes:[{id:`030`,speaker:`vael`,line:`st.tre.s8.030`,kind:`radio`,tags:[`serious`]}]},{id:`tre8_found`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.tre.s8.040`,kind:`radio`,do:[{queueDialog:`tre8_deliver`}]}]}],portDialogs:[{id:`tre8_deliver`,port:`home`,queued:!0,nodes:[{id:`050`,speaker:`vael`,line:`st.tre.s8.050`,tags:[`serious`]},{id:`060`,speaker:`vael`,line:`st.tre.s8.060`,tags:[`payoff`],do:[{setFlag:`horizon_delivered`}]}]}]}]},C={region:`sanctum`,act:4,mission:{id:`main_sanctum`,title:`st.r12.main.010`,summary:`st.r12.main.020`},beats:[{id:`r12_arrive`,on:{event:`regionEntered`,region:`sanctum`},do:[{codexUnlock:`sanctum`},{codexUnlock:`automata`},{queueTransmission:`r12_arrive`}]},{id:`r12_manual`,on:{event:`groupCleared`,region:`sanctum`},do:[{queueTransmission:`r12_manual`}]},{id:`r12_ready`,on:{event:`liberationReady`,region:`sanctum`},do:[{setFlag:`moon_dawn`},{queueTransmission:`r12_ready`}]},{id:`r12_arch_met`,on:{event:`bossMet`,port:`sanctum`},when:{flag:`moon_down`},order:-1,do:[{queueTransmission:`boss_sanctum_intro`}]},{id:`r12_arch_phase`,on:{event:`bossPhase`,port:`sanctum`},when:{flag:`moon_down`},order:-1,do:[{queueTransmission:`boss_sanctum_phase`}]},{id:`r12_arch_reset`,on:{event:`bossReset`,port:`sanctum`},when:{flag:`moon_down`},once:!1,order:-1,do:[{queueTransmission:`boss_sanctum_reset`}]},{id:`r12_arch_down`,on:{event:`bossDefeated`,port:`sanctum`},when:{flag:`moon_down`},order:-1,do:[{queueTransmission:`boss_sanctum_defeat`},{queueScene:`scene_architect`}]},{id:`r12_breach`,on:{event:`bossPhase`,enemy:`moon`},when:{all:[{flag:`moon_hangars`},{not:{flag:`moon_down`}}]},order:-1,do:[{queueTransmission:`r12_breach`}]},{id:`r12_moon_met`,on:{event:`bossMet`,enemy:`moon`},when:{not:{flag:`moon_down`}},do:[{setFlag:`architect_named`},{codexUnlock:`moon`},{queueTransmission:`r12_moon`}]},{id:`r12_hangars`,on:{event:`bossPhase`,enemy:`moon`},when:{not:{flag:`moon_down`}},do:[{setFlag:`moon_hangars`},{queueTransmission:`r12_hangars`}]},{id:`r12_regroup`,on:{event:`bossReset`,enemy:`moon`},when:{not:{flag:`moon_down`}},once:!1,do:[{queueTransmission:`r12_regroup`}]},{id:`r12_moon_down`,on:{event:`bossDefeated`,enemy:`moon`},when:{not:{flag:`moon_down`}},do:[{setFlag:`moon_down`},{queueTransmission:`r12_gate`}]},{id:`r12_listened`,on:{event:`choiceMade`,choice:`architect`,option:`listen`},do:[{codexUnlock:`architect_truth`}]},{id:`r12_after`,on:{event:`portLiberated`,port:`sanctum`},order:20,do:[{queueTransmission:`r12_after`},{sendMail:`invoice4`}]},{id:`sig_f12`,on:{event:`fragmentGained`,n:12},do:[{queueTransmission:`sig_f12`}]},{id:`r12_left_freed`,on:{event:`regionLeft`,region:`sanctum`},when:{liberated:`sanctum`},do:[{setFlag:`left_freed:sanctum`}]},{id:`r12_return`,on:{event:`regionEntered`,region:`sanctum`},when:{flag:`left_freed:sanctum`},do:[{queueTransmission:`r12_return`}]}],transmissions:[{id:`r12_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r12.arrive.010`},{id:`020`,speaker:`automaton`,line:`st.r12.arrive.020`,kind:`radio`,ctx:`Línea canónica.`,tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.r12.arrive.030`,tags:[`gag`]}]},{id:`r12_manual`,nodes:[{id:`010`,speaker:`automaton`,line:`st.r12.manual.010`,kind:`radio`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.r12.manual.020`},{id:`030`,speaker:`automaton`,line:`st.r12.manual.030`,kind:`radio`,tags:[`serious`]}]},{id:`r12_ready`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r12.ready.010`},{id:`020`,speaker:`tuerca`,line:`st.r12.ready.020`}]},{id:`r12_moon`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r12.moon.010`,ctx:`Guiño aprobado: la pausa es el chiste.`,tags:[`wink:starwars`]},{id:`020`,speaker:`tuerca`,line:`st.r12.moon.020`,tags:[`gag`]}]},{id:`r12_hangars`,nodes:[{id:`010`,speaker:`architect`,line:`st.r12.hangars.010`,kind:`radio`,ctx:`Por los altavoces de la luna.`,tags:[`gag`]}]},{id:`r12_breach`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r12.breach.010`,ctx:`Última línea antes del corte. Desde aquí, sin chistes (GDD 15 §5.6).`,tags:[`serious`]}]},{id:`r12_regroup`,nodes:[{id:`010`,speaker:`dagny`,line:`st.r12.regroup.010`}]},{id:`r12_gate`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r12.gate.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r12.gate.020`,tags:[`serious`]}]},{id:`boss_sanctum_intro`,nodes:[{id:`020`,speaker:`architect`,line:`st.boss.sanctum.020`,kind:`radio`}]},{id:`boss_sanctum_phase`,nodes:[{id:`030`,speaker:`architect`,line:`st.boss.sanctum.030`,kind:`radio`}]},{id:`boss_sanctum_reset`,nodes:[{id:`040`,speaker:`architect`,line:`st.boss.sanctum.040`,kind:`radio`}]},{id:`boss_sanctum_defeat`,nodes:[{id:`050`,speaker:`architect`,line:`st.boss.sanctum.050`,kind:`radio`,tags:[`serious`]}]},{id:`r12_after`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r12.after.010`,tags:[`serious`]},{id:`020`,speaker:`vael`,line:`st.r12.after.020`,ctx:`Cierre del arco de Vael (GDD 15 §3).`,tags:[`serious`]}]},{id:`sig_f12`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f12.010`,kind:`codex`,ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`,tags:[`serious`]}]},{id:`r12_return`,nodes:[{id:`010`,speaker:`automaton`,line:`st.r12.return.010`,kind:`radio`,ctx:`Al volver a la región ya liberada (F5-07): una historia pequeña de cómo sigue la vida.`},{id:`020`,speaker:`tuerca`,line:`st.r12.return.020`,tags:[`gag`]}]}],portDialogs:[{id:`r12_port`,port:`sanctum`,auto:!0,visit:1,nodes:[{id:`010`,speaker:`automaton`,line:`st.r12.port.010`},{id:`020`,speaker:`automaton`,line:`st.r12.port.020`},{id:`030`,speaker:`tuerca`,line:`st.r12.port.030`}]}],scenes:[{id:`scene_architect`,slate:{act:4,region:`sanctum`,subjectKey:`cutscene.subject.architect`,kind:`revelation`,seconds:10,continueScene:!0},steps:[{type:`fade`,to:`black`,s:1},{type:`camera`,to:`architect`,zoom:1.6,ease:`out`,s:0},{type:`fade`,to:`clear`,s:1.6},{type:`line`,speaker:`architect`,line:`st.r12.architect.010`},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.020`},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.030`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.040`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.050`,ctx:`Confesión de la Ley de la Tercera Ronda.`,tags:[`payoff`]},{type:`waitInput`},{type:`line`,speaker:`dagny`,line:`st.r12.architect.060`,ctx:`Por radio. Único respiro de la escena.`,tags:[`payoff`]},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.070`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.080`,tags:[`serious`]},{type:`waitInput`},{type:`wait`,s:1.5},{type:`line`,speaker:`tuerca`,line:`st.r12.architect.090`,ctx:`Primera vez que Tuerca le pone nombre a alguien.`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`architect`,line:`st.r12.architect.100`},{type:`waitInput`},{type:`choice`,id:`architect`},{type:`line`,speaker:`architect`,line:`st.r12.architect.110`,tags:[`serious`],when:{choice:`architect`,is:`listen`}},{type:`waitInput`,when:{choice:`architect`,is:`listen`}},{type:`line`,speaker:`architect`,line:`st.r12.architect.120`,tags:[`serious`],when:{choice:`architect`,is:`listen`}},{type:`waitInput`,when:{choice:`architect`,is:`listen`}},{type:`line`,speaker:`architect`,line:`st.r12.architect.130`,when:{choice:`architect`,is:`shoot`}},{type:`waitInput`,when:{choice:`architect`,is:`shoot`}},{type:`fx`,cue:`architect_fade`,when:{choice:`architect`,is:`shoot`}}]}],stories:[{id:`side_faceless`,title:`st.r12.faceless.010`,missions:[{id:`side_faceless`,title:`st.r12.faceless.010`,summary:`st.r12.faceless.020`}],beats:[{id:`faceless_turn`,on:{event:`bossPhase`,enemy:`faceless_warden`},when:{not:{missionDone:`side_faceless`}},do:[{queueTransmission:`faceless_phase`}]},{id:`faceless_accepted`,on:{event:`missionAccepted`,mission:`side_faceless`},do:[{queueTransmission:`faceless_meet`}]},{id:`side_faceless_done`,on:{event:`missionDone`,mission:`side_faceless`},do:[{codexUnlock:`faceless`},{queueTransmission:`faceless_close`}]}],transmissions:[{id:`faceless_meet`,nodes:[{id:`030`,speaker:`faceless`,line:`st.r12.faceless.030`,kind:`radio`,tags:[`serious`]},{id:`040`,speaker:`tuerca`,line:`st.r12.faceless.040`,kind:`radio`},{id:`050`,speaker:`faceless`,line:`st.r12.faceless.050`,kind:`radio`,tags:[`serious`]}]},{id:`faceless_phase`,nodes:[{id:`060`,speaker:`faceless`,line:`st.r12.faceless.060`,kind:`radio`,tags:[`serious`]}]},{id:`faceless_close`,nodes:[{id:`070`,speaker:`faceless`,line:`st.r12.faceless.070`,kind:`radio`,tags:[`serious`]},{id:`080`,speaker:`faceless`,line:`st.r12.faceless.080`,kind:`radio`,ctx:`Él: el que avisa. Sin nombrarle.`,tags:[`serious`]},{id:`090`,speaker:`tuerca`,line:`st.r12.faceless.090`,kind:`radio`,tags:[`serious`]}]}],portDialogs:[{id:`faceless_offer`,port:`sanctum`,when:{not:{missionDone:`side_faceless`}},nodes:[{id:`100`,speaker:`automaton`,line:`st.r12.faceless.100`,do:[{startMission:`side_faceless`}]}]}]},{id:`side_serial`,title:`st.r12.serial.010`,missions:[{id:`side_serial`,title:`st.r12.serial.010`,summary:`st.r12.serial.020`}],beats:[{id:`serial_offer`,on:{event:`poiClaimed`,region:`sanctum`},when:{all:[{level:{gte:92}},{not:{flag:`serial_offered`}},{not:{missionDone:`side_serial`}}]},do:[{setFlag:`serial_offered`},{queueTransmission:`serial_offer`}]},{id:`serial_offer_sector`,on:{event:`sectorDiscovered`,region:`sanctum`},when:{all:[{level:{gte:92}},{not:{flag:`serial_offered`}},{not:{missionDone:`side_serial`}}]},do:[{setFlag:`serial_offered`},{queueTransmission:`serial_offer`}]},{id:`serial_offer_enter`,on:{event:`regionEntered`,region:`sanctum`},when:{all:[{level:{gte:92}},{not:{flag:`serial_offered`}},{not:{missionDone:`side_serial`}}]},do:[{setFlag:`serial_offered`},{queueTransmission:`serial_offer`}]},{id:`serial_done`,on:{event:`missionDone`,mission:`side_serial`},do:[{codexUnlock:`relic`}]}],transmissions:[{id:`serial_offer`,nodes:[{id:`030`,speaker:`automaton`,line:`st.r12.serial.030`,kind:`radio`,tags:[`gag`]},{id:`040`,speaker:`tuerca`,line:`st.r12.serial.040`,kind:`radio`,do:[{startMission:`side_serial`}],ctx:`La nave nunca tuvo matrícula (r00: «Matrícula: desconocida»).`}]},{id:`serial_start`,nodes:[{id:`050`,speaker:`tuerca`,line:`st.r12.serial.050`,kind:`radio`,tags:[`serious`]}]},{id:`serial_half`,nodes:[{id:`060`,speaker:`automaton`,line:`st.r12.serial.060`,kind:`radio`,tags:[`gag`]}]},{id:`serial_last`,nodes:[{id:`070`,speaker:`automaton`,line:`st.r12.serial.070`,kind:`radio`,tags:[`gag`]}]},{id:`serial_done`,nodes:[{id:`080`,speaker:`automaton`,line:`st.r12.serial.080`,kind:`radio`,tags:[`serious`],ctx:`«Cada ciclo»: pista del bucle; sin subrayar.`},{id:`090`,speaker:`tuerca`,line:`st.r12.serial.090`,kind:`radio`,tags:[`payoff`],ctx:`Pago de la ficha «Reliquia precursora» (el número con el formato del de tu nave).`}]}]}]},w={region:`veil`,act:4,mission:{id:`main_veil`,title:`st.r13.main.010`,summary:`st.r13.main.020`},beats:[{id:`r13_arrive`,on:{event:`regionEntered`,region:`veil`},do:[{codexUnlock:`veil`},{codexUnlock:`echoes`},{setFlag:`three_echoes`},{queueTransmission:`r13_arrive`}]},{id:`r13_truth`,on:{event:`regionEntered`,region:`veil`},when:{choice:`architect`,is:`shoot`},order:10,do:[{codexUnlock:`architect_truth`},{queueTransmission:`r13_truth`}]},{id:`r13_graffiti`,on:{event:`groupCleared`,region:`veil`},do:[{queueTransmission:`r13_graffiti`}]},{id:`r13_shell`,on:{event:`treasurePicked`,region:`veil`},do:[{setFlag:`shell_found`}]},{id:`r13_galaiko_met`,on:{event:`bossMet`,enemy:`galaiko`},when:{flag:`echoes_down`},order:-1,do:[{queueTransmission:`r13_galaiko`}]},{id:`r13_galaiko_down`,on:{event:`bossDefeated`,enemy:`galaiko`},when:{flag:`echoes_down`},order:-1,do:[{queueScene:`scene_reading`}]},{id:`r13_echoes_met`,on:{event:`bossMet`,enemy:`echo`},when:{not:{flag:`echoes_down`}},do:[{queueTransmission:`r13_echoes`}]},{id:`r13_echoes_help`,on:{event:`bossPhase`,enemy:`echo`},when:{not:{flag:`echoes_down`}},do:[{queueTransmission:`r13_help`}]},{id:`r13_echoes_down`,on:{event:`bossDefeated`,enemy:`echo`},when:{not:{flag:`echoes_down`}},do:[{setFlag:`echoes_down`},{setFlag:`galaiko_echo`},{queueTransmission:`r13_through`}]},{id:`pg_cycle_start`,on:{event:`newGame`},when:{flag:`cycle_plus`},do:[{queueTransmission:`pg_cycle_start`}]},{id:`pg_cycle_ready`,on:{event:`docked`},when:{all:[{flag:`epilogue_seen`},{choice:`ending`,is:`plant`}]},do:[{queueTransmission:`pg_cycle_ready`}]},{id:`pg_veil_open`,on:{event:`docked`},when:{all:[{flag:`epilogue_seen`},{choice:`ending`,is:`replace`}]},do:[{queueTransmission:`pg_veil_open`}]},{id:`pg_reborn_ondra`,on:{event:`regionEntered`,region:`mine`},when:{flag:`reborn:ondra`},do:[{queueTransmission:`pg_reborn_ondra`}]},{id:`pg_reborn_nox`,on:{event:`regionEntered`,region:`deep`},when:{flag:`reborn:nox`},do:[{queueTransmission:`pg_reborn_nox`}]},{id:`pg_nox_veil`,on:{event:`regionEntered`,region:`veil`},when:{all:[{flag:`epilogue_seen`},{choice:`ending`,is:`replace`},{flag:`ally:nox`}]},do:[{queueTransmission:`pg_nox_veil`}]},{id:`pg_kesh_invoice`,on:{event:`docked`},when:{all:[{flag:`epilogue_seen`},{choice:`ending`,is:`replace`}]},do:[{sendMail:`pg_kesh_invoice`}]},{id:`pg_dagny_report`,on:{event:`docked`},when:{all:[{flag:`epilogue_seen`},{choice:`ending`,is:`replace`},{count:{of:[{missionDone:`coal_0`},{missionDone:`coal_1`},{missionDone:`coal_2`},{flag:`ally:forgers`},{flag:`ally:remendada`},{flag:`ally:chispazo`},{flag:`ally:battleship`},{flag:`ally:fishers`}],gte:8}}]},do:[{sendMail:`pg_dagny_report`}]}],transmissions:[{id:`r13_arrive`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r13.arrive.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r13.arrive.020`,tags:[`serious`]}]},{id:`r13_truth`,nodes:[{id:`010`,speaker:`architect`,line:`st.r13.truth.010`,ctx:`Camino «Disparar»: el códice se completa aquí.`,tags:[`serious`]}]},{id:`r13_graffiti`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r13.graffiti.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r13.graffiti.020`,ctx:`Cero risa (biblia de humor §2.2, n.º 13).`,tags:[`serious`]},{id:`030`,speaker:`tuerca`,line:`st.r13.graffiti.030`,tags:[`gag`],when:{flag:`nox_capsule`}}]},{id:`r13_echoes`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r13.echoes.010`,ctx:`Los Tres Ecos (GDD 15 §7.1).`,tags:[`serious`]}]},{id:`r13_help`,nodes:[{id:`010`,speaker:`nox`,line:`st.r13.help.010`,kind:`radio`,when:{choice:`nox`,is:`spare`}},{id:`020`,speaker:`dagny`,line:`st.r13.help.020`,kind:`radio`,when:{count:{of:[{missionDone:`coal_0`},{missionDone:`coal_1`},{missionDone:`coal_2`},{flag:`ally:forgers`},{flag:`ally:remendada`},{flag:`ally:chispazo`},{flag:`ally:battleship`},{flag:`ally:fishers`}],gte:8}}},{id:`030`,speaker:`korva`,line:`st.r13.help.030`,kind:`radio`,when:{flag:`ally:korva`}},{id:`040`,speaker:`tuerca`,line:`st.r13.help.040`,kind:`radio`,when:{all:[{not:{choice:`nox`,is:`spare`}},{not:{flag:`ally:korva`}}]}}]},{id:`r13_through`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r13.through.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.r13.through.020`,tags:[`serious`]}]},{id:`r13_galaiko`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.r13.galaiko.010`,tags:[`serious`]}]},{id:`pg_cycle_start`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.pg.cycle_start.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.cycle_start.020`,tags:[`gag`]}]},{id:`pg_cycle_ready`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.pg.cycle_ready.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.pg.cycle_ready.020`,tags:[`gag`]}]},{id:`pg_veil_open`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.pg.veil_open.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.pg.veil_open.020`,tags:[`gag`]}]},{id:`pg_incursion_start`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.pg.incursion_start.010`,tags:[`serious`]}]},{id:`pg_incursion_wave`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.pg.incursion_wave.010`,tags:[`serious`]}]},{id:`pg_incursion_done`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.pg.incursion_done.010`,tags:[`gag`]}]},{id:`pg_reborn_ondra`,nodes:[{id:`010`,speaker:`ondra`,line:`st.pg.reborn_ondra.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_ondra.020`,tags:[`gag`]}]},{id:`pg_reborn_nox`,nodes:[{id:`010`,speaker:`nox`,line:`st.pg.reborn_nox.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_nox.020`,tags:[`gag`]}]},{id:`pg_broadcast`,nodes:[{id:`010`,speaker:`signal`,line:`st.pg.broadcast.010`,tags:[`gag`],when:{choice:`first_broadcast`,is:`1`}},{id:`020`,speaker:`signal`,line:`st.pg.broadcast.020`,tags:[`gag`],when:{choice:`first_broadcast`,is:`2`}},{id:`030`,speaker:`signal`,line:`st.pg.broadcast.030`,tags:[`gag`],when:{choice:`first_broadcast`,is:`3`}}]},{id:`pg_nox_veil`,nodes:[{id:`010`,speaker:`nox`,line:`st.pg.nox_veil.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.nox_veil.020`,tags:[`gag`]}]}],portDialogs:[{id:`pg_reborn_miners`,port:`mine`,auto:!0,when:{flag:`reborn:miners`},nodes:[{id:`010`,speaker:`brea`,line:`st.pg.reborn_miners.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_miners.020`,tags:[`gag`]}]},{id:`pg_reborn_choir`,port:`crystal`,auto:!0,when:{flag:`reborn:choir`},nodes:[{id:`010`,speaker:`solfa`,line:`st.pg.reborn_choir.010`,tags:[`serious`]},{id:`020`,speaker:`solfa`,line:`st.pg.reborn_choir.020`,tags:[`gag`]}]},{id:`pg_reborn_forgers`,port:`ember`,auto:!0,when:{flag:`reborn:forgers`},nodes:[{id:`010`,speaker:`forger`,line:`st.pg.reborn_forgers.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_forgers.020`,tags:[`gag`]}]},{id:`pg_reborn_remendada`,port:`crossing`,auto:!0,when:{flag:`reborn:remendada`},nodes:[{id:`010`,speaker:`captain`,line:`st.pg.reborn_remendada.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_remendada.020`,tags:[`gag`]}]},{id:`pg_reborn_korva`,port:`crossing`,auto:!0,when:{flag:`reborn:korva`},nodes:[{id:`010`,speaker:`korva`,line:`st.pg.reborn_korva.010`,tags:[`serious`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_korva.020`,tags:[`gag`]}]},{id:`pg_reborn_chispazo`,port:`tempest`,auto:!0,when:{flag:`reborn:chispazo`},nodes:[{id:`010`,speaker:`chispazo`,line:`st.pg.reborn_chispazo.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_chispazo.020`,tags:[`gag`]}]},{id:`pg_reborn_battleship`,port:`yards`,auto:!0,when:{flag:`reborn:battleship`},nodes:[{id:`010`,speaker:`fleet`,line:`st.pg.reborn_battleship.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_battleship.020`,tags:[`gag`]}]},{id:`pg_reborn_fishers`,port:`reef`,auto:!0,when:{flag:`reborn:fishers`},nodes:[{id:`010`,speaker:`fisher`,line:`st.pg.reborn_fishers.010`,tags:[`serious`]},{id:`020`,speaker:`fisher`,line:`st.pg.reborn_fishers.020`,tags:[`gag`]}]},{id:`pg_reborn_ledo`,port:`graveyard`,auto:!0,when:{flag:`reborn:ledo`},nodes:[{id:`010`,speaker:`ledo`,line:`st.pg.reborn_ledo.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_ledo.020`,tags:[`gag`]}]},{id:`pg_reborn_toaster`,port:`home`,auto:!0,when:{flag:`reborn:toaster`},nodes:[{id:`010`,speaker:`dagny`,line:`st.pg.reborn_toaster.010`,tags:[`gag`]},{id:`020`,speaker:`tuerca`,line:`st.pg.reborn_toaster.020`,tags:[`payoff`]}]}],scenes:[{id:`scene_reading`,slate:{act:4,region:`veil`,subjectKey:`cutscene.subject.reading`,kind:`finale`,seconds:12,continueScene:!0},steps:[{type:`fade`,to:`black`,s:1.6},{type:`fx`,cue:`reading_start`},{type:`fade`,to:`clear`,s:2},{type:`line`,speaker:`tuerca`,line:`st.r13.reading.010`,tags:[`serious`]},{type:`waitInput`},{type:`line`,speaker:`vael`,line:`st.r13.reading.020`,ctx:`Imagen fija: los que has conocido (GDD 15 §7.1).`},{type:`waitInput`},{type:`line`,speaker:`dagny`,line:`st.r13.reading.030`},{type:`waitInput`},{type:`line`,speaker:`ondra`,line:`st.r13.reading.040`,when:{choice:`ondra`,is:`release`}},{type:`waitInput`,when:{choice:`ondra`,is:`release`}},{type:`line`,speaker:`korva`,line:`st.r13.reading.050`,when:{flag:`ally:korva`}},{type:`waitInput`,when:{flag:`ally:korva`}},{type:`line`,speaker:`nox`,line:`st.r13.reading.060`,when:{choice:`nox`,is:`spare`}},{type:`waitInput`,when:{choice:`nox`,is:`spare`}},{type:`line`,speaker:`ferro`,line:`st.r13.reading.070`,when:{choice:`ferro_fleet`,is:`sink`}},{type:`waitInput`,when:{choice:`ferro_fleet`,is:`sink`}},{type:`line`,speaker:`glacia`,line:`st.r13.reading.080`},{type:`waitInput`},{type:`line`,speaker:`tuerca`,line:`st.r13.reading.090`,ctx:`La acción «— estuvo aquí» es la orden leaveMark (flag mark).`,tags:[`serious`]},{type:`waitInput`},{type:`fx`,cue:`leave_mark`},{type:`choice`,id:`ending`},{type:`line`,speaker:`architect`,line:`st.r13.reading.100`,when:{choice:`ending`,is:`plant`}},{type:`waitInput`,when:{choice:`ending`,is:`plant`}},{type:`line`,speaker:`tuerca`,line:`st.r13.reading.110`,ctx:`Remate canónico (biblia de humor §4.21).`,tags:[`payoff`],when:{choice:`ending`,is:`plant`}},{type:`waitInput`,when:{choice:`ending`,is:`plant`}},{type:`line`,speaker:`tuerca`,line:`st.r13.reading.120`,when:{choice:`ending`,is:`plant`}},{type:`waitInput`,when:{choice:`ending`,is:`plant`}},{type:`line`,speaker:`architect`,line:`st.r13.reading.130`,when:{choice:`ending`,is:`replace`}},{type:`waitInput`,when:{choice:`ending`,is:`replace`}},{type:`line`,speaker:`architect`,line:`st.r13.reading.140`,ctx:`En el camino B lo termina él.`,tags:[`payoff`],when:{choice:`ending`,is:`replace`}},{type:`waitInput`,when:{choice:`ending`,is:`replace`}},{type:`choice`,id:`first_broadcast`,when:{choice:`ending`,is:`replace`}},{type:`line`,speaker:`tuerca`,line:`st.r13.reading.150`,tags:[`payoff`],when:{choice:`ending`,is:`replace`}},{type:`waitInput`,when:{choice:`ending`,is:`replace`}},{type:`fade`,to:`black`,s:3}]}],stories:[{id:`arc_treasure_9`,title:`st.tre.s9.010`,beats:[{id:`tre9_start`,on:{event:`regionEntered`,region:`veil`},when:{all:[{missionDone:`treasure_8`},{level:{gte:100}},{not:{missionDone:`treasure_9`}}]},do:[{startMission:`treasure_9`},{queueTransmission:`tre9_start`}]},{id:`tre9_found`,on:{event:`treasurePicked`,region:`veil`},when:{all:[{missionDone:`treasure_8`},{not:{missionDone:`treasure_9`}}]},do:[{queueTransmission:`tre9_found`}]},{id:`tre9_done`,on:{event:`missionDone`,mission:`treasure_9`},do:[{codexUnlock:`galaiko_husk`},{sendMail:`postcard`}]}],transmissions:[{id:`tre9_start`,nodes:[{id:`030`,speaker:`vael`,line:`st.tre.s9.030`,kind:`radio`,tags:[`serious`]}]},{id:`tre9_found`,nodes:[{id:`040`,speaker:`tuerca`,line:`st.tre.s9.040`,kind:`radio`,tags:[`serious`],do:[{setFlag:`shell_found`}]}]}]}]},T={beats:[{id:`cutscene_mine_arrival`,on:{event:`regionEntered`,region:`mine`},order:-100,do:[{queueScene:`slate_mine_arrival`}],when:{not:{liberated:`mine`}}},{id:`cutscene_mine_boss`,on:{event:`bossMet`,port:`mine`},order:-100,do:[{queueScene:`slate_mine_boss`}],when:{not:{liberated:`mine`}}},{id:`cutscene_crystal_arrival`,on:{event:`regionEntered`,region:`crystal`},order:-100,do:[{queueScene:`slate_crystal_arrival`}],when:{not:{liberated:`crystal`}}},{id:`cutscene_crystal_boss`,on:{event:`bossMet`,port:`crystal`},order:-100,do:[{queueScene:`slate_crystal_boss`}],when:{not:{liberated:`crystal`}}},{id:`cutscene_crystal_victory`,on:{event:`bossDefeated`,port:`crystal`},order:-100,do:[{queueScene:`slate_crystal_victory`}]},{id:`cutscene_deep_arrival`,on:{event:`regionEntered`,region:`deep`},order:-100,do:[{queueScene:`slate_deep_arrival`}],when:{not:{liberated:`deep`}}},{id:`cutscene_deep_boss`,on:{event:`bossMet`,port:`deep`},order:-100,do:[{queueScene:`slate_deep_boss`}],when:{not:{liberated:`deep`}}},{id:`cutscene_ember_arrival`,on:{event:`regionEntered`,region:`ember`},order:-100,do:[{queueScene:`slate_ember_arrival`}],when:{not:{liberated:`ember`}}},{id:`cutscene_ember_boss`,on:{event:`bossMet`,port:`ember`},order:-100,do:[{queueScene:`slate_ember_boss`}],when:{not:{liberated:`ember`}}},{id:`cutscene_ember_victory`,on:{event:`bossDefeated`,port:`ember`},order:-100,do:[{queueScene:`slate_ember_victory`}]},{id:`cutscene_crossing_arrival`,on:{event:`regionEntered`,region:`crossing`},order:-100,do:[{queueScene:`slate_crossing_arrival`}],when:{not:{liberated:`crossing`}}},{id:`cutscene_crossing_boss`,on:{event:`bossMet`,port:`crossing`},order:-100,do:[{queueScene:`slate_crossing_boss`}],when:{not:{liberated:`crossing`}}},{id:`cutscene_tempest_arrival`,on:{event:`regionEntered`,region:`tempest`},order:-100,do:[{queueScene:`slate_tempest_arrival`}],when:{not:{liberated:`tempest`}}},{id:`cutscene_tempest_boss`,on:{event:`bossMet`,port:`tempest`},order:-100,do:[{queueScene:`slate_tempest_boss`}],when:{not:{liberated:`tempest`}}},{id:`cutscene_tempest_victory`,on:{event:`bossDefeated`,port:`tempest`},order:-100,do:[{queueScene:`slate_tempest_victory`}]},{id:`cutscene_yards_arrival`,on:{event:`regionEntered`,region:`yards`},order:-100,do:[{queueScene:`slate_yards_arrival`}],when:{not:{liberated:`yards`}}},{id:`cutscene_yards_boss`,on:{event:`bossMet`,port:`yards`},order:-100,do:[{queueScene:`slate_yards_boss`}],when:{not:{liberated:`yards`}}},{id:`cutscene_reef_arrival`,on:{event:`regionEntered`,region:`reef`},order:-100,do:[{queueScene:`slate_reef_arrival`}],when:{not:{liberated:`reef`}}},{id:`cutscene_reef_boss`,on:{event:`bossMet`,port:`reef`},order:-100,do:[{queueScene:`slate_reef_boss`}],when:{not:{liberated:`reef`}}},{id:`cutscene_reef_victory`,on:{event:`bossDefeated`,port:`reef`},order:-100,do:[{queueScene:`slate_reef_victory`}]},{id:`cutscene_prism_arrival`,on:{event:`regionEntered`,region:`prism`},order:-100,do:[{queueScene:`slate_prism_arrival`}],when:{not:{liberated:`prism`}}},{id:`cutscene_prism_boss`,on:{event:`bossMet`,port:`prism`},order:-100,do:[{queueScene:`slate_prism_boss`}],when:{not:{liberated:`prism`}}},{id:`cutscene_prism_victory`,on:{event:`bossDefeated`,port:`prism`},order:-100,do:[{queueScene:`slate_prism_victory`}]},{id:`cutscene_graveyard_arrival`,on:{event:`regionEntered`,region:`graveyard`},order:-100,do:[{queueScene:`slate_graveyard_arrival`}],when:{not:{liberated:`graveyard`}}},{id:`cutscene_graveyard_boss`,on:{event:`bossMet`,port:`graveyard`},order:-100,do:[{queueScene:`slate_graveyard_boss`}],when:{not:{liberated:`graveyard`}}},{id:`cutscene_graveyard_victory`,on:{event:`bossDefeated`,port:`graveyard`},order:-100,do:[{queueScene:`slate_graveyard_victory`}]},{id:`cutscene_maw_arrival`,on:{event:`regionEntered`,region:`maw`},order:-100,do:[{queueScene:`slate_maw_arrival`}],when:{not:{liberated:`maw`}}},{id:`cutscene_maw_boss`,on:{event:`bossMet`,port:`maw`},order:-100,do:[{queueScene:`slate_maw_boss`}],when:{not:{liberated:`maw`}}},{id:`cutscene_sanctum_arrival`,on:{event:`regionEntered`,region:`sanctum`},order:-100,do:[{queueScene:`slate_sanctum_arrival`}],when:{not:{liberated:`sanctum`}}},{id:`cutscene_sanctum_boss`,on:{event:`bossMet`,port:`sanctum`},order:-100,do:[{queueScene:`slate_sanctum_boss`}],when:{not:{liberated:`sanctum`}}},{id:`cutscene_veil_arrival`,on:{event:`regionEntered`,region:`veil`},order:-100,do:[{queueScene:`slate_veil_arrival`}]},{id:`cutscene_moon_boss`,on:{event:`bossMet`,enemy:`moon`},order:-100,do:[{queueScene:`slate_moon_boss`}],when:{not:{flag:`moon_down`}}},{id:`cutscene_moon_victory`,on:{event:`bossDefeated`,enemy:`moon`},order:-100,do:[{queueScene:`slate_moon_victory`}],when:{not:{flag:`moon_down`}}},{id:`cutscene_echo_boss`,on:{event:`bossMet`,enemy:`echo`},order:-100,do:[{queueScene:`slate_echo_boss`}],when:{not:{flag:`echoes_down`}}},{id:`cutscene_echo_victory`,on:{event:`bossDefeated`,enemy:`echo`},order:-100,do:[{queueScene:`slate_echo_victory`}],when:{not:{flag:`echoes_down`}}},{id:`cutscene_galaiko_boss`,on:{event:`bossMet`,enemy:`galaiko`},order:-100,do:[{queueScene:`slate_galaiko_boss`}],when:{flag:`echoes_down`}},{id:`cutscene_epilogue`,on:{event:`sceneDone`,scene:`scene_reading`},order:-100,do:[{queueScene:`slate_epilogue`}]},{id:`sig_fragment`,on:{event:`portLiberated`},once:!1,order:10,do:[{fragment:`next`}]},{id:`sig_node`,on:{event:`fragmentGained`,n:1},order:-1,do:[{codexUnlock:`signal`},{codexUnlock:`nodes`},{queueTransmission:`sig_node`}]},{id:`sig_f1`,on:{event:`fragmentGained`,n:1},do:[{queueTransmission:`sig_f1`}]},{id:`sig_f2`,on:{event:`fragmentGained`,n:2},do:[{queueTransmission:`sig_f2`}]},{id:`sig_f3`,on:{event:`fragmentGained`,n:3},do:[{queueTransmission:`sig_f3`}]},{id:`sig_lib1`,on:{event:`portLiberated`},when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:1}},order:30,do:[{queueTransmission:`sig_lib1`},{sendMail:`vael2`}]},{id:`sig_lib2`,on:{event:`portLiberated`},when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:2}},order:30,do:[{codexUnlock:`architect`},{queueTransmission:`sig_lib2`}]},{id:`sig_lib3`,on:{event:`portLiberated`},when:{count:{of:[{liberated:`mine`},{liberated:`crystal`},{liberated:`deep`}],gte:3}},order:30,do:[{codexUnlock:`galaiko`},{codexUnlock:`precursors`},{queueTransmission:`sig_lib3`},{setFlag:`act1_done`},{sendMail:`dagny`}]},{id:`sig_sealed`,on:{event:`lootRevealed`},do:[{codexUnlock:`sealed`}]},{id:`sig_monolith`,on:{event:`monolithSeen`},do:[{codexUnlock:`monoliths`}]},{id:`sig_silence`,on:{event:`silenceWave`},do:[{codexUnlock:`silence`}]}],transmissions:[{id:`sig_node`,nodes:[{id:`010`,speaker:`tuerca`,line:`st.sig.node.010`},{id:`020`,speaker:`tuerca`,line:`st.sig.node.020`}]},{id:`sig_f1`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f1.010`,kind:`codex`,tags:[`serious`],ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`},{id:`020`,speaker:`tuerca`,line:`st.sig.f1.020`,when:{not:{flag:`archive_seen`}},tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.sig.f1.030`,when:{flag:`archive_seen`},tags:[`serious`]}]},{id:`sig_f2`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f2.010`,kind:`codex`,tags:[`serious`],ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`},{id:`020`,speaker:`tuerca`,line:`st.sig.f2.020`,when:{not:{flag:`archive_seen`}},tags:[`gag`]},{id:`030`,speaker:`tuerca`,line:`st.sig.f2.030`,when:{flag:`archive_seen`},tags:[`serious`]}]},{id:`sig_f3`,nodes:[{id:`010`,speaker:`signal`,line:`st.sig.f3.010`,kind:`codex`,tags:[`serious`],ctx:`Texto canónico (GDD 15 §2.4). Nunca es remate.`},{id:`020`,speaker:`tuerca`,line:`st.sig.f3.020`,when:{not:{flag:`archive_seen`}}},{id:`030`,speaker:`tuerca`,line:`st.sig.f3.030`,when:{flag:`archive_seen`},tags:[`serious`]}]},{id:`sig_lib1`,nodes:[{id:`010`,speaker:`vael`,line:`st.sig.lib1.010`,ctx:`Arco de Vael: «otro chalado más».`},{id:`020`,speaker:`vael`,line:`st.sig.lib1.020`}]},{id:`sig_lib2`,nodes:[{id:`010`,speaker:`dagny`,line:`st.sig.lib2.010`},{id:`020`,speaker:`tuerca`,line:`st.sig.lib2.020`,when:{not:{flag:`archive_seen`}}}]},{id:`sig_lib3`,nodes:[{id:`010`,speaker:`dagny`,line:`st.sig.lib3.010`},{id:`020`,speaker:`vael`,line:`st.sig.lib3.020`}]}],scenes:[{id:`slate_mine_arrival`,slate:{act:1,region:`mine`,subjectKey:`region.mine`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_mine_boss`,slate:{act:1,region:`mine`,subjectKey:`st.boss.mine.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_crystal_arrival`,slate:{act:1,region:`crystal`,subjectKey:`region.crystal`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_crystal_boss`,slate:{act:1,region:`crystal`,subjectKey:`st.boss.crystal.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_crystal_victory`,slate:{act:1,region:`crystal`,subjectKey:`port.crystal`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_deep_arrival`,slate:{act:1,region:`deep`,subjectKey:`region.deep`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_deep_boss`,slate:{act:1,region:`deep`,subjectKey:`st.boss.deep.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_ember_arrival`,slate:{act:2,region:`ember`,subjectKey:`region.ember`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_ember_boss`,slate:{act:2,region:`ember`,subjectKey:`st.boss.ember.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_ember_victory`,slate:{act:2,region:`ember`,subjectKey:`port.ember`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_crossing_arrival`,slate:{act:2,region:`crossing`,subjectKey:`region.crossing`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_crossing_boss`,slate:{act:2,region:`crossing`,subjectKey:`st.boss.crossing.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_tempest_arrival`,slate:{act:2,region:`tempest`,subjectKey:`region.tempest`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_tempest_boss`,slate:{act:2,region:`tempest`,subjectKey:`st.boss.tempest.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_tempest_victory`,slate:{act:2,region:`tempest`,subjectKey:`port.tempest`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_yards_arrival`,slate:{act:2,region:`yards`,subjectKey:`region.yards`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_yards_boss`,slate:{act:2,region:`yards`,subjectKey:`st.boss.yards.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_reef_arrival`,slate:{act:3,region:`reef`,subjectKey:`region.reef`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_reef_boss`,slate:{act:3,region:`reef`,subjectKey:`st.boss.reef.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_reef_victory`,slate:{act:3,region:`reef`,subjectKey:`port.reef`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_prism_arrival`,slate:{act:3,region:`prism`,subjectKey:`region.prism`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_prism_boss`,slate:{act:3,region:`prism`,subjectKey:`st.boss.prism.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_prism_victory`,slate:{act:3,region:`prism`,subjectKey:`port.prism`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_graveyard_arrival`,slate:{act:3,region:`graveyard`,subjectKey:`region.graveyard`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_graveyard_boss`,slate:{act:3,region:`graveyard`,subjectKey:`st.boss.graveyard.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_graveyard_victory`,slate:{act:3,region:`graveyard`,subjectKey:`port.graveyard`,kind:`victory`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_maw_arrival`,slate:{act:4,region:`maw`,subjectKey:`region.maw`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_maw_boss`,slate:{act:4,region:`maw`,subjectKey:`st.boss.maw.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_sanctum_arrival`,slate:{act:4,region:`sanctum`,subjectKey:`region.sanctum`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_sanctum_boss`,slate:{act:4,region:`sanctum`,subjectKey:`st.boss.sanctum.010`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_veil_arrival`,slate:{act:4,region:`veil`,subjectKey:`region.veil`,kind:`arrival`,seconds:5},steps:[{type:`wait`,s:5}]},{id:`slate_moon_boss`,slate:{act:4,region:`sanctum`,subjectKey:`enemy.moon`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_moon_victory`,slate:{act:4,region:`sanctum`,subjectKey:`enemy.moon`,kind:`victory`,seconds:6},steps:[{type:`wait`,s:6}]},{id:`slate_echo_boss`,slate:{act:4,region:`veil`,subjectKey:`enemy.echo`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_echo_victory`,slate:{act:4,region:`veil`,subjectKey:`enemy.echo`,kind:`victory`,seconds:6},steps:[{type:`wait`,s:6}]},{id:`slate_galaiko_boss`,slate:{act:4,region:`veil`,subjectKey:`enemy.galaiko`,kind:`encounter`,seconds:9},steps:[{type:`wait`,s:9}]},{id:`slate_epilogue`,slate:{act:4,region:`veil`,subjectKey:`cutscene.subject.epilogue`,kind:`finale`,seconds:10},steps:[{type:`wait`,s:10}]}]},E={speakers:[{id:`tuerca`,name:`st.speaker.name.010`,portrait:`tuerca`,voice:`tuerca`,color:`3ff6ff`,chatter:`banter`},{id:`architect`,name:`st.speaker.name.020`,alias:`st.speaker.alias.020`,revealFlag:`architect_named`,portrait:`architect`,voice:`architect`,color:`f2f6ff`,chatter:`story`},{id:`vael`,name:`st.speaker.name.030`,portrait:`vael`,voice:`vael`,color:`5dff9a`,chatter:`story`},{id:`dagny`,name:`st.speaker.name.040`,portrait:`dagny`,voice:`dagny`,color:`5dff9a`,chatter:`story`},{id:`korva`,name:`st.speaker.name.050`,portrait:`korva`,voice:`korva`,color:`ffcc4a`,chatter:`story`},{id:`nox`,name:`st.speaker.name.060`,portrait:`nox`,voice:`nox`,color:`ffcc4a`,chatter:`story`},{id:`ondra`,name:`st.speaker.name.070`,portrait:`ondra`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`glacia`,name:`st.speaker.name.080`,portrait:`glacia`,voice:`choir`,color:`ff5a4a`,chatter:`story`},{id:`archivist`,name:`st.speaker.name.090`,portrait:`archivist`,voice:`none`,color:`ff5a4a`,chatter:`story`},{id:`mott`,name:`st.speaker.name.100`,portrait:`mott`,voice:`low`,color:`ff5a4a`,chatter:`story`},{id:`mottmom`,name:`st.speaker.name.110`,portrait:`elder`,voice:`high`,color:`5dff9a`,chatter:`story`},{id:`signal`,name:`st.speaker.name.120`,portrait:`signal`,voice:`motif`,color:`f2f6ff`,chatter:`story`},{id:`record`,name:`st.speaker.name.130`,portrait:`record`,voice:`none`,color:`f2f6ff`,chatter:`story`},{id:`note`,name:`st.speaker.name.140`,portrait:`note`,voice:`none`,color:`f2f6ff`,chatter:`story`},{id:`clerk`,name:`st.speaker.name.150`,portrait:`clerk`,voice:`mid`,color:`5dff9a`,chatter:`ambient`},{id:`barista`,name:`st.speaker.name.160`,portrait:`barista`,voice:`mid`,color:`5dff9a`,chatter:`ambient`},{id:`raider`,name:`st.speaker.name.170`,portrait:`raider`,voice:`mid`,color:`ff5a4a`,chatter:`ambient`},{id:`gatecrasher`,name:`st.speaker.name.660`,portrait:`raider`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`brea`,name:`st.speaker.name.180`,portrait:`miner`,voice:`mid`,color:`5dff9a`,chatter:`story`},{id:`tolo`,name:`st.speaker.name.190`,portrait:`miner`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`choir`,name:`st.speaker.name.200`,portrait:`choir`,voice:`choir`,color:`ff5a4a`,chatter:`ambient`},{id:`solfa`,name:`st.speaker.name.210`,portrait:`solfa`,voice:`high`,color:`ffcc4a`,chatter:`story`},{id:`lira`,name:`st.speaker.name.220`,portrait:`lira`,voice:`none`,color:`5dff9a`,chatter:`story`},{id:`host`,name:`st.speaker.name.230`,portrait:`host`,voice:`none`,color:`ff5a4a`,chatter:`ambient`},{id:`sigilo`,name:`st.speaker.name.240`,portrait:`sigilo`,voice:`whisper`,color:`5dff9a`,chatter:`story`},{id:`folio`,name:`st.speaker.name.250`,portrait:`folio`,voice:`high`,color:`ffcc4a`,chatter:`story`},{id:`eye`,name:`st.speaker.name.260`,portrait:`eye`,voice:`low`,color:`ff5a4a`,chatter:`story`},{id:`scrapper`,name:`st.speaker.name.270`,portrait:`scrapper`,voice:`mid`,color:`ff5a4a`,chatter:`ambient`},{id:`civil`,name:`st.speaker.name.280`,portrait:`civil`,voice:`mid`,color:`5dff9a`,chatter:`ambient`},{id:`slate`,name:`st.speaker.name.290`,portrait:`slate`,voice:`none`,color:`5dff9a`,chatter:`ambient`},{id:`pira`,name:`st.speaker.name.300`,portrait:`unknown`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`ashen`,name:`st.speaker.name.310`,portrait:`raider`,voice:`mid`,color:`ff5a4a`,chatter:`ambient`},{id:`forger`,name:`st.speaker.name.320`,portrait:`scrapper`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`kesh`,name:`st.speaker.name.330`,portrait:`unknown`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`tollman`,name:`st.speaker.name.340`,portrait:`clerk`,voice:`automaton`,color:`ff5a4a`,chatter:`ambient`},{id:`barkeep`,name:`st.speaker.name.350`,portrait:`barista`,voice:`mid`,color:`5dff9a`,chatter:`story`},{id:`volta`,name:`st.speaker.name.360`,portrait:`unknown`,voice:`choir`,color:`ff5a4a`,chatter:`story`},{id:`chispazo`,name:`st.speaker.name.370`,portrait:`miner`,voice:`high`,color:`ffcc4a`,chatter:`story`},{id:`ferro`,name:`st.speaker.name.380`,portrait:`unknown`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`fleet`,name:`st.speaker.name.390`,portrait:`host`,voice:`automaton`,color:`ff5a4a`,chatter:`ambient`},{id:`shipwright`,name:`st.speaker.name.400`,portrait:`scrapper`,voice:`mid`,color:`5dff9a`,chatter:`story`},{id:`talasa`,name:`st.speaker.name.410`,portrait:`unknown`,voice:`whisper`,color:`ff5a4a`,chatter:`story`},{id:`reefer`,name:`st.speaker.name.420`,portrait:`civil`,voice:`high`,color:`5dff9a`,chatter:`ambient`},{id:`fisher`,name:`st.speaker.name.430`,portrait:`civil`,voice:`mid`,color:`5dff9a`,chatter:`story`},{id:`chimera`,name:`st.speaker.name.440`,portrait:`unknown`,voice:`choir`,color:`ff5a4a`,chatter:`story`},{id:`refractor`,name:`st.speaker.name.450`,portrait:`clerk`,voice:`high`,color:`5dff9a`,chatter:`story`},{id:`nemesia`,name:`st.speaker.name.460`,portrait:`unknown`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`carrion`,name:`st.speaker.name.470`,portrait:`scrapper`,voice:`low`,color:`ff5a4a`,chatter:`ambient`},{id:`keeper`,name:`st.speaker.name.480`,portrait:`elder`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`gravida`,name:`st.speaker.name.490`,portrait:`unknown`,voice:`whisper`,color:`ff5a4a`,chatter:`story`},{id:`devotee`,name:`st.speaker.name.500`,portrait:`civil`,voice:`high`,color:`ff5a4a`,chatter:`ambient`},{id:`automaton`,name:`st.speaker.name.510`,portrait:`host`,voice:`automaton`,color:`ff5a4a`,chatter:`ambient`},{id:`captain`,name:`st.speaker.name.520`,portrait:`civil`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`pavesa`,name:`st.speaker.name.530`,portrait:`raider`,voice:`mid`,color:`5dff9a`,chatter:`story`},{id:`merced`,name:`st.speaker.name.540`,portrait:`elder`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`ruda`,name:`st.speaker.name.550`,portrait:`raider`,voice:`low`,color:`ff5a4a`,chatter:`story`},{id:`pia`,name:`st.speaker.name.560`,portrait:`raider`,voice:`high`,color:`ff5a4a`,chatter:`story`},{id:`gozne`,name:`st.speaker.name.570`,portrait:`miner`,voice:`high`,color:`5dff9a`,chatter:`story`},{id:`widow`,name:`st.speaker.name.580`,portrait:`unknown`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`tourist`,name:`st.speaker.name.590`,portrait:`civil`,voice:`high`,color:`5dff9a`,chatter:`story`},{id:`twins`,name:`st.speaker.name.600`,portrait:`unknown`,voice:`choir`,color:`ff5a4a`,chatter:`story`},{id:`mourner`,name:`st.speaker.name.610`,portrait:`scrapper`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`ledo`,name:`st.speaker.name.620`,portrait:`elder`,voice:`low`,color:`5dff9a`,chatter:`story`},{id:`herald`,name:`st.speaker.name.630`,portrait:`unknown`,voice:`boss`,color:`ff5a4a`,chatter:`story`},{id:`orio`,name:`st.speaker.name.640`,portrait:`folio`,voice:`mid`,color:`5dff9a`,chatter:`story`},{id:`faceless`,name:`st.speaker.name.650`,portrait:`unknown`,voice:`automaton`,color:`ff5a4a`,chatter:`story`}]},D={events:[{id:`tuerca_level`,on:`levelUp`,when:{chatter:`low`},cooldown:90,variants:[{line:`st.tuerca.level.010`,tags:[`gag`]},{line:`st.tuerca.level.020`},{line:`st.tuerca.level.030`},{line:`st.tuerca.level.040`,tags:[`gag`]},{line:`st.tuerca.level.050`},{line:`st.tuerca.level.060`}]},{id:`tuerca_magic`,on:{event:`lootRevealed`,rarity:`magic`},when:{chatter:`normal`},variants:[{line:`st.tuerca.magic.010`},{line:`st.tuerca.magic.020`},{line:`st.tuerca.magic.030`},{line:`st.tuerca.magic.040`},{line:`st.tuerca.magic.050`,tags:[`gag`]}]},{id:`tuerca_unique`,on:{event:`lootRevealed`,rarity:`unique`},when:{chatter:`low`},variants:[{line:`st.tuerca.unique.010`},{line:`st.tuerca.unique.020`},{line:`st.tuerca.unique.030`},{line:`st.tuerca.unique.040`},{line:`st.tuerca.unique.050`}]},{id:`tuerca_treasure`,on:`treasurePicked`,when:{chatter:`normal`},variants:[{line:`st.tuerca.treasure.010`},{line:`st.tuerca.treasure.020`},{line:`st.tuerca.treasure.030`},{line:`st.tuerca.treasure.040`}]},{id:`tuerca_first_magic`,on:{event:`enemyAlerted`,rank:`magic`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.080`,ctx:`El primer enemigo mágico (con afijos bajo la vida) que ve al piloto.`}]},{id:`tuerca_first_patrol`,on:{event:`enemyAlerted`,enemy:`patrol`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.010`}]},{id:`tuerca_first_interceptor`,on:{event:`enemyAlerted`,enemy:`interceptor`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.020`}]},{id:`tuerca_first_guardian`,on:{event:`enemyAlerted`,enemy:`guardian`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.030`}]},{id:`tuerca_first_swarmer`,on:{event:`enemyAlerted`,enemy:`swarmer`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.040`,ctx:`Rima con la nota del códice (biblia de humor §4.1).`}]},{id:`tuerca_first_linker`,on:{event:`enemyAlerted`,enemy:`linker`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.050`}]},{id:`tuerca_first_support_drone`,on:{event:`enemyAlerted`,enemy:`support_drone`},when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.060`}]},{id:`tuerca_first_boss`,on:`bossMet`,when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.090`}]},{id:`tuerca_first_monolith`,on:`monolithSeen`,when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.110`,ctx:`Si hay onda de silencio activa, NO suena: Tuerca se calla siempre.`}]},{id:`tuerca_first_civil`,on:`civilWarned`,when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.070`,ctx:`La primera vez que el piloto dispara a un carguero civil y este le avisa.`}]},{id:`tuerca_first_lockrock`,on:`rockImmune`,when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.100`,ctx:`El primer disparo que rebota en una roca gigante que esa arma no rompe.`}]},{id:`tuerca_first_star`,on:`hazardEntered`,when:{chatter:`low`},once:!0,single:!0,variants:[{line:`st.tuerca.first.120`,ctx:`La primera vez que entra en la corona de un sol.`}]},{id:`tuerca_poi_beacon`,on:{event:`poiClaimed`,poi:`beacon`},when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.poi.010`}]},{id:`tuerca_poi_derelict`,on:{event:`poiClaimed`,poi:`derelict`},when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.poi.020`}]},{id:`tuerca_poi_machinery`,on:{event:`poiClaimed`,poi:`machinery`},when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.poi.030`}]},{id:`tuerca_poi_signal`,on:{event:`poiClaimed`,poi:`signal`},when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.poi.040`}]},{id:`tuerca_poi_vein`,on:{event:`poiClaimed`,poi:`vein`},when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.poi.050`}]},{id:`tuerca_drone_gained`,on:`droneGained`,when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.rescue.020`,ctx:`El primer dron que entra en la armería (botín, jefe, tienda).`}]},{id:`tuerca_jump_freighter`,on:`jumpStarted`,when:{all:[{chatter:`normal`},{flag:`freighter_seen`}]},once:!0,single:!0,chance:.25,variants:[{line:`st.tuerca.jump.020`,tags:[`gag`]}]},{id:`tuerca_jump_hunch`,on:`jumpStarted`,when:{chatter:`normal`},once:!0,single:!0,chance:.25,variants:[{line:`st.tuerca.jump.030`,tags:[`wink:starwars`]}]},{id:`tuerca_jump_sued`,on:`jumpStarted`,when:{all:[{chatter:`normal`},{flag:`sued`}]},once:!0,single:!0,chance:.25,variants:[{line:`st.tuerca.jump.040`,tags:[`gag`]}]},{id:`tuerca_jump_compass`,on:`jumpStarted`,when:{all:[{chatter:`normal`},{flag:`compass`}]},once:!0,single:!0,chance:.25,variants:[{line:`st.tuerca.jump.050`}]},{id:`tuerca_jump`,on:`jumpStarted`,when:{chatter:`normal`},variants:[{line:`st.tuerca.jump.010`},{line:`st.tuerca.jump.060`,tags:[`gag`],ctx:`El salto la corta.`},{line:`st.tuerca.jump.070`,tags:[`gag`]},{line:`st.tuerca.jump.080`,tags:[`gag`]}]},{id:`tuerca_calm_home`,on:{event:`calm`,region:`home`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_home.010`},{line:`st.tuerca.zone_home.020`},{line:`st.tuerca.zone_home.030`},{line:`st.tuerca.zone_home.040`}]},{id:`tuerca_calm_mine`,on:{event:`calm`,region:`mine`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_mine.010`},{line:`st.tuerca.zone_mine.020`},{line:`st.tuerca.zone_mine.030`},{line:`st.tuerca.zone_mine.040`}]},{id:`tuerca_calm_crystal`,on:{event:`calm`,region:`crystal`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_crystal.010`},{line:`st.tuerca.zone_crystal.020`},{line:`st.tuerca.zone_crystal.030`},{line:`st.tuerca.zone_crystal.040`}]},{id:`tuerca_calm_deep`,on:{event:`calm`,region:`deep`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_deep.010`},{line:`st.tuerca.zone_deep.020`},{line:`st.tuerca.zone_deep.030`},{line:`st.tuerca.zone_deep.040`}]},{id:`tuerca_calm_ember`,on:{event:`calm`,region:`ember`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_ember.010`},{line:`st.tuerca.zone_ember.020`},{line:`st.tuerca.zone_ember.030`},{line:`st.tuerca.zone_ember.040`}]},{id:`tuerca_calm_crossing`,on:{event:`calm`,region:`crossing`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_crossing.010`},{line:`st.tuerca.zone_crossing.020`},{line:`st.tuerca.zone_crossing.030`},{line:`st.tuerca.zone_crossing.040`}]},{id:`tuerca_calm_tempest`,on:{event:`calm`,region:`tempest`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_tempest.010`},{line:`st.tuerca.zone_tempest.020`},{line:`st.tuerca.zone_tempest.030`},{line:`st.tuerca.zone_tempest.040`}]},{id:`tuerca_calm_yards`,on:{event:`calm`,region:`yards`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_yards.010`},{line:`st.tuerca.zone_yards.020`},{line:`st.tuerca.zone_yards.030`},{line:`st.tuerca.zone_yards.040`}]},{id:`tuerca_calm_reef`,on:{event:`calm`,region:`reef`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_reef.010`},{line:`st.tuerca.zone_reef.020`},{line:`st.tuerca.zone_reef.030`},{line:`st.tuerca.zone_reef.040`}]},{id:`tuerca_calm_prism`,on:{event:`calm`,region:`prism`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_prism.010`},{line:`st.tuerca.zone_prism.020`},{line:`st.tuerca.zone_prism.030`},{line:`st.tuerca.zone_prism.040`}]},{id:`tuerca_calm_graveyard`,on:{event:`calm`,region:`graveyard`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_graveyard.010`},{line:`st.tuerca.zone_graveyard.020`},{line:`st.tuerca.zone_graveyard.030`},{line:`st.tuerca.zone_graveyard.040`}]},{id:`tuerca_calm_maw`,on:{event:`calm`,region:`maw`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_maw.010`},{line:`st.tuerca.zone_maw.020`},{line:`st.tuerca.zone_maw.030`},{line:`st.tuerca.zone_maw.040`}]},{id:`tuerca_calm_sanctum`,on:{event:`calm`,region:`sanctum`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_sanctum.010`},{line:`st.tuerca.zone_sanctum.020`},{line:`st.tuerca.zone_sanctum.030`},{line:`st.tuerca.zone_sanctum.040`}]},{id:`tuerca_calm_veil`,on:{event:`calm`,region:`veil`},when:{chatter:`normal`},cooldown:300,chance:.5,variants:[{line:`st.tuerca.zone_veil.010`},{line:`st.tuerca.zone_veil.020`},{line:`st.tuerca.zone_veil.030`},{line:`st.tuerca.zone_veil.040`}]},{id:`tuerca_calm`,on:`calm`,when:{chatter:`normal`},cooldown:150,variants:[{line:`st.tuerca.calm.010`},{line:`st.tuerca.calm.020`,tags:[`gag`]},{line:`st.tuerca.calm.030`,tags:[`gag`]},{line:`st.tuerca.calm.040`},{line:`st.tuerca.calm.050`},{line:`st.tuerca.calm.060`}]},{id:`tuerca_dock`,on:`docked`,when:{chatter:`normal`},variants:[{line:`st.tuerca.dock.010`},{line:`st.tuerca.dock.020`,tags:[`gag`]},{line:`st.tuerca.dock.030`},{line:`st.tuerca.dock.040`},{line:`st.tuerca.dock.050`},{line:`st.tuerca.dock.060`}]},{id:`tuerca_fight`,on:`groupCleared`,when:{chatter:`normal`},cooldown:120,chance:.35,variants:[{line:`st.tuerca.fight.010`},{line:`st.tuerca.fight.020`},{line:`st.tuerca.fight.030`},{line:`st.tuerca.fight.040`},{line:`st.tuerca.fight.050`},{line:`st.tuerca.fight.060`}]},{id:`tuerca_hull`,on:`hullCritical`,when:{chatter:`normal`},variants:[{line:`st.tuerca.hull.010`},{line:`st.tuerca.hull.020`},{line:`st.tuerca.hull.030`},{line:`st.tuerca.hull.040`},{line:`st.tuerca.hull.050`},{line:`st.tuerca.hull.060`}]},{id:`tuerca_deathrare`,on:`playerDied`,when:{all:[{chatter:`low`},{act:{gte:3}}]},chance:.083,single:!0,variants:[{line:`st.tuerca.deathrare.010`,tags:[`serious`],ctx:`Línea canónica.`},{line:`st.tuerca.deathrare.020`,tags:[`serious`]}]},{id:`tuerca_respawn`,on:`playerRespawned`,when:{chatter:`normal`},variants:[{line:`st.tuerca.respawn.010`},{line:`st.tuerca.respawn.020`},{line:`st.tuerca.respawn.030`},{line:`st.tuerca.respawn.040`}]},{id:`tuerca_wreck`,on:`wreckRecovered`,when:{chatter:`normal`},variants:[{line:`st.tuerca.wreck.010`},{line:`st.tuerca.wreck.020`},{line:`st.tuerca.wreck.030`},{line:`st.tuerca.wreck.040`}]},{id:`tuerca_cargo`,on:`cargoFull`,when:{chatter:`normal`},variants:[{line:`st.tuerca.cargo.010`},{line:`st.tuerca.cargo.020`},{line:`st.tuerca.cargo.030`},{line:`st.tuerca.cargo.040`}]},{id:`tuerca_heat_break`,on:`weaponOverheated`,when:{all:[{chatter:`normal`},{flag:`met_raiders`}]},once:!0,single:!0,chance:.25,variants:[{line:`st.tuerca.heat.020`,tags:[`gag`]}]},{id:`tuerca_heat`,on:`weaponOverheated`,when:{chatter:`normal`},variants:[{line:`st.tuerca.heat.010`},{line:`st.tuerca.heat.030`},{line:`st.tuerca.heat.040`},{line:`st.tuerca.heat.050`,tags:[`gag`]}]},{id:`tuerca_drone`,on:`droneLost`,when:{chatter:`normal`},variants:[{line:`st.tuerca.drone.010`},{line:`st.tuerca.drone.020`},{line:`st.tuerca.drone.030`},{line:`st.tuerca.drone.040`}]},{id:`tuerca_rescue`,on:`droneRescued`,when:{chatter:`normal`},once:!0,single:!0,variants:[{line:`st.tuerca.rescue.010`}]},{id:`tuerca_explore`,on:`sectorDiscovered`,when:{chatter:`normal`},chance:.1,variants:[{line:`st.tuerca.explore.010`},{line:`st.tuerca.explore.020`},{line:`st.tuerca.explore.030`},{line:`st.tuerca.explore.040`}]},{id:`tuerca_explored`,on:`explorationComplete`,when:{chatter:`normal`},single:!0,variants:[{line:`st.tuerca.explore.050`},{line:`st.tuerca.explore.060`}]},{id:`tuerca_rep`,on:`reputationMin`,when:{chatter:`low`},variants:[{line:`st.tuerca.rep.010`},{line:`st.tuerca.rep.020`},{line:`st.tuerca.rep.030`},{line:`st.tuerca.rep.040`}]},{id:`raiders_warn`,on:{event:`enemyAlerted`,region:`mine`},speaker:`raider`,cooldown:120,variants:[{line:`st.r01.raiders.010`,kind:`radio`,tags:[`gag`],ctx:`Línea canónica (biblia de humor §4.11).`},{line:`st.r01.raiders.020`,kind:`radio`,tags:[`gag`]},{line:`st.r01.raiders.030`,kind:`radio`,tags:[`wink:lotr`]},{line:`st.r01.raiders.040`,kind:`radio`,tags:[`gag`]},{line:`st.r01.raiders.050`,kind:`radio`,tags:[`gag`]},{line:`st.r01.raiders.060`,kind:`radio`,tags:[`gag`]}]},{id:`choir_warn`,on:{event:`enemyAlerted`,region:`crystal`},speaker:`choir`,cooldown:120,variants:[{line:`st.r02.choir.010`,kind:`radio`,tags:[`gag`]},{line:`st.r02.choir.020`,kind:`radio`,tags:[`gag`]},{line:`st.r02.choir.030`,kind:`radio`,tags:[`gag`]},{line:`st.r02.choir.040`,kind:`radio`,tags:[`gag`]},{line:`st.r02.choir.050`,kind:`radio`,tags:[`gag`]},{line:`st.r02.choir.060`,kind:`radio`,tags:[`gag`]}]},{id:`host_warn`,on:{event:`enemyAlerted`,region:`deep`},speaker:`host`,cooldown:120,variants:[{line:`st.r03.host.010`,kind:`radio`,tags:[`gag`]},{line:`st.r03.host.020`,kind:`radio`,tags:[`gag`]},{line:`st.r03.host.030`,kind:`radio`,tags:[`gag`]},{line:`st.r03.host.040`,kind:`radio`,tags:[`gag`]},{line:`st.r03.host.050`,kind:`radio`,tags:[`gag`]},{line:`st.r03.host.060`,kind:`radio`,tags:[`gag`]}]}],crashReport:{normal:[{line:`st.tuerca.death.010`},{line:`st.tuerca.death.020`},{line:`st.tuerca.death.030`},{line:`st.tuerca.death.040`},{line:`st.tuerca.death.050`,tags:[`gag`]},{line:`st.tuerca.death.060`},{line:`st.tuerca.death.070`}],rare:[]}},O={profiles:{patrol:{idle:`wander`,special:`charged`,fires:!0,engage:[{type:`flee`,below:.2,safeRangeMul:1.1},{type:`keepRange`,strafe:.6}],rankEngage:{magic:[{type:`flee`,below:.2,safeRangeMul:1.1},{type:`orbit`,radiusMul:1,radialGain:.5}]}},interceptor:{idle:`wander`,special:`ram`,fires:!0,engage:[{type:`keepRange`,strafe:.9}],rankEngage:{magic:[{type:`orbit`,radiusMul:.9,radialGain:.6}]}},guardian:{idle:`wander`,special:`none`,fires:!0,engage:[{type:`keepRange`,strafe:.15}],rankEngage:{magic:[{type:`orbit`,radiusMul:.85,radialGain:.7}],boss:[{type:`keepRange`,strafe:.05}]}},kamikaze:{idle:`wander`,special:`fuse`,fires:!1,engage:[{type:`rush`}],rankEngage:{magic:[{type:`keepRange`,strafe:.7}],boss:[{type:`rush`}]}},marksman:{idle:`wander`,special:`charged`,fires:!0,engage:[{type:`flee`,below:.3,safeRangeMul:1.2},{type:`keepRange`,strafe:.35}]},rammer:{idle:`wander`,special:`ram`,fires:!1,engage:[{type:`keepRange`,strafe:.5}],rankEngage:{magic:[{type:`orbit`,radiusMul:.9,radialGain:.6}]}},hunter:{idle:`wander`,special:`ram`,fires:!0,engage:[{type:`orbit`,radiusMul:1,radialGain:.5}]},drover:{idle:`wander`,special:`none`,fires:!0,engage:[{type:`flee`,below:.2,safeRangeMul:1.1},{type:`keepRange`,strafe:.4}]},sentry:{idle:`wander`,special:`none`,fires:!0,engage:[{type:`keepRange`,strafe:0}]},frostlayer:{idle:`wander`,special:`mines`,fires:!1,mines:{weapon:`frost_mine`,maxActive:4},engage:[{type:`flee`,below:.3,safeRangeMul:1.2},{type:`keepRange`,strafe:.6}]},demolisher:{idle:`wander`,special:`pulse`,fires:!1,pulse:{radius:230},engage:[{type:`keepRange`,strafe:.2}],rankEngage:{magic:[{type:`orbit`,radiusMul:1,radialGain:.7}]}},polyp:{idle:`wander`,special:`mines`,fires:!1,mines:{weapon:`polyp_spore`,maxActive:5},engage:[{type:`flee`,below:.25,safeRangeMul:1.2},{type:`keepRange`,strafe:.5}]},graviton:{idle:`wander`,special:`pulse`,fires:!1,pulse:{radius:300},engage:[{type:`keepRange`,strafe:.15}],rankEngage:{magic:[{type:`orbit`,radiusMul:1,radialGain:.7}]}},boss:{idle:`wander`,special:`charged`,fires:!0,controller:`boss`,engage:[{type:`keepRange`,strafe:.25}]},linker:{idle:`wander`,special:`none`,fires:!1,controller:`linker`,engage:[{type:`keepRange`,strafe:.8}]},support:{idle:`wander`,special:`none`,fires:!0,controller:`support`,engage:[{type:`keepRange`,strafe:.5}]},part:{idle:`wander`,special:`none`,fires:!1,controller:`part`,engage:[{type:`keepRange`,strafe:0}]},ally:{idle:`wander`,special:`none`,fires:!0,controller:`ally`,engage:[{type:`keepRange`,strafe:.5}]},civilian:{idle:`route`,special:`none`,fires:!0,engage:[{type:`keepRange`,strafe:.6}],rankEngage:{magic:[{type:`flee`,below:.3,safeRangeMul:1.1},{type:`keepRange`,strafe:.9}]}}}},k={limits:{telegraph:{aimed:.5,area:.9,colossal:1.5},recovery:1,gap:.45,stagger:1.2,sweepSafe:1.6,spiralTurn:1.2,echoDelay:1,echoCap:16,projectiles:{medium:30,large:60,huge:120,colossal:200},summons:{medium:2,large:4,huge:6,colossal:8},laneGap:260,prismMiss:90,gravityPull:170,lensBend:3,mendDelay:5,trail:{cap:24,life:8},radius:{medium:{min:30,max:60},large:{min:60,max:90},huge:{min:120,max:220},colossal:{min:400,max:1200}},radiusExempt:[`ondra`],semibossPhases:2,arena:{medium:{min:600,max:800},large:{min:900,max:1100},huge:{min:1300,max:1700},colossal:{min:2200,max:3500}}},formations:{volta_swarm:{shape:`ring`,radius:250,spin:.55},volta_trap:{shape:`ring`,anchor:`pilot`,radius:500,endRadius:280,closeTime:1.6,gap:1.5,gapSwing:1.6},volta_spear:{shape:`spear`,spacing:62,startBack:190,slope:.42,exposes:!0},volta_wall:{shape:`wall`,ahead:520,speed:360,span:1500,gap:320,gapShift:430},volta_claw:{shape:`claw`,reach:300,length:600,baseHalf:190,bulge:260,tipHalf:330,tipClose:190,closeTime:1.4},volta_helix:{shape:`spiral`,arms:3,inner:270,outer:560,twist:1.5,spin:.7}},builds:{pilot:{weaponFallback:`pulse`,abilityFallback:`dash`,weapons:{pulse:{kind:`volley`,weapon:`architect_bolt`,count:3,arc:.36},rotary:{kind:`volley`,weapon:`architect_bolt`,count:3,arc:.36},burst:{kind:`volley`,weapon:`architect_bolt`,count:3,arc:.36},scatter:{kind:`volley`,weapon:`architect_shard`,count:7,arc:1.1},flak:{kind:`volley`,weapon:`architect_shard`,count:7,arc:1.1},shardfan:{kind:`volley`,weapon:`architect_shard`,count:7,arc:1.1},pagerain:{kind:`volley`,weapon:`architect_shard`,count:7,arc:1.1},custodian:{kind:`volley`,weapon:`architect_shard`,count:5,arc:.8},cannon:{kind:`volley`,weapon:`architect_lance`,count:1,arc:0},piercer:{kind:`volley`,weapon:`architect_lance`,count:1,arc:0},railgun:{kind:`volley`,weapon:`architect_lance`,count:1,arc:0},siege_rail:{kind:`volley`,weapon:`architect_lance`,count:1,arc:0},beam:{kind:`volley`,weapon:`architect_lance`,count:2,arc:.16},longbeam:{kind:`volley`,weapon:`architect_lance`,count:2,arc:.16},laser:{kind:`volley`,weapon:`architect_lance`,count:2,arc:.16},prism:{kind:`volley`,weapon:`architect_lance`,count:2,arc:.16},arc_caster:{kind:`volley`,weapon:`architect_bolt`,count:3,arc:.36},mortar:{kind:`volley`,weapon:`architect_shard`,count:5,arc:.8},missile:{kind:`volley`,weapon:`architect_missile`,count:3,arc:.7},salvo:{kind:`volley`,weapon:`architect_missile`,count:3,arc:.7}},abilities:{nova_pulse:{kind:`ring`,weapon:`architect_shard`,count:26,gaps:2,gapWidth:.8},dash:{kind:`dash`},tractor_beam:{kind:`volley`,weapon:`architect_missile`,count:2,arc:.3},overcharge:{kind:`volley`,weapon:`architect_bolt`,count:7,arc:.9},target_mark:{kind:`volley`,weapon:`architect_lance`,count:3,arc:.3},recon_probe:{kind:`ring`,weapon:`architect_shard`,count:18,gaps:3,gapWidth:.9}}},echo:{weaponFallback:`pulse`,abilityFallback:`dash`,weapons:{pulse:{kind:`volley`,weapon:`echo_bolt`,count:3,arc:.36},rotary:{kind:`volley`,weapon:`echo_bolt`,count:3,arc:.36},burst:{kind:`volley`,weapon:`echo_bolt`,count:3,arc:.36},scatter:{kind:`volley`,weapon:`echo_shard`,count:7,arc:1.1},flak:{kind:`volley`,weapon:`echo_shard`,count:7,arc:1.1},shardfan:{kind:`volley`,weapon:`echo_shard`,count:7,arc:1.1},pagerain:{kind:`volley`,weapon:`echo_shard`,count:7,arc:1.1},custodian:{kind:`volley`,weapon:`echo_shard`,count:5,arc:.8},cannon:{kind:`volley`,weapon:`echo_lance`,count:1,arc:0},piercer:{kind:`volley`,weapon:`echo_lance`,count:1,arc:0},railgun:{kind:`volley`,weapon:`echo_lance`,count:1,arc:0},siege_rail:{kind:`volley`,weapon:`echo_lance`,count:1,arc:0},beam:{kind:`volley`,weapon:`echo_lance`,count:2,arc:.16},longbeam:{kind:`volley`,weapon:`echo_lance`,count:2,arc:.16},laser:{kind:`volley`,weapon:`echo_lance`,count:2,arc:.16},prism:{kind:`volley`,weapon:`echo_lance`,count:2,arc:.16},arc_caster:{kind:`volley`,weapon:`echo_bolt`,count:3,arc:.36},mortar:{kind:`volley`,weapon:`echo_shard`,count:5,arc:.8},missile:{kind:`volley`,weapon:`echo_missile`,count:3,arc:.7},salvo:{kind:`volley`,weapon:`echo_missile`,count:3,arc:.7}},abilities:{nova_pulse:{kind:`ring`,weapon:`echo_shard`,count:22,gaps:2,gapWidth:.9},dash:{kind:`dash`},tractor_beam:{kind:`volley`,weapon:`echo_missile`,count:2,arc:.3},overcharge:{kind:`volley`,weapon:`echo_bolt`,count:7,arc:.9},target_mark:{kind:`volley`,weapon:`echo_lance`,count:3,arc:.3},recon_probe:{kind:`ring`,weapon:`echo_shard`,count:18,gaps:3,gapWidth:.9}}}},patterns:JSON.parse(`{"ondra_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"ondra_ring":{"role":"main","kind":"ring","weapon":"alt","rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.1},"recovery":4.2},"ondra_orbs":{"role":"main","kind":"ring","weapon":"ondra_orb","count":20,"gaps":2,"gapWidth":0.5,"waves":2,"waveDelay":0.5,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.1},"recovery":4.2},"crasher_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"crasher_ram":{"role":"main","kind":"dash","repeats":1,"waveDelay":1,"rangeMul":1.6,"telegraph":{"shape":"line","duration":1.15,"radius":760},"recovery":2.4},"crasher_doors":{"role":"main","kind":"fan","weapon":"mott_rivet","count":5,"arc":0.9,"lead":0.2,"waves":1,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.9},"recovery":2.2},"crasher_crew":{"role":"main","kind":"summon","enemies":["swarmer"],"count":2,"cap":2,"radius":260,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":260},"recovery":2},"crasher_knock":{"role":"main","kind":"dash","repeats":2,"waveDelay":0.9,"rangeMul":1.6,"telegraph":{"shape":"line","duration":1,"radius":1080},"recovery":2.8},"mott_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"mott_rivets":{"role":"main","kind":"fan","weapon":"mott_rivet","count":5,"arc":0.75,"lead":0.3,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":3},"mott_whistle":{"role":"main","kind":"summon","enemies":["interceptor","patrol"],"count":2,"cap":2,"radius":260,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":260},"recovery":3.5},"mott_drill":{"role":"main","kind":"dash","repeats":1,"waveDelay":1.1,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1.1,"radius":580},"recovery":3.2},"harrier_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"harrier_talon":{"role":"main","kind":"fan","weapon":"harrier_talon","count":1,"arc":0,"lead":0.6,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1.3,"radius":1000},"recovery":2.6},"harrier_shards":{"role":"main","kind":"fan","weapon":"harrier_shard","count":3,"arc":0.5,"lead":0.4,"waves":2,"waveDelay":0.55,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.7},"recovery":2.4},"eye_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"eye_gaze":{"role":"main","kind":"sweep","weapon":"eye_gaze","arc":2.2,"dir":1,"rate":12,"duration":3,"rangeMul":1,"telegraph":{"shape":"sweep","duration":1.1},"recovery":2.6},"eye_tears":{"role":"main","kind":"fan","weapon":"eye_tear","count":5,"arc":0.9,"lead":0.4,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.4},"eye_dream":{"role":"main","kind":"spiral","weapon":"eye_dream","arms":3,"turnRate":0.55,"rate":3.2,"duration":5,"rangeMul":1.3,"telegraph":{"shape":"spiral","duration":1.2},"recovery":2.8},"eye_nightmares":{"role":"main","kind":"mines","weapon":"eye_mine","count":4,"layout":"line","spacing":190,"fieldCap":8,"rangeMul":1.2,"telegraph":{"shape":"line","duration":1.2,"radius":1000},"recovery":2.8},"sisters_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"sisters_talons":{"role":"main","kind":"fan","weapon":"harrier_talon","count":2,"arc":0.5,"lead":0.5,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1.3,"radius":1000},"recovery":2.4},"sisters_shards":{"role":"main","kind":"fan","weapon":"harrier_shard","count":4,"arc":0.8,"lead":0.4,"waves":2,"waveDelay":0.5,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.7},"recovery":2.2},"sisters_scissors":{"role":"main","kind":"dash","repeats":2,"waveDelay":0.9,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1,"radius":1200},"recovery":2.8},"hammer_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"hammer_charge":{"role":"main","kind":"dash","repeats":1,"waveDelay":1.2,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1.2,"radius":1120},"recovery":3.4},"hammer_nails":{"role":"main","kind":"fan","weapon":"mott_rivet","count":7,"arc":1.1,"lead":0.2,"waves":2,"waveDelay":0.7,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.9},"recovery":3},"hammer_quake":{"role":"main","kind":"ring","weapon":"mott_rivet","count":14,"gaps":2,"gapWidth":0.9,"rotate":0.3,"waves":1,"waveDelay":0.9,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.2},"recovery":3.4},"hammer_rampage":{"role":"main","kind":"dash","repeats":3,"waveDelay":0.9,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1,"radius":1320},"recovery":3.4},"shark_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"shark_bite":{"role":"main","kind":"dash","repeats":2,"waveDelay":0.8,"rangeMul":1.5,"telegraph":{"shape":"line","duration":0.9,"radius":1020},"recovery":2.8},"shark_shards":{"role":"main","kind":"fan","weapon":"harrier_shard","count":5,"arc":1,"lead":0.4,"waves":2,"waveDelay":0.55,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.4},"shark_frenzy":{"role":"main","kind":"dash","repeats":3,"waveDelay":0.7,"rangeMul":1.5,"telegraph":{"shape":"line","duration":0.9,"radius":1420},"recovery":3},"shark_wake":{"role":"main","kind":"ring","weapon":"harrier_shard","count":12,"gaps":2,"gapWidth":0.9,"rotate":0.4,"waves":1,"waveDelay":0.9,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.2},"recovery":3},"twins_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"twins_pair":{"role":"main","kind":"fan","weapon":"harrier_shard","count":2,"arc":1.6,"lead":0.5,"waves":3,"waveDelay":0.5,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.4},"twins_spiral":{"role":"main","kind":"spiral","weapon":"harrier_shard","arms":2,"turnRate":0.5,"rate":4,"duration":4.5,"rangeMul":1.3,"telegraph":{"shape":"spiral","duration":1.2},"recovery":3},"twins_reflect":{"role":"main","kind":"mirror","weapon":"archive_echo","source":"pilotShots","duration":3,"delay":2,"cap":8,"rate":10,"rangeMul":1.1,"telegraph":{"shape":"echo","duration":1.2},"recovery":2.5},"ripper_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"ripper_slash":{"role":"main","kind":"dash","repeats":2,"waveDelay":0.8,"rangeMul":1.5,"telegraph":{"shape":"line","duration":0.9,"radius":980},"recovery":2.6},"ripper_rivets":{"role":"main","kind":"fan","weapon":"mott_rivet","count":5,"arc":0.8,"lead":0.3,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.6},"ripper_pack":{"role":"main","kind":"summon","enemies":["hunter"],"count":2,"cap":2,"radius":300,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":300},"recovery":3.5},"ripper_frenzy":{"role":"main","kind":"dash","repeats":3,"waveDelay":0.7,"rangeMul":1.5,"telegraph":{"shape":"line","duration":0.9,"radius":1380},"recovery":3},"herald_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"herald_call":{"role":"main","kind":"summon","enemies":["interceptor"],"count":2,"cap":2,"radius":340,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":340},"recovery":3.5},"herald_verse":{"role":"main","kind":"ring","weapon":"eye_dream","count":12,"gaps":2,"gapWidth":0.9,"rotate":0.3,"waves":2,"waveDelay":0.9,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.2},"recovery":3},"herald_decree":{"role":"main","kind":"sweep","weapon":"eye_gaze","arc":2.2,"dir":1,"rate":12,"duration":3,"rangeMul":1,"telegraph":{"shape":"sweep","duration":1.1},"recovery":2.6},"herald_chorus":{"role":"main","kind":"spiral","weapon":"eye_dream","arms":3,"turnRate":0.55,"rate":3.2,"duration":5,"rangeMul":1.3,"telegraph":{"shape":"spiral","duration":1.2},"recovery":2.8},"faceless_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"faceless_grid":{"role":"main","kind":"fan","weapon":"eye_tear","count":7,"arc":1.4,"lead":0.3,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.6},"faceless_audit":{"role":"main","kind":"sweep","weapon":"eye_gaze","arc":2,"dir":1,"rate":12,"duration":3,"rangeMul":1,"telegraph":{"shape":"sweep","duration":1.1},"recovery":2.6},"faceless_tally":{"role":"main","kind":"mines","weapon":"eye_mine","count":5,"layout":"line","spacing":170,"fieldCap":8,"rangeMul":1.2,"telegraph":{"shape":"line","duration":1.1,"radius":1000},"recovery":2.8},"toll_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"toll_bids":{"role":"main","kind":"fan","weapon":"kesh_doubloon","count":7,"arc":1.2,"lead":0.4,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.6},"toll_lots":{"role":"main","kind":"mines","weapon":"kesh_coin","count":5,"layout":"line","spacing":170,"fieldCap":8,"rangeMul":1.2,"telegraph":{"shape":"line","duration":1.1,"radius":1000},"recovery":2.5},"toll_bailiffs":{"role":"main","kind":"summon","enemies":["hunter"],"count":2,"cap":2,"radius":340,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":340},"recovery":3.5},"wisp_blink":{"role":"main","kind":"dash","repeats":2,"waveDelay":1,"rangeMul":1.5,"trail":{"weapon":"pira_cinder","spacing":110,"cap":12},"telegraph":{"shape":"line","duration":1,"radius":1200},"recovery":2.8},"wisp_embers":{"role":"main","kind":"ring","weapon":"pira_ember","count":12,"gaps":2,"gapWidth":0.9,"rotate":0.4,"waves":2,"waveDelay":0.8,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.1},"recovery":2.8},"wisp_flicker":{"role":"main","kind":"dash","repeats":3,"waveDelay":0.75,"rangeMul":1.5,"trail":{"weapon":"pira_cinder","spacing":110,"cap":14},"telegraph":{"shape":"line","duration":0.9,"radius":1360},"recovery":3},"wisp_wreath":{"role":"main","kind":"ring","weapon":"pira_ember","count":14,"gaps":2,"gapWidth":0.85,"rotate":-0.5,"waves":3,"waveDelay":0.7,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.1},"recovery":3},"spark_fork":{"role":"main","kind":"fan","weapon":"volta_bolt","count":5,"arc":0.9,"lead":0.3,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.4},"spark_sweep":{"role":"main","kind":"sweep","weapon":"spark_beam","arc":2.4,"dir":1,"rate":12,"duration":3,"rangeMul":1,"telegraph":{"shape":"sweep","duration":1.1},"recovery":2.8},"spark_mines":{"role":"main","kind":"mines","weapon":"eye_mine","count":3,"layout":"line","spacing":210,"fieldCap":6,"arcs":{"weapon":"spark_arc","link":460,"rate":8},"rangeMul":1.2,"telegraph":{"shape":"line","duration":1.1,"radius":1000},"recovery":2.6},"spark_storm":{"role":"main","kind":"ring","weapon":"volta_bolt","count":14,"gaps":2,"gapWidth":0.9,"rotate":0.5,"waves":2,"waveDelay":0.8,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.1},"recovery":2.8},"spark_sweep_back":{"role":"main","kind":"sweep","weapon":"spark_beam","arc":3.2,"dir":-1,"rate":12,"duration":3.6,"rangeMul":1,"telegraph":{"shape":"sweep","duration":1.1},"recovery":3},"nox_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0.3,"rangeMul":1,"facing":0.3},"nox_volley":{"role":"main","kind":"fan","weapon":"harrier_shard","count":3,"arc":0.45,"lead":0.5,"waves":3,"waveDelay":0.35,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.4},"nox_showoff":{"role":"main","kind":"dash","repeats":1,"waveDelay":0.5,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1,"radius":880},"recovery":2.6},"nox_loop":{"role":"main","kind":"spiral","weapon":"harrier_shard","arms":2,"turnRate":0.6,"rate":4,"duration":4,"rangeMul":1.3,"telegraph":{"shape":"spiral","duration":1.2},"recovery":3},"titan_gun":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"titan_salvo":{"role":"main","kind":"fan","weapon":"mott_rivet","count":7,"arc":1.1,"lead":0.2,"waves":2,"waveDelay":0.7,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.9},"recovery":3},"titan_charge":{"role":"main","kind":"dash","repeats":1,"waveDelay":1.2,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1.2,"radius":760},"recovery":3.4},"titan_quake":{"role":"main","kind":"ring","weapon":"mott_rivet","count":14,"gaps":2,"gapWidth":0.9,"rotate":0.3,"waves":1,"waveDelay":0.9,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.2},"recovery":3.4},"galaiko_gleam":{"role":"pressure","kind":"fan","weapon":"primary","count":1,"arc":0,"lead":0,"rangeMul":1,"facing":0.3},"glacia_shield":{"role":"hold","kind":"shield","until":"parts","part":"crystal","mul":0.2},"glacia_fan":{"role":"main","kind":"fan","weapon":"glacia_shard","count":5,"arc":0.8,"lead":0.5,"waves":2,"waveDelay":0.55,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.7},"recovery":2.4},"glacia_ring":{"role":"main","kind":"ring","weapon":"glacia_shard","count":20,"gaps":2,"gapWidth":0.8,"rotate":0.55,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.1},"recovery":2.6},"glacia_spiral":{"role":"main","kind":"spiral","weapon":"glacia_shard","arms":2,"turnRate":0.9,"rate":7,"duration":4,"rangeMul":1.3,"telegraph":{"shape":"spiral","duration":0.9},"recovery":2.2},"archive_ring":{"role":"main","kind":"ring","weapon":"archive_page","count":24,"gaps":3,"gapWidth":0.7,"rotate":0.4,"waves":2,"waveDelay":0.7,"rangeMul":1.1,"telegraph":{"shape":"ring","duration":1.2},"recovery":3},"archive_echo":{"role":"main","kind":"mirror","weapon":"archive_echo","source":"pilotShots","duration":3,"delay":2,"cap":10,"rate":10,"rangeMul":1.1,"telegraph":{"shape":"echo","duration":1.2},"recovery":2.5},"archive_mines":{"role":"main","kind":"mines","weapon":"archive_mine","count":5,"layout":"line","spacing":170,"fieldCap":10,"rangeMul":1.1,"telegraph":{"shape":"line","duration":1,"radius":1000},"recovery":2.5},"glacia_sweep":{"role":"main","kind":"sweep","weapon":"glacia_chill","arc":2.4,"dir":1,"rate":16,"duration":3,"rangeMul":0.85,"telegraph":{"shape":"sweep","duration":1},"recovery":2.2},"leviathan_shield":{"role":"hold","kind":"shield","until":"parts","part":"segment","mul":0.06},"leviathan_volley":{"role":"main","kind":"fan","weapon":"leviathan_cannon","count":7,"arc":1.1,"lead":0.5,"waves":3,"waveDelay":0.8,"rangeMul":1.2,"telegraph":{"shape":"cone","duration":1.5},"recovery":3.2},"leviathan_beam":{"role":"main","kind":"sweep","weapon":"leviathan_ray","arc":2.6,"dir":1,"rate":10,"duration":3.6,"rangeMul":1,"telegraph":{"shape":"sweep","duration":1.8},"recovery":3.5},"leviathan_brood":{"role":"main","kind":"summon","enemies":["leviathan_parasite"],"count":4,"cap":8,"radius":520,"rangeMul":1.5,"telegraph":{"shape":"portal","duration":1.6,"radius":520},"recovery":3.5},"leviathan_rocks":{"role":"main","kind":"hazard","type":"rocks","weapon":"leviathan_rock","every":2,"waves":3,"waveDelay":1.4,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.6,"radius":1400},"recovery":3.5},"hive_hold":{"role":"hold","kind":"shield","until":"parts","part":"mouth","mul":0.1},"hive_brood":{"role":"main","kind":"summon","enemies":["swarmer"],"count":3,"cap":4,"radius":300,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":300},"recovery":3.5},"hive_swarm":{"role":"main","kind":"swarm","weapon":"hive_spore","count":5,"arc":0.9,"waves":2,"waveDelay":0.8,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":0.9},"recovery":3},"hive_roll":{"role":"main","kind":"dash","repeats":2,"waveDelay":1.1,"rangeMul":1.5,"telegraph":{"shape":"line","duration":1.1,"radius":520},"recovery":3.2},"corona_flare":{"role":"main","kind":"sweep","weapon":"corona_flare","arc":2.2,"dir":1,"rate":14,"duration":3.2,"rangeMul":0.9,"telegraph":{"shape":"sweep","duration":1.1},"recovery":2.6},"corona_ring":{"role":"main","kind":"ring","weapon":"corona_ember","count":26,"gaps":2,"gapWidth":0.75,"rotate":0.5,"waves":2,"waveDelay":0.8,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.2},"recovery":3},"corona_well":{"role":"main","kind":"gravity","pull":150,"safeMargin":260,"rate":30,"duration":3.5,"rangeMul":2,"telegraph":{"shape":"well","duration":1.2},"recovery":2.5},"pira_embers":{"role":"main","kind":"ring","weapon":"pira_ember","count":26,"gaps":2,"gapWidth":0.8,"rotate":0.45,"waves":3,"waveDelay":0.75,"rangeMul":1.3,"telegraph":{"shape":"ring","duration":1.2},"recovery":3},"pira_dash":{"role":"main","kind":"dash","repeats":2,"waveDelay":1.3,"rangeMul":1.5,"trail":{"weapon":"pira_cinder","spacing":95,"cap":22},"telegraph":{"shape":"line","duration":1.1,"radius":900},"recovery":3.2},"pira_flames":{"role":"main","kind":"sweep","weapon":"pira_flame","arc":2.3,"dir":1,"rate":14,"duration":3.2,"rangeMul":0.9,"telegraph":{"shape":"sweep","duration":1.1},"recovery":2.8},"kesh_guard":{"role":"main","kind":"fan","weapon":"kesh_doubloon","count":7,"arc":1.2,"lead":0.4,"waves":2,"waveDelay":0.6,"rangeMul":1.3,"telegraph":{"shape":"cone","duration":0.8},"recovery":2.6},"kesh_shield":{"role":"main","kind":"shield","until":"time","duration":4,"mul":0.15,"buys":"coffer","rangeMul":1.6,"telegraph":{"shape":"bubble","duration":1.1,"radius":240},"recovery":3},"kesh_bounty":{"role":"main","kind":"summon","enemies":["hunter"],"count":1,"cap":2,"radius":340,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":340},"recovery":3.5},"kesh_coins":{"role":"main","kind":"mines","weapon":"kesh_coin","count":5,"layout":"line","spacing":170,"fieldCap":10,"rangeMul":1.1,"telegraph":{"shape":"line","duration":1,"radius":1000},"recovery":2.5},"kesh_writs":{"role":"main","kind":"swarm","weapon":"kesh_writ","count":5,"arc":0.9,"waves":2,"waveDelay":0.8,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":0.9},"recovery":3},"volta_collapse":{"role":"main","kind":"formation","formation":"volta_trap","volley":{"weapon":"volta_bolt","mode":"in"},"waves":3,"waveDelay":0.55,"rangeMul":1.3,"telegraph":{"shape":"formation","duration":1.5},"recovery":2.8},"volta_spear":{"role":"main","kind":"formation","formation":"volta_spear","charge":{"repeats":1},"waveDelay":1.1,"rangeMul":1.3,"telegraph":{"shape":"formation","duration":1.3},"recovery":3},"volta_wall":{"role":"main","kind":"formation","formation":"volta_wall","volley":{"weapon":"volta_bolt","mode":"forward"},"waves":3,"waveDelay":0.5,"rangeMul":1.3,"telegraph":{"shape":"formation","duration":1.3},"recovery":2.8},"volta_claw":{"role":"main","kind":"formation","formation":"volta_claw","volley":{"weapon":"volta_bolt","mode":"in"},"waves":2,"waveDelay":0.7,"rangeMul":1.3,"telegraph":{"shape":"formation","duration":1.3},"recovery":2.8},"volta_spiral":{"role":"main","kind":"formation","formation":"volta_helix","volley":{"weapon":"volta_bolt","mode":"out"},"waves":5,"waveDelay":0.55,"rangeMul":1.3,"telegraph":{"shape":"formation","duration":1.2},"recovery":3},"ferro_broadside":{"role":"main","kind":"broadside","weapon":"ferro_shell","part":"turret","align":0.5,"waves":4,"waveDelay":0.45,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.3,"radius":1100},"recovery":3},"ferro_salvo":{"role":"main","kind":"broadside","weapon":"ferro_shell","part":"turret","align":0.5,"waves":7,"waveDelay":0.3,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.2,"radius":1100},"recovery":3},"ferro_torpedoes":{"role":"main","kind":"swarm","weapon":"ferro_torpedo","count":4,"arc":0.9,"waves":2,"waveDelay":0.9,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":0.9},"recovery":3},"ferro_escorts":{"role":"main","kind":"summon","enemies":["ferro_wreck"],"count":2,"cap":4,"radius":380,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":380},"recovery":3.5},"collector_pellets":{"role":"main","kind":"fan","weapon":"collector_pellet","count":9,"arc":1,"lead":0,"waves":3,"waveDelay":0.4,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":0.9,"tint":"#ffd23c"},"recovery":2.5},"collector_pellet_ring":{"role":"main","kind":"ring","weapon":"collector_pellet","count":26,"gaps":3,"gapWidth":0.7,"rotate":0.35,"waves":3,"waveDelay":0.7,"rangeMul":1.5,"telegraph":{"shape":"ring","duration":1.1,"tint":"#ffd23c"},"recovery":3},"collector_rail_snipe":{"role":"main","kind":"fan","weapon":"collector_slug","count":3,"arc":0.3,"lead":1,"waves":3,"waveDelay":0.55,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":0.9,"tint":"#ff5ad2"},"recovery":2.5},"collector_rail_crossfire":{"role":"main","kind":"ring","weapon":"collector_slug","count":16,"gaps":2,"gapWidth":0.9,"rotate":0.5,"waves":3,"waveDelay":0.6,"rangeMul":1.5,"telegraph":{"shape":"ring","duration":1.1,"tint":"#ff5ad2"},"recovery":3},"collector_missiles":{"role":"main","kind":"swarm","weapon":"collector_rocket","count":4,"arc":0.9,"waves":2,"waveDelay":0.9,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":0.9,"tint":"#9b86ff"},"recovery":3},"collector_barrage":{"role":"main","kind":"swarm","weapon":"collector_rocket","count":6,"arc":1.6,"waves":3,"waveDelay":0.8,"rangeMul":1.5,"telegraph":{"shape":"cone","duration":1,"tint":"#9b86ff"},"recovery":3.2},"tess_spiral":{"role":"main","kind":"spiral","weapon":"tess_facet","arms":3,"turnRate":0.8,"duration":4,"rate":7,"rangeMul":1.6,"telegraph":{"shape":"spiral","duration":1.1},"recovery":3},"tess_spiral_quad":{"role":"main","kind":"spiral","weapon":"tess_facet","arms":4,"turnRate":-0.9,"duration":4.5,"rate":8,"rangeMul":1.6,"telegraph":{"shape":"spiral","duration":1.2},"recovery":3.2},"tess_storm":{"role":"main","kind":"spiral","weapon":"tess_facet","arms":5,"turnRate":0.7,"duration":5,"rate":11,"rangeMul":1.6,"telegraph":{"shape":"spiral","duration":1.4},"recovery":3.5},"tess_ring":{"role":"main","kind":"ring","weapon":"tess_facet","count":30,"gaps":6,"gapWidth":0.5,"rotate":0.26,"waves":3,"waveDelay":0.75,"rangeMul":1.6,"telegraph":{"shape":"ring","duration":1.1},"recovery":3},"tess_wall":{"role":"main","kind":"hazard","type":"wall","weapon":"tess_tile","wall":{"startDistance":950,"halfWidth":650,"tile":52,"gapTiles":5,"maxShift":200,"stride":1},"waves":3,"waveDelay":1.8,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.4,"radius":1000},"recovery":3},"tess_wall_pair":{"role":"main","kind":"hazard","type":"wall","weapon":"tess_tile","wall":{"startDistance":950,"halfWidth":650,"tile":52,"gapTiles":5,"maxShift":180,"stride":2},"waves":4,"waveDelay":1.7,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.6,"radius":1000},"recovery":3.2},"talasa_veil":{"role":"hold","kind":"shield","until":"parts","part":"tentacle","mul":0.3},"talasa_pulse":{"role":"main","kind":"ring","weapon":"talasa_orb","count":22,"gaps":3,"gapWidth":0.8,"rotate":0.5,"waves":2,"waveDelay":1.2,"rangeMul":1.6,"telegraph":{"shape":"ring","duration":1.3,"tint":"#3fe0c8"},"recovery":3},"talasa_deep_pulse":{"role":"main","kind":"ring","weapon":"talasa_orb","count":28,"gaps":4,"gapWidth":0.7,"rotate":0.4,"waves":3,"waveDelay":1,"rangeMul":1.6,"telegraph":{"shape":"ring","duration":1.2,"tint":"#3fe0c8"},"recovery":3},"talasa_lash":{"role":"main","kind":"lash","weapon":"talasa_barb","part":"tentacle","arms":2,"turnRate":0.7,"duration":3.2,"rate":4,"rangeMul":1.6,"telegraph":{"shape":"spiral","duration":1.5,"tint":"#3fe0c8"},"recovery":3},"talasa_storm_lash":{"role":"main","kind":"lash","weapon":"talasa_barb","part":"tentacle","arms":3,"turnRate":-0.5,"duration":3,"rate":3,"rangeMul":1.6,"telegraph":{"shape":"spiral","duration":1.5,"tint":"#3fe0c8"},"recovery":3.2},"talasa_jellies":{"role":"main","kind":"swarm","weapon":"talasa_jelly","count":3,"arc":1.2,"waves":2,"waveDelay":1.1,"rangeMul":1.6,"telegraph":{"shape":"cone","duration":0.9,"tint":"#c58bff"},"recovery":3},"chimera_bank":{"role":"main","kind":"prism","weapon":"chimera_ray","part":"prism","beams":3,"miss":130,"bend":330,"bounces":2,"duration":1.2,"rate":10,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.5,"tint":"#7fe8ff"},"recovery":2.8},"chimera_bank_wide":{"role":"main","kind":"prism","weapon":"chimera_ray","part":"prism","beams":4,"miss":110,"bend":380,"bounces":3,"duration":1.4,"rate":10,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.5,"tint":"#7fe8ff"},"recovery":2.6},"chimera_refract":{"role":"main","kind":"fan","from":"copies","weapon":"chimera_shard","count":4,"arc":1.2,"lead":0,"waves":3,"waveDelay":0.55,"rangeMul":1.6,"telegraph":{"shape":"cone","duration":1,"tint":"#ffd37a"},"recovery":2.6},"chimera_refract_dense":{"role":"main","kind":"fan","from":"copies","weapon":"chimera_shard","count":6,"arc":1.6,"lead":0,"waves":4,"waveDelay":0.5,"rangeMul":1.6,"telegraph":{"shape":"cone","duration":1,"tint":"#ffd37a"},"recovery":2.4},"nemesia_pull":{"role":"main","kind":"gravity","source":"boss","direction":"pull","magnets":"magnet","pull":150,"safeMargin":500,"reach":1150,"rate":30,"duration":3.2,"rangeMul":1.8,"telegraph":{"shape":"well","duration":1.3},"recovery":2.8},"nemesia_push":{"role":"main","kind":"gravity","source":"boss","direction":"push","magnets":"magnet","pull":150,"safeMargin":500,"reach":1300,"edge":220,"rate":30,"duration":3,"rangeMul":1.8,"telegraph":{"shape":"well","duration":1.3,"tint":"#7fd6ff"},"recovery":2.8},"nemesia_hurl":{"role":"main","kind":"fan","weapon":"nemesia_wreck","count":6,"arc":1,"lead":0,"waves":2,"waveDelay":0.9,"rangeMul":1.6,"telegraph":{"shape":"cone","duration":1.1,"tint":"#ffb347"},"recovery":2.8},"nemesia_hurl_wide":{"role":"main","kind":"fan","weapon":"nemesia_wreck","count":8,"arc":1.5,"lead":0,"waves":3,"waveDelay":0.8,"rangeMul":1.6,"telegraph":{"shape":"cone","duration":1.1,"tint":"#ffb347"},"recovery":2.6},"nemesia_scrap_ring":{"role":"main","kind":"ring","weapon":"nemesia_scrap","count":22,"gaps":3,"gapWidth":0.75,"rotate":0.45,"waves":2,"waveDelay":0.9,"rangeMul":1.6,"telegraph":{"shape":"ring","duration":1.2,"tint":"#c9a27a"},"recovery":3},"nemesia_scrap_storm":{"role":"main","kind":"ring","weapon":"nemesia_scrap","count":26,"gaps":3,"gapWidth":0.7,"rotate":0.4,"waves":3,"waveDelay":0.8,"rangeMul":1.6,"telegraph":{"shape":"ring","duration":1.2,"tint":"#c9a27a"},"recovery":2.6},"gravida_veil":{"role":"hold","kind":"shield","until":"parts","part":"lens","mul":0.3},"gravida_bend":{"role":"main","kind":"curve","weapon":"gravida_mote","count":20,"gaps":2,"gapWidth":0.8,"turn":0.4,"skew":0.6,"waves":3,"waveDelay":0.9,"rangeMul":1.6,"telegraph":{"shape":"curve","duration":1.4,"tint":"#b58cff"},"recovery":3},"gravida_bend_dense":{"role":"main","kind":"curve","weapon":"gravida_mote","count":28,"gaps":3,"gapWidth":0.7,"turn":0.35,"skew":0.75,"waves":3,"waveDelay":0.8,"rangeMul":1.6,"telegraph":{"shape":"curve","duration":1.4,"tint":"#b58cff"},"recovery":2.8},"gravida_sling":{"role":"main","kind":"curve","weapon":"gravida_umbra","count":14,"gaps":3,"gapWidth":0.75,"turn":0.5,"skew":1.4,"waves":2,"waveDelay":1.2,"rangeMul":1.6,"telegraph":{"shape":"curve","duration":1.6,"tint":"#8cc8ff"},"recovery":3.2},"gravida_sling_wide":{"role":"main","kind":"curve","weapon":"gravida_umbra","count":18,"gaps":3,"gapWidth":0.7,"turn":0.45,"skew":1.55,"waves":3,"waveDelay":1,"rangeMul":1.6,"telegraph":{"shape":"curve","duration":1.6,"tint":"#8cc8ff"},"recovery":2.8},"gravida_spiral":{"role":"main","kind":"curve","weapon":"gravida_mote","count":4,"gaps":1,"gapWidth":0.9,"turn":0.3,"skew":0.35,"waves":12,"waveDelay":0.3,"rangeMul":1.6,"telegraph":{"shape":"curve","duration":1.4,"tint":"#b58cff"},"recovery":3},"gravida_spiral_dense":{"role":"main","kind":"curve","weapon":"gravida_mote","count":5,"gaps":1,"gapWidth":0.9,"turn":0.34,"skew":0.45,"waves":14,"waveDelay":0.3,"rangeMul":1.6,"telegraph":{"shape":"curve","duration":1.4,"tint":"#b58cff"},"recovery":2.6},"nemesia_hulks":{"role":"main","kind":"summon","enemies":["scrap_hulk"],"count":2,"cap":3,"radius":460,"rangeMul":1.6,"telegraph":{"shape":"portal","duration":1.2,"radius":460},"recovery":3.5},"moon_lance":{"role":"main","kind":"sweep","weapon":"moon_lance","arc":2.3,"dir":1,"rate":10,"duration":3.4,"rangeMul":1,"telegraph":{"shape":"sweep","duration":2.4},"recovery":3.6},"moon_lance_back":{"role":"main","kind":"sweep","weapon":"moon_lance","arc":2.3,"dir":-1,"rate":10,"duration":3.4,"rangeMul":1,"telegraph":{"shape":"sweep","duration":2.4},"recovery":3.6},"moon_lance_wide":{"role":"main","kind":"sweep","weapon":"moon_lance","arc":3,"dir":1,"rate":10,"duration":4,"rangeMul":1,"telegraph":{"shape":"sweep","duration":2.2},"recovery":3.4},"moon_barrage":{"role":"main","kind":"ring","weapon":"moon_spark","count":40,"gaps":3,"gapWidth":0.55,"rotate":0.35,"waves":3,"waveDelay":0.9,"rangeMul":1.2,"telegraph":{"shape":"ring","duration":1.7},"recovery":3.4},"moon_barrage_dense":{"role":"main","kind":"ring","weapon":"moon_spark","count":40,"gaps":4,"gapWidth":0.5,"rotate":0.3,"waves":3,"waveDelay":0.8,"rangeMul":1.2,"telegraph":{"shape":"ring","duration":1.6},"recovery":3.2},"moon_swarm":{"role":"main","kind":"summon","enemies":["moon_automaton"],"count":3,"cap":8,"radius":950,"rangeMul":1.5,"telegraph":{"shape":"portal","duration":1.8,"radius":950},"recovery":3.5},"moon_shutters":{"role":"main","kind":"hazard","type":"wall","weapon":"moon_plate","wall":{"startDistance":1000,"halfWidth":700,"tile":52,"gapTiles":5,"maxShift":220,"stride":1},"waves":3,"waveDelay":1.9,"rangeMul":1.6,"telegraph":{"shape":"lanes","duration":1.7,"radius":1100},"recovery":3.4},"moon_spiral":{"role":"main","kind":"spiral","weapon":"moon_spark","arms":3,"turnRate":0.7,"duration":4.5,"rate":8,"rangeMul":1.3,"telegraph":{"shape":"spiral","duration":1.6},"recovery":3.2},"moon_pull":{"role":"main","kind":"gravity","source":"boss","direction":"pull","pull":150,"safeMargin":1400,"reach":2400,"rate":30,"duration":3.4,"rangeMul":2,"telegraph":{"shape":"well","duration":1.6},"recovery":3},"architect_lead":{"role":"main","kind":"fan","weapon":"architect_bolt","count":5,"arc":0.5,"lead":1,"waves":2,"waveDelay":0.4,"notices":3,"rangeMul":1.4,"telegraph":{"shape":"cone","duration":0.6,"tint":"#ffe9a8"},"recovery":2.4},"architect_weapon":{"role":"main","kind":"build","use":"weapon","table":"pilot","lead":1,"waves":3,"waveDelay":0.35,"notices":3,"rangeMul":1.4,"telegraph":{"shape":"cone","duration":0.6,"tint":"#ffe9a8"},"recovery":2.6},"architect_ability":{"role":"main","kind":"build","use":"ability","table":"pilot","lead":1,"waves":2,"waveDelay":0.8,"notices":3,"rangeMul":1.4,"telegraph":{"shape":"cone","duration":0.9,"tint":"#ffe9a8"},"recovery":2.8},"architect_ring":{"role":"main","kind":"ring","weapon":"architect_shard","count":24,"gaps":2,"gapWidth":0.8,"rotate":0.4,"waves":2,"waveDelay":0.7,"notices":3,"rangeMul":1.4,"telegraph":{"shape":"ring","duration":0.9,"tint":"#ffe9a8"},"recovery":2.8},"echo_weapon":{"role":"main","kind":"build","use":"echoWeapon","table":"echo","lead":1,"waves":3,"waveDelay":0.35,"rangeMul":1.4,"telegraph":{"shape":"cone","duration":0.7,"tint":"#9fe8ff"},"recovery":2.4},"echo_ability":{"role":"main","kind":"build","use":"echoAbility","table":"echo","lead":1,"waves":2,"waveDelay":0.8,"rangeMul":1.4,"telegraph":{"shape":"cone","duration":1,"tint":"#c9a8ff"},"recovery":2.8},"echo_fan":{"role":"main","kind":"fan","weapon":"echo_bolt","count":5,"arc":0.5,"lead":1,"waves":2,"waveDelay":0.4,"rangeMul":1.4,"telegraph":{"shape":"cone","duration":0.7,"tint":"#9fe8ff"},"recovery":2.4},"echo_ring":{"role":"main","kind":"ring","weapon":"echo_shard","count":22,"gaps":2,"gapWidth":0.9,"rotate":0.4,"waves":2,"waveDelay":0.7,"rangeMul":1.4,"telegraph":{"shape":"ring","duration":1,"tint":"#c9a8ff"},"recovery":2.8}}`)},A={ondra:{move:{kind:`orbit`,strafe:.25},opening:4.2,pressure:`ondra_gun`,phases:[{at:1,patterns:[`ondra_ring`]},{at:.5,patterns:[`ondra_ring`],mul:{recovery:.6},enterDelay:.6}]},archivist:{move:{kind:`anchor`},wake:`hit`,opening:3,parts:[{id:`shelf`,role:`armor`,enemy:`archive_shelf`,count:4,orbit:235,speed:.35,mul:.3,arc:.6}],phases:[{at:1,patterns:[`archive_ring`,`archive_echo`]},{at:.6,patterns:[`archive_mines`,`archive_echo`,`archive_ring`],stagger:1.2,enterDelay:1.5,regrow:{part:`shelf`,count:2,forming:1.2}},{at:.25,order:`weighted`,patterns:[`archive_echo`,`archive_mines`,`archive_ring`],mul:{recovery:.8},stagger:1.2}]},gatecrasher:{move:{kind:`orbit`,strafe:.4,range:360,leash:400},opening:2.5,pressure:`crasher_gun`,phases:[{at:1,patterns:[`crasher_ram`,`crasher_doors`]},{at:.5,patterns:[`crasher_crew`,`crasher_knock`,`crasher_doors`],mul:{recovery:.85},stagger:1.4,enterDelay:1.5}]},mott:{move:{kind:`orbit`,strafe:.25,range:420,leash:350},opening:3.5,pressure:`mott_gun`,phases:[{at:1,patterns:[`mott_rivets`,`mott_whistle`]},{at:.5,patterns:[`mott_drill`,`mott_rivets`,`mott_whistle`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5}]},harrier:{move:{kind:`orbit`,strafe:.85,range:400,leash:300},opening:3,pressure:`harrier_gun`,phases:[{at:1,patterns:[`harrier_talon`,`harrier_shards`]}]},sleepless_eye:{move:{kind:`orbit`,strafe:.5,range:480,leash:350},opening:3.5,pressure:`eye_gun`,cycle:{seconds:[9,7],hurry:{below:.5,mul:.8}},phases:[{at:1,patterns:[`eye_gaze`,`eye_tears`],stagger:1.2,enterDelay:1.5},{at:.5,patterns:[`eye_dream`,`eye_nightmares`],stagger:1.5,enterDelay:2,move:{kind:`orbit`,strafe:.15,range:340,leash:350,throttle:.4}}]},glacia:{move:{kind:`orbit`,strafe:.3,range:520},opening:4,hold:`glacia_shield`,parts:[{id:`crystal`,role:`weakpoint`,enemy:`glacia_crystal`,count:3,orbit:135,speed:.6,hullShare:.12,mul:1.5}],phases:[{at:1,patterns:[`glacia_fan`,`glacia_ring`]},{at:.6,patterns:[`glacia_spiral`,`glacia_fan`,`glacia_sweep`],stagger:1.2,enterDelay:1.5,regrow:{part:`crystal`,count:1,forming:1.2}},{at:.25,order:`weighted`,patterns:[`glacia_spiral`,`glacia_sweep`,`glacia_ring`],mul:{recovery:.8},stagger:1.2}]},leviathan:{move:{kind:`orbit`,strafe:.5,range:1300,leash:600},wake:`hit`,opening:3,hold:`leviathan_shield`,hitCircles:[{x:330,y:260,r:230},{x:330,y:-260,r:230},{x:560,y:0,r:200}],parts:[{id:`segment`,role:`turret`,enemy:`leviathan_segment`,count:12,orbit:0,back:{start:640,spacing:380}}],phases:[{at:1,patterns:[`leviathan_volley`,`leviathan_brood`,`leviathan_beam`]},{at:.6,patterns:[`leviathan_rocks`,`leviathan_beam`,`leviathan_volley`,`leviathan_brood`],stagger:1.2,enterDelay:1.5,regrow:{part:`segment`,count:3,forming:1.2}},{at:.25,order:`weighted`,patterns:[`leviathan_beam`,`leviathan_rocks`,`leviathan_volley`,`leviathan_brood`],mul:{recovery:.8,count:1.3},stagger:1.2}]},hive:{move:{kind:`orbit`,strafe:.3,range:520,leash:350},opening:3,hold:`hive_hold`,parts:[{id:`mouth`,role:`weakpoint`,enemy:`hive_mouth`,count:4,orbit:78,speed:.12,hullShare:.1,mul:1.5,opens:3}],phases:[{at:1,patterns:[`hive_brood`,`hive_swarm`]},{at:.55,patterns:[`hive_roll`,`hive_swarm`,`hive_brood`],stagger:1.2,enterDelay:1.5,regrow:{part:`mouth`,count:1,forming:1.2}},{at:.25,order:`weighted`,patterns:[`hive_roll`,`hive_swarm`,`hive_brood`],mul:{recovery:.8},stagger:1.2}]},pira:{move:{kind:`orbit`,strafe:.5,range:560,leash:800},opening:3,rebirth:{egg:`pira_egg`,seconds:8,hullShare:.3,stagger:1.2},phases:[{at:1,patterns:[`pira_embers`,`pira_dash`,`pira_flames`]},{at:.5,patterns:[`pira_dash`,`pira_flames`,`pira_embers`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5},{at:0,order:`weighted`,patterns:[`pira_dash`,`pira_flames`,`pira_embers`],mul:{recovery:.75,count:1.25},enterDelay:1.2}]},kesh:{move:{kind:`orbit`,strafe:.4,range:560,leash:600},opening:3,parts:[{id:`coffer`,role:`coffer`,enemy:`kesh_coffer`,count:4,orbit:130,speed:.3}],phases:[{at:1,patterns:[`kesh_guard`,`kesh_shield`,`kesh_bounty`,`kesh_coins`]},{at:.6,patterns:[`kesh_coins`,`kesh_writs`,`kesh_shield`,`kesh_guard`,`kesh_bounty`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`coffer`,count:2,forming:1.2}},{at:.25,order:`weighted`,patterns:[`kesh_shield`,`kesh_writs`,`kesh_guard`,`kesh_bounty`,`kesh_coins`],mul:{recovery:.8},stagger:1.2}]},volta:{move:{kind:`orbit`,strafe:.4,range:620,leash:700},opening:3,parts:[{id:`unit`,role:`weakpoint`,enemy:`volta_unit`,count:24,orbit:250,speed:.55,hullShare:.012,mul:1}],swarm:{part:`unit`,idle:`volta_swarm`,release:1,cover:.1,linger:1.2,link:150},phases:[{at:1,patterns:[`volta_collapse`,`volta_spear`,`volta_wall`]},{at:.6,patterns:[`volta_claw`,`volta_spear`,`volta_spiral`,`volta_wall`,`volta_collapse`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`unit`,count:8,forming:1.2}},{at:.25,order:`weighted`,patterns:[`volta_spiral`,`volta_spear`,`volta_claw`,`volta_collapse`,`volta_wall`],mul:{recovery:.8},stagger:1.2,regrow:{part:`unit`,count:8,forming:1.2}}]},ferro:{move:{kind:`orbit`,strafe:.5,range:680,leash:700,broadside:!0},opening:3,hitCircles:[{x:300,y:0,r:140},{x:-300,y:0,r:140}],parts:[{id:`turret`,role:`turret`,enemy:`ferro_turret`,count:6,orbit:0,hullShare:.05,deck:[{x:320,y:125},{x:0,y:125},{x:-320,y:125},{x:320,y:-125},{x:0,y:-125},{x:-320,y:-125}]},{id:`belt`,role:`armor`,enemy:`ferro_belt`,count:2,orbit:0,mul:.25,arc:1.1,deck:[{x:0,y:200},{x:0,y:-200}]}],phases:[{at:1,patterns:[`ferro_broadside`,`ferro_torpedoes`,`ferro_escorts`]},{at:.6,patterns:[`ferro_salvo`,`ferro_torpedoes`,`ferro_broadside`,`ferro_escorts`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`turret`,count:2,forming:1.2}},{at:.25,order:`weighted`,patterns:[`ferro_salvo`,`ferro_torpedoes`,`ferro_broadside`,`ferro_escorts`],mul:{recovery:.8},stagger:1.2}]},collector:{move:{kind:`orbit`,strafe:.4,range:600,leash:500},opening:3,parts:[{id:`vitrine`,role:`weakpoint`,enemy:`collector_vitrine`,count:3,orbit:140,speed:.35,hullShare:.05,mul:1.4}],phases:[{at:1,patterns:[`collector_pellets`,`collector_pellet_ring`]},{at:.66,patterns:[`collector_rail_snipe`,`collector_rail_crossfire`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`vitrine`,count:1,forming:1.2}},{at:.33,patterns:[`collector_missiles`,`collector_barrage`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5,regrow:{part:`vitrine`,count:1,forming:1.2}}]},tessellate:{move:{kind:`orbit`,strafe:.45,range:650,leash:600},opening:3,breakerLock:!0,parts:[{id:`turret`,role:`turret`,enemy:`tess_turret`,count:6,orbit:300,speed:.5,hullShare:.04}],phases:[{at:1,arenaSides:6,patterns:[`tess_spiral`,`tess_wall`,`tess_ring`]},{at:.6,arenaSides:4,patterns:[`tess_spiral_quad`,`tess_wall_pair`,`tess_ring`,`tess_wall`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`turret`,count:2,forming:1.2}},{at:.25,arenaSides:3,order:`weighted`,patterns:[`tess_storm`,`tess_wall_pair`,`tess_spiral_quad`,`tess_wall`],mul:{recovery:.8},stagger:1.2}]},talasa:{move:{kind:`orbit`,strafe:.35,range:640,leash:650},opening:3.5,hold:`talasa_veil`,darkness:{pulses:[`talasa_pulse`,`talasa_deep_pulse`]},parts:[{id:`tentacle`,role:`weakpoint`,enemy:`talasa_tentacle`,count:6,orbit:260,speed:.25,hullShare:.07,mul:1.5,swing:3.4}],phases:[{at:1,patterns:[`talasa_pulse`,`talasa_lash`,`talasa_jellies`]},{at:.62,patterns:[`talasa_deep_pulse`,`talasa_lash`,`talasa_jellies`,`talasa_pulse`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`tentacle`,count:3,forming:1.5}},{at:.28,order:`weighted`,patterns:[`talasa_deep_pulse`,`talasa_storm_lash`,`talasa_jellies`,`talasa_lash`],mul:{recovery:.8},stagger:1.2,regrow:{part:`tentacle`,count:3,forming:1.5}}]},chimera:{move:{kind:`orbit`,strafe:.4,range:640,leash:450},opening:3,copies:{decoy:`copy`,plates:`prism`,spread:210,ring:400,turn:.18,plateSpeed:640,plateHalf:100,tell:`shadow`},parts:[{id:`copy`,role:`decoy`,enemy:`chimera_copy`,count:2,orbit:0},{id:`prism`,role:`prism`,enemy:`chimera_prism`,count:4,orbit:0}],phases:[{at:1,patterns:[`chimera_bank`,`chimera_refract`]},{at:.62,patterns:[`chimera_bank_wide`,`chimera_refract`,`chimera_bank`],mul:{recovery:.9},stagger:2,enterDelay:1.5},{at:.28,order:`weighted`,patterns:[`chimera_bank_wide`,`chimera_refract_dense`,`chimera_bank`,`chimera_refract`],mul:{recovery:.8},stagger:2}]},nemesia:{move:{kind:`orbit`,strafe:.3,range:760,leash:650},opening:3.5,reassemble:{part:`plate`,delay:6,forming:1.8},parts:[{id:`plate`,role:`armor`,enemy:`nemesia_plate`,count:6,orbit:380,speed:.18,mul:.3,arc:.55},{id:`magnet`,role:`weakpoint`,enemy:`nemesia_magnet`,count:3,orbit:255,speed:-.3,hullShare:.05,mul:1.5}],phases:[{at:1,patterns:[`nemesia_pull`,`nemesia_hurl`,`nemesia_push`,`nemesia_scrap_ring`]},{at:.62,patterns:[`nemesia_push`,`nemesia_hurl`,`nemesia_pull`,`nemesia_hulks`,`nemesia_scrap_ring`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`magnet`,count:2,forming:1.5}},{at:.28,order:`weighted`,patterns:[`nemesia_pull`,`nemesia_push`,`nemesia_hurl_wide`,`nemesia_scrap_storm`,`nemesia_hulks`],mul:{recovery:.8},stagger:1.2,regrow:{part:`magnet`,count:2,forming:1.5}}]},gravida:{move:{kind:`anchor`},opening:3.5,hold:`gravida_veil`,lens:{reach:1100,bend:.0085,floor:220},parts:[{id:`lens`,role:`weakpoint`,enemy:`gravida_lens`,count:4,orbit:330,speed:.22,hullShare:.08,mul:1.5}],phases:[{at:1,patterns:[`gravida_bend`,`gravida_spiral`,`gravida_sling`]},{at:.62,patterns:[`gravida_bend_dense`,`gravida_sling`,`gravida_spiral`,`gravida_bend`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5,regrow:{part:`lens`,count:2,forming:1.5}},{at:.28,order:`weighted`,patterns:[`gravida_bend_dense`,`gravida_sling_wide`,`gravida_spiral_dense`,`gravida_sling`],mul:{recovery:.8},stagger:1.2,regrow:{part:`lens`,count:2,forming:1.5}}]},corona:{move:{kind:`star`,margin:250,speed:.1,killGap:120,slowRadius:250},opening:3.5,phases:[{at:1,patterns:[`corona_flare`,`corona_ring`]},{at:.6,patterns:[`corona_well`,`corona_flare`,`corona_ring`],stagger:1.2,enterDelay:1.5},{at:.25,order:`weighted`,patterns:[`corona_well`,`corona_flare`,`corona_ring`],mul:{recovery:.8,count:1.2},stagger:1.2}]},moon:{move:{kind:`anchor`},opening:3.5,dismantle:!0,layerForming:1.5,hitCircles:[{x:560,y:0,r:300},{x:280,y:485,r:300},{x:-280,y:485,r:300},{x:-560,y:0,r:300},{x:-280,y:-485,r:300},{x:280,y:-485,r:300}],parts:[{id:`generator`,role:`weakpoint`,enemy:`moon_generator`,count:4,orbit:960,speed:-.03,hullShare:.04,mul:1.5},{id:`battery`,role:`turret`,enemy:`moon_battery`,count:6,orbit:1180,speed:.045,hullShare:.043,cover:`generator`},{id:`hangar`,role:`turret`,enemy:`moon_hangar`,count:4,orbit:940,speed:0,hullShare:.08,layer:1}],phases:[{at:1,patterns:[`moon_lance`,`moon_barrage`,`moon_lance_back`]},{at:.6,patterns:[`moon_swarm`,`moon_shutters`,`moon_lance_back`,`moon_barrage`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5},{at:.3,order:`weighted`,patterns:[`moon_pull`,`moon_spiral`,`moon_lance_wide`,`moon_barrage_dense`],mul:{recovery:.8},stagger:1.2}],allies:{enemy:`moon_ally`,cap:40,arrive:{distance:500,spread:900},radioGap:4.5,standOff:800,keepOut:1150,retarget:.3,foes:{pilotShare:.4,retarget:3,reach:1600},retreat:{seconds:20,rear:900,mendMul:.6},fleetPower:{ref:6,falloff:.6},fleet:[{ally:`base`,ships:6,perLiberated:1},{ally:`miners`,ships:2,enemy:`ally_miners`},{ally:`ondra`,ships:2,enemy:`ally_ondra`},{ally:`choir`,ships:2,enemy:`ally_choir`},{ally:`forgers`,ships:2,enemy:`ally_forgers`},{ally:`remendada`,ships:1,enemy:`ally_remendada`},{ally:`chispazo`,ships:2,enemy:`ally_chispazo`},{ally:`battleship`,ships:1,enemy:`ally_battleship`},{ally:`fishers`,ships:2,enemy:`ally_fishers`},{ally:`toaster`,ships:1,enemy:`ally_toaster`},{ally:`korva`,ships:1,enemy:`ally_korva`},{ally:`nox`,ships:1,enemy:`ally_nox`},{ally:`ledo`,ships:1,enemy:`ally_ledo`}],roles:{base_fleet:{kind:`volley`,targets:[`generator`,`battery`,`hangar`],mul:1},pierce_plates:{kind:`volley`,targets:[`battery`,`hangar`],mul:2},detune_shields:{kind:`volley`,targets:[`generator`],mul:2.2},repair:{kind:`mend`,perSecond:.012,reach:700},hold_breach:{kind:`guard`,distance:360},lightning_rod:{kind:`guard`,distance:520},heavy_fire:{kind:`volley`,targets:[`hangar`,`battery`],mul:4},nets:{kind:`volley`,targets:[`adds`],mul:2.5},open_breach:{kind:`volley`,targets:[`hangar`],mul:3},hidden_weakpoint:{kind:`mark`,every:6},compete:{kind:`volley`,targets:[`generator`,`battery`,`hangar`],mul:1.4},mark_weakpoint:{kind:`mark`,every:5}}}},architect:{move:{kind:`orbit`,strafe:.5,range:600,leash:450},opening:3,phases:[{at:1,patterns:[`architect_lead`,`architect_weapon`,`architect_ring`,`architect_ability`]},{at:.6,patterns:[`architect_weapon`,`architect_ability`,`architect_lead`,`architect_ring`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5},{at:.28,order:`weighted`,patterns:[`architect_weapon`,`architect_ability`,`architect_lead`,`architect_ring`],mul:{recovery:.8},stagger:1.2}]},echoes:{move:{kind:`orbit`,strafe:.5,range:600,leash:450},opening:3,echoes:{table:`echo`,count:3,fallbackHull:`scout`,ring:380,stagger:1.2,maxThreats:2,maxArea:1,ranges:[560,700,840],handoff:{stagger:1.2,calm:1.5},help:[{ally:`nox`,line:`r13_help/010`,kind:`hold`,seconds:14,hullShare:.35},{ally:`dagny`,line:`r13_help/020`,kind:`mark`,warnMul:1.6},{ally:`korva`,line:`r13_help/030`,kind:`dry`,seconds:10}]},phases:[{at:1,patterns:[`echo_weapon`,`echo_ability`,`echo_fan`]},{at:.5,patterns:[`echo_weapon`,`echo_ring`,`echo_ability`,`echo_fan`],mul:{recovery:.9},stagger:1.2,enterDelay:1.5}]},galaiko:{move:{kind:`anchor`},opening:4,pressure:`galaiko_gleam`,hitCircles:[{x:0,y:0,r:420},{x:560,y:120,r:300},{x:-560,y:-120,r:300},{x:120,y:-560,r:280},{x:-120,y:560,r:280}],compose:{minSources:4,fallback:[`ondra`,`glacia`,`archivist`,`hive`,`kesh`],sources:[{boss:`ondra`,phrases:[[`ondra_orbs`]]},{boss:`glacia`,phrases:[[`glacia_fan`],[`glacia_ring`,`glacia_sweep`],[`glacia_spiral`,`glacia_ring`]]},{boss:`archivist`,phrases:[[`archive_ring`]]},{boss:`hive`,phrases:[[`hive_swarm`]]},{boss:`pira`,phrases:[[`pira_flames`],[`pira_embers`,`pira_flames`]]},{boss:`corona`,phrases:[[`corona_flare`],[`corona_ring`,`corona_flare`]]},{boss:`kesh`,phrases:[[`kesh_guard`],[`kesh_writs`,`kesh_guard`]]},{boss:`leviathan`,phrases:[[`leviathan_volley`],[`leviathan_beam`,`leviathan_volley`]]},{boss:`ferro`,phrases:[[`ferro_torpedoes`]]},{boss:`talasa`,phrases:[[`talasa_pulse`],[`talasa_deep_pulse`]]},{boss:`collector`,phrases:[[`collector_pellets`],[`collector_pellet_ring`,`collector_missiles`],[`collector_rail_crossfire`,`collector_barrage`]]},{boss:`nemesia`,phrases:[[`nemesia_hurl`],[`nemesia_scrap_ring`],[`nemesia_hurl_wide`,`nemesia_scrap_storm`]]},{boss:`tessellate`,phrases:[[`tess_spiral`],[`tess_ring`],[`tess_storm`,`tess_ring`]]},{boss:`moon`,phrases:[[`moon_lance`],[`moon_barrage`],[`moon_spiral`,`moon_lance_wide`]]},{boss:`architect`,phrases:[[`architect_lead`],[`architect_ring`]]},{boss:`echoes`,phrases:[[`echo_fan`],[`echo_ring`]]}]},phases:[{at:1,phrase:0},{at:.6,phrase:1,mul:{recovery:.9},stagger:1.2,enterDelay:1.5},{at:.3,phrase:2,mul:{recovery:.8,count:1.15},stagger:1.2,enterDelay:1.5}]},talon_sisters:{move:{kind:`orbit`,strafe:.9,range:380,leash:300},opening:3.5,pressure:`sisters_gun`,phases:[{at:1,patterns:[`sisters_talons`,`sisters_shards`]},{at:.5,patterns:[`sisters_scissors`,`sisters_talons`,`sisters_shards`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},widowed_hammer:{move:{kind:`orbit`,strafe:.2,range:380,leash:350},opening:3.5,pressure:`hammer_gun`,phases:[{at:1,patterns:[`hammer_charge`,`hammer_nails`]},{at:.5,patterns:[`hammer_rampage`,`hammer_quake`,`hammer_nails`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},glass_shark:{move:{kind:`orbit`,strafe:.7,range:420,leash:320},opening:3.5,pressure:`shark_gun`,grow:{flags:[`shark_rumor_1`,`shark_rumor_2`,`shark_rumor_3`],size:.15,hull:.1,lootRolls:[0,0,1,1]},phases:[{at:1,patterns:[`shark_bite`,`shark_shards`]},{at:.5,patterns:[`shark_frenzy`,`shark_wake`,`shark_shards`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},iris_twins:{move:{kind:`orbit`,strafe:.5,range:440,leash:330},opening:3.5,pressure:`twins_gun`,phases:[{at:1,patterns:[`twins_pair`,`twins_spiral`]},{at:.5,patterns:[`twins_reflect`,`twins_pair`,`twins_spiral`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},raider_ripper:{move:{kind:`orbit`,strafe:.6,range:400,leash:320},opening:3.5,pressure:`ripper_gun`,phases:[{at:1,patterns:[`ripper_slash`,`ripper_rivets`]},{at:.5,patterns:[`ripper_pack`,`ripper_frenzy`,`ripper_rivets`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},herald:{move:{kind:`orbit`,strafe:.3,range:500,leash:350},opening:3.5,pressure:`herald_gun`,phases:[{at:1,patterns:[`herald_call`,`herald_verse`]},{at:.5,patterns:[`herald_chorus`,`herald_decree`,`herald_call`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},faceless_warden:{move:{kind:`orbit`,strafe:.4,range:460,leash:340},opening:3.5,pressure:`faceless_gun`,phases:[{at:1,patterns:[`faceless_grid`,`faceless_audit`]},{at:.5,patterns:[`faceless_tally`,`faceless_grid`,`faceless_audit`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},the_toll:{move:{kind:`orbit`,strafe:.3,range:480,leash:350},opening:3.5,pressure:`toll_gun`,phases:[{at:1,patterns:[`toll_bids`,`toll_lots`]},{at:.5,patterns:[`toll_bailiffs`,`toll_lots`,`toll_bids`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},will_o_wisp:{move:{kind:`orbit`,strafe:.6,range:440,leash:320},opening:3,phases:[{at:1,patterns:[`wisp_blink`,`wisp_embers`]},{at:.5,patterns:[`wisp_flicker`,`wisp_wreath`,`wisp_embers`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},ball_lightning:{move:{kind:`orbit`,strafe:.75,range:460,leash:320},opening:3,phases:[{at:1,patterns:[`spark_fork`,`spark_sweep`,`spark_mines`]},{at:.5,patterns:[`spark_storm`,`spark_sweep_back`,`spark_mines`,`spark_fork`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},nox:{move:{kind:`orbit`,strafe:.85,range:400,leash:300},opening:3,pressure:`nox_gun`,phases:[{at:1,patterns:[`nox_volley`,`nox_showoff`]},{at:.5,patterns:[`nox_loop`,`nox_volley`,`nox_showoff`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]},nox_titan:{move:{kind:`orbit`,strafe:.2,range:440,leash:360},opening:3.5,pressure:`titan_gun`,phases:[{at:1,patterns:[`titan_salvo`,`nox_volley`]},{at:.5,patterns:[`titan_charge`,`titan_quake`,`nox_volley`],mul:{recovery:.85},stagger:1.2,enterDelay:1.5}]}},j=`# Bosses (BOSS-B0, Documentation/Design/bosses.md). One row per boss; a port only says which boss guards it (progression.json).
# enemy: row of enemies.csv (hull, weapons, ranges, AI). script: key of config/boss-scripts.json. hullMul / damageMul scale the enemy at its level (hullMul also its parts). CAMPAIGN-BAL-02: hullMul is set so the pilot the dev forge builds at the boss's level (its gear) wins in the band of bosses.md §5, measured by npm run qa:campaign.
# rank: boss (default) or semiboss (B3-E: medium size, no uniques, level from its region when the cell is empty). sizeClass: large | huge | colossal (camera framing, arena and radius rules of bosses.md 2.5). xpMul: boss XP multiplier on top of the normal level-difference XP rule (default 1).
# rewardWeapon: granted when it falls. Bosses give no skill points and no guaranteed unique: uniqueChance (0..1) is rolled on every kill, repeats included, and drops one of
# uniques (pipe-separated unique ids from uniques.csv, weapons or drones) or setPieces (pipe-separated ids from set_items.csv) that the pilot does not own yet. respawnSeconds: real seconds after a kill until it is back in its lair (BOSS-RESPAWN).
# projectileCap: hostile projectiles in flight at once that leave room for this boss to fire (bosses.md §5); at most its class budget (boss-patterns.json limits.projectiles), Act I bosses 40.
# arena: radius of the fight for a boss that guards no port (an optional boss, BOSS-B3); a port guardian takes its encounterRadius from progression.json. nameKey: i18n key of its name.
id,enemy,level,sizeClass,hullMul,damageMul,xpMul,script,rewardWeapon,uniqueChance,uniques,setPieces,respawnSeconds,projectileCap,arena,nameKey,rank
ondra,warden,4,large,3.3,1,2,ondra,custodian,0.25,ondra_drillheart,,900,40,,st.boss.mine.010,
glacia,glacia,10,large,3.9,1,2.25,glacia,shardfan,0.25,glacia_choir|glacia_rimesong,,1200,40,,st.boss.crystal.010,
archivist,archivist,19,huge,3.2,1,2.5,archivist,pagerain,0.25,archivist_cataloguer|archivist_marginalia,,1800,40,,st.boss.deep.010,
leviathan,leviathan,45,colossal,1.6,1,2,leviathan,,0.35,leviathan_fang,brood_pangolin,2700,200,2400,enemy.leviathan,
hive,hive,14,large,1,1,2.5,hive,,0.3,hive_queen,,1200,60,1100,enemy.hive,
corona,corona,28,huge,1.55,1,2.5,corona,,0.3,corona_lance,,2400,120,1700,enemy.corona,
pira,pira,28,huge,1.3,1,2.5,pira,,0.3,pira_ashwing,,2400,120,,st.boss.ember.010,
kesh,kesh,37,large,0.95,1,2.5,kesh,,0.3,kesh_levy,,2400,60,,st.boss.crossing.010,
volta,volta,46,huge,1.3,1,2.5,volta,,0.3,volta_chorus,,2400,80,,st.boss.tempest.010,
ferro,ferro,55,huge,1.6,1,2.5,ferro,,0.3,ferro_broadside,,2400,90,,st.boss.yards.010,
collector,collector,62,large,2.1,1,2.5,collector,,0.3,collector_pellets|collector_rails|collector_rockets,,2400,60,1000,enemy.collector,
tessellate,tessellate,88,huge,6.4,1,3,tessellate,,0.3,tessellate_bastion|tessellate_lattice,,2400,120,1300,enemy.tessellate,
talasa,talasa,64,huge,5.6,1,2.75,talasa,,0.3,talasa_lantern,,2400,100,,st.boss.reef.010,
chimera,chimera,73,large,4.9,1,2.75,chimera,,0.3,chimera_refractor,,2400,60,,st.boss.prism.010,
nemesia,nemesia,82,huge,2.55,1,3,nemesia,,0.3,nemesia_gravewell,,2400,110,,st.boss.graveyard.010,
gravida,gravida,91,huge,8.5,1,3.25,gravida,,0.3,gravida_horizon,,2400,100,,st.boss.maw.010,
moon,moon,96,colossal,1.6,1,3.5,moon,,0.35,moon_dawnbreaker,,3600,200,3000,enemy.moon,
architect,architect,100,large,11.5,1,3.5,architect,,0.35,architect_draft,,3000,60,,st.boss.sanctum.010,
# GX-7 (2026-12-19): each galaxy's port guardian sits at the top of its galaxy's band (glacia 10, archivist 19, pira 28, kesh 37, volta 46, ferro 55, talasa 64, chimera 73, nemesia 82, gravida 91, architect 100); ondra keeps 4, the top of the mine's stretch of G1. hullMul re-tuned with qa:campaign so every boss and semiboss lands inside its band (Documentation/Reports/Balance/GX-7-2026-12-19.md).
# BAL-2026-12-17 (QA-B-2026-12-17-03): Echoes 5 -> 12 and Galaiko 6 -> 10. The level-100 forge pilot flies a Mk VI with its second primary (DPS 280 -> 463) and the 144-point tree: 36 -> 67-72 s and 122 -> 208 s with it; without it 108-122 s and 351 s (inside 1.25x). Allies change the Echoes by 2-9 s.
echoes,echo,100,large,14.4,1,2.8,echoes,,0.4,echoes_afterimage,,3600,60,1100,enemy.echoes,
galaiko,galaiko,100,colossal,10,1,4,galaiko,,0.5,galaiko_chorus,,3600,200,3200,enemy.galaiko,
mott,mott,,medium,1,1,1,mott,,0,,,600,30,700,enemy.mott,semiboss
# FUN-OPEN-01: the Gatecrasher comes once, at the end of the raid on Origin; nothing places him again.
gatecrasher,gatecrasher,2,medium,1.4,0.8,1,gatecrasher,,0,,,600,30,800,enemy.gatecrasher,semiboss
harrier,harrier,8,medium,2.4,1,1,harrier,,0,,,600,30,700,enemy.harrier,semiboss
sleepless_eye,sleepless_eye,,medium,1,1,1,sleepless_eye,,0,,,600,30,700,enemy.sleepless_eye,semiboss
talon_sisters,talon_sisters,,medium,1,1,1,talon_sisters,,0,,,600,30,700,enemy.talon_sisters,semiboss
widowed_hammer,widowed_hammer,,medium,1,1,1,widowed_hammer,,0,,,600,30,700,enemy.widowed_hammer,semiboss
glass_shark,glass_shark,,medium,2.8,1,1,glass_shark,,0,,,600,30,700,enemy.glass_shark,semiboss
iris_twins,iris_twins,,medium,1.45,1,1,iris_twins,,0,,,600,30,700,enemy.iris_twins,semiboss
raider_ripper,raider_ripper,,medium,2.5,1,1,raider_ripper,,0,,,600,30,700,enemy.raider_ripper,semiboss
herald,herald,,medium,1.8,1,1,herald,,0,,,600,30,700,enemy.herald,semiboss
faceless_warden,faceless_warden,,medium,5.3,1,1,faceless_warden,,0,,,600,30,700,enemy.faceless_warden,semiboss
the_toll,the_toll,,medium,1.9,1,1,the_toll,,0,,,600,30,700,enemy.the_toll,semiboss
will_o_wisp,will_o_wisp,,medium,1.6,1,1,will_o_wisp,,0,,,600,30,700,enemy.will_o_wisp,semiboss
ball_lightning,ball_lightning,,medium,3.3,1,1,ball_lightning,,0,,,600,30,700,enemy.ball_lightning,semiboss
nox_1,nox,14,medium,1,1,1,nox,,0,,,600,30,800,enemy.nox,semiboss
nox_2,nox,36,medium,2.5,1,1,nox,,0,,,600,30,800,enemy.nox,semiboss
nox_3,nox,56,medium,1.3,1,1,nox,,0,,,600,30,800,enemy.nox,semiboss
nox_4,nox_titan,76,medium,1,1,1,nox_titan,,0,,,600,30,800,enemy.nox_titan,semiboss
`,M={pilotResponse:{launch:.56,corner:.36,braking:1.18},respawnDelay:2.4,spawnOffscreen:1350,deathReport:{minHits:6,resistedShare:.5,levelCutShare:.5},playerLevel:1,levelDamageGrowth:1.3,levelDamageClamp:[.02,40],shipBumpDamage:4,bumpSpeedThreshold:260,bumpDamagePerSpeed:.03,rockRestitution:.55,rockBump:{speed:160,damagePerSpeed:.3,smallRatio:1},shipRestitution:.7,groupAlertRadius:700,kamikazeBlastRadius:130,kamikazeTriggerRange:150,heat:{coolDelay:.35,overheatCoolingMul:.75},twinOffset:7,twinDamageMul:.4,missileSeek:{radius:800,cone:1.3,seekSeconds:.8},lock:{range:900,breakRange:1250,aimCone:.32,pointTolerance:.35},spawns:{patrolSize:2,loadSafeDistance:900,respawnClearRadius:2600,bands:[{minRing:2,maxRing:2,level:[1,2],pool:[`patrol`,`patrol`,`interceptor`]},{minRing:3,maxRing:3,level:[2,4],pool:[`patrol`,`interceptor`,`interceptor`,`guardian`,`swarmer`,`swarmer`]},{minRing:4,maxRing:51,level:[4,6],pool:[`patrol`,`interceptor`,`guardian`,`swarmer`],levelPerRing:2},{minRing:52,maxRing:999,level:[100,100],pool:[`patrol`,`interceptor`,`guardian`,`swarmer`]}]},raid:{armedBy:`met_architect`,afterSeconds:[11,18],afterRocks:2,level:1,hullMul:1.1,damageMul:.7,mercy:.65,distance:1250,spread:.18,hold:{free:500,far:1700,cone:.25,post:700},waveLeft:1,waveSeconds:24,breather:2.4,mend:.35,waves:[{enemies:[`patrol`,`swarmer`,`swarmer`],sides:1},{enemies:[`interceptor`,`swarmer`,`swarmer`,`patrol`,`swarmer`],sides:2},{enemies:[`patrol`,`interceptor`,`patrol`,`interceptor`],sides:2},{enemies:[`patrol`,`swarmer`,`swarmer`,`interceptor`,`swarmer`,`swarmer`,`patrol`,`swarmer`],sides:3,wing:!0}],wing:{enemies:[`moon_ally`,`moon_ally`,`ally_toaster`],power:.5,standOff:260,reach:1500,draws:3,homeSeconds:14},captain:{boss:`gatecrasher`,delay:2.2,distance:1250,retry:6,leaveMul:4},signalDelay:15,storyGap:9,maxDeaths:3,awaySeconds:45},supportDrones:{enemy:`support_drone`,orbitRadius:120,damageCutEach:.1,maxDamageCut:.4,rows:[{rank:`magic`,enemy:`patrol`,minLevel:5,count:1},{rank:`magic`,enemy:`patrol`,minLevel:9,count:2},{rank:`magic`,enemy:`interceptor`,minLevel:5,count:1},{rank:`magic`,enemy:`interceptor`,minLevel:9,count:2},{rank:`magic`,enemy:`guardian`,minLevel:4,count:1},{rank:`magic`,enemy:`guardian`,minLevel:8,count:2},{rank:`normal`,enemy:`drover`,minLevel:32,count:2},{rank:`normal`,enemy:`sexton`,minLevel:90,count:2},{rank:`boss`,enemy:`warden`,minLevel:6,count:2}]},enemyAffixEffects:{volatile:{warnSeconds:1.2,radius:180,damage:45},regen:{perSecond:.03,calmSeconds:2},multishot:{extraShots:2,spreadDegrees:14,extraDamageMul:.25,maxHostileShots:60},hive:{drones:1},bonded:{range:450,share:.4},mirrored:{frontArc:.8,absorb:.3,reflect:.25},herald:{radius:420,damage:.25,guard:.2}},boss:{linkRange:700,linkDamageMul:.15,sealedNoticeRadius:2600,sealedNoticeSeconds:45,escortRadius:160,startRadiusMul:1.6,resetRadiusMul:2,turretFacing:.25,levelFloorBelowPilot:2,withdraw:{regenPerSecond:.0125,rejoinMul:.8,throttle:.45},linker:{standOff:150,slowRadius:120,keepRange:500}},traffic:{interval:[18,35],maxActive:2,spawnDistance:1500,despawnDistance:4200,warningDamageMul:.1,provokeHits:4,calmSeconds:8,warnedSeconds:12,fleeDistance:2400,fleeThrottle:1,passRange:600,ambush:{chance:.25,minRing:2,attackers:[`interceptor`,`interceptor`],distance:520,dps:7,range:520,breakRange:900,saveCredits:30,escortRadius:1200},rescue:{podChance:.7,podSeconds:120,claimRadius:120,maxPassengers:3,creditsPerLevel:25,hintChance:.35}},enemySpeedPerLevel:.04,enemySpeedMax:1.6,rivalDuels:{defaultArena:700,lineGap:7,leaveMul:3,stung:{seconds:10,aimError:.22,recoveryMul:.8},beacon:{radius:420,spots:{nox_1:{distance:2600,angle:90},nox_2:{distance:2600,angle:160},nox_3:{distance:2600,angle:250},nox_4:{distance:2800,angle:100}}},duels:{nox_1:{rule:`primaries`,sealedGap:2},nox_2:{rule:`race`,gates:4,ringRadius:480,gateRadius:110,window:10,exposed:4,exposedMul:1.5,throttle:.7,strikeEvery:1.8,strikeDamage:.06},nox_3:{rule:`current`,speed:140,period:16,warn:2.5},nox_4:{rule:`titan`}}}},N={menuCursor:{maxSpeed:1100,curve:2.2,magnetRadius:70,magnetPull:14,stickySlow:.45,hoverPad:10,assistRange:260,assistBend:.7},skillTree:{spacing:100,nodeRadius:32,minZoom:.18,maxZoom:2.4,startZoom:.7,minMagnet:17,zoomEase:9,zoomStep:1.3,zoomHoldRate:1.2,panSpeed:700,edgeMargin:60,focusEase:10,titleFade:[1.4,2.2],plateAlpha:.08,borderAlpha:.4,plateGap:1.6,popTime:.45,denyTime:.35,tierScale:[.6,1,1.25],introTime:.4,surgeTime:.26,flowSpeed:.5,hexSize:44,titleRadius:13.85,holdTime:.6,holdPitch:[.8,1.7],buyRumble:[.15,.5,90],denyRumble:[.4,.1,70]},starMap:{minCell:16,maxCell:150,startCell:42,zoomEase:9,zoomStep:1.4,zoomHoldRate:1.3,fieldRes:16,fieldMaxSize:2048,fieldBlur:.5,fieldThreshold:.4,fieldWobble:.16,fogDrift:5,hatchAlpha:.15,nebulaAlpha:.5,parallax:.12,tintStrength:.6,gridAlpha:.16,contourAlpha:.95,introTime:.35,panelWidth:296,clusterPx:64,minorFade:[52,72],labelAllFrom:96,labelSize:[13,15],regionFade:[46,96],radarPeriod:2.6,zones:{palette:[`2fd4c0`,`4a7dff`,`8f5bff`,`d453d8`,`ff5a8a`,`e8a03a`,`9ad84a`,`3fc0ff`],tierColors:[`8d98a8`,`5dff9a`,`ffe14d`,`ff9a3c`,`ff4a5e`],blur:.3,blend:16,tint:.85,wobble:.4,fillGain:2.3,borderWidth:2.6,borderAlpha:.85,highlightAlpha:.16,phaseColors:{occupied:`ff4a5e`,assault:`ffcc4a`,liberated:`5dff9a`},nameSize:17,nameSpacing:3,labelFill:1.1,levelSize:14,zoomFade:{from:56,to:120,min:.35}},cursor:{magnetRadius:16,stickySlow:.6,hoverPad:0,hitPad:4},pan:{speed:900,startFactor:.6,maxFactor:1.3,rampTime:.7}},shipTab:{introTime:.35,panelWidth:380,panelFraction:.3,hullRadius:100,glowAlpha:.45,outlineAlpha:.85,leaderAlpha:.38,cellAlpha:.36,ringSpin:.05},holdPage:{cellW:84,cellH:76,headH:58,gap:12,safeTint:.08,minOpenRows:2,useWeapons:5,minCardH:250},camera:{followSmoothTime:.11,look:{distance:140,deadzone:.08,curve:1.7,spring:{smoothTime:.3,flipSmoothTime:.5,maxSpeed:320,maxAccel:1300,maxOffset:140}},velocityLook:{factor:.18,spring:{smoothTime:.29,flipSmoothTime:.39,maxSpeed:285,maxAccel:950,maxOffset:150}},lock:{framing:.35,spring:{smoothTime:.38,flipSmoothTime:.55,maxSpeed:650,maxAccel:1800,maxOffset:420}},shake:{max:24,maxAngle:.03,frequency:26,smoothing:.018,maxSpeed:900,decay:1.6,fatigue:3,recentDecay:.7,sustainMax:.5,ambientScale:.08},zoom:1.025,cruise:{zoom:1.5,outSeconds:.45,inSeconds:1.6},viewRef:{width:1920,height:1080},bossFraming:{ease:1.4,medium:1,large:.85,huge:.6,colossal:.5,offset:{medium:0,large:.3,huge:.45,colossal:.5},maxOffset:480},moves:{room:[.28,.19],cardGap:.02,sight:2600,unseen:60,yield:.35,kick:{rate:15,max:34,shots:{railgun:11,missile:6,torpedo:9,mortar:9,cannon:3.5},hull:12,shield:6,dash:30,blast:{units:18,reach:620}},crowd:{fade:.35,margin:.86,widest:.76,opens:.4,closes:1.5,linger:.9,slide:.3,slideMax:120},rush:{from:.55,zoom:.84,ease:.7},lastKill:{from:3,window:9},cues:{opening:{lean:.5,reach:420,zoom:.5,in:1.5,hold:2.2,out:2.6,rank:6},alarm:{lean:.55,reach:420,zoom:.43,in:.5,hold:1.4,out:1.1,rank:7},wave:{lean:.4,reach:230,zoom:.84,in:.4,hold:.55,out:.9,rank:4,every:4},ambush:{lean:.4,reach:230,zoom:.84,in:.3,hold:.5,out:.8,rank:4,every:4,slow:[.4,.45]},wing:{lean:.55,reach:300,zoom:.86,in:.45,hold:.9,out:.9,rank:5},encounter:{lean:.5,reach:300,zoom:.88,in:.35,hold:.7,out:.8,rank:7,every:10,slow:[.35,.6]},omen:{lean:.5,reach:300,zoom:.66,in:1.2,hold:1.2,out:1.5,rank:6,every:20},sighted:{lean:.6,reach:340,zoom:.62,in:1.2,hold:1.6,out:1.6,rank:6,every:20},phase:{lean:.55,reach:260,zoom:1.2,in:.22,hold:.5,out:.7,rank:7,every:3,slow:[.3,.7]},part:{lean:.3,reach:140,zoom:1.07,in:.12,hold:.15,out:.5,rank:3,every:2},exposed:{lean:.35,reach:160,zoom:1.08,in:.2,hold:.3,out:.6,rank:3,every:6},elite:{lean:.35,reach:180,zoom:1.12,in:.12,hold:.25,out:.6,rank:4,every:3},lastKill:{lean:.5,reach:260,zoom:1.24,in:.14,hold:.42,out:.8,rank:5,every:6,slow:[.25,.65]},bossDown:{lean:.6,reach:380,zoom:1.22,in:.25,hold:1.1,out:1.2,rank:8},challenge:{lean:.6,reach:200,zoom:.74,in:.5,hold:.7,out:.9,rank:5},prize:{lean:.7,reach:300,zoom:1.2,in:.35,hold:.8,out:.9,rank:6},loot:{lean:.6,reach:260,zoom:1.2,in:.25,hold:.6,out:.8,rank:5,every:3,slow:[.4,.5]},find:{lean:.6,reach:180,zoom:1.15,in:.3,hold:.45,out:.8,rank:3,every:3},levelUp:{zoom:1.16,in:.25,hold:.4,out:.9,rank:4},streak:{zoom:.92,in:.1,hold:.12,out:.55,rank:2,every:1},closeCall:{zoom:1.1,in:.08,hold:.1,out:.4,rank:2,every:.5},arrive:{zoom:1.35,in:0,hold:.1,out:1.3,rank:8},respawn:{zoom:.55,in:0,hold:.25,out:1.8,rank:9},dock:{lean:.7,reach:200,zoom:1.3,in:.7,hold:0,out:1.5,stay:!0,rank:8},death:{zoom:1.5,tilt:.09,in:2.4,hold:0,out:.5,stay:!0,rank:9}}}},enemyInfo:{baseScale:1.25,nameSize:18,barMinWidth:48,barPerRadius:2.8,barMaxWidth:110,barLayers:{normal:1,magic:2,elite:3,semiboss:4,boss:5},barHeight:6,shieldHeight:3,barGap:9,labelGap:6,bracketRadius:1.6,bracketPad:10,bracketMaxReach:40,tagSwapMargin:.15,tagFadeSeconds:.15,scanPlatedIcon:`⬟`,scanSize:15},weaponHud:{swapTime:.24,rearOffset:[14,-46],rearScale:.62,rearAlpha:.45,popScale:1.12,swapArc:12,slotSize:[48,40],slotOffset:[27,9],primaryIcon:16,altIcon:14,twinStep:52,emptySlot:{corner:8,dash:10,alpha:.5,inset:5}},missionTracker:{width:312,top:24,right:24,gap:8,cardHeight:46,hintRow:20,titleSize:15,smallSize:13,countSize:17,iconRadius:13,headerHeight:24,glyphGap:14,enterSeconds:.35,exitSeconds:.25,slide:32,reorderRate:14,barRate:9,tickSeconds:.55,tickScale:1.3,pulseRate:1.1,pulseAlpha:[.25,.9],toastSeconds:2.2,refreshSeconds:.25,amberSeconds:120,urgentSeconds:30,maxSegments:12,chipHeight:20,ringWidth:2.6,redPulseRate:2.4,drainHeight:3,faintAlpha:.4,keepOutPad:44,badgeRadius:14,kilometreFrom:1e3,cardAlpha:.92,burstSeconds:.7,burstScale:1.05,bannerClearance:24,plateAlpha:.86,platePad:8},lockLine:{alpha:.26,width:1.5,dash:12,gap:14,speed:36,shortFade:[110,300],farFade:[900,1700],farAlpha:.45,startPad:10},pickupRing:{segments:64,width:1.5,restAlpha:.1,nearAlpha:.2,pulseAlpha:.5,nearFactor:1.6,fadeSpeed:3,pulseDecay:3.5,growTime:.5,growOvershoot:.06,showOnChange:2.5,dashes:28,dashFill:.55,spin:.12},bloom:{threshold:.25,bloomScale:.9,brightness:1,blur:5,quality:4},shot:{trauma:.045,hitstop:0,particles:5,rumble:[0,.18,40]},hit:{trauma:.06,hitstop:.012,particles:6,rumble:[.05,.2,50]},asteroidDestroyed:{trauma:.38,hitstop:.05,particles:46,rumble:[.55,.35,160]},shipBump:{trauma:.3,hitstop:.03,particles:14,rumble:[.6,.2,120]},playerHit:{trauma:.45,hitstop:.06,particles:18,rumble:[.85,.5,220]},playerShieldHit:{trauma:.18,hitstop:.02,particles:10,rumble:[.15,.45,90]},shieldBroken:{trauma:.35,hitstop:.04,particles:30,rumble:[.7,.7,140]},enemyDestroyed:{trauma:.32,hitstop:.045,particles:50,rumble:[.45,.4,150]},playerDestroyed:{trauma:.9,hitstop:.12,particles:120,rumble:[1,1,600]},explosion:{trauma:.6,hitstop:.05,particles:70,rumble:[.9,.6,260]},lock:{trauma:0,hitstop:0,particles:0,rumble:[0,.25,35]},abilities:{wave:{trauma:.45,hitstop:.04,particles:70,rumble:[.9,.5,200],ringLife:.5,innerRing:.55,pulse:.5,pulseLife:.6},dash:{trauma:.1,hitstop:0,particles:22,rumble:[.15,.3,120],ghostInterval:.025,ghostLife:.28,ghostAlpha:.7,zoomKick:-.045,zoomSeconds:.5},tractor:{trauma:.08,hitstop:0,particles:24,rumble:[.1,.35,160],color:`#6affc8`},overcharge:{trauma:.2,hitstop:0,particles:40,rumble:[.5,.6,180],color:`#ff9a3c`,endTrauma:.22,endRumble:[.7,.2,220],endParticles:28},mark:{trauma:.06,hitstop:0,particles:18,rumble:[.05,.25,90],color:`#ff4fd8`,bossColor:`#ffd84a`},probe:{trauma:.04,hitstop:0,particles:22,rumble:[0,.3,120],color:`#7ad7ff`,weakColor:`#ffd84a`,flightLife:.35,maxMarkers:48},surge:{trauma:.1,hitstop:0,particles:30,rumble:[.2,.45,160],color:`#8affe0`,droneRing:34},broadside:{trauma:.32,hitstop:.03,particles:36,rumble:[.8,.4,200],color:`#ffb45a`,zoomKick:-.03,zoomSeconds:.35},ready:{ringRadius:46,ringLife:.3,rumble:[0,.2,50]}},overheat:{trauma:.12,hitstop:0,particles:16,rumble:[.3,.15,220]},escortRecall:{particles:16,speed:220},trails:{viewRadius:1400,ships:{playerRate:70,enemyRate:18,boostRate:3,minSpeed:.08,offset:.8,speed:[40,120],life:[.18,.4],scale:[.2,.3],scalePerSpeed:[.35,.6],spread:.25,drag:3},missile:{rate:110,speed:[30,110],life:[.2,.45],scale:[.4,.8],spread:.3,drag:3,stretch:!1},railgun:{rate:240,speed:[0,30],life:[.15,.35],scale:[.6,1.1],spread:3.2,drag:4,stretch:!0}},droneSmoke:{rate:16,hullBelow:.3,color:`#8a93a6`,life:[.7,1.3],scale:[.7,1.4],speed:[8,38]},rays:{beam:{color:`#7affff`,width:5,life:.09},laser:{color:`#ff5ad1`,width:4,life:.2},chill:{color:`#b58cff`,width:6,life:.12},arkbeam:{color:`#ff4d6d`,width:22,life:.14},flare:{color:`#ffb347`,width:30,life:.14},flame:{color:`#ff5a2a`,width:34,life:.14},prismray:{color:`#aef3ff`,width:16,life:.13},moonbeam:{color:`#ffd98a`,width:34,life:.14},sparkbeam:{color:`#c79bff`,width:12,life:.12},sparkarc:{color:`#e2ccff`,width:5,life:.16},cryolance:{color:`#9fe8ff`,width:7,life:.1}},railgunShot:{trauma:.32,hitstop:.025,particles:22,rumble:[.7,.5,140]},lootDropMagic:{trauma:0,hitstop:0,particles:14,rumble:[0,.12,70]},lootDropUnique:{trauma:.08,hitstop:0,particles:44,rumble:[.2,.5,220]},momentum:{milestone:{trauma:.3,hitstop:.05,particles:70,rumble:[.5,.7,220]},scales:[.5,.75,1],climb:1,climbMax:12,music:{step:.05,max:.4},counter:{from:2,size:20,ring:17,width:3,offset:[38,30],pop:.18,fade:.35},closeCall:{trauma:.12,hitstop:0,particles:26,rumble:[.1,.6,140],slow:[.35,.22]}},raid:{titleAfter:1.7,alarm:{trauma:.45,hitstop:0,particles:0,rumble:[.8,.5,700]},wave:{trauma:.22,hitstop:0,particles:46,rumble:[.5,.4,240]},wing:{trauma:.2,hitstop:0,particles:60,rumble:[.4,.6,320]},captain:{trauma:.5,hitstop:0,particles:90,rumble:[.9,.6,500]},won:{trauma:.4,hitstop:0,particles:130,rumble:[.6,.9,600]},signal:{trauma:.12,hitstop:0,particles:0,rumble:[.2,.7,900]}},signals:{home:{trauma:.18,hitstop:0,particles:70,rumble:[.3,.7,260]},start:{trauma:.35,hitstop:0,particles:60,rumble:[.7,.5,280]},won:{trauma:.4,hitstop:.05,particles:120,rumble:[.6,.9,420]}},treasureFound:{trauma:.05,hitstop:0,particles:36,rumble:[.15,.4,180]},lootFx:{droneGrabParticles:4,droneDeliverParticles:10,droneDeliverSpeed:[80,160],leech:{numberRise:34},droneMend:{beamParticles:6,beamLife:[.25,.35],beamScale:[.3,.45],numberRise:26,cutParticles:8,cutSpeed:[50,120]},droneSupport:{beamParticles:5,beamLife:[.3,.4],beamScale:[.3,.45],onParticles:14,onSpeed:[60,140],offParticles:6},droneChain:{beamParticles:8,beamLife:[.12,.2],beamScale:[.3,.5],sparkParticles:6,sparkSpeed:[70,170]},droneBarrier:{interceptParticles:6,interceptSpeed:[60,140],brokenParticles:18,brokenSpeed:[90,220],restoredParticles:10,restoredSpeed:[40,110],rumble:[0,.12,40],flash:1},droneDrill:{beamParticles:7,beamLife:[.2,.28],beamScale:[.3,.45],sparkParticles:4,sparkSpeed:[60,150]},refuse:{shakeSeconds:.45,shakeAmp:3.5,dim:.4,noteGap:1.2,particles:5}},dockApproach:{seconds:.7,stopDistance:110,ease:2.2},missionPoints:{trauma:.12,hitstop:0,particles:60,rumble:[.25,.4,200],bannerSeconds:3.2},jump:{out:{trauma:.06,hitstop:0,particles:30,rumble:[.15,.3,140]},arrive:{trauma:.18,hitstop:0,particles:46,rumble:[.3,.45,220]},color:`#8cf6ff`,burstSpeed:[160,520],zoomKick:.06,zoomSeconds:.5,bannerSeconds:2.2,galaxy:{arrive:{trauma:.28,hitstop:0,particles:90,rumble:[.4,.6,360]},washSeconds:1.1,washAlpha:.55}},galaxyRim:{color:`#8cf6ff`,range:1100,alpha:.85,ripple:520,rippleSeconds:.7,touchGap:.9,touch:{trauma:.04,hitstop:0,particles:12,rumble:[.15,.2,110]}},refugeReached:{trauma:0,hitstop:0,particles:40,rumble:[.1,.25,140]},chargeFull:{trauma:.02,hitstop:0,particles:10,rumble:[.15,.45,60]},weaponFx:{arcCaster:{color:`#6dfff0`,width:4.5,life:.2,segment:22,wobble:14,sparks:7,shot:.45},flamer:{color:`#ff7a2e`,core:`#ffe08a`,particles:11,life:.32,drag:1.5,visibleAt:.75,scale:[.7,1.5],embers:3,shot:.3},mortar:{shellColor:`#ffb347`,markerColor:`#8cf6ff`,hostileColor:`#ff5a5a`,arcHeight:80,arcScale:1.7,shadowAlpha:.4,aimAlpha:.65,flightAlpha:.9,shot:{trauma:.16,hitstop:0,particles:16,rumble:[.45,.2,110]},land:{trauma:.3,hitstop:.03,particles:30,rumble:[.55,.45,160]}}},missileShot:{trauma:.1,hitstop:0,particles:12,rumble:[.3,.15,90]},gridWarp:{cols:52,rows:30,maxBlasts:8,waveSpeed:1e3,amplitude:34,decay:2.6,omega:15,reach:2.4,reachBase:160,strengthRef:.5,reducedScale:.35,maxStretch:.4},threatCues:{enemyFled:{trauma:0,hitstop:0,particles:10,rumble:[0,0,0]},lockWarning:{trauma:0,hitstop:0,particles:0,rumble:[.15,.45,140]},mineLaid:{trauma:0,hitstop:0,particles:8,rumble:[0,0,0]},volatileArmed:{trauma:0,hitstop:0,particles:14,rumble:[.1,.4,130]},refusedAbove:.7},bossCues:{telegraphLook:{line:`ram`,cone:`charged`,ring:`charged`,circle:`pulse`,portal:`pulse`,bubble:`pulse`,sweep:`ram`,spiral:`charged`,echo:`pulse`,lanes:`ram`,well:`pulse`,formation:`ram`,curve:`charged`},pattern:{trauma:.12,hitstop:0,particles:18,rumble:[.2,.3,120]},stagger:{trauma:.5,hitstop:.06,particles:40,rumble:[.6,.5,400]},partBroken:{trauma:.38,hitstop:.05,particles:46,rumble:[.55,.45,260]},wake:{trauma:.3,hitstop:0,particles:36,rumble:[.4,.3,250]},partRegrown:{trauma:.1,hitstop:0,particles:22,rumble:[.1,.25,160]},egg:{trauma:.7,hitstop:.08,particles:90,rumble:[.8,.6,500]},reborn:{trauma:.75,hitstop:.05,particles:120,rumble:[.9,.7,600]},shieldBought:{trauma:.15,hitstop:0,particles:40,rumble:[.2,.35,180]},boughtPitch:1.5,exposed:{trauma:.2,hitstop:0,particles:36,rumble:[.25,.4,200]},unitBroken:{trauma:.08,hitstop:.02,particles:14,rumble:[.15,.3,90]},exposedPitch:1.8,broadside:{trauma:.3,hitstop:0,particles:22,rumble:[.5,.4,220]},wall:{trauma:.22,hitstop:0,particles:18,rumble:[.4,.3,200]},lash:{trauma:.28,hitstop:0,particles:24,rumble:[.45,.4,260]},shuffle:{trauma:.2,hitstop:0,particles:30,rumble:[.3,.3,700]},bank:{trauma:.26,hitstop:0,particles:20,rumble:[.4,.35,240]},glass:{trauma:0,hitstop:0,particles:5,rumble:[.1,.05,40]},mend:{trauma:.22,hitstop:0,particles:26,rumble:[.35,.3,220]},field:{trauma:.24,hitstop:0,particles:30,rumble:[.45,.3,600]},lens:{trauma:.14,hitstop:0,particles:36,rumble:[.3,.2,500]},bend:{trauma:.2,hitstop:0,particles:14,rumble:[.35,.3,260]},layer:{trauma:.5,hitstop:.05,particles:90,rumble:[.7,.5,700]},mark:{trauma:0,hitstop:0,particles:12,rumble:[0,0,0]},notice:{trauma:0,hitstop:0,particles:10,rumble:[.15,.1,90]},noticeLast:{trauma:.1,hitstop:0,particles:24,rumble:[.4,.3,220]},noticePitches:[.8,1,1.35],handoff:{trauma:.45,hitstop:.06,particles:70,rumble:[.6,.45,500]},handoffPitch:.6,echoSeconds:4,layerPitch:.35,mendPitch:.6,fieldPitch:.45,lensPitch:.4,compose:{trauma:.3,hitstop:0,particles:80,rumble:[.5,.4,900]},composeSeconds:4,phraseSeconds:2.2,darkness:{sight:430,depth:.82,reducedDepth:.5,tint:`#020a10`,body:{radius:420,strength:.5},tip:{radius:150,strength:.55},pulse:{speed:950,reach:2400,band:900,edge:140,strength:1,reducedStrength:.6},beat:{every:6,strength:.55},asteroidFloor:.32,gridWidth:128},cycle:{sleepPitch:.5,messageSeconds:1.8,lines:3},eggSeconds:3.2,bornSeconds:3.4,eggPitch:.55,bornPitch:.8},asteroidImmune:{trauma:.05,hitstop:.02,particles:8,rumble:[.2,.05,60]},giantDestroyed:{trauma:.8,hitstop:.12,particles:60,rumble:[.9,.7,450]},uniqueReveal:{rumble:[1,.8,900],flash:{seconds:.6,alpha:.75}},objectiveMarkers:{margin:56,fadeSeconds:.45,committedAlpha:.9,guidanceAlpha:.38,labelAlpha:.95,onScreenAlpha:.6,hideWithin:120,sizeNear:1,sizeFar:.65,farDistance:4e3,pulseScale:.25,glideRate:10,glideSnap:3e3},zoneTag:{fontSize:14,alpha:.82,top:22,left:28},eventBar:{width:360,minWidth:230,height:58,slimHeight:26,top:12,gap:4,pad:12,icon:9,titleSize:18,detailSize:14,fadeSeconds:.35},minimap:{range:2048,radius:82,left:30,top:54,backAlpha:.72,calmAlpha:.8,refresh:.25,slack:260,exploredAlpha:.5,threatAlpha:.13,hatchStep:8,rockMin:.8,rockAlpha:.42,placeSize:6,goalSize:7,pilotSize:6.5,quietAlpha:.6,maxGoals:4,blipSize:{foe:2.9,magic:3.5,elite:4.2,boss:6.5,civil:3.2,ally:3.2},maxBlips:160,contactSeconds:.25,yieldSeconds:.2,bossAlpha:.3},impact:{maxHitstop:.14,hitstopCooldown:.09,slowCooldown:1.4,tiers:{hit:{priority:0,hitstop:.012},crit:{priority:1,hitstop:.03},asteroid:{priority:1,hitstop:.04},kill:{priority:2,hitstop:.045},playerHit:{priority:3,hitstop:.06},elite:{priority:4,hitstop:.075,slow:[.5,.3]},giant:{priority:5,hitstop:.1,slow:[.4,.5]},boss:{priority:6,hitstop:.14,slow:[.3,1]}}},explosions:{ship:{ring:1.6,ringLife:.35,flash:.35,sparks:1,debris:.5,shards:.12,smoke:.8,pulse:.35,pulseRadius:3,pulseLife:.5,speed:1,spread:1,size:1,color:``,shape:`radial`,spokes:6},elite:{ring:2,ringLife:.45,flash:.45,sparks:1.2,debris:.7,shards:.18,smoke:1.1,pulse:.45,pulseRadius:3.5,pulseLife:.65,speed:1,spread:1,size:1,color:``,shape:`radial`,spokes:6},boss:{ring:3.2,ringLife:.8,flash:.7,sparks:1.6,debris:1.2,shards:.3,smoke:1.8,pulse:.6,pulseRadius:5,pulseLife:1.1,speed:1,spread:1,size:1,color:``,shape:`radial`,spokes:6},asteroid:{ring:1.3,ringLife:.3,flash:.25,sparks:.7,debris:.8,shards:.25,smoke:.5,pulse:.25,pulseRadius:2.5,pulseLife:.4,speed:1,spread:1,size:1,color:``,shape:`radial`,spokes:6},giant:{ring:2.6,ringLife:.7,flash:.6,sparks:1.4,debris:1.4,shards:.4,smoke:1.6,pulse:.55,pulseRadius:4.5,pulseLife:1,speed:1,spread:1,size:1,color:``,shape:`radial`,spokes:6},blast:{ring:1,ringLife:.4,flash:.3,sparks:1.1,debris:.4,shards:.1,smoke:.9,pulse:.4,pulseRadius:2,pulseLife:.5,speed:1,spread:1,size:1,color:``,shape:`radial`,spokes:6}},damageNumbers:{size:17,critSize:28,takenSize:24,pickupSeconds:1.5,sizeBonus:[.12,7],mergeWindow:.09,maxStack:4,fan:15,critColor:`#ffd23f`,takenColor:`#ff4060`,shieldColor:`#4aa8ff`,armorColor:`#5b7a99`,defaultColor:`#ffffff`,types:{pulse:`#fff2a8`,railgun:`#8ff7ff`,missile:`#ffa24d`,cannon:`#ffb870`,heavy:`#ff8a3d`,bolt:`#ff7ab0`,lance:`#ff6075`,orb:`#c9a0ff`,beam:`#7affff`,laser:`#ff5ad1`,blast:`#ff8a3d`,ram:`#ff5a8a`,bump:`#b89bff`,fire:`#ff7a3a`,ice:`#a8dcff`,electric:`#d6b4ff`,plasma:`#ff6ad8`,void:`#c0a8ff`,meteor:`#ffb060`,flamer:`#ff7a3a`,cryolance:`#a8dcff`}},deathSlowMo:{timeScale:.25,duration:1.1},critical:{enter:.2,exit:.25,beat:{baseRate:1.1,extraRate:.8,firstPeak:.05,secondPeak:.28,secondHeight:.6,width:.003,steady:.14}},calmHud:{delay:6,alpha:.28,fadeOut:1.6,fadeIn:.12,urgentHull:.35,wakeEvents:[`shipDamaged`,`shipDestroyed`,`pickupCollected`,`xpGained`,`levelUp`,`cargoFull`,`sectorEntered`,`docked`,`enemyAlerted`,`telegraph`,`playerRespawned`,`wreckRecovered`,`shieldBroken`]},lair:{messageSeconds:3.5,encounterTrauma:.25,clearedTrauma:.5,clearedBurst:120},leviathan:{messageSeconds:4,sightedTrauma:.3,felledTrauma:.9,felledBurst:260,horizon:{headWidth:70,bodyWidth:42,grow:1.6,spread:2.6,maxArc:1.3,inset:.9,depth:.35,alpha:.75,sway:.12,softness:900}},lurkers:{messageSeconds:4,omenTrauma:.15,encounterTrauma:.3,felledTrauma:.8,felledBurst:220},civilResolution:{seconds:5,failSeconds:5.5,titleSize:26,lineSize:16,fadeIn:.25,popScale:.5,nearDistance:1800},tutorial:{cardWidth:420,veilAlpha:.55,pulse:2.4,anim:{veilIn:.16,frameIn:.18,cardIn:.22,cardDelay:.05,out:.16,step:.22,reducedTime:.5},frameGrow:14,cardSlide:18,cardScale:.94,tabs:{station:[{region:[.035,.24,.64,.68],hints:[[`X`,`station.q.repair`]]},{region:[.5,.92,.49,.08],hints:[[`Y`,`station.myShip`]]}],ship:[{region:[.04,.165,.66,.34],hints:[],card:3},{region:[.04,.525,.66,.215],hints:[],card:3},{region:[.04,.76,.66,.2],hints:[],card:2}],hold:[{region:[.035,.13,.64,.78],hints:[[`LT`,`hint.ungroup`],[`RT`,`hint.sortHold`]],card:2},{region:[.685,.133,.28,.6],hints:[],card:4},{region:[.685,.75,.28,.16],hints:[],card:2}],armory:[{region:[.035,.133,.64,.785],hints:[]},{region:[.685,.775,.28,.135],hints:[]}],dock:[{region:[.035,.133,.64,.785],hints:[]},{region:[.685,.66,.28,.25],hints:[]}],bay:[{region:[.035,.133,.64,.785],hints:[]},{region:[.685,.66,.28,.25],hints:[]}],hangar:[{region:[.035,.133,.64,.785],hints:[]},{region:[.685,.133,.28,.78],hints:[]}],missions:[{region:[.12,.105,.49,.82],hints:[[`LT`,`hint.filterPrev`],[`RT`,`hint.filterNext`]],card:2},{region:[.728,.115,.266,.8],hints:[[`Y`,`hint.showHud`]],card:1}],codex:[{region:[.09,.115,.55,.59],hints:[[`LT`,`hint.prev`],[`RT`,`hint.next`]]},{region:[.728,.114,.266,.8],hints:[]}],tree:[{region:[0,.115,.71,.79],hints:[]},{region:[.713,.118,.28,.44],hints:[]}],map:[{region:[.2,.15,.4,.76],hints:[],card:3},{region:[.03,.2,.075,.36],hints:[[`LT`,`tut.act.zoomOut`],[`RT`,`tut.act.zoomIn`]]}],options:[{region:[.035,.14,.93,.06],hints:[[`LT`,`hint.prev`],[`RT`,`hint.next`]]},{region:[.035,.23,.63,.69],hints:[[`Y`,`hint.reset`]]},{region:[.73,.14,.235,.06],hints:[]}]}},menuFx:{sweepOpen:.32,sweepTab:.22,sweepAlpha:.5,sweepWidth:90,softTabs:[`station`],softAlpha:.78,blur:6,fade:.18,tooltipDelay:.45,tooltipFade:.12,tooltipWidth:340,dialogWidth:520,dialogDim:.94,parallax:{tabShift:46,drift:14,driftSpeed:.25,ease:.12,margin:140,layers:[{depth:.4,density:38,size:.9,alpha:.35},{depth:1,density:16,size:1.3,alpha:.4},{depth:2,density:5,size:1.9,alpha:.45}]}},lonely:{shootingStar:{color:0xdfecff,width:3,life:.9,length:900,sparks:10},comet:{color:0xa1cbff,width:5,life:3.2,length:1400,sparks:24},distantSun:{life:3.8,rise:.9,hold:.5,fall:2.4,coreRadius:5,coreAlpha:.6,haloRadius:140,haloAlpha:.22,glintLength:60,glintAlpha:.45,glintSpin:.15,ringSeconds:1.6,ringAlpha:.12,parallax:.05,screenRadius:[.32,.42],gentleAlpha:.6,gentleSeconds:1.5}},beltShade:{shadeAlpha:.55,edgeAlpha:.5,edgeWidth:2,edgeDash:18,edgeGap:14,rimArc:100,rimAlpha:.6,meterFade:.3,hatchGap:6},cometShard:{fadeSeconds:6,sublimate:{count:14,speed:[10,60],life:[.6,1.3],scale:[.3,.7],drag:2}},zoneLook:{easeSeconds:1,maxNebula:1.15,saturatePerIntensity:.12,ambientBudget:220,ambientAlpha:.32,weatherDuration:[4,7],firstDelay:12,boltFade:.25,weatherGlow:.45},packVisuals:{liveTile:160,liveGrid:8,margin:.2,bankEase:.1,light:{ambient:.9,key:2.2,keyFrom:[-.5,1,-.7],rim:1.2,environment:.6},halo:{radius:1.25,alpha:.5},maxFileMb:16,propTint:.7},options:{presets:{low:{bloom:!1,particles:.5,deformGrid:!1,zoneEffects:`off`},medium:{bloom:!0,particles:.75,deformGrid:!1,zoneEffects:`reduced`},high:{bloom:!0,particles:1,deformGrid:!0,zoneEffects:`full`}},fpsCaps:[0,30,60,120],deadzone:{min:.05,max:.45,step:.05},sensitivity:{min:.5,max:1.5,step:.1},colourBlind:{redGreen:{hull:`#ff9a1f`,shield:`#3fa9ff`,rankNormal:`#b4bcc8`,rankMagic:`#7aa8ff`,rankBoss:`#ff5ad1`,magic:`#7aa8ff`,unique:`#ffe14a`,friendly:`#4ad8ff`},blueYellow:{hull:`#ff3860`,shield:`#00d8c8`,rankNormal:`#b4bcc8`,rankMagic:`#ff9ad8`,rankBoss:`#ffffff`,magic:`#ff9ad8`,unique:`#ffc21a`,friendly:`#7dffa0`}},subtitleSeconds:2.5}},P={levelCurve:{minutesAt:[[1,6.5],[2,6.33],[3,12.33],[4,12],[10,5.5],[30,5],[100,6.5]],killsPerMinute:[[1,.9],[2,1.2],[4,2.1],[10,2.76],[20,4.8],[40,7.2],[70,9.75],[100,11.7]],xpPerKillPerLevel:16,combatShare:.6},economy:{materialIndexPerLevel:.03,creditIndexPerLevel:.5,upgradeCostMul:.5},discoveryXpPct:.5,miningXpPerRadius:.02,treeVersion:3,treeRingLevel:[1,1,3,6,10,15,22,30,40,55],treeRules:{critPierce:{pierce:1},overheatFire:{rateMul:.5},openerCrit:{},execute:{below:.25},shieldUnderFire:{regenMul:.33},heavyFrame:{mods:[{stat:`maxSpeed`,mul:-.1}]},apexRush:{after:2,speedMul:.2},combatRepair:{hullShare:.01},doubleRock:{chance:.2,mul:2},droneInherit:{share:.25}},levelPoints:{base:1,byLastDigit:{5:2,0:3}},pickupLife:60,pickupScatter:90,jettisonSpread:.4,magnetPull:900,collectRadius:22,placeRange:2600,waypointReached:260,ports:[{id:`home`,nameKey:`port.home`,x:1024,y:1024,dockRadius:170},{id:`mine`,nameKey:`port.mine`,x:5120,y:3072,dockRadius:170,guardian:{boss:`ondra`,escorts:[`linker`,`interceptor`],encounterRadius:900}},{id:`crystal`,nameKey:`port.crystal`,x:-7168,y:5120,dockRadius:170,guardian:{boss:`glacia`,escorts:[`interceptor`,`interceptor`],encounterRadius:900}},{id:`deep`,nameKey:`port.deep`,x:5120,y:-13312,dockRadius:170,guardian:{boss:`archivist`,escorts:[`interceptor`,`interceptor`],encounterRadius:1400}},{id:`ember`,nameKey:`port.ember`,x:7168,y:-21504,dockRadius:170,guardian:{boss:`pira`,escorts:[`stoker`,`stoker`],encounterRadius:1600}},{id:`crossing`,nameKey:`port.crossing`,x:31744,y:-17408,dockRadius:170,guardian:{boss:`kesh`,escorts:[],encounterRadius:1100}},{id:`tempest`,nameKey:`port.tempest`,x:13312,y:-37888,dockRadius:170,guardian:{boss:`volta`,escorts:[`drover`,`drover`],encounterRadius:1500}},{id:`yards`,nameKey:`port.yards`,x:-11264,y:-48128,dockRadius:170,guardian:{boss:`ferro`,escorts:[],encounterRadius:1600}},{id:`reef`,nameKey:`port.reef`,x:-35840,y:-56320,dockRadius:170,guardian:{boss:`talasa`,escorts:[],encounterRadius:1500}},{id:`prism`,nameKey:`port.prism`,x:-66560,y:-39936,dockRadius:170,guardian:{boss:`chimera`,escorts:[],encounterRadius:1e3}},{id:`graveyard`,nameKey:`port.graveyard`,x:-76800,y:-19456,dockRadius:170,guardian:{boss:`nemesia`,escorts:[],encounterRadius:1600}},{id:`maw`,nameKey:`port.maw`,x:-87040,y:-56320,dockRadius:170,guardian:{boss:`gravida`,escorts:[],encounterRadius:1500}},{id:`sanctum`,nameKey:`port.sanctum`,x:-97280,y:-23552,dockRadius:170,guardian:{boss:`architect`,escorts:[],encounterRadius:1e3,afterFlag:`moon_down`}}],portServices:[{id:`maintenance`},{id:`lab`},{id:`storage`},{id:`salvage`,when:`wrecks`},{id:`trade`},{id:`workshop`},{id:`shipyard`},{id:`infusion`,when:`infusion`},{id:`bay`,when:`drones`},{id:`board`},{id:`jump`,when:`jump`},{id:`respec`,when:`respec`}],jump:{minLevel:5,base:6,perThousand:1.5,gateDistance:12e3,frontierFree:!0,arriveDistance:150,anywhere:{priceMul:1.6,cooldownSeconds:240,calmRange:2200}},respec:{port:`crossing`,minLevel:25,perPoint:2.5,branchMul:.8,treeMul:.6},salvage:{base:12,perThousand:3,valueShare:.15,safeRegions:[`home`]},reputation:{min:-100,max:100,killCivilian:-35,provokeCivilian:-6,killHostile:1,mission:6,liberatePort:40,priceSpread:.15,hostileBelow:-60,closedSellMul:.5,tiers:[-60,-20,20,60]},missions:{historyLimit:40,restSeconds:300,growth:.35,maxScale:3,xpLevelSpan:3,maxActive:4,dismissMaxTier:1,board:{size:{large:5,mini:2},refreshSeconds:900,levelFalloff:.6},pick:{options:2,magicChance:.75,droneChance:.35},rewards:{main:{pick:!0,minRarity:`rare`},side:{pick:!0,minRarity:`magic`},tertiary:{pick:!1}},errand:{minDistance:3600,maxDistance:6400,triggerRadius:1500,spawnRadius:260,resetRadius:3200},transport:{missions:[`lost_transport`],area:1600,offset:.55,trail:{count:7,resource:`iron`,amount:1,grow:1,jitter:120},variants:[`breakdown`,`attack`,`pod`],foundRadius:700,names:{pilots:8,ships:8},cargo:{resource:`crystal`,amount:6,pieces:3,scatter:160,phase:.4}},runs:{startRadius:700,leaveRadius:4200,retrySeconds:8,waveRing:1300,followRadius:1500,checkpointRadius:260,catchRadius:220,arriveRadius:260,hullSeconds:45,pool:[`patrol`,`interceptor`],list:{side_ore:{start:{distance:1500,angle:30},heading:40,length:7200,checkpoints:6,zigzag:900,seconds:80,waves:[3],lines:{start:`ore_first`,wave:`ore_raiders`,half:`ore_half`,done:`ore_close`}},side_loan:{npc:`msn_skiff`,chase:!0,start:{distance:1500,angle:200},heading:230,length:9e3,checkpoints:7,zigzag:1100,waves:[],lines:{start:`book_chase`,done:`book_caught|book_close`}},coal_0:{npc:`msn_toaster`,start:{distance:1700,angle:120},seconds:60,waves:[2,3,3],stubborn:.34,lines:{wave:`coal_p0_wave`,hit:`coal_p0_hit`,half:`coal_p0_half`,last:`coal_p0_last`}},coal_1:{npc:`msn_freighter`,start:{distance:1400,angle:200},toward:`home`,length:6500,waves:[3,3,4],stubborn:.34,lines:{wave:`coal_p1_ambush`,half:`coal_p1_ondra`}},coal_2:{npc:`msn_choir`,start:{distance:1800,angle:60},seconds:70,waves:[3,3,4],stubborn:.34,lines:{wave:`coal_p2_wave`,hit:`coal_p2_hit`}},coal_3:{npc:`msn_foundry`,start:{distance:1800,angle:300},seconds:75,waves:[3,4,4],stubborn:.4,lines:{wave:`coal_p3_wave`,last:`coal_p3_cool`}},coal_4:{npc:`msn_freighter`,start:{distance:1500,angle:180},toward:`home`,length:7500,waves:[3,4,4],stubborn:.4,lines:{wave:`coal_p4_toll`,half:`coal_p4_crush`}},coal_5:{npc:`msn_tower`,start:{distance:1800,angle:90},seconds:80,waves:[3,4,5],stubborn:.4,lines:{hit:`coal_p5_strike`}},coal_6:{npc:`msn_dreadnought`,start:{distance:1500,angle:45},toward:`home`,length:8e3,hullSeconds:70,waves:[4,4,5],stubborn:.4,lines:{half:`coal_p6_roll`}},coal_7:{npc:`msn_nets`,start:{distance:1800,angle:20},seconds:80,waves:[4,4,5],stubborn:.4,lines:{wave:`coal_p7_catch`}},side_photo:{npc:`msn_skiff`,start:{distance:1400,angle:150},toward:`home`,length:7e3,waves:[3,3],stubborn:.34,lines:{start:`photo_rain`,wave:`photo_chase`,hit:`photo_hit`}},side_exit:{npc:`msn_freighter`,start:{distance:1500,angle:270},heading:300,length:8e3,waves:[3,4,4],stubborn:.4,lines:{start:`exit_turrets`,wave:`exit_child`,half:`exit_half`}},side_rod:{npc:`msn_skiff`,start:{distance:1800,angle:240},seconds:70,waves:[3,4],stubborn:.34,lines:{start:`rod_bolt`,hit:`rod_us`}},side_dreadnought:{npc:`msn_dreadnought`,start:{distance:1500,angle:330},heading:0,length:7e3,hullSeconds:70,waves:[4,4,5],stubborn:.4,lines:{start:`dread_wake`,wave:`dread_turn`,done:`dread_roll`}},side_clutch:{npc:`msn_clutch`,start:{distance:1800,angle:110},seconds:80,waves:[4,4,5],stubborn:.4,lines:{wave:`clutch_wave`,half:`clutch_watch`}},side_selfie:{npc:`msn_skiff`,start:{distance:1500,angle:60},heading:90,length:7500,waves:[4,4,5],stubborn:.4,lines:{start:`selfie_prism`,wave:`selfie_close_in`}},side_funeral:{npc:`msn_bier`,start:{distance:1800,angle:200},seconds:85,waves:[4,5,5],stubborn:.4,hullSeconds:60,lines:{start:`funeral_speech`,wave:`funeral_raid`,done:`funeral_end`}},side_letter:{npc:`msn_skiff`,start:{distance:1500,angle:300},heading:270,length:8e3,waves:[4,5,5],stubborn:.45,lines:{start:`letter_pull`,half:`letter_read`}},side_serial:{start:{distance:1500,angle:150},heading:160,length:7200,checkpoints:6,zigzag:900,seconds:90,waves:[4],lines:{start:`serial_start`,half:`serial_half`,last:`serial_last`,done:`serial_done`}},echo_incursion:{npc:`msn_veil_beacon`,region:`veil`,start:{distance:12e3,angle:180},seconds:90,waves:[4,4,5,6],pool:[`echo_shade`,`echo_shade`,`wraith`],stubborn:.2,hullSeconds:70,lines:{start:`pg_incursion_start|pg_broadcast`,wave:`pg_incursion_wave`,done:`pg_incursion_done`}}}}},freeRepairFraction:.25,repairCostPerPoint:1,zoneTierBounds:[-6,-2,1,4],duplicateFindCredits:40,dismantle:{credits:25,levelMul:.6,refundFraction:.5},refitSafeRange:1400,cargoPrefs:{coinReserveSlots:1,nearlyFullFreeSlots:2,defaultPriority:[`credits`,`crystal`],alwaysTakeKinds:[`tech`,`core`,`treasure`,`goods`,`quest`],plainWeaponGap:3},momentum:{window:4,milestones:[5,10,20],xpStep:.03,xpMax:.3,reachStep:.08,reachMax:.6},closeCall:{margin:30,grace:.12,refund:.5},firstFind:{weapons:[`scatter`,`cannon`],rarity:`magic`},pickupRefuse:{cooldown:1.6,kick:150},guidance:{idleSeconds:90,cooldownSeconds:240,pulseSeconds:6,approachDistance:400,firstPortSeconds:120},lostCargo:{x:3200,y:-3e3,resource:`crate`,mission:`lost_cargo`},hangar:[{id:`scout`,nameKey:`hull.scout`,descKey:`hull.scout.desc`,price:0,unlockLevel:1},{id:`vanguard`,nameKey:`hull.vanguard`,descKey:`hull.vanguard.desc`,price:1200,unlockLevel:6},{id:`dart`,nameKey:`hull.dart`,descKey:`hull.dart.desc`,price:900,unlockLevel:3},{id:`badger`,nameKey:`hull.badger`,descKey:`hull.badger.desc`,price:1650,unlockLevel:10},{id:`albatross`,nameKey:`hull.albatross`,descKey:`hull.albatross.desc`,price:3900,unlockLevel:25},{id:`breakwater`,nameKey:`hull.breakwater`,descKey:`hull.breakwater.desc`,price:3900,unlockLevel:25},{id:`stiletto`,nameKey:`hull.stiletto`,descKey:`hull.stiletto.desc`,price:3900,unlockLevel:25},{id:`armadillo`,nameKey:`hull.armadillo`,descKey:`hull.armadillo.desc`,price:4350,unlockLevel:28},{id:`peregrine`,nameKey:`hull.peregrine`,descKey:`hull.peregrine.desc`,price:6900,unlockLevel:45},{id:`condor`,nameKey:`hull.condor`,descKey:`hull.condor.desc`,price:10650,unlockLevel:70},{id:`quetzal`,nameKey:`hull.quetzal`,descKey:`hull.quetzal.desc`,price:13650,unlockLevel:90},{id:`citadel`,nameKey:`hull.citadel`,descKey:`hull.citadel.desc`,price:6900,unlockLevel:45},{id:`colossus`,nameKey:`hull.colossus`,descKey:`hull.colossus.desc`,price:10650,unlockLevel:70},{id:`leviathan`,nameKey:`hull.leviathan`,descKey:`hull.leviathan.desc`,price:13650,unlockLevel:90},{id:`rapier`,nameKey:`hull.rapier`,descKey:`hull.rapier.desc`,price:6900,unlockLevel:45},{id:`sabre`,nameKey:`hull.sabre`,descKey:`hull.sabre.desc`,price:10650,unlockLevel:70},{id:`moonblade`,nameKey:`hull.moonblade`,descKey:`hull.moonblade.desc`,price:13650,unlockLevel:90},{id:`scarab`,nameKey:`hull.scarab`,descKey:`hull.scarab.desc`,price:6900,unlockLevel:45},{id:`golem`,nameKey:`hull.golem`,descKey:`hull.golem.desc`,price:10650,unlockLevel:70},{id:`behemoth`,nameKey:`hull.behemoth`,descKey:`hull.behemoth.desc`,price:13650,unlockLevel:90},{id:`matriarch`,nameKey:`hull.matriarch`,descKey:`hull.matriarch.desc`,price:7650,unlockLevel:50},{id:`gunship`,nameKey:`hull.gunship`,descKey:`hull.gunship.desc`,price:8400,unlockLevel:55},{id:`arcship`,nameKey:`hull.arcship`,descKey:`hull.arcship.desc`,price:11400,unlockLevel:75},{id:`dreadnought`,nameKey:`hull.dreadnought`,descKey:`hull.dreadnought.desc`,price:12150,unlockLevel:80},{id:`mothership`,nameKey:`hull.mothership`,descKey:`hull.mothership.desc`,price:13950,unlockLevel:92},{id:`sunhammer`,nameKey:`hull.sunhammer`,descKey:`hull.sunhammer.desc`,price:14400,unlockLevel:95},{id:`tern`,nameKey:`hull.tern`,descKey:`hull.tern.desc`,price:14550,unlockLevel:96},{id:`reaper`,nameKey:`hull.reaper`,descKey:`hull.reaper.desc`,price:14550,unlockLevel:96},{id:`aegis`,nameKey:`hull.aegis`,descKey:`hull.aegis.desc`,price:14550,unlockLevel:96},{id:`mammoth`,nameKey:`hull.mammoth`,descKey:`hull.mammoth.desc`,price:14550,unlockLevel:96},{id:`empress`,nameKey:`hull.empress`,descKey:`hull.empress.desc`,price:14550,unlockLevel:96}],codex:{sightRange:1100,scanTicks:20,asteroids:[{id:`iron`,nameKey:`codex.asteroid.iron.name`,color:`e0904f`},{id:`crystal`,nameKey:`codex.asteroid.crystal.name`,color:`7fe8ff`},{id:`volatile`,nameKey:`codex.asteroid.volatile.name`,color:`ff5a4a`},{id:`giant`,nameKey:`giant.name`,color:`a8c0d8`},{id:`essence`,nameKey:`codex.asteroid.essence.name`,color:`c79bff`}],drones:[{id:`offense`,nameKey:`drone.offense`,hull:`drone_gun`},{id:`collector`,nameKey:`drone.collector`,hull:`drone_collector`},{id:`miner`,nameKey:`drone.miner`,hull:`drone_miner`},{id:`healer`,nameKey:`drone.mender`,hull:`drone_mender`},{id:`defender`,nameKey:`drone.bulwark`,hull:`drone_bulwark`},{id:`support`,nameKey:`drone.hummingbird`,hull:`drone_hummingbird`},{id:`transport`,nameKey:`drone.pelican`,hull:`drone_pelican`}]},drones:{rescue:{x:-3072,y:3072,radius:240,triggerRadius:1100,resetRadius:2600,ambush:[`patrol`,`patrol`],ambushLevel:2},respawnSeconds:18,engageRange:650,fireRange:520,attackRange:240,attackStrafe:.6,leashRange:1100,collectRange:700,collectRadius:26,carryBase:2,minEnergy:1,deliverRadius:60,baseSlots:1,formation:[[-34,-44],[-34,44],[-70,0],[-74,-82],[-74,82],[-108,-38],[-108,38],[-112,-118],[-112,118],[-144,0],[-146,-76],[-146,76],[-150,-150],[-150,150],[-182,-38],[-182,38],[-186,-114],[-186,114],[-218,-76],[-218,76]],squad:{fullPower:3,falloff:.8},energyBase:4,lingerSeconds:10,recallScale:.45,repairScrap:{flight:4,port:2},rejoinDistance:200,dispatch:{speed:700,minSeconds:20,maxSeconds:90},boostStats:{offense:[`droneDamage`],collector:[],miner:[`droneMining`],healer:[`droneHeal`],defender:[`droneBarrier`],support:[],transport:[`droneCarry`]},roles:{miner:{mineRange:600,attackStrafe:.3,peaceOnly:!0},healer:{healDelay:3,standOff:.5},defender:{memory:4,guardDistance:70,spreadDegrees:25,aimMargin:12,barrierDelay:2,barrierRegen:.25},support:{maxBonus:.3}},rules:{chain:{share:.6,jumps:3,range:320},siphon:{share:.75},haul:{oreRange:2.2,carry:4}},story:{hatchling:{steps:[`treasure_7`,`treasure_8`,`treasure_9`],powerPerStep:.15,sizePerStep:.12}},shop:{price:150,slots:3,restockSeconds:1200,magicChance:.15,magicPriceMul:2.5}},weaponRarity:{magicChance:.25,uniqueChance:0},uniqueDrop:{bySource:{normal:.012,magic:.06,elite:.1,semiboss:.15,boss:.35,chest:.08},droneBySource:{normal:5e-4,magic:.0015,elite:.004,semiboss:.08,boss:.3,chest:.004},perZoneLevel:.2,max:.6,valueSpread:.2,minZoneLevel:8},weaponLevel:{offsets:[{offset:-3,weight:1},{offset:-2,weight:2},{offset:-1,weight:4},{offset:0,weight:6},{offset:1,weight:4},{offset:2,weight:2},{offset:3,weight:1}],growth:1.07,clamp:[.3,1.5],legacyOffset:3,quality:[.9,1.1],equipGap:3,affixTiers:[1,20,45,70]}},F={codex:{signalSlots:12,readDwell:.6,shelfColors:{world:`b98cff`,characters:`5dff9a`,places:`3ff6ff`,factions:`ffc94a`},noteSpeaker:`tuerca`,card:{pad:20,socket:72,headerGap:14,lineHeight:18,proseGap:12,boxGap:6,boxPad:9,tagWidth:26,missingColumns:3,missingHeight:26,noteGap:12,scrollSpeed:380,fade:22}},journal:{arcs:[`coalition`,`treasures`,`nox`],mainHeight:108,arcHeight:78,choiceHeight:50,gap:8,headHeight:30,diamond:7,diamondGap:22,radio:{nameWidth:132,lineHeight:19,rowGap:9,pad:14,scrollSpeed:420,fade:28}},map:{storyOffset:{x:-300,y:-300},notch:{radius:.34,offset:1.02}},ending:{fadeIn:2.5,cardFade:.9,cardMin:.6,cardWidth:760,textSize:26,kickerSize:16,pathSize:15,skipHold:1,creditsSpeed:46,creditsFast:5,creditsGap:40,credits:[{head:`ending.credits.title`,lines:[`ending.credits.tagline`]},{head:`ending.credits.direction.head`,lines:[`ending.credits.direction.name`]},{head:`ending.credits.art.head`,lines:[`ending.credits.art.name`,`ending.credits.art.joke`]},{head:`ending.credits.studio.head`,lines:[`ending.credits.studio.line1`,`ending.credits.studio.line2`]},{head:`ending.credits.music.head`,lines:[`ending.credits.music.line1`]},{head:`ending.credits.tech.head`,lines:[`ending.credits.tech.line1`,`ending.credits.tech.line2`]},{head:`ending.credits.font.head`,lines:[`ending.credits.font.line1`]},{head:`ending.credits.thanks.head`,lines:[`ending.credits.thanks.line1`]}]}},I={hurtBelow:.7,hosts:[{port:`home`,speaker:`dagny`,mirror:!0,sky:`rings`},{port:`mine`,speaker:`brea`,mirror:!1,sky:`lava`},{port:`crystal`,speaker:`solfa`,mirror:!0,sky:`tide`},{port:`deep`,speaker:`sigilo`,mirror:!1,sky:`rings`},{port:`ember`,speaker:`forger`,mirror:!0,sky:`lava`},{port:`crossing`,speaker:`barkeep`,mirror:!0,sky:`rings`},{port:`tempest`,speaker:`chispazo`,mirror:!1,sky:`rings`},{port:`yards`,speaker:`shipwright`,mirror:!0,sky:`rings`},{port:`reef`,speaker:`fisher`,mirror:!0,sky:`tide`},{port:`prism`,speaker:`refractor`,mirror:!1,sky:`rings`},{port:`graveyard`,speaker:`keeper`,mirror:!0,sky:`tide`},{port:`maw`,speaker:`orio`,mirror:!1,sky:`lava`},{port:`sanctum`,speaker:`automaton`,mirror:!1,sky:`tide`}]},L={touch:{start:{preset:`medium`,fpsCap:60},sticks:{radius:58,knob:25,deadzone:.14,fireFrom:.35,rest:[112,104],restAlpha:.3,alpha:.75},buttons:{ability:{corner:`br`,x:214,y:62,r:28},alt:{corner:`br`,x:200,y:136,r:28},swap:{corner:`br`,x:138,y:194,r:23},interact:{corner:`br`,x:58,y:208,r:32},recall:{corner:`bl`,x:204,y:52,r:23},cruise:{corner:`bl`,x:192,y:116,r:23},pause:{corner:`tr`,x:34,y:34,r:22}},tap:{seconds:.25,slop:12,reach:44},rowStep:26,pinchStep:1.12,assist:{heatStop:.85,heatResume:.45},zoom:1.15,fleetLift:200,weaponLift:210},scale:{baseWidth:1280,baseHeight:720,minScale:1,maxScale:2.5,step:.05},layout:{marginX:48,top:96,bottom:64,gap:18,panelFraction:.3,panelMin:340,panelMax:520,tileStretch:.3,veilAlpha:1,menuCardPad:32},tabs:{fontFull:17,spacingFull:1,gapFull:40,fontCondensed:15,spacingCondensed:.5,gapCondensed:30,iconSize:20,gapIcon:30},hold:{time:.6,tickEvery:.07,pitch:[.8,1.7],tapMax:.25},lootIcons:{tiers:{credits:[[1,.85],[10,1],[30,1.2],[100,1.4],[300,1.6]],scrap:[[1,.85],[3,1],[8,1.2],[20,1.4],[50,1.6]],material:[[1,.85],[3,1],[6,1.2],[12,1.4],[20,1.6]]},boxMin:.7},levelDisplay:{compactFrom:1e6},levelBadge:{width:214,barWidth:140,diamondRadius:20,digitsFont:16,barHeight:7},xpBar:{height:15,backAlpha:.8,outlineWidth:1.5,outlineAlpha:.9,gap:6,diamondRadius:19},hullCritical:{figurePulse:.14,veilAlpha:.22},vitals:{barWidth:186,minBarWidth:128,barHeight:21,gap:12,bottom:68,figureSize:16},shipZone:{side:70,reach:90,core:.6,follow:5,cardAfter:.25},centreBanner:{plateAlpha:1,overBoss:.28,platePad:[22,8],pop:.3,popSeconds:.3,minRead:1.2,margin:32,minHalf:150,zoneSeconds:4,zonePop:.18,zoneFadeIn:4,zoneFadeOut:1.5,giveWayFade:5,tipSeconds:7,tipHoldLimit:6,tipFade:4,tipCardClearance:116},heatGauge:{ringRadius:17,ringWidth:3,hotFrom:.8,blinkRate:9,blinkDepth:.5,lockedIconAlpha:.3,labelGap:10,countSize:13},deathOverlay:{desaturate:.95,fadeShare:.45,shade:.45,vignetteAlpha:.95,plateAlpha:1,platePad:[40,20]},worldLabelPx:14,dockPrompt:{pulseScale:.06,pulseRate:5,gap:8,minGap:12},wallet:{always:[`credits`,`scrap`,`iron`,`crystal`,`volatile`,`core`],columns:3,cellWidth:110,rowHeight:25,iconRadius:7,iconGap:5,labelGap:5,exactBelow:1e4,noticeExactBelow:1e4,noticeSeconds:2.6,noticeFadeSeconds:.6,countSeconds:.7,pulseSeconds:.45,pulseScale:.3,maxNotices:3},story:{queue:{tuercaGap:{normal:90,low:240},lowEvents:[`levelUp`,`lootRevealed`,`enemyAlerted`,`playerDied`],warningEvents:[`hullCritical`],quiet:{calm:3,early:600,earlyGap:45,held:2,scripted:150,event:15,fightEvents:[`enemyAlerted`]},radioLog:50,gap:.6},text:{cardSize:18,dialogSize:20,sceneSize:20,minRealPx:18,lineHeight:1.3,speed:{slow:24,normal:42,fast:80,instant:0},pause:{comma:.1,stop:.24},plateAlpha:.9},card:{widthFraction:.32,maxWidthFraction:.5,lines:2,lineChars:56,charEm:.535,portrait:56,pad:15,nameSize:15,marginX:.05,bottom:112,top:48,topRight:110,rightRoom:24,columnChars:14,strip:{on:!1,top:12,size:16,minRealPx:12,lineChars:54,portrait:38,pad:7,side:18,gap:10,clear:14,plateAlpha:.78},hold:{base:1.6,perChar:.045,min:2.6},fade:.22},dialog:{width:1040,marginX:64,bottom:76,portrait:160,pad:24,nameSize:22,lines:4,dimAlpha:.72,plateAlpha:1,skipHold:1,optionHeight:40,optionGap:12,historyRows:8},scene:{bars:.09,barsTall:.07,wideAspect:1.7,barsIn:.5,barsOut:.4,portrait:48,nameWidth:132,marginX:.05,actorRadius:22,lineHold:{base:1.4,perChar:.05},endFade:.5,anchors:{drift_a:[-300,-70],drift_b:[-40,10],ilo:[320,-260],loan_card:[70,-40]},front:[230,-40],side:[110,64],edgeDistance:1200,cues:{architect_glitch:`glitch`,glitch:`glitch`,burst:`burst`,pod_open:`burst`,record_open:`burst`,stamp:`burst`},startDelay:1.2,introMaxWait:3,back:.8,sway:5,resume:{timeScale:.25,duration:1},hudIn:3.5,moments:{sight:3200,fill:.5,push:.08,release:.3,gap:12,room:[.3,.24],wordsGap:.03,kinds:{arrival:{delay:.3,in:1,hold:1.8,out:.8,zoom:.72,reach:420,time:.25,keepShip:!0,tilt:.035,arc:.25},encounter:{delay:0,in:.6,hold:1.9,out:.6,zoom:.95,reach:2400,time:.06,keepShip:!1,tilt:.06,arc:.18,punch:.2},victory:{delay:1.1,in:.8,hold:2.2,out:.8,zoom:1.1,reach:2400,time:.2,keepShip:!0,tilt:-.045,arc:.3},revelation:{delay:1.1,in:.8,hold:1.2,out:.7,zoom:1.25,reach:1200,time:.15,keepShip:!1,tilt:.03,arc:.15},finale:{delay:.5,in:1.6,hold:2.6,out:1,zoom:.6,reach:0,time:.25,keepShip:!0,tilt:.05},signal:{delay:.4,in:1.1,hold:2.9,out:1.2,zoom:.62,reach:0,time:.3,keepShip:!0,tilt:.05,sweep:[420,-230]}},beats:{arrival:{every:.35,max:2},encounter:{every:.3,max:3},victory:{every:.32,max:6},revelation:{every:.5,max:1},finale:{every:.6,max:4},signal:{every:.62,max:4}},signal:{x:2300,y:-1500,radius:5600,seconds:2.6,glowRadius:1500}}},choice:{hold:.8,cardWidth:340,cardHeight:148,gap:22,actionSize:26,effectSize:16,enter:.35},duel:{hold:.45,replySize:19,startDelay:1.5,replyDelay:.5,veil:.7}},text:{minFont:13},arrival:{cardWidth:640,sidePad:32,rowHeight:32,gap:16,stackedExtra:24},weaponIconByStyle:{beam:`beam`,laser:`laser`,pulse:`pulse`,cannon:`cannon`,orb:`custodian`,railgun:`railgun`,missile:`missile`,shardfan:`shardfan`,pagerain:`pagerain`,mortar:`cannon`,arccaster:`laser`,flamer:`beam`,cryolance:`beam`},textContrast:{floor:4.5,thin:5.6,backdrop:66e4},stageNameMinScale:.7,armoryRowHeight:80,pause:{rowHeight:30,infoGap:18,labelSize:15,valueSize:17,savedSize:15,noticeSeconds:2.5},titleFlair:{shineEvery:6,shineSeconds:1.3,shineStart:1.2,shineWidth:.07,shineSkew:.35,shineAlpha:.9,haloScale:3,haloAlpha:.35,hull:`scout`,shipSize:.15,shipX:.82,shipY:.66,shipAlpha:.5,styleShipAlpha:.9,hullFill:.07,barrelLength:1.1,barrelWidth:2.5,coreSize:.06,parallax:26,bobSeconds:7,bobAmount:6,enterStep:.1,enterSeconds:.45},rarityShade:{spread:.12},revealCompare:{cardMaxWidth:470,cardMaxHeight:560,gap:36,top:100,footer:84,outcomeBelow:24},choice:{cardMaxWidth:540,haveShare:.55,headGap:44,bayCardHeight:500,gap:28,footer:66,arm:.35,enter:.3,stagger:.08},kit:{slab:{lean:.2,maxLean:14,leanBelow:96,cut:16,edge:2,shadow:6,rowShadow:4,tab:5,tabWidth:72},motion:{enter:.16,stagger:.018,slide:26,shadowLag:.05},tile:{titleFont:14,titleLine:16,subFont:13,pad:5,progressPad:12,iconTop:6},serviceList:{maxRow:66,minRow:30,compactBelow:44,gap:6,tallFrom:52,labelFont:[16,19],statusFont:[13,14],labelY:-.21,statusY:.25},hubList:{max:41,min:28,gap:6,extra:17,breakout:74,iconW:50,focusShadow:7,labelFont:18,statusFont:15,focusFont:27,smallBelow:35,moreRoom:16},chips:{height:28,gap:8,pad:30,minPad:16,iconRadius:8,iconGap:6,bareGap:5,barePad:11},hudGlyph:{cap:21,arm:6,font:13},focusRowPad:16,shipStats:{pad:14,gap:14,iconW:20,labelSpacing:0},picker:{cardW:520,rowH:56,gap:8,rows:5,pad:20,listY:82,footH:34},noticeSeconds:4},menuFeel:{confirm:{seconds:.22,scale:.04,stroke:1.5,rumble:{strong:0,weak:.25,ms:45}},deny:{seconds:.3,pixels:6,cycles:3},tab:{seconds:.22,scale:.12},close:{seconds:.12,scale:.97}}},R={sectorSize:2048,loadRadius:1,asteroidsPerSector:[10,22],asteroidRadius:[18,70],asteroidHullPerRadius:1.2,miningCurve:[{level:1,hullMul:2.5,yieldMul:.45},{level:10,hullMul:2,yieldMul:.6},{level:30,hullMul:1.4,yieldMul:.8},{level:60,hullMul:1,yieldMul:1}],asteroidDrift:30,safeRadius:400,start:{x:1024,y:1024},pointRadius:600,fragmentMinRadius:34,fragmentCount:[2,3],fragmentScale:.55,fragmentSpeed:140,volatileBlastRadius:220,volatileBlastDamage:45,groupScatter:120,refuges:{chance:.1,minRing:2,radius:170,integrity:.4,portClearance:2500},lair:{minBaseDistance:3e3,pathClearance:2200,searchRings:4,minBossGap:6e3,defaultRespawnSeconds:900},leviathan:{boss:`leviathan`,speed:42,route:{from:[18,19],to:[22,23],lane:[2800,3600],attempts:400,sampleStep:256,galaxyReach:[.2,.6],galaxySpan:[3500,6e3]},spawnRadius:4600,despawnMul:1.25,sightingCooldown:180,mapFromLevel:20,minPilotRing:15,horizon:{range:14e3,near:7e3,reveal:2600}},optionals:{clearArena:1.2,clearExit:1.1,omenCooldown:240,duelFight:{distance:520,retry:6},circleSamples:12,clearUnseen:2200,lurkers:[{kind:`drift`,boss:`mott`,region:`mine`,rings:[2,3],attempts:400,levelSlack:6,spawnRadius:600,mapFromLevel:1,minPilotLevel:3,hintRange:4e4,drift:{radius:200,period:2e3},fuzz:0,heatMargin:600,omenRange:2e3},{kind:`drift`,boss:`hive`,rings:[8,10],attempts:300,levelSlack:3,spawnRadius:900,mapFromLevel:10,hintRange:14e3,drift:{radius:1400,period:1500},fuzz:900,heatMargin:600,omenRange:2700},{kind:`star`,boss:`corona`,rings:[10,24],attempts:300,levelSlack:6,spawnRadius:1500,mapFromLevel:22,hintRange:16e3,stars:[`fire_sun`,`white_dwarf`],biome:`ember`,eclipse:{period:720,duration:200},omenRange:5e3},{kind:`drift`,boss:`collector`,rings:[26,36],attempts:300,levelSlack:6,spawnRadius:1e3,mapFromLevel:50,hintRange:14e3,minUniques:6,drift:{radius:400,period:2e3},fuzz:800,heatMargin:600,omenRange:3500},{kind:`drift`,boss:`tessellate`,rings:[30,44],attempts:400,levelSlack:6,spawnRadius:1300,mapFromLevel:70,hintRange:14e3,minBaseDistance:4e3,drift:{radius:500,period:2200},fuzz:800,heatMargin:600,omenRange:4500},{kind:`drift`,boss:`moon`,rings:[47,51],attempts:500,levelSlack:8,spawnRadius:2600,mapFromLevel:80,hintRange:16e3,minBaseDistance:4600,storyFlag:`moon_dawn`,drift:{radius:200,period:4e3},fuzz:600,heatMargin:600,omenRange:6e3},{kind:`drift`,boss:`echoes`,rings:[52,58],attempts:500,levelSlack:10,spawnRadius:1100,mapFromLevel:84,hintRange:14e3,minBaseDistance:4200,storyFlag:`three_echoes`,drift:{radius:400,period:2600},fuzz:700,heatMargin:600,omenRange:4600},{kind:`drift`,boss:`galaiko`,rings:[54,62],attempts:500,levelSlack:10,spawnRadius:2800,mapFromLevel:90,hintRange:18e3,minBaseDistance:5e3,storyFlag:`galaiko_echo`,drift:{radius:300,period:4200},fuzz:800,heatMargin:3400,omenRange:6500},{kind:`relay`,boss:`harrier`,region:`crystal`,triggers:[`patrol`],chance:.3,entryDistance:1300,awayAfter:180},{kind:`drift`,boss:`sleepless_eye`,region:`deep`,rings:[7,9],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:10,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`will_o_wisp`,region:`ember`,rings:[10,13],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:16,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`talon_sisters`,region:`crossing`,rings:[14,17],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:26,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`ball_lightning`,region:`tempest`,rings:[18,21],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:32,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`widowed_hammer`,region:`yards`,rings:[22,26],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:44,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`glass_shark`,region:`reef`,rings:[27,31],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:54,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`iris_twins`,region:`prism`,rings:[32,34],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:64,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`raider_ripper`,region:`graveyard`,rings:[37,41],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:74,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`herald`,region:`maw`,rings:[42,46],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:84,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`faceless_warden`,region:`sanctum`,rings:[47,51],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:94,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200},{kind:`drift`,boss:`the_toll`,region:`prism`,rings:[35,36],attempts:400,levelSlack:6,spawnRadius:700,mapFromLevel:64,hintRange:2e4,drift:{radius:250,period:2200},fuzz:0,heatMargin:600,omenRange:2200}]},wrecks:{calmRange:1200,recoverRadius:70},pois:{chance:.45,kinds:[{id:`derelict`,weight:3},{id:`beacon`,weight:2},{id:`deposit`,weight:2}],claimRadius:150,beaconXpPct:1.5,beaconRevealRadius:1,depositRocks:[5,8],depositSpread:260,vein:{rocks:[5,7],spread:150,radiusMul:1.5,hullMul:1.4,revealRadius:750,xpPct:4},signal:{fuzz:500,reveal:1},home:{distance:[1150,1450],weapon:`missile`,rarity:`normal`},challenge:{chance:.12,holdRadius:170,holdSeconds:1.6,waves:[3,4,4,5],leadSeconds:1.5,waveLeft:1,waveSeconds:22,ring:950,arenaRadius:1700,leaveSeconds:5,retrySeconds:15,xpPct:6}},giants:{chance:.08,minRing:2,radius:[130,170],hullMul:3,breakers:[`railgun`,`missile`],xpPct:3.5},hazards:{starCell:3,starJitter:.9,clearance:900,startClearance:3e3,arrowRange:4e3,tick:.3,monolith:{radius:[240,480],driftChance:.5,amplitude:[120,360],period:[70,140],minRing:2,seenRange:900},belt:{at:.45,shade:0,width:260,spacing:70,period:900,size:[16,44],crystal:.35},landmarks:{wreck:{radius:[300,520],pieces:[4,7],pieceRadius:[26,48],caches:1},geode:{radius:[190,320],pieces:[5,8],pieceRadius:[22,38]}},driftSizeRef:40,wrapHidden:1500,rift:{length:[700,1300],points:16,jag:.045,gaps:[1,2],gapSize:150,width:34,damage:.12,cooldown:1.2,hullFloor:.1,bend:.45,minLevel:10,minRing:3,avoid:260,landmarkClearance:200,shotMargin:60,color:`#8f7bff`},phenomena:{spawnDistance:2600,despawnDistance:9e3,aimJitter:.4,fade:12,warnMargin:1800,nearPort:2600,retry:15,maxActive:3,tick:.3,hullFloor:.1,strikeWarn:.9,strikeRadius:150,pulseWarn:3,wander:.7,wanderRate:.12,devDistance:500,cometShards:{every:1.6,perComet:12,max:10,radius:[14,22],carry:.85,life:45,back:[.05,.35],spread:.5},sensorShieldCap:.75,droneDisconnect:4,avoidMargin:350,riverCycle:[60,90],riverLow:.4},shower:{warn:5,duration:[20,35],line:1,radius:[14,34],speed:[380,620],spawnDistance:1700,lane:1500,jitter:.12,damage:.22,blast:90,hullFloor:.1,maxLive:90,minRing:2,maxSizeMul:1.8,nearPort:2600,retry:15,tiers:[{id:`light`,weight:7,rateMul:[.6,1],radius:[14,34],nameKey:`hazard.shower`,heavy:!1},{id:`storm`,weight:3,rateMul:[2.2,2.8],radius:[30,60],nameKey:`hazard.showerStorm`,heavy:!0}]}},explorationMaxRing:56,zones:{cell:3,jitter:.7,minSectors:3,rankRings:56,names:{mine:8,crystal:10,deep:14,ember:14,crossing:12,tempest:12,yards:12,reef:12,prism:12,graveyard:12,maw:12,sanctum:12,veil:10},paints:8,levelWidth:3,levelSpread:1,levelEntryWeight:.5},guarantees:{firstPortMaxRing:4,nearStartRings:3,maxGiantsNearStart:1,nearStartGiantChance:.015,minIronNearStart:60,minCrystalNearStart:6},biomeLook:{intensityBySuffix:[1,1.25,1.5,1.7],borderBand:.3,sampleHz:10},galaxies:{enabled:!0,gateAt:.85,portAt:.7,portArc:.6,bandWidth:2,minVoid:8,gateRadius:420,list:[{id:`g1`,centre:[0,0],radius:7,levels:[1,10],regions:[{id:`mine`},{id:`crystal`,fromLevel:4}],haven:{region:`home`,radius:1.5,slope:[3,5]},gateAt:0},{id:`g2`,centre:[28,0],radius:8,levels:[10,19],regions:[{id:`deep`}],haven:{radius:1}},{id:`g3`,centre:[28,-28],radius:8,levels:[19,28],regions:[{id:`ember`}],haven:{radius:1}},{id:`g4`,centre:[0,-28],radius:8,levels:[28,37],regions:[{id:`crossing`}],haven:{radius:1}},{id:`g5`,centre:[-28,-28],radius:8,levels:[37,46],regions:[{id:`tempest`}],haven:{radius:1}},{id:`g6`,centre:[-28,0],radius:8,levels:[46,55],regions:[{id:`yards`}],haven:{radius:1}},{id:`g7`,centre:[-28,28],radius:8,levels:[55,64],regions:[{id:`reef`}],haven:{radius:1}},{id:`g8`,centre:[0,28],radius:8,levels:[64,73],regions:[{id:`prism`}],haven:{radius:1}},{id:`g9`,centre:[28,28],radius:8,levels:[73,82],regions:[{id:`graveyard`}],haven:{radius:1}},{id:`g10`,centre:[56,28],radius:8,levels:[82,91],regions:[{id:`maw`}],haven:{radius:1}},{id:`g11`,centre:[56,0],radius:8,levels:[91,100],regions:[{id:`sanctum`}],haven:{radius:1}},{id:`veil`,centre:[56,-28],radius:7,levels:[100,100],regions:[{id:`veil`}],haven:{radius:1}}]},regions:[{id:`home`,biome:`haven`,levels:null,families:[],nameKey:`region.home`,minRing:0,maxRing:1,rockMix:{crystal:.1,volatile:.08}},{id:`mine`,biome:`rust`,levels:[1,4],families:[`patrol`,`interceptor`,`guardian`,`swarmer`],poiQuota:3,secretVein:!0,poiKinds:[{id:`derelict`,weight:2},{id:`beacon`,weight:1},{id:`deposit`,weight:2},{id:`machinery`,weight:3},{id:`signal`,weight:2}],liberation:{finalePort:`mine`,objectives:[{id:`beacon`,kind:`reachPoint`,at:.35}]},nameKey:`region.mine`,minRing:2,maxRing:3,rockMix:{crystal:.14,volatile:.06}},{id:`crystal`,biome:`frost`,levels:[4,10],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rimecaster`,`frostlayer`],pool:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rimecaster`,`frostlayer`],poiQuota:4,giantChance:.09,liberation:{finalePort:`crystal`,objectives:[{id:`lectern`,kind:`reachPoint`,at:.35},{id:`soundboard`,kind:`reachPoint`,at:.75}]},nameKey:`region.crystal`,minRing:4,maxRing:6,rockMix:{crystal:.45,volatile:.06,essence:.12}},{id:`deep`,biome:`void`,levels:[10,16],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rimecaster`,`rammer`,`stoker`,`frostlayer`,`demolisher`],pool:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rimecaster`,`rammer`,`stoker`,`frostlayer`,`demolisher`],poiQuota:4,liberation:{finalePort:`deep`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.deep`,minRing:7,maxRing:9,rockMix:{crystal:.2,volatile:.16}},{id:`ember`,biome:`ember`,levels:[16,24],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`demolisher`],pool:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`stoker`,`hunter`,`demolisher`],poiQuota:4,secretVein:!0,poiKinds:[{id:`derelict`,weight:3},{id:`beacon`,weight:2},{id:`deposit`,weight:2},{id:`signal`,weight:1}],liberation:{finalePort:`ember`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.ember`,minRing:10,maxRing:13,rockMix:{crystal:.15,volatile:.14,essence:.12}},{id:`crossing`,biome:`gold`,levels:[24,32],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`demolisher`],pool:[`patrol`,`interceptor`,`interceptor`,`guardian`,`swarmer`,`marksman`,`marksman`,`rammer`,`stoker`,`hunter`,`hunter`,`drover`,`demolisher`],poiQuota:4,poiKinds:[{id:`derelict`,weight:4},{id:`beacon`,weight:3},{id:`deposit`,weight:1},{id:`signal`,weight:2}],liberation:{finalePort:`crossing`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.crossing`,minRing:14,maxRing:17,rockMix:{crystal:.3,volatile:.08}},{id:`tempest`,biome:`storm`,levels:[32,40],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`squall`],pool:[`patrol`,`interceptor`,`interceptor`,`guardian`,`swarmer`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`drover`,`sentry`,`ironclad`,`demolisher`,`squall`,`squall`],poiQuota:4,poiKinds:[{id:`derelict`,weight:2},{id:`beacon`,weight:2},{id:`deposit`,weight:2},{id:`signal`,weight:4}],liberation:{finalePort:`tempest`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.tempest`,minRing:18,maxRing:21,rockMix:{crystal:.35,volatile:.08,essence:.12}},{id:`yards`,biome:`iron`,levels:[40,50],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`squall`,`boarder`],pool:[`patrol`,`interceptor`,`guardian`,`guardian`,`swarmer`,`marksman`,`rammer`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`ironclad`,`demolisher`,`demolisher`,`squall`,`boarder`,`boarder`],poiQuota:4,poiKinds:[{id:`derelict`,weight:5},{id:`beacon`,weight:1},{id:`deposit`,weight:3},{id:`signal`,weight:1}],liberation:{finalePort:`yards`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.yards`,minRing:22,maxRing:26,rockMix:{crystal:.25,volatile:.06,hulk:.15,hulkScale:1.6}},{id:`reef`,biome:`reef`,levels:[50,60],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`boarder`,`polyp`],pool:[`patrol`,`interceptor`,`interceptor`,`guardian`,`swarmer`,`swarmer`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`boarder`,`polyp`,`polyp`],poiQuota:4,poiKinds:[{id:`derelict`,weight:2},{id:`beacon`,weight:4},{id:`deposit`,weight:3},{id:`signal`,weight:2}],liberation:{finalePort:`reef`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.reef`,minRing:27,maxRing:31,rockMix:{crystal:.25,volatile:.18}},{id:`prism`,biome:`prism`,levels:[60,70],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`polyp`,`parhelion`],pool:[`patrol`,`interceptor`,`interceptor`,`guardian`,`swarmer`,`swarmer`,`marksman`,`marksman`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`sentry`,`ironclad`,`demolisher`,`polyp`,`parhelion`,`parhelion`],poiQuota:4,poiKinds:[{id:`derelict`,weight:2},{id:`beacon`,weight:2},{id:`deposit`,weight:5},{id:`signal`,weight:2}],liberation:{finalePort:`prism`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.prism`,minRing:32,maxRing:36,rockMix:{crystal:.5,volatile:.08}},{id:`graveyard`,biome:`graveyard`,levels:[70,80],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`parhelion`,`reassembler`],pool:[`patrol`,`patrol`,`interceptor`,`guardian`,`guardian`,`swarmer`,`marksman`,`rammer`,`rammer`,`stoker`,`hunter`,`drover`,`drover`,`sentry`,`ironclad`,`ironclad`,`demolisher`,`parhelion`,`reassembler`,`reassembler`],poiQuota:4,poiKinds:[{id:`derelict`,weight:7},{id:`beacon`,weight:2},{id:`deposit`,weight:1},{id:`signal`,weight:2}],liberation:{finalePort:`graveyard`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.graveyard`,minRing:37,maxRing:41,rockMix:{crystal:.15,volatile:.08,hulk:.4,hulkScale:1.8}},{id:`maw`,biome:`maw`,levels:[80,90],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`reassembler`,`graviton`],pool:[`patrol`,`interceptor`,`guardian`,`swarmer`,`swarmer`,`marksman`,`marksman`,`rammer`,`stoker`,`stoker`,`hunter`,`hunter`,`drover`,`sentry`,`sentry`,`ironclad`,`demolisher`,`reassembler`,`graviton`,`graviton`],poiQuota:4,poiKinds:[{id:`derelict`,weight:2},{id:`beacon`,weight:3},{id:`deposit`,weight:2},{id:`signal`,weight:5}],liberation:{finalePort:`maw`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.maw`,minRing:42,maxRing:46,rockMix:{crystal:.25,volatile:.08,essence:.14}},{id:`sanctum`,biome:`sanctum`,levels:[90,100],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`graviton`,`sexton`],pool:[`patrol`,`interceptor`,`guardian`,`guardian`,`swarmer`,`marksman`,`marksman`,`rammer`,`stoker`,`hunter`,`hunter`,`drover`,`sentry`,`sentry`,`sentry`,`ironclad`,`ironclad`,`demolisher`,`graviton`,`sexton`,`sexton`],poiQuota:4,poiKinds:[{id:`derelict`,weight:2},{id:`beacon`,weight:4},{id:`deposit`,weight:4},{id:`signal`,weight:2}],liberation:{finalePort:`sanctum`,objectives:[{id:`first`,kind:`reachPoint`,at:.35},{id:`second`,kind:`reachPoint`,at:.7}]},nameKey:`region.sanctum`,minRing:47,maxRing:51,rockMix:{crystal:.5,volatile:.08,essence:.14}},{id:`veil`,biome:`veil`,levels:[100,100],families:[`patrol`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`drover`,`sentry`,`ironclad`,`demolisher`,`sexton`,`wraith`],pool:[`patrol`,`interceptor`,`interceptor`,`guardian`,`swarmer`,`marksman`,`rammer`,`stoker`,`hunter`,`hunter`,`drover`,`sentry`,`sentry`,`ironclad`,`demolisher`,`demolisher`,`sexton`,`wraith`,`wraith`],poiQuota:3,poiKinds:[{id:`derelict`,weight:3},{id:`beacon`,weight:3},{id:`deposit`,weight:2},{id:`signal`,weight:3}],nameKey:`region.veil`,minRing:52,maxRing:9999,rockMix:{crystal:.6,volatile:.08,essence:.12}}]},z=`# Zone visual identity (ZONE-LOOK, ADR-008). One row per biome; zone_biomes.csv says which named zone uses which.
# Colours are #RRGGBB (the # keeps the spreadsheet and the CSV reader from reading 010103 or 3e0603 as numbers). Everything here is look only: no stats, no damage (elements and resistances are F5-02).
# element: theme of the enemies that usually live here (elements.csv); elementShare = share of enemy groups that carry it.
# nebulaA/nebulaB: the two nebula hues; base: colour of empty space (keep it very dark so shots and bloom read); nebula = intensity.
# stars/dust/grid/silhouette: tints of the star layers, the near dust, the world grid and the far structures.
# rock/rockCore/rockFill/rockHot: asteroid outline, bright inner stroke, fill alpha and the colour of a cracked rock.
# map: colour of the zone on the star map. ambient: particles that always drift here (none, ash, embers, snow, sparks, motes).
# ambientDensity: 0..1 share of the ambient budget. weather: occasional event (none, dust, firestorm, blizzard, lightning, flare).
# weatherEvery: mean seconds between weather events.
id,element,elementShare,nebulaA,nebulaB,base,nebula,stars,dust,grid,silhouette,rock,rockCore,rockFill,rockHot,map,ambient,ambientColor,ambientDensity,weather,weatherColor,weatherEvery
haven,none,0,#2a1a6e,#0e5a7a,#02030a,0.7,#ffffff,#9fb8ff,#1a2a6a,#7a8aff,#9b7bff,#e6dcff,0.06,#ffb35c,#3ff6ff,none,#ffffff,0,none,#ffffff,0
rust,none,0,#6a3a12,#1c2a2e,#100a05,0.62,#ffe6c8,#d0965a,#4a3418,#c08040,#d68c48,#ffe2c0,0.07,#ffd26a,#c88448,ash,#a88a72,0.45,dust,#c08a50,30
ember,fire,0.8,#9a1606,#3e0603,#180404,0.78,#ffb898,#ff7030,#5e1608,#ff5020,#ff4c26,#ffd4a8,0.1,#ffe070,#ff5a2a,embers,#ff7a2a,0.8,firestorm,#ff5a14,22
frost,ice,0.8,#2274d0,#0a2c66,#03112c,0.88,#dcf2ff,#c4e8ff,#1c4c8e,#8ac4ff,#8ecaff,#f2fbff,0.09,#ffffff,#6ab8ff,snow,#eaf6ff,0.75,blizzard,#dff2ff,26
storm,electric,0.8,#6a2ad0,#1a2c80,#0c0826,0.8,#ece4ff,#bca4ff,#4a34b0,#b090ff,#a88cff,#f6f0ff,0.07,#fff27a,#b48cff,sparks,#fff3a8,0.55,lightning,#f4f0ff,14
plasma,plasma,0.8,#861664,#2c0a4e,#140420,0.72,#ffd4f2,#ff80dc,#5a1452,#ff60d0,#ff6ad2,#ffe4f6,0.08,#ffe0ff,#ff5ad0,motes,#ff9ae4,0.6,flare,#ff6ae0,24
void,none,0,#383844,#0e1018,#050508,0.62,#a8b0c0,#767e90,#1c202c,#6a7080,#8c92a2,#d4dae4,0.05,#ffd27a,#8a90a8,motes,#8890a0,0.25,none,#ffffff,0
gold,none,0,#8a6410,#2a1a40,#0c0904,0.7,#fff2cc,#e8c060,#4a3a10,#e0b040,#e6b44a,#fff0c0,0.08,#fff6a0,#ffc94a,motes,#ffe08a,0.4,flare,#ffd060,30
iron,none,0,#2c3e50,#3a1e0e,#05070a,0.6,#dfe8f0,#8aa0b4,#263848,#7d98b0,#8ea4b8,#e6eef6,0.07,#ff9a3c,#9ab8d0,sparks,#ffb060,0.5,dust,#8aa0b4,34
reef,none,0,#0a8a9a,#4a1a6a,#020a12,0.82,#e0fbff,#7ae8f0,#0e4a5a,#50d8e8,#6ae0e8,#f0ffff,0.08,#ff8ad8,#4ae8f0,motes,#9af6ff,0.7,flare,#ff9ae0,28
prism,none,0,#c050e0,#20a0c0,#08060e,0.78,#ffffff,#f0c8ff,#4a2a6a,#e0a0ff,#d8c0ff,#ffffff,0.1,#80ffff,#e090ff,motes,#ffe0ff,0.6,flare,#c0f0ff,22
graveyard,none,0,#3a5a50,#5a3a2a,#05080a,0.7,#c8d8d0,#7a9a8a,#1e2e2a,#6a8a7a,#9ab8a8,#e0f0e8,0.07,#ffb070,#60e0b0,motes,#a0d0c0,0.45,flare,#80ffc8,16
maw,none,0,#3a1060,#c0501a,#030106,0.85,#ffd8b0,#b070ff,#2a1040,#ff8a3a,#c090ff,#fff0e0,0.09,#ff6a1a,#a060ff,motes,#ffb070,0.5,flare,#ff8040,20
sanctum,none,0,#c0a050,#30b0a0,#06080a,0.72,#fff6d8,#f0e0a0,#3a3420,#e8d080,#f0e4b0,#ffffff,0.08,#60f0e0,#ffd870,motes,#fff0c0,0.55,flare,#a0fff0,18
veil,none,0,#d8d8f0,#8070c0,#050508,0.6,#ffffff,#e0e0ff,#30304a,#c8c8f0,#e8e8ff,#ffffff,0.06,#ffffff,#c0b0ff,motes,#f0f0ff,0.4,flare,#ffffff,14
`,B=`# Elements (ZONE-LOOK, F5-02): how an enemy of that element looks (hull colour and bright core) and the icon the element wears everywhere
# (enemy affix, status over a ship, codex defences, item lines). \`none\` keeps the classic hostile colours and is kinetic damage.
# Damage rules: config/elements.json, statuses.csv, resistances.csv and weapon_elements.csv.
id,color,core,nameKey,icon
none,#ff3d6e,#ffe0ea,element.none,●
fire,#ff6a2a,#ffe2c8,element.fire,♨
ice,#8ec5ff,#eef8ff,element.ice,❄
electric,#c79bff,#f6eeff,element.electric,ϟ
plasma,#ff4fd8,#ffe2f6,element.plasma,◈
`,V={$comment:`Elemental damage rules (F5-02). Numbers of each status live in tables/statuses.csv, resistances in tables/resistances.csv.`,types:[`kinetic`,`fire`,`ice`,`electric`,`plasma`],pilotResistCap:.75,themedAttackShare:.5,freezeMinShare:.3,plasmaShieldBonus:.5,plasmaArmorPierce:.6,burnTick:.25,resistLabel:.5,weakLabel:.2,chilledFrom:.3,scanRevealFrom:.25},H="# Elemental statuses (F5-02, GDD 06). Empty cell = 0. Build-up statuses (chill, shock) grow by gain x elemental damage / (max hull + max shield),\n# fall by `decay` per second and act when they reach 1. bossGain scales the build-up on bosses and semibosses; playerCap is the most the\n# pilot can build from an ordinary enemy (partial states, GDD 06): only a boss weapon marked `freezes` can complete a freeze on the pilot.\n# burn (fire): each fire hit adds gain x its fire damage as damage per second, up to `stacks` times the first hit, for `duration` s; one burn per\n#   source (the pilot and each drone keep their own, and they add up). On the pilot a burn does playerCap of its damage (a partial state).\n# chill (ice): slows up to `slow`; at 1 a weapon that can freeze freezes for `duration` s (no move, no fire), else it stays slowed.\n# shock (electric): at 1 it interrupts for `duration` s (no fire, the shield recharge waits) and then protects for `guard` s; electric damage\n#   on a frozen target does `bonus` more (on a chilled one, `bonus` x chill) and never breaks the freeze.\nid,element,gain,decay,duration,slow,stacks,bonus,guard,bossGain,playerCap,nameKey\nburn,fire,0.2,,3,,3,,,1,0.5,status.burn\nchill,ice,3,0.3,1.6,0.5,,,,0.35,0.6,status.chill\nshock,electric,2.5,0.6,0.9,,,0.5,4,0.25,0.8,status.shock\n",U=`# Resistances (F5-02 / BAL-B6, rpg-balance-design §7.4). Percent by damage type; negative = weakness (that much more damage).
# kind = what the row belongs to: hull (hulls.csv, the pilot's and every ship's hull), enemy (enemies.csv archetype), element (the theme a group
#   carries, ZONE-LOOK-04: it is the region's profile), affix (enemy_affixes.csv) or rank (normal, magic, elite, semiboss, boss).
# Every row that applies to a ship adds up; the pilot is capped by elements.json pilotResistCap, an enemy can reach 100 (immune to that damage).
# immune = statuses the ship never suffers, separated by | (burn, chill, freeze, shock). Freeze immunity still lets chill slow it.
# Balance rule (tested): an ordinary enemy never resists kinetic above 25, so the plain shot is always a reliable choice.
kind,id,kinetic,fire,ice,electric,plasma,immune
# Region profile: enemies themed by their biome resist their own element and are weak to its opposite (fire <-> ice, electric <-> plasma).
element,fire,0,60,-30,0,0,burn
element,ice,0,-30,60,0,0,freeze
element,electric,0,0,0,60,-30,shock
element,plasma,0,0,0,-30,60,
# Kinetic resistance stays small and late (heavy plating), so the BAL-B3 times to kill hold for a plain shot.
# Families: armour and machines are weak to plasma and electricity, the small and light burn, the frost families fear fire.
enemy,patrol,0,0,0,0,0,
enemy,interceptor,0,0,0,-15,0,
enemy,guardian,0,0,0,0,-25,
enemy,swarmer,0,-25,0,0,0,
enemy,linker,0,0,0,-30,0,
enemy,support_drone,0,0,0,-30,0,
enemy,marksman,0,0,-20,0,0,
enemy,rimecaster,0,-30,50,0,0,freeze
enemy,rammer,10,0,0,0,-25,
enemy,stoker,0,50,-25,0,0,burn
enemy,hunter,0,15,0,0,0,
enemy,drover,0,0,0,-20,0,
enemy,sentry,10,0,0,-30,-20,
enemy,ironclad,15,0,0,15,-40,
enemy,frostlayer,0,-30,50,0,0,freeze
enemy,demolisher,10,20,0,-20,0,
enemy,leviathan_parasite,0,0,0,-25,0,
enemy,moon_automaton,0,0,0,-25,0,
enemy,ferro_wreck,10,0,0,0,-25,
enemy,scrap_hulk,10,0,0,0,-25,
# Bosses and semibosses: their own element and a weakness to prepare for; no kinetic resistance (their duel times are tuned on a plain shot) (rank rows already keep them from freezing or being interrupted).
enemy,glacia,0,-30,75,0,0,chill
enemy,glacia_crystal,0,0,100,0,0,chill
enemy,archivist,0,-30,0,0,0,
enemy,leviathan,0,0,0,-20,0,
enemy,hive,0,-25,0,0,0,
enemy,corona,0,100,-25,0,0,burn
enemy,pira,0,100,-25,0,0,burn
enemy,kesh,0,0,0,0,-20,
enemy,volta,0,0,0,75,-25,
enemy,volta_unit,0,0,0,75,-25,
enemy,ferro,0,0,0,0,-30,
enemy,ferro_turret,0,0,0,0,-30,
enemy,collector,0,20,20,20,20,
enemy,talasa,0,0,0,50,-20,
enemy,chimera,0,0,0,-25,50,
enemy,nemesia,0,0,0,0,-30,
enemy,gravida,0,0,0,0,50,
enemy,moon,0,0,0,0,-20,
enemy,architect,0,25,25,25,25,
enemy,echo,0,15,15,15,15,
enemy,galaiko,0,15,15,15,15,
enemy,mott,0,40,-20,0,0,burn
enemy,harrier,0,-25,60,0,0,chill
enemy,sleepless_eye,0,0,0,-25,0,
# CAT-C8 regional families (regions 6-13): each fears what its own kind cannot shrug off.
enemy,squall,0,0,0,40,-25,shock
enemy,boarder,10,0,0,0,-35,
enemy,polyp,0,-30,0,20,0,
enemy,parhelion,0,45,-25,0,0,burn
enemy,reassembler,10,0,0,-35,0,
enemy,graviton,0,0,0,-20,35,
enemy,sexton,0,-25,35,0,0,freeze
enemy,wraith,0,0,0,-25,40,
# Enemy affixes: the elemental ones also set the enemy's element (enemy_affixes.csv \`element\`), so these rows only add what is extra.
affix,warded,0,35,35,35,35,
# Ranks: bosses and semibosses never freeze nor are interrupted by a discharge (GDD 06: a boss decides which attacks can be interrupted).
rank,semiboss,0,0,0,0,0,freeze|shock
rank,boss,0,0,0,0,0,freeze|shock
`,W=`# Elemental share of a weapon's damage (F5-02, GDD 06 «la familia determina la composición del daño»). share = 0..1 of each hit in \`element\`,
# the rest is kinetic. freezes = true lets the weapon complete a freeze (a fire weapon never freezes). Weapons not listed are kinetic; a
# themed enemy (elements.json themedAttackShare) and the pilot's elemental affixes add their own share on top.
weapon,element,share,freezes
# Pilot families with an element of their own: an elemental affix of another element never rolls on them.
arc_caster,electric,0.6,false
shardfan,ice,0.5,false
prism,plasma,0.5,false
beam,plasma,0.3,false
longbeam,plasma,0.3,false
# CAT-C5b: the flamer burns (most of its damage is fire), the cryolance is pure cold and can freeze.
flamer,fire,0.8,false
cryolance,ice,1,true
# Hostile weapons.
rime_burst,ice,1,false
frost_mine,ice,1,false
glacia_shard,ice,0.6,true
glacia_chill,ice,1,false
harrier_shard,ice,0.5,false
harrier_talon,ice,0.8,true
corona_ember,fire,1,false
corona_flare,fire,1,false
pira_ember,fire,0.8,false
pira_flame,fire,1,false
pira_cinder,fire,1,false
mott_rivet,fire,0.3,false
volta_bolt,electric,1,false
talasa_orb,electric,0.4,false
talasa_jelly,electric,0.6,false
leviathan_ray,electric,0.5,false
chimera_ray,plasma,0.6,false
gravida_umbra,plasma,0.5,false
moon_lance,plasma,0.5,false
storm_coil,electric,0.7,false
abyss_ray,plasma,0.5,false
# C3-6: Ball Lightning's sweep and the arcs between its mines are lightning.
spark_beam,electric,1,false
spark_arc,electric,1,false
`,G=`# Regional market (FB7-ECON-01): what each port pays more for, discounts, sells and infuses. One row, one rule; the port id is the
# region id (progression.json ports). Multipliers are the first pass of the balance-designer (numbers measured in
# Documentation/Design/regional-economy-proposal.md, «Medido»).
# type demand:   the port pays \`mul\` times the price of target (a goods / treasure id, or @goods / @treasure for the whole kind). A row for the
#                id wins over the row for its kind. The goods of a region are bought by its two neighbours, and the Crossing (Kesh's auction)
#                pays all of them a little more.
# type discount: the service \`target\` costs \`mul\` times here: workshop (weapon ranks), dock (hull ranks), drones (drone ranks), hangar (hull
#                purchases) and repair. Below 1.
# type stock:    the port sells the material \`target\` (never a core) at the price of its level times \`mul\` (about x3: it costs more than mining it).
# type infusion: the port offers the Infusion service for the element \`target\` (the essence of that element is the resource whose \`element\` it is).
port,type,target,mul
# Mina Antigua: iron and hull work.
mine,demand,frost_bloom,1.5
mine,discount,dock,0.8
mine,stock,iron,3
# Borde de Cristal: crystal and weapons; the ice essence is infused here.
crystal,demand,vein_ingot,1.5
crystal,demand,archive_ink,1.5
crystal,discount,workshop,0.8
crystal,infusion,ice,1
crystal,stock,crystal,3
# Profundo: gas and drone work.
deep,demand,frost_bloom,1.5
deep,demand,ember_salt,1.5
deep,discount,drones,0.8
deep,stock,volatile,3
# Ascuas: fire essence.
ember,demand,archive_ink,1.5
ember,demand,kesh_doubloon,1.5
ember,infusion,fire,1
ember,stock,fire_essence,3
# Cruce: Kesh's auction pays every good and every treasure more; the yard here sells hulls a little cheaper.
crossing,demand,@goods,1.25
crossing,demand,@treasure,1.5
crossing,discount,hangar,0.9
# Tempestad: electric essence.
tempest,demand,kesh_doubloon,1.5
tempest,demand,yard_seal,1.5
tempest,infusion,electric,1
tempest,stock,volt_essence,3
# Astilleros: hull work and hulls.
yards,demand,bottled_bolt,1.5
yards,demand,polyp_pearl,1.5
yards,discount,dock,0.8
yards,discount,hangar,0.9
yards,stock,iron,3
yards,stock,scrap,3
# Arrecife: gas and drone work.
reef,demand,yard_seal,1.5
reef,demand,parhelion_lens,1.5
reef,discount,drones,0.8
reef,stock,volatile,3
# Prisma: crystal and weapons.
prism,demand,polyp_pearl,1.5
prism,demand,dog_tags,1.5
prism,discount,workshop,0.8
prism,stock,crystal,3
# Cementerio: cheap repairs, scrap from the hulks.
graveyard,demand,parhelion_lens,1.5
graveyard,demand,gravity_dust,1.5
graveyard,discount,repair,0.5
graveyard,stock,scrap,3
# Fauces: plasma essence.
maw,demand,dog_tags,1.5
maw,demand,dawn_scroll,1.5
maw,infusion,plasma,1
maw,stock,plasma_essence,3
# Santuario: weapons and the four infusions; the end of the line only buys the Maw's goods.
sanctum,demand,gravity_dust,1.5
sanctum,discount,workshop,0.8
sanctum,infusion,ice,1
sanctum,infusion,fire,1
sanctum,infusion,electric,1
sanctum,infusion,plasma,1
sanctum,stock,crystal,3
`,K=`# Infusion (FB7-ECON-01): the port service that fixes an element in a weapon with the essence of that element. One row per rarity (a unique is never infused).
# essenceAmount x material index(weapon level) essences and credits x credit index(weapon level): the same indices as the workshop, so the price keeps its worth from
# level 1 to 100. It can be repeated: the new element replaces the old one and the weapon keeps its level, rarity and every other property.
rarity,essenceAmount,credits
broken,2,20
normal,3,40
magic,5,90
rare,8,220
set,8,220
`,q=`# Pace by zone temperament (FB11-PACE-01, pacing.md §4.1). Independent of level and biome; a zone's temperament comes from
# its seed and these weights (zone_biomes.csv \`temperament\` overrides it). It multiplies or caps pace_tiers.csv.
# weight*: relative chance of the temperament for a zone whose level falls in 1-5, 5-20, 20-50 or 50+ (0 = never).
# groupChance: chance that each enemy slot of a sector holds a group. soloShare: share of groups forced to size 1.
# sizeAdd: added to the tier's size roll (never above the tier's sizeMax). maxGroups: most groups a sector holds whatever the
# tier's slots (0 = no cap), so a sanctuary or a calm zone stays quiet at level 100. ambushMul / showerMul / eventMul: multipliers of
# the haulers' ambush chance, the rate of asteroid showers and the rate of ambient moments (shooting stars, comets).
# calmWindow: seconds without new encounters after a strong fight (FB11-PACE-02). peakGap: least seconds between two
# tension peaks (ambush, shower). patrolSeconds / repopulateSeconds: how long a cleared group stays away, and until it
# returns whole (before that it returns as a small patrol).
id,weight1_5,weight5_20,weight20_50,weight50_100,groupChance,soloShare,sizeAdd,maxGroups,ambushMul,showerMul,eventMul,calmWindow,peakGap,patrolSeconds,repopulateSeconds
sanctuary,15,10,10,8,0.1,1,0,1,0,0.3,2,180,300,600,900
calm,45,20,20,12,0.55,0.7,0,1,0.3,0.6,1.5,90,180,150,420
normal,40,40,35,40,0.85,0.2,0,0,1,1,1,45,90,75,200
tense,0,30,25,20,1,0.15,1,0,1.6,1.3,0.8,25,50,50,150
warfront,0,0,10,20,1,0.05,2,0,2,1,0.6,12,30,40,110
`,J=`# What a zone of this level may hold at most (FB11-PACE-01, pacing.md §4.2). Level and enemy families come from the zone
# (zone-map) and its region; this table only says how many slots a sector has and how big a group may be.
# slots: enemy slots per sector (each one holds a group with the temperament's groupChance). sizeMin/sizeMax: group size roll.
minLevel,maxLevel,slots,sizeMin,sizeMax
1,3,1,1,1
4,9,2,2,3
10,19,4,2,3
20,49,4,2,4
50,100,5,3,6
`,Y={temperamentWeightFrom:[5,20,50],meter:{exchangeSeconds:4,miningSeconds:5,sightRange:1600,travelSpeedShare:.6,travelSeconds:5},director:{strongFightSeconds:20,strongFightHullShare:.5,strongFightKills:3,fightOverSeconds:5},moments:{ambientEvery:[90,180],voiceSilence:60,calmLine:{travelSeconds:45,miningSeconds:60,calmSeconds:60,gap:150},shootingStarWeight:3,cometWeight:1,distantSunWeight:1,distantSunClear:6e3,distance:[500,1100]}},X={cycle:{per:{hull:.2,damage:.2,credits:.2,uniqueChance:.25},heirloomLevel:1},scaledRuns:[`echo_incursion`]},Z=`# Which biome (biomes.csv) each named zone uses (ZONE-LOOK). zone = the zone's i18n name key; a region whose zones are
# not listed falls back to the \`biome\` of the region in worldgen.json. Same name with a roman numeral (II, III) = same
# biome, stronger look (worldgen.json biomeLook.intensityBySuffix).
# field: asteroid field profile (asteroid_fields.csv). phenomena: zone phenomena ids separated by | (none yet:
# reserved for travelling storms and nebulae with gameplay effects, designed in their own task).
zone,biome,field,phenomena,temperament
zone.mine.1,rust,normal,
zone.mine.2,rust,stream,
zone.mine.3,rust,shards,
zone.mine.4,ember,boulders,
zone.mine.5,rust,sparse,
zone.mine.6,void,swarm,
zone.mine.7,void,stream,
zone.mine.8,ember,colossi,
zone.crystal.1,frost,shards,
zone.crystal.2,plasma,normal,
zone.crystal.3,frost,swarm,
zone.crystal.4,ember,colossi,
zone.crystal.5,frost,shards,
zone.crystal.6,plasma,boulders,
zone.crystal.7,storm,normal,
zone.crystal.8,frost,colossi,
zone.crystal.9,frost,stream,
zone.crystal.10,storm,shards,
zone.deep.1,void,sparse,
zone.deep.2,void,colossi,
zone.deep.3,void,sparse,
zone.deep.4,storm,shards,
zone.deep.5,rust,boulders,
zone.deep.6,storm,swarm,
zone.deep.7,void,swarm,
zone.deep.8,frost,normal,
zone.deep.9,void,sparse,
zone.deep.10,frost,colossi,
zone.deep.11,plasma,boulders,
zone.deep.12,ember,swarm,
zone.deep.13,storm,stream,
zone.deep.14,ember,shards,
zone.ember.1,ember,normal,
zone.ember.2,ember,sparse,
zone.ember.3,ember,boulders,
zone.ember.4,ember,shards,
zone.ember.5,ember,volatile,
zone.ember.6,void,swarm,
zone.ember.7,rust,sparse,
zone.ember.8,ember,boulders,
zone.ember.9,ember,colossi,
zone.ember.10,ember,stream,
zone.ember.11,ember,volatile,
zone.ember.12,ember,stream,
zone.ember.13,rust,shards,
zone.ember.14,ember,normal,
zone.crossing.1,gold,stream,
zone.crossing.2,gold,normal,
zone.crossing.3,gold,sparse,
zone.crossing.4,gold,stream,
zone.crossing.5,gold,shards,
zone.crossing.6,rust,boulders,
zone.crossing.7,gold,sparse,
zone.crossing.8,ember,normal,
zone.crossing.9,gold,swarm,
zone.crossing.10,gold,colossi,
zone.crossing.11,void,sparse,
zone.crossing.12,gold,stream,
zone.tempest.1,storm,normal,
zone.tempest.2,storm,sparse,
zone.tempest.3,storm,stream,
zone.tempest.4,storm,shards,
zone.tempest.5,plasma,sparse,
zone.tempest.6,storm,boulders,
zone.tempest.7,storm,sparse,
zone.tempest.8,void,normal,
zone.tempest.9,storm,colossi,
zone.tempest.10,storm,stream,
zone.tempest.11,gold,sparse,
zone.tempest.12,storm,swarm,
zone.yards.1,iron,boulders,
zone.yards.2,iron,normal,
zone.yards.3,iron,shards,
zone.yards.4,iron,colossi,
zone.yards.5,rust,sparse,
zone.yards.6,iron,stream,
zone.yards.7,iron,boulders,
zone.yards.8,storm,sparse,
zone.yards.9,iron,normal,
zone.yards.10,void,shards,
zone.yards.11,iron,boulders,
zone.yards.12,iron,sparse,
zone.reef.1,reef,sparse,
zone.reef.2,reef,normal,
zone.reef.3,reef,stream,
zone.reef.4,reef,sparse,
zone.reef.5,frost,sparse,
zone.reef.6,reef,shards,
zone.reef.7,reef,boulders,
zone.reef.8,plasma,stream,
zone.reef.9,reef,colossi,
zone.reef.10,reef,normal,
zone.reef.11,storm,sparse,
zone.reef.12,reef,stream,
zone.prism.1,prism,shards,
zone.prism.2,prism,normal,
zone.prism.3,prism,sparse,
zone.prism.4,prism,shards,
zone.prism.5,plasma,sparse,
zone.prism.6,prism,stream,
zone.prism.7,prism,boulders,
zone.prism.8,frost,shards,
zone.prism.9,prism,colossi,
zone.prism.10,prism,normal,
zone.prism.11,reef,sparse,
zone.prism.12,prism,shards,
zone.graveyard.1,graveyard,sparse,
zone.graveyard.2,graveyard,normal,
zone.graveyard.3,graveyard,colossi,
zone.graveyard.4,graveyard,boulders,
zone.graveyard.5,iron,normal,
zone.graveyard.6,graveyard,sparse,
zone.graveyard.7,graveyard,stream,
zone.graveyard.8,storm,sparse,
zone.graveyard.9,graveyard,normal,
zone.graveyard.10,graveyard,boulders,
zone.graveyard.11,graveyard,sparse,
zone.graveyard.12,graveyard,normal,
zone.maw.1,maw,sparse,
zone.maw.2,maw,stream,
zone.maw.3,maw,normal,
zone.maw.4,maw,shards,
zone.maw.5,maw,colossi,
zone.maw.6,plasma,sparse,
zone.maw.7,maw,stream,
zone.maw.8,maw,sparse,
zone.maw.9,frost,normal,
zone.maw.10,maw,shards,
zone.maw.11,storm,stream,
zone.maw.12,maw,sparse,
zone.sanctum.1,sanctum,sparse,
zone.sanctum.2,sanctum,boulders,
zone.sanctum.3,sanctum,normal,
zone.sanctum.4,sanctum,shards,
zone.sanctum.5,prism,sparse,
zone.sanctum.6,sanctum,colossi,
zone.sanctum.7,sanctum,sparse,
zone.sanctum.8,sanctum,boulders,
zone.sanctum.9,frost,sparse,
zone.sanctum.10,sanctum,normal,
zone.sanctum.11,sanctum,shards,
zone.sanctum.12,sanctum,sparse,
zone.veil.1,veil,sparse,
zone.veil.2,veil,normal,
zone.veil.3,veil,shards,
zone.veil.4,veil,sparse,
zone.veil.5,veil,colossi,
zone.veil.6,veil,stream,
zone.veil.7,veil,sparse,
zone.veil.8,veil,boulders,
zone.veil.9,veil,normal,
zone.veil.10,veil,sparse,
`,Q=`# Regional family names (CAT-C9): what the same enemy archetype is called in the territory of each faction. Names only,
# never stats. enemy = id in enemies.csv, region = id in worldgen.json, nameKey = i18n key (es.json / en.json).
# A pair not listed here keeps the archetype's own name (enemies.csv nameKey): the Vein Raiders of the mine keep the base names.
enemy,region,nameKey
patrol,crystal,enemy.patrol.crystal
interceptor,crystal,enemy.interceptor.crystal
guardian,crystal,enemy.guardian.crystal
swarmer,crystal,enemy.swarmer.crystal
marksman,crystal,enemy.marksman.crystal
patrol,deep,enemy.patrol.deep
interceptor,deep,enemy.interceptor.deep
guardian,deep,enemy.guardian.deep
swarmer,deep,enemy.swarmer.deep
marksman,deep,enemy.marksman.deep
patrol,ember,enemy.patrol.ember
interceptor,ember,enemy.interceptor.ember
guardian,ember,enemy.guardian.ember
swarmer,ember,enemy.swarmer.ember
marksman,ember,enemy.marksman.ember
patrol,crossing,enemy.patrol.crossing
interceptor,crossing,enemy.interceptor.crossing
guardian,crossing,enemy.guardian.crossing
swarmer,crossing,enemy.swarmer.crossing
marksman,crossing,enemy.marksman.crossing
patrol,tempest,enemy.patrol.tempest
interceptor,tempest,enemy.interceptor.tempest
guardian,tempest,enemy.guardian.tempest
swarmer,tempest,enemy.swarmer.tempest
marksman,tempest,enemy.marksman.tempest
patrol,yards,enemy.patrol.yards
interceptor,yards,enemy.interceptor.yards
guardian,yards,enemy.guardian.yards
swarmer,yards,enemy.swarmer.yards
marksman,yards,enemy.marksman.yards
patrol,reef,enemy.patrol.reef
interceptor,reef,enemy.interceptor.reef
guardian,reef,enemy.guardian.reef
swarmer,reef,enemy.swarmer.reef
marksman,reef,enemy.marksman.reef
patrol,prism,enemy.patrol.prism
interceptor,prism,enemy.interceptor.prism
guardian,prism,enemy.guardian.prism
swarmer,prism,enemy.swarmer.prism
marksman,prism,enemy.marksman.prism
patrol,graveyard,enemy.patrol.graveyard
interceptor,graveyard,enemy.interceptor.graveyard
guardian,graveyard,enemy.guardian.graveyard
swarmer,graveyard,enemy.swarmer.graveyard
marksman,graveyard,enemy.marksman.graveyard
patrol,maw,enemy.patrol.maw
interceptor,maw,enemy.interceptor.maw
guardian,maw,enemy.guardian.maw
swarmer,maw,enemy.swarmer.maw
marksman,maw,enemy.marksman.maw
patrol,sanctum,enemy.patrol.sanctum
interceptor,sanctum,enemy.interceptor.sanctum
guardian,sanctum,enemy.guardian.sanctum
swarmer,sanctum,enemy.swarmer.sanctum
marksman,sanctum,enemy.marksman.sanctum
patrol,veil,enemy.patrol.veil
interceptor,veil,enemy.interceptor.veil
guardian,veil,enemy.guardian.veil
swarmer,veil,enemy.swarmer.veil
marksman,veil,enemy.marksman.veil
# CAT-C8: each new regional family is known by its own name at home and by the next region's faction where it also flies.
squall,yards,enemy.squall.yards
boarder,reef,enemy.boarder.reef
polyp,prism,enemy.polyp.prism
parhelion,graveyard,enemy.parhelion.graveyard
reassembler,maw,enemy.reassembler.maw
graviton,sanctum,enemy.graviton.sanctum
sexton,veil,enemy.sexton.veil
`,$=`# Asteroid field profiles (ZONE-LOOK-06): how the rocks of a zone are shaped and how many there are. zone_biomes.csv
# gives each zone its field. Rocks stay circles for collisions; \`stretch\` only changes how long the polygon looks.
# density: multiplier of worldgen asteroidsPerSector. sizeMin/sizeMax: multipliers of worldgen asteroidRadius [min, max].
# sizeSkew: exponent on the size roll (above 1 = mostly small, below 1 = mostly big). stretch: longest/shortest axis of
# the most elongated rock (1 = round). jag: lowest radius of a polygon corner (0.78 = classic, lower = more broken).
# giantChance: chance of a giant rock in a sector (-1 = the region's or worldgen's default).
# driftMin/driftMax: speed range of a rock (u/s; big rocks go slower, see worldgen hazards.driftSizeRef). flow: share of
# rocks that follow the zone's current (one direction per zone from the seed); the rest drift any way. spread: how far
# (radians) a flowing rock may turn from the current (F5-13). volatile: chance that a rock is volatile (−1 = the region's
# rockMix); the \`volatile\` field packs them so one blast sets off the whole field (space-hazards.md #19). cluster: 0..1, how
# far each rock is pulled toward one of three clumps of its sector (0 = spread evenly).
id,density,sizeMin,sizeMax,sizeSkew,stretch,jag,giantChance,driftMin,driftMax,flow,spread,volatile,cluster
normal,1,1,1,1,1.15,0.78,-1,4,30,0.35,0.6,-1,0
colossi,0.6,1.3,2,0.7,1.2,0.8,0.45,2,14,0.5,0.4,-1,0
swarm,2.6,0.4,0.7,1.6,1.25,0.7,0,20,90,0.2,1,-1,0
shards,1.1,0.8,1.3,1,2.6,0.6,-1,10,55,0.7,0.3,-1,0
boulders,0.55,1.3,1.7,0.8,1.05,0.9,-1,3,20,0.3,0.5,-1,0
sparse,0.4,0.8,1.2,1,1.15,0.78,-1,6,40,0.2,0.8,-1,0
stream,1.5,0.5,0.9,1.4,1.6,0.72,-1,60,150,0.9,0.18,-1,0
volatile,3,0.7,1.1,1.1,1.1,0.74,0,3,16,0.3,0.6,0.5,0.78
`,ee=`# Giant suns and stars (F5-13, Documentation/Design/space-hazards.md). zone_hazards.csv says which biome holds which.
# Radii in world units, measured from the centre: core = drawn disc; kill = lethal zone (killDps); heat = where damage
# starts (it grows with the square of how deep you are, up to heatDps at the kill edge); corona = warning only, no damage.
# heatDps/killDps: share of the ship's max hull per second (level independent). pulse: seconds between damage ticks
# (0 = smooth; a storm sun hits in readable discharges). drag: 0..1 top speed loss at the kill edge (ice). pull: drift in u/s
# toward the centre at the kill edge, fading to 0 at the corona (black hole); braking cannot cancel it. element: damage type (F5-02 resistances hook).
# pullCurve: how the pull grows from the corona inward (FB11-HAZ-01): (depth share)^pullCurve, 1 = linear. Above 1 it is
#   gentle at the rim and brutal near the centre: full power escapes from the heat edge, nothing escapes from the core.
# pair/orbit (second tranche): a binary is two copies of the row orbiting their centre at ±pair u, one lap every orbit s.
# beams/beamSpin/beamWidth: a pulsar's sweeping beams (count, rad/s, rad wide); its heat burns only inside a beam, the core always.
# minLevel: lowest zone level where a cell may roll it.
# color/core/glow: rim, centre and halo colours (#RRGGBB). dark: true draws a black disc with a bright accretion ring.
id,element,core,kill,heat,corona,heatDps,killDps,pulse,drag,pull,pullCurve,color,coreColor,glow,dark,nameKey,pair,orbit,beams,beamSpin,beamWidth,minLevel
fire_sun,fire,660,756,1308,2240,0.22,0.75,0,0,0,1,#ff6a2a,#fff0c8,#ff4010,false,star.fire_sun,0,0,0,0,0,0
ice_sun,ice,616,714,1266,2160,0.16,0.75,0,0.55,0,1,#8ec5ff,#f4fbff,#3a8cff,false,star.ice_sun,0,0,0,0,0,0
storm_sun,electric,572,672,1224,2080,0.2,0.75,1.2,0,0,1,#c79bff,#fbf6ff,#7a3cff,false,star.storm_sun,0,0,0,0,0,0
plasma_sun,plasma,660,756,1164,2320,0.3,0.8,0,0,0,1,#ff4fd8,#ffe8fa,#d01aa8,false,star.plasma_sun,0,0,0,0,0,0
red_giant,fire,1144,1260,1920,2880,0.12,0.6,0,0,0,1,#ff5030,#ffb070,#c02810,false,star.red_giant,0,0,0,0,0,0
dark_star,void,200,300,900,1500,0.1,1,0,0,300,2.5,#b090ff,#0c0814,#5a3ab0,true,star.dark_star,0,0,0,0,0,0
white_dwarf,fire,264,336,816,1600,0.28,0.8,0,0,0,1,#e8f2ff,#ffffff,#9ab8ff,false,star.white_dwarf,0,0,0,0,0,0
binary_dwarf,fire,170,230,540,1100,0.3,0.8,0,0,0,1,#ffd27a,#fffbe8,#ff9a30,false,star.binary_dwarf,760,46,0,0,0,10
binary_storm,electric,160,220,520,1060,0.22,0.8,1,0,0,1,#7fe6ff,#f2fdff,#2aa8ff,false,star.binary_storm,720,40,0,0,0,10
pulsar,electric,110,190,2100,2700,0.55,1,0,0,0,1,#9ff7ff,#ffffff,#36c8ff,false,star.pulsar,0,0,2,0.45,0.16,10
`,te=`# What each biome (biomes.csv) puts in space (F5-13, Documentation/Design/space-hazards.md).
# stars: star ids (stars.csv) with weights, «id:weight» separated by |. starChance: chance per star cell (worldgen
# hazards.starCell × starCell sectors) whose centre sector is of this biome. monolithChance: chance per sector of an
# unbreakable monolith. showerEvery: mean seconds of flight in the biome between asteroid showers (0 = never).
# showerRate: meteors per second while a shower lasts. riftChance: chance per sector of an energy rift (second tranche).
# wreckChance/geodeChance: chance per sector of a giant wreck (salvage) or a geode (crystal tips); one landmark per sector at most.
# beltChance: chance that a still sun has an asteroid belt in its heat band (worldgen hazards.belt).
biome,stars,starChance,monolithChance,showerEvery,showerRate,riftChance,wreckChance,geodeChance,beltChance
haven,,0,0,0,0,0,0,0,0
rust,red_giant:3|fire_sun:1|white_dwarf:1|binary_dwarf:1,0.3,0.14,150,1.6,0,0.05,0,0.3
ember,fire_sun:4|red_giant:2|white_dwarf:1|binary_dwarf:1,0.45,0.2,140,2,0,0,0,0.35
frost,ice_sun:5|white_dwarf:1|dark_star:1|binary_storm:1,0.4,0.22,240,1.4,0,0,0.06,0.4
storm,storm_sun:5|white_dwarf:1|dark_star:1|pulsar:1|binary_storm:1,0.4,0.14,300,1.4,0.1,0,0,0.25
plasma,plasma_sun:5|white_dwarf:1|pulsar:1,0.4,0.14,300,1.4,0.08,0,0.05,0.3
void,dark_star:4|storm_sun:1|white_dwarf:1|pulsar:1,0.35,0.24,420,1.2,0.04,0.05,0,0.2
gold,white_dwarf:3|red_giant:2|fire_sun:1|binary_dwarf:1,0.35,0.16,260,1.4,0,0.03,0,0.35
iron,red_giant:2|white_dwarf:3|dark_star:1|binary_dwarf:1,0.35,0.22,220,1.6,0.03,0.08,0,0.3
reef,white_dwarf:3|ice_sun:2|plasma_sun:1|binary_storm:1,0.35,0.16,300,1.2,0,0,0.04,0.4
prism,white_dwarf:2|plasma_sun:2|ice_sun:1|storm_sun:1|pulsar:1|binary_storm:1,0.4,0.18,320,1.2,0.08,0,0.08,0.35
graveyard,white_dwarf:3|ice_sun:2|storm_sun:1|pulsar:1,0.3,0.14,300,1.2,0.04,0.1,0,0.25
maw,dark_star:4|red_giant:2|plasma_sun:1|pulsar:1|binary_dwarf:1,0.4,0.18,320,1.2,0.05,0.04,0,0.3
sanctum,white_dwarf:3|plasma_sun:2|fire_sun:1|binary_dwarf:1|pulsar:1,0.3,0.14,300,1.2,0.06,0,0.04,0.3
veil,white_dwarf:3|dark_star:2|ice_sun:1|pulsar:1|binary_storm:1,0.3,0.14,300,1.2,0.05,0.03,0,0.25
`,ne=`# Zone phenomena (F5-12, Documentation/Design/zone-phenomena-proposal.md §3): one row each. Names and descriptions in i18n
# (phenomenon.<id> and phenomenon.<id>.desc); colours come from the biome of the region where each one is born.
# shape: front (band crossing in a line), cloud (drifts), cell (wanders), well (almost still, pulls), wave (fixed origin, a ring
# every \`period\` s). element: damage type of its harm (none = harmless). speed: u/s (a wave: how fast its ring grows).
# lifeMin/lifeMax: seconds it lasts. radius: cloud/cell/well radius, half the length of a front, reach of a wave's ring.
# width: half the depth of a front along its travel; a comet: half the width of its tail at the head (radius = tail length). warn: seconds of warning before it reaches the pilot (≥ 4). icon: glyph in the HUD chip and the map (never colour alone).
id,shape,element,speed,lifeMin,lifeMax,radius,width,warn,period,icon
ice_front,front,ice,50,180,240,1700,380,6,0,❄
static_nebula,cloud,none,15,360,600,1150,0,6,0,⊘
firestorm,cloud,fire,20,240,360,900,0,5,0,♨
ion_storm,cell,electric,35,120,240,800,0,5,0,ϟ
solar_wind,front,none,80,120,180,1900,600,5,0,»
plasma_fog,cloud,plasma,12,300,480,1000,0,4,0,✺
reef_bloom,cloud,none,8,300,480,800,0,4,0,✿
prism_haze,cloud,none,10,360,600,1000,0,5,0,◈
silence_wave,wave,none,700,240,360,2300,0,4,55,◎
gravity_tide,well,void,4,400,600,1600,0,6,0,◉
# F5-12: a river of debris drifts across very slowly (almost fixed) and carries ships along its length; small impacts inside.
debris_river,front,kinetic,6,300,480,2600,260,6,0,≋
# F5-13 second tranche (space-hazards.md #15): a comet crosses the region fast, its long tail streaming behind; the tail chills.
comet,comet,ice,150,150,220,2400,230,6,0,☄
`,re=`# What each zone phenomenon (phenomena.csv) does, by intensity: i1 outer rings of its region, i2 middle, i3 core (F5-12).
# mod.<stat>: added to the multiplier of that stat while inside (−0.3 = 30 % less); stats: maxSpeed, acceleration, shieldRegen,
# frontArmor, lockRange (lock-on reach: interference; manual aim is never touched), weaponHeat (heat per shot), detected
# (how far enemies notice you). dps: share of hull + shield per second (more toward the core; never takes the pilot under
# hazards.phenomena.hullFloor). push: u/s along its travel. pull: u/s toward its centre (more toward the core). repair: share of
# max hull per second. strikeEvery / strikeDamage: seconds between lightning strikes and their share of hull + shield.
# silence: seconds a wave's ring shuts the hull ability and the special; shieldCut: share of the shield it leaves.
# bend: largest turn (radians) a shot takes crossing it (guided missiles keep their course). flow: u/s along the length of a
# front (a river: high and low by worldgen hazards.phenomena.riverCycle).
phenomenon,effect,i1,i2,i3
ice_front,mod.maxSpeed,-0.25,-0.35,-0.45
ice_front,mod.acceleration,-0.3,-0.3,-0.35
ice_front,dps,0.003,0.005,0.007
static_nebula,mod.lockRange,-0.6,-0.7,-0.8
static_nebula,mod.detected,-0.6,-0.67,-0.7
firestorm,dps,0.015,0.025,0.035
firestorm,mod.weaponHeat,0.5,0.5,0.6
ion_storm,mod.lockRange,-0.4,-0.5,-0.6
ion_storm,mod.shieldRegen,-0.5,-0.5,-0.5
ion_storm,strikeEvery,3.5,3,2.5
ion_storm,strikeDamage,0.08,0.1,0.12
solar_wind,push,90,110,130
solar_wind,mod.shieldRegen,1,1,1
plasma_fog,mod.frontArmor,-0.3,-0.45,-0.6
plasma_fog,dps,0.003,0.004,0.005
reef_bloom,repair,0.005,0.006,0.007
prism_haze,bend,0.14,0.2,0.26
silence_wave,silence,3,4,5
silence_wave,shieldCut,0.5,0.5,0.5
gravity_tide,pull,60,80,100
gravity_tide,dps,0.01,0.02,0.03
debris_river,flow,120,150,180
debris_river,dps,0.002,0.003,0.004
comet,mod.maxSpeed,-0.2,-0.28,-0.35
comet,mod.acceleration,-0.2,-0.25,-0.3
comet,dps,0.004,0.006,0.008
`,ie=`# Which zone phenomena (phenomena.csv) each region (worldgen.json regions) brings (F5-12): its signature, so one is nearly
# always about. maxActive: how many of it at once around the pilot. cooldownMin/Max: seconds of flight in the region before the
# next one (also the wait for the first). Santuario and El Velo cross two (proposal §4).
region,phenomenon,maxActive,cooldownMin,cooldownMax
home,reef_bloom,1,600,900
mine,solar_wind,1,150,260
crystal,ice_front,1,45,90
deep,static_nebula,1,45,90
ember,firestorm,1,45,90
crossing,solar_wind,1,60,120
crossing,debris_river,1,120,240
tempest,ion_storm,2,35,70
yards,plasma_fog,1,45,90
yards,debris_river,1,90,180
reef,reef_bloom,1,45,90
prism,prism_haze,1,45,90
graveyard,silence_wave,1,45,90
graveyard,debris_river,1,60,120
maw,gravity_tide,1,45,90
sanctum,gravity_tide,1,60,120
sanctum,prism_haze,1,60,120
veil,ice_front,1,60,120
veil,ion_storm,1,60,120
crystal,comet,1,240,420
reef,comet,1,300,540
`,ae=`# Loot tables. source = enemy id or rock:<material>. amount = int(min..max) × the economy index of the source level; chance per roll.
# The index comes from progression.json \`economy\` (BAL-B2): credits ×(1 + 0.5 per level), materials ×(1 + 0.03 per level), anything else ×1.
# resource may be @junk, @treasure or @goods: one item of that kind is picked at random among those whose minLevel the source level has reached (and whose
# maxLevel it has not passed). @goods (FB7-ECON-01) is the regional trade good of the region where the source is: about 1 in 30-50 kills, so the goods are
# a secondary income of the region (the Medido section of regional-economy-proposal.md measures their share).
# minLevel: the row only rolls from that source level on. singular: never expires, stays on the map until picked up.
# unknown = a weapon waiting to be revealed (FB7-LOOT-01): ~1 per 5-8 normal kills (test/weapon-loot.test.ts); magic enemies roll it x4 and bosses x20 (progression.json weaponDrop).
# unknown_drone = a drone waiting to be revealed (DRN-3): roughly a fifth as often as a weapon, never before the first drone is rescued. It reuses
# the weapon_drops.csv row of its source (chanceMul, level of the find, magic find); its role shows on the ground, never its rarity.
# Rocks and giants use the level of the zone they are in; derelicts use the sector ring.
source,resource,min,max,chance,singular,minLevel
patrol,credits,6,12,1
patrol,scrap,1,3,0.8
patrol,unknown,1,1,0.15
patrol,unknown_drone,1,1,0.02
patrol,@junk,1,1,0.5
patrol,@treasure,1,1,0.008
patrol,@goods,1,1,0.03
interceptor,credits,8,14,1
interceptor,scrap,1,2,0.7
interceptor,unknown,1,1,0.2
interceptor,unknown_drone,1,1,0.03
interceptor,@junk,1,1,0.5
interceptor,@treasure,1,1,0.012
interceptor,@goods,1,1,0.03
guardian,credits,14,24,1
guardian,scrap,3,6,1
guardian,unknown,1,1,0.3
guardian,unknown_drone,1,1,0.06
guardian,@junk,1,2,0.6
guardian,@treasure,1,1,0.05
guardian,core,1,1,0.03,,5
guardian,@goods,1,1,0.05
rank:elite,core,1,1,0.08
swarmer,credits,2,5,0.8
swarmer,scrap,0,1,0.5
swarmer,unknown,1,1,0.06
swarmer,unknown_drone,1,1,0.01
swarmer,@junk,1,1,0.3
swarmer,@goods,1,1,0.02
rock:iron,iron,1,3,1
rock:iron,@junk,1,1,0.1
rock:iron,@goods,1,1,0.015
rock:crystal,crystal,1,2,1
rock:crystal,iron,0,1,0.5
rock:crystal,@junk,1,1,0.08
rock:crystal,@treasure,1,1,0.01
rock:crystal,@goods,1,1,0.015
# Hulks (F5-10b): dead ships drifting in the Titans' Graveyard. Scrap first, some iron, and now and then what the crew left.
rock:hulk,scrap,2,4,1
rock:hulk,iron,0,2,0.5
rock:hulk,@junk,1,1,0.2
rock:hulk,@treasure,1,1,0.02
rock:hulk,unknown,1,1,0.02
rock:hulk,@goods,1,1,0.03
# Wreck caches (F5-13 second tranche): the sealed holds around a giant wreck. What the crew could not take with them.
rock:cache,scrap,3,6,1
rock:cache,credits,20,40,1
rock:cache,@treasure,1,1,0.35
rock:cache,unknown,1,1,0.3
rock:cache,@goods,1,1,0.25
# Comet fragments (space-hazards.md §9.2): ice shed by a comet's tail; the rich source of ice essence of the Crystal Edge and the Celeste Reef.
rock:comet,ice_essence,1,2,1
rock:comet,crystal,1,1,0.4
# Essence rocks (FB7-ECON-01): a rock of a zone with an element holds the essence of that element (worldgen.json rockMix.essence). It feeds the
# weapons' Infusion only. A little more than iron per rock, since the zone has fewer of them.
rock:ice_essence,ice_essence,1,2,1
rock:ice_essence,@junk,1,1,0.05
rock:ice_essence,@goods,1,1,0.015
rock:fire_essence,fire_essence,1,2,1
rock:fire_essence,@junk,1,1,0.05
rock:fire_essence,@goods,1,1,0.015
rock:volt_essence,volt_essence,1,2,1
rock:volt_essence,@junk,1,1,0.05
rock:volt_essence,@goods,1,1,0.015
rock:plasma_essence,plasma_essence,1,2,1
rock:plasma_essence,@junk,1,1,0.05
rock:plasma_essence,@goods,1,1,0.015
# Volatile gas (ECON-a): the reward for breaking a volatile rock, ideally from a distance. It feeds the drone bay only.
rock:volatile,volatile,2,4,1
rock:volatile,@junk,1,1,0.05
rock:volatile,@goods,1,1,0.015
warden,credits,120,160,1
warden,unknown,1,1,1,true
warden,unknown_drone,1,1,0.05
warden,scrap,8,12,1
warden,core,2,2,1,true
warden,@treasure,1,1,1,true
linker,credits,10,16,1
poi:derelict,scrap,4,9,1
poi:derelict,credits,10,24,1
poi:derelict,unknown,1,1,0.5
poi:derelict,unknown_drone,1,1,0.06
poi:derelict,crystal,1,3,0.5
poi:derelict,core,1,1,0.05
poi:derelict,@junk,1,3,0.9
poi:derelict,@treasure,1,1,0.15
poi:derelict,@goods,1,1,0.25
poi:machinery,scrap,6,12,1
poi:machinery,iron,3,8,0.8
poi:machinery,credits,14,32,1
poi:machinery,crystal,1,2,0.4
poi:machinery,core,1,1,0.08
poi:machinery,@junk,1,2,0.8
poi:machinery,@treasure,1,1,0.12
poi:machinery,@goods,1,1,0.2
rock:vein,crystal,3,5,1
rock:vein,core,1,1,0.25
rock:vein,@treasure,1,1,0.35,true
# Giant rocks (F4-WEAP-06): a guaranteed windfall for breaking one.
# challenge = the chest of a challenge beacon (FUN-B3): its weapon is certain, magic or better (weapon_drops.csv row \`mission\`).
challenge,credits,40,70,1
challenge,scrap,6,12,1
challenge,unknown,1,1,1,true
challenge,@treasure,1,1,0.6
challenge,core,1,1,0.1
giant,credits,160,220,1
giant,crystal,8,12,1
giant,scrap,6,10,1
giant,unknown,2,2,1,true
giant,unknown_drone,1,1,0.5
giant,core,1,1,1,true
giant,@treasure,1,1,0.4
giant,@junk,1,2,0.7
# CAT-1: marksman and rimecaster copy the raider's rows (credits x1.2); the rammer has little scrap and mostly junk.
marksman,credits,7,14,1
marksman,scrap,1,3,0.8
marksman,unknown,1,1,0.15
marksman,unknown_drone,1,1,0.02
marksman,@junk,1,1,0.5
marksman,@treasure,1,1,0.008
marksman,@goods,1,1,0.03
rimecaster,credits,7,14,1
rimecaster,scrap,1,3,0.8
rimecaster,unknown,1,1,0.15
rimecaster,unknown_drone,1,1,0.02
rimecaster,@junk,1,1,0.5
rimecaster,@treasure,1,1,0.008
rimecaster,@goods,1,1,0.03
rammer,credits,10,18,1
rammer,scrap,2,4,1
rammer,unknown,1,1,0.22
rammer,unknown_drone,1,1,0.04
rammer,@junk,1,1,0.5
rammer,@treasure,1,1,0.02
rammer,@goods,1,1,0.03
# CAT-4: stoker like the swarmer; hunter and drover pay more; sentry and ironclad are heavy loot.
stoker,credits,3,6,0.8
stoker,scrap,0,1,0.5
stoker,unknown,1,1,0.08
stoker,unknown_drone,1,1,0.01
stoker,@junk,1,1,0.3
stoker,@goods,1,1,0.02
hunter,credits,10,18,1
hunter,scrap,2,4,0.9
hunter,unknown,1,1,0.22
hunter,unknown_drone,1,1,0.04
hunter,@junk,1,1,0.5
hunter,@treasure,1,1,0.03
hunter,@goods,1,1,0.03
drover,credits,12,22,1
drover,scrap,2,5,1
drover,unknown,1,1,0.25
drover,unknown_drone,1,1,0.12
drover,@junk,1,2,0.5
drover,@treasure,1,1,0.03
drover,@goods,1,1,0.04
sentry,credits,16,28,1
sentry,scrap,3,6,1
sentry,unknown,1,1,0.3
sentry,unknown_drone,1,1,0.06
sentry,@junk,1,2,0.6
sentry,@treasure,1,1,0.05
sentry,@goods,1,1,0.05
ironclad,credits,18,30,1
ironclad,scrap,4,7,1
ironclad,unknown,1,1,0.32
ironclad,unknown_drone,1,1,0.06
ironclad,@junk,1,2,0.6
ironclad,@treasure,1,1,0.05
ironclad,@goods,1,1,0.05
# CAT-C2: frostlayer pays like the marksman; the demolisher is a heavier hull, so more credits and scrap.
frostlayer,credits,7,14,1
frostlayer,scrap,1,3,0.8
frostlayer,unknown,1,1,0.15
frostlayer,unknown_drone,1,1,0.02
frostlayer,@junk,1,1,0.5
frostlayer,@treasure,1,1,0.008
frostlayer,@goods,1,1,0.03
demolisher,credits,12,22,1
demolisher,scrap,2,5,1
demolisher,unknown,1,1,0.25
demolisher,unknown_drone,1,1,0.04
demolisher,@junk,1,2,0.55
demolisher,@treasure,1,1,0.03
demolisher,@goods,1,1,0.04
# BOSS-B2: the Archivist pays like the first boss (no weapon unique of his own yet: BOSS-B4).
archivist,credits,300,400,1
archivist,unknown,1,1,1,true
archivist,unknown_drone,1,1,0.08
archivist,scrap,14,20,1
archivist,core,3,3,1,true
archivist,@treasure,1,1,1,true
# BOSS-B3: the Leviathan pays more than any boss so far; its unique drone and set piece come from bosses.csv (uniqueChance), not from this table.
leviathan,credits,900,1200,1
leviathan,unknown,2,2,1,true
leviathan,unknown_drone,1,1,0.2
leviathan,scrap,30,40,1
leviathan,core,6,6,1,true
leviathan,@treasure,2,2,1,true
# C3-1: Foreman Mott (semiboss, level 3): a weapon and a core that wait for the pilot (the rank rolls the table twice: weapon_drops semiboss, minimum magic), credits and scrap about half a guardian's. No unique: D-R4.
mott,credits,70,100,1
mott,unknown,1,1,1,true
mott,unknown_drone,1,1,0.1
mott,scrap,6,10,1
mott,core,1,1,1,true
# FUN-OPEN-01: the Gatecrasher (semiboss, level 2, once per game): a full purse and one sealed weapon to open at Origin.
gatecrasher,credits,60,80,1
gatecrasher,unknown,1,1,1,true
gatecrasher,scrap,8,12,1

# C3-2: the Crystal Harrier (relay semiboss, level 8): same shape as Mott's table with the level-8 purse (below a warden's 120-160: a semiboss is a step under a guardian boss). Two sealed finds from the rank, a core that waits, no unique (D-R4).
harrier,credits,110,150,1
harrier,unknown,1,1,1,true
harrier,unknown_drone,1,1,0.1
harrier,scrap,6,10,1
harrier,core,1,1,1,true

# C3-3: the Sleepless Eye (semiboss, level 15): same shape as Harrier's table with the level-15 purse (a semiboss is a step under a guardian boss). Two sealed finds from the rank, a core that waits, no unique (D-R4).
sleepless_eye,credits,170,230,1
sleepless_eye,unknown,1,1,1,true
sleepless_eye,unknown_drone,1,1,0.1
sleepless_eye,scrap,8,14,1
sleepless_eye,core,1,1,1,true

# Mission semibosses of the side stories: the Eye's table (the purse grows with the economy index of the region level). Two sealed finds, a core that waits, no unique (D-R4).
talon_sisters,credits,170,230,1
talon_sisters,unknown,1,1,1,true
talon_sisters,unknown_drone,1,1,0.1
talon_sisters,scrap,8,14,1
talon_sisters,core,1,1,1,true
widowed_hammer,credits,170,230,1
widowed_hammer,unknown,1,1,1,true
widowed_hammer,unknown_drone,1,1,0.1
widowed_hammer,scrap,8,14,1
widowed_hammer,core,1,1,1,true
glass_shark,credits,170,230,1
glass_shark,unknown,1,1,1,true
glass_shark,unknown_drone,1,1,0.1
glass_shark,scrap,8,14,1
glass_shark,core,1,1,1,true
iris_twins,credits,170,230,1
iris_twins,unknown,1,1,1,true
iris_twins,unknown_drone,1,1,0.1
iris_twins,scrap,8,14,1
iris_twins,core,1,1,1,true
raider_ripper,credits,170,230,1
raider_ripper,unknown,1,1,1,true
raider_ripper,unknown_drone,1,1,0.1
raider_ripper,scrap,8,14,1
raider_ripper,core,1,1,1,true
herald,credits,170,230,1
herald,unknown,1,1,1,true
herald,unknown_drone,1,1,0.1
herald,scrap,8,14,1
herald,core,1,1,1,true
faceless_warden,credits,170,230,1
faceless_warden,unknown,1,1,1,true
faceless_warden,unknown_drone,1,1,0.1
faceless_warden,scrap,8,14,1
faceless_warden,core,1,1,1,true
the_toll,credits,170,230,1
the_toll,unknown,1,1,1,true
the_toll,unknown_drone,1,1,0.1
the_toll,scrap,8,14,1
the_toll,core,1,1,1,true

# C3-4: Will-o'-Wisp (lurker semiboss of the Ember Sea, level 23): the semiboss table shape with a purse between the Eye's and the Sisters'.
will_o_wisp,credits,170,230,1
will_o_wisp,unknown,1,1,1,true
will_o_wisp,unknown_drone,1,1,0.1
will_o_wisp,scrap,8,14,1
will_o_wisp,core,1,1,1,true

# C3-6: Ball Lightning (lurker semiboss of the Tempest Nebula, level 39): the semiboss table shape with the purse of the mission semibosses.
ball_lightning,credits,170,230,1
ball_lightning,unknown,1,1,1,true
ball_lightning,unknown_drone,1,1,0.1
ball_lightning,scrap,8,14,1
ball_lightning,core,1,1,1,true
nox,credits,170,230,1
nox,unknown,1,1,1,true
nox,unknown_drone,1,1,0.1
nox,scrap,8,14,1
nox,core,1,1,1,true
nox_titan,credits,260,340,1
nox_titan,unknown,1,1,1,true
nox_titan,unknown_drone,1,1,0.1
nox_titan,scrap,8,14,1
nox_titan,core,1,1,1,true
# CAT-C8: the regional families of regions 6-13 pay like the role they come from (late heavy ones like the Ironclad; the Sexton, like
# the Drover, more sealed drones).
squall,credits,8,16,1
squall,scrap,1,3,1
squall,unknown,1,1,0.22
squall,unknown_drone,1,1,0.04
squall,@junk,1,2,0.5
squall,@treasure,1,1,0.03
squall,@goods,1,1,0.03
boarder,credits,12,20,1
boarder,scrap,3,5,1
boarder,unknown,1,1,0.25
boarder,unknown_drone,1,1,0.04
boarder,@junk,1,2,0.5
boarder,@treasure,1,1,0.03
boarder,@goods,1,1,0.03
polyp,credits,10,18,1
polyp,scrap,2,4,1
polyp,unknown,1,1,0.24
polyp,unknown_drone,1,1,0.05
polyp,@junk,1,2,0.5
polyp,@treasure,1,1,0.03
polyp,@goods,1,1,0.03
parhelion,credits,12,20,1
parhelion,scrap,2,4,1
parhelion,unknown,1,1,0.25
parhelion,unknown_drone,1,1,0.05
parhelion,@junk,1,2,0.5
parhelion,@treasure,1,1,0.04
parhelion,@goods,1,1,0.03
reassembler,credits,18,30,1
reassembler,scrap,4,7,1
reassembler,unknown,1,1,0.32
reassembler,unknown_drone,1,1,0.06
reassembler,@junk,1,2,0.6
reassembler,@treasure,1,1,0.05
reassembler,@goods,1,1,0.05
graviton,credits,16,28,1
graviton,scrap,3,6,1
graviton,unknown,1,1,0.3
graviton,unknown_drone,1,1,0.06
graviton,@junk,1,2,0.6
graviton,@treasure,1,1,0.05
graviton,@goods,1,1,0.05
sexton,credits,14,24,1
sexton,scrap,2,5,1
sexton,unknown,1,1,0.28
sexton,unknown_drone,1,1,0.12
sexton,@junk,1,2,0.5
sexton,@treasure,1,1,0.04
sexton,@goods,1,1,0.04
wraith,credits,14,24,1
wraith,scrap,2,4,1
wraith,unknown,1,1,0.28
wraith,unknown_drone,1,1,0.06
wraith,@junk,1,2,0.5
wraith,@treasure,1,1,0.05
wraith,@goods,1,1,0.03
echo_shade,credits,16,28,1
echo_shade,scrap,2,5,1
echo_shade,unknown,1,1,0.3
echo_shade,unknown_drone,1,1,0.06
echo_shade,@junk,1,2,0.5
echo_shade,@treasure,1,1,0.05
`,oe=`# Enemy archetypes. Ranges in units, times in seconds. ai = key of the behaviour profile in config/ai.json.
# nameKey is the i18n key of the generic name (normal and magic enemies are generic; bosses get their own).
# traits: innate affixes of the family (ids of enemy_affixes.csv separated by |, CAT-C8): every ship of it wears them, at any rank.
# minLevel: lowest zone level at which the enemy may spawn in sector groups (1 = always). altCooldown/chargeTime: the telegraphed special attack (charged shot or ram). lead 1 = special shot predicts you.
id,hull,ai,nameKey,detectRange,leashRange,preferredRange,patrolRadius,fireRange,altCooldown,chargeTime,lead,xp,minLevel,traits
patrol,patrol,patrol,enemy.patrol,820,1500,420,320,700,5.5,0.9,1,14,1
interceptor,interceptor,interceptor,enemy.interceptor,900,1600,360,380,520,3.8,0.7,0,12,1
guardian,guardian,guardian,enemy.guardian,700,1200,300,220,620,0,0,0,28,1
swarmer,swarmer,kamikaze,enemy.swarmer,900,1700,0,260,1,0,0.55,0,8,1
warden,warden,boss,enemy.warden,1100,2600,460,200,800,4.2,1.1,0,260,1
linker,linker,linker,enemy.linker,1100,2600,150,120,1,0,0,0,18,1
civilian,hauler,civilian,enemy.civilian,700,3000,380,100,600,0,0,0,0,1
support_drone,support_drone,support,enemy.supportDrone,900,1700,260,100,520,0,0,0,6,1
# CAT-1: marksman (sniper, flees when pressed), rimecaster (slow bursts), rammer (no gun, ram only).
marksman,marksman,marksman,enemy.marksman,1100,1900,760,300,1050,6,1.1,1,14,5
rimecaster,rimecaster,patrol,enemy.rimecaster,900,1600,480,320,700,0,0,0,14,6
rammer,rammer,rammer,enemy.rammer,900,1600,420,380,650,4.5,0.45,0,16,10
# CAT-4 (levels 16-50): stoker (kamikaze), hunter (orbits and rams while shooting), drover (carries escort drones), sentry (almost static gun platform), ironclad (Guardian's successor).
stoker,stoker,kamikaze,enemy.stoker,950,1700,0,260,1,0,0.45,0,9,16
hunter,hunter,hunter,enemy.hunter,1000,1800,380,340,600,4,0.5,0,18,24
drover,drover,drover,enemy.drover,900,1700,420,300,640,0,0,0,24,32
sentry,sentry,sentry,enemy.sentry,900,1500,520,60,780,0,0,0,30,40
ironclad,ironclad,guardian,enemy.ironclad,750,1300,320,220,640,0,0,0,34,40
# CAT-C2: frostlayer (lays drifting mines, level 8) and demolisher (shockwave pulse, level 12).
frostlayer,frostlayer,frostlayer,enemy.frostlayer,900,1600,520,320,700,3.5,0.6,0,14,8
demolisher,demolisher,demolisher,enemy.demolisher,900,1600,150,320,300,5,1.1,0,22,12
# BOSS-B1: Glacia (boss controller, own archetype so she does not inherit the warden escorts) and her singing crystal (controller part: placed by the boss script).
glacia,glacia,boss,enemy.glacia,1100,2600,500,200,800,4.2,1.1,0,260,1
glacia_crystal,glacia_crystal,part,enemy.glaciaCrystal,1100,2600,0,0,800,0,0,0,40,1
# BOSS-B2: the Archivist (huge boss, wakes only once his archive is disturbed) and his rotating shelves (controller part, armour plates placed by his script).
archivist,archivist,boss,enemy.archivist,1100,2600,640,200,1000,4.2,1.1,0,420,1
archive_shelf,archive_shelf,part,enemy.archiveShelf,1100,2600,0,0,800,0,0,0,60,1
# BOSS-B3: the Wandering Leviathan (colossal optional boss, level 45; controller boss, wakes only once the pilot hurts it), its turret segments (controller part, placed along its trail) and the parasites it summons (interceptors).
leviathan,ark,boss,enemy.leviathan,3400,9000,1400,200,1800,5,1.5,0,900,1
leviathan_segment,ark_segment,part,enemy.leviathanSegment,3400,9000,0,0,1100,0,0,0,70,1
leviathan_parasite,ark_parasite,interceptor,enemy.leviathanParasite,900,1600,360,380,520,3.8,0.7,0,6,1
# BOSS-B4: the Wandering Hive (large optional boss, level 14; it fights as soon as the pilot is near), its mouths (controller part: they take turns to open) and Corona (huge optional boss, level 28; it orbits a star and appears in the eclipse).
hive,hive,boss,enemy.hive,1100,2600,520,200,900,4.2,1.1,0,420,1
hive_mouth,hive_mouth,part,enemy.hiveMouth,1100,2600,0,0,800,0,0,0,60,1
corona,corona,boss,enemy.corona,1300,3000,640,200,1100,4.2,1.1,0,800,1
# BOSS-B5: Pira, Mother of Ashes (huge boss, level 22; reborn once from an ash egg).
pira,pira,boss,enemy.pira,1500,3200,620,200,1100,4.2,1.1,0,800,1

# BOSS-B6: Baron Kesh (large boss, level 30; his coffers buy shields and his purse calls bounty hunters) and his coffer (controller part).
kesh,kesh,boss,enemy.kesh,1300,3000,560,200,1000,4.2,1.1,0,600,1
kesh_coffer,kesh_coffer,part,enemy.keshCoffer,1100,2600,0,0,800,0,0,0,60,1

# BOSS-B7: Volta, the Living Swarm (huge boss, level 38; her body is 24 units that form figures) and one of her units (a light part: the swarm moves it, a volley fires from it).
volta,volta,boss,enemy.volta,1500,3200,620,200,1100,4.2,1.1,0,800,1
volta_unit,volta_unit,part,enemy.voltaUnit,1100,2600,0,0,800,0,0,0,25,1

# BOSS-B8: Admiral Ferro (huge boss, level 48), his hull turrets and side belts (controller part) and the reactivated wrecks he sends at you (rammers).
ferro,ferro,boss,enemy.ferro,1500,3200,650,200,1300,4.2,1.1,0,900,1
ferro_turret,ferro_turret,part,enemy.ferroTurret,1100,2600,0,0,1000,0,0,0,60,1
ferro_belt,ferro_belt,part,enemy.ferroBelt,1100,2600,0,0,800,0,0,0,60,1
ferro_wreck,rammer,rammer,enemy.ferroWreck,900,1600,420,380,650,4.5,0.45,0,18,1

# BOSS-B9: the Collector (large boss, level 62) with one of his display cases (a soft part), and the Tessellate (huge boss, level 88, opens only to breaker weapons) with one of its rotating turrets.
collector,collector,boss,enemy.collector,1300,3000,600,200,1000,4.2,1.1,0,800,1
collector_vitrine,collector_vitrine,part,enemy.collectorVitrine,1100,2600,0,0,800,0,0,0,60,1
tessellate,tessellate,boss,enemy.tessellate,1700,3400,650,200,1200,4.2,1.1,0,1200,1
tess_turret,tess_turret,part,enemy.tessTurret,1100,2600,0,0,1000,0,0,0,60,1

# BOSS-B10: Talasa, the Abyssal Medusa (huge boss, level 58) and one of her tentacles (a weak point that swings out to lash).
talasa,talasa,boss,enemy.talasa,1500,3200,650,200,1300,4.2,1.1,0,1000,1
talasa_tentacle,talasa_tentacle,part,enemy.talasaTentacle,1100,2600,0,0,800,0,0,0,60,1

# BOSS-B11: the Prismatic Chimera (large boss, level 68) and the two parts of her body that take no damage: a decoy copy and a mirror.
chimera,chimera,boss,enemy.chimera,1500,3200,640,200,1100,4.2,1.1,0,1000,1
chimera_copy,chimera_copy,part,enemy.chimeraCopy,1100,2600,0,0,800,0,0,0,60,1
chimera_prism,chimera_prism,part,enemy.chimeraPrism,1100,2600,0,0,800,0,0,0,60,1

# BOSS-B12: Nemesia, Queen of Wrecks (huge boss, level 78), a plate of her armour of wreckage, one of her magnets, and the hulk she calls.
nemesia,nemesia,boss,enemy.nemesia,1700,3400,700,200,1300,4.2,1.1,0,1200,1
nemesia_plate,nemesia_plate,part,enemy.nemesiaPlate,1100,2600,0,0,800,0,0,0,60,1
nemesia_magnet,nemesia_magnet,part,enemy.nemesiaMagnet,1100,2600,0,0,800,0,0,0,60,1
scrap_hulk,rammer,rammer,enemy.scrapHulk,900,1600,420,380,650,4.5,0.45,0,20,1

# BOSS-B13: Gravida, the One who Devours the Light (huge boss, level 88) and one of her lenses.
gravida,gravida,boss,enemy.gravida,1700,3400,700,200,1300,4.2,1.1,0,1300,1
gravida_lens,gravida_lens,part,enemy.gravidaLens,1100,2600,0,0,800,0,0,0,60,1

# BOSS-B14: the Architect's Moon (colossal boss, level 96): its shield generators, weapon batteries and hangar rings (parts), the automata that pour out of the hangars (an interceptor on the ark_parasite hull) and the fleet's wingman (ai: ally, never a foe of the pilot).
moon,moon,boss,enemy.moon,3400,9000,1400,200,1900,4.2,1.1,0,2200,1
moon_generator,moon_generator,part,enemy.moonGenerator,3400,9000,0,0,1100,0,0,0,80,1
moon_battery,moon_battery,part,enemy.moonBattery,3400,9000,0,0,1500,0,0,0,80,1
moon_hangar,moon_hangar,part,enemy.moonHangar,3400,9000,0,0,1300,0,0,0,80,1
moon_automaton,ark_parasite,interceptor,enemy.moonAutomaton,1100,2600,360,380,520,3.8,0.7,0,8,1
moon_ally,moon_ally,ally,enemy.moonAlly,3400,9000,700,0,900,0,0,0,0,1

# BOSS-B15: the Architect (large boss, level 98: he answers the pilot's own weapon and ability, and numbers every warning).
architect,architect,boss,enemy.architect,1700,3400,600,200,1000,4.2,1.1,0,1800,1

# BOSS-B16: one Echo of the Three Echoes (large boss, level 100). The three share this row; the name of the whole fight is the boss row's.
echo,echo,boss,enemy.echo,1700,3400,560,200,1000,4.2,1.1,0,700,1

# BOSS-B16b: the Echo of Galaiko (colossal boss, level 100, the last fight of the story: it plays back the bosses you beat).
galaiko,galaiko,boss,enemy.galaiko,3600,9000,1700,200,2400,4.2,1.1,0,3200,1

# C3-1: Foreman Mott (semiboss of the Vesper Seams: standard-role XP, the rank row pays x15). His crew are ordinary patrols and interceptors.
mott,mott,boss,enemy.mott,1100,2600,420,200,800,4.2,1.1,0,28,1
# FUN-OPEN-01: the Gatecrasher, captain of the raid on Origin (config/combat.json \`raid\`).
gatecrasher,gatecrasher,boss,enemy.gatecrasher,1600,4000,360,200,900,4.2,1.1,0,28,1

# C3-2: the Crystal Harrier (relay semiboss of the Crystal Rim: standard-role XP, the rank row pays x15). chargeTime = the warning of his charged shot (boss-patterns.json harrier_talon repeats it; a test keeps them equal).
harrier,harrier,boss,enemy.harrier,1100,2600,400,200,900,4.2,1.3,1,28,1

# C3-3: the Sleepless Eye (semiboss of the Ebon Trench, level 15: standard-role XP, the rank row pays x15). chargeTime unused (every attack of his is a boss pattern with its own warning).
sleepless_eye,sleepless_eye,boss,enemy.sleepless_eye,1100,2600,480,200,900,4.2,1.1,0,28,1

# Mission semibosses of the side stories (act II-IV): standard-role XP like the Eye, the rank row pays x15. chargeTime unused (every attack is a boss pattern with its own warning).
talon_sisters,talon_sisters,boss,enemy.talon_sisters,1100,2600,480,200,900,4.2,1.1,0,28,1
widowed_hammer,widowed_hammer,boss,enemy.widowed_hammer,1100,2600,480,200,900,4.2,1.1,0,28,1
glass_shark,glass_shark,boss,enemy.glass_shark,1100,2600,480,200,900,4.2,1.1,0,28,1
iris_twins,iris_twins,boss,enemy.iris_twins,1100,2600,480,200,900,4.2,1.1,0,28,1
raider_ripper,raider_ripper,boss,enemy.raider_ripper,1100,2600,480,200,900,4.2,1.1,0,28,1
herald,herald,boss,enemy.herald,1100,2600,480,200,900,4.2,1.1,0,28,1
faceless_warden,faceless_warden,boss,enemy.faceless_warden,1100,2600,480,200,900,4.2,1.1,0,28,1
the_toll,the_toll,boss,enemy.the_toll,1100,2600,480,200,900,4.2,1.1,0,28,1
# C3-4: Will-o'-Wisp (lurker semiboss of the Ember Sea: standard-role XP, the rank row pays x15). It flies its own hull row (a quick
#   dasher that spits embers) and its innate trait \`fiery\` makes it a fire ship (resistances element:fire).
will_o_wisp,will_o_wisp,boss,enemy.will_o_wisp,1100,2600,440,200,900,4.2,1.1,0,28,1,fiery
# C3-6: Ball Lightning (lurker semiboss of the Tempest Nebula: standard-role XP, the rank row pays x15). It flies its own hull row (quick, no
#   dash) and its innate trait \`stormy\` makes it an electric ship. Its name waits on David: the plan called it Chispazo, now a story ally.
ball_lightning,ball_lightning,boss,enemy.ball_lightning,1100,2600,460,200,900,4.2,1.1,0,28,1,stormy
# Nox Halfmoon (arc Medialuna): his fighter for the duels 1-3 and the titan he rides in duel 4. Fought right after each banter duel (sim/nox-fight.ts).
nox,nox,boss,enemy.nox,1100,2600,420,200,900,4.2,1.1,1,28,1
nox_titan,nox_titan,boss,enemy.nox_titan,1100,2600,460,200,900,4.2,1.1,0,28,1
# The Dawn fleet, one row per story ally (boss-scripts.json moon allies.fleet \`enemy\`); the base fleet of Origin stays moon_ally.
ally_miners,ally_miners,ally,enemy.ally_miners,3400,9000,700,0,900,0,0,0,0,1
ally_ondra,ally_ondra,ally,enemy.ally_ondra,3400,9000,700,0,900,0,0,0,0,1
ally_choir,ally_choir,ally,enemy.ally_choir,3400,9000,700,0,900,0,0,0,0,1
ally_forgers,ally_forgers,ally,enemy.ally_forgers,3400,9000,700,0,900,0,0,0,0,1
ally_remendada,ally_remendada,ally,enemy.ally_remendada,3400,9000,700,0,900,0,0,0,0,1
ally_chispazo,ally_chispazo,ally,enemy.ally_chispazo,3400,9000,700,0,900,0,0,0,0,1
ally_battleship,ally_battleship,ally,enemy.ally_battleship,3400,9000,700,0,900,0,0,0,0,1
ally_fishers,ally_fishers,ally,enemy.ally_fishers,3400,9000,700,0,900,0,0,0,0,1
ally_toaster,ally_toaster,ally,enemy.ally_toaster,3400,9000,700,0,900,0,0,0,0,1
ally_korva,ally_korva,ally,enemy.ally_korva,3400,9000,700,0,900,0,0,0,0,1
ally_nox,ally_nox,ally,enemy.ally_nox,3400,9000,700,0,900,0,0,0,0,1
ally_ledo,ally_ledo,ally,enemy.ally_ledo,3400,9000,700,0,900,0,0,0,0,1

# MISSION-RUNS-02: the ships of escort, defend and race missions (progression.json missions.runs \`npc\`), civilian behaviour.
msn_toaster,msn_toaster,civilian,enemy.msn_toaster,700,3000,380,100,600,0,0,0,0,1
msn_freighter,msn_freighter,civilian,enemy.msn_freighter,700,3000,380,100,600,0,0,0,0,1
msn_choir,msn_choir,civilian,enemy.msn_choir,700,3000,380,100,600,0,0,0,0,1
msn_foundry,msn_foundry,civilian,enemy.msn_foundry,700,3000,380,100,600,0,0,0,0,1
msn_tower,msn_tower,civilian,enemy.msn_tower,700,3000,380,100,600,0,0,0,0,1
msn_veil_beacon,msn_tower,civilian,enemy.msn_veil_beacon,700,3000,380,100,600,0,0,0,0,1
msn_dreadnought,msn_dreadnought,civilian,enemy.msn_dreadnought,700,3000,380,100,600,0,0,0,0,1
msn_nets,msn_nets,civilian,enemy.msn_nets,700,3000,380,100,600,0,0,0,0,1
msn_clutch,msn_clutch,civilian,enemy.msn_clutch,700,3000,380,100,600,0,0,0,0,1
msn_skiff,msn_skiff,civilian,enemy.msn_skiff,700,3000,380,100,600,0,0,0,0,1
msn_bier,msn_bier,civilian,enemy.msn_bier,700,3000,380,100,600,0,0,0,0,1

# CAT-C8: one family of its own per region 6-13 (minLevel = the region's first level), built from existing behaviours plus an innate trait:
# squall (storm skirmisher, fleet), boarder (armoured ram), polyp (spore minelayer that mends), parhelion (shielded sniper), reassembler
# (self-mending bulwark), graviton (armoured gravity pulse), sexton (shielded drone-keeper), wraith (unstable hunter of the Veil).
squall,squall,interceptor,enemy.squall,950,1700,340,380,560,3.4,0.6,0,16,32,swift
boarder,boarder,rammer,enemy.boarder,900,1600,400,360,650,4,0.5,0,20,40,armored
polyp,polyp,polyp,enemy.polyp,900,1600,520,300,700,3,0.6,0,18,50,regenerating
parhelion,parhelion,marksman,enemy.parhelion,1150,2000,800,300,1100,5.5,1.1,1,18,60,shielded
reassembler,reassembler,guardian,enemy.reassembler,750,1300,320,220,640,0,0,0,32,70,regenerating
graviton,graviton,graviton,enemy.graviton,900,1600,160,300,320,5,1.2,0,26,80,armored
sexton,sexton,drover,enemy.sexton,900,1700,440,300,660,0,0,0,28,90,shielded
wraith,wraith,hunter,enemy.wraith,1000,1800,380,340,600,3.6,0.5,0,22,100,volatile
echo_shade,scout,hunter,enemy.echo_shade,1000,1800,380,340,600,3.6,0.5,0,24,100,
`,se=`# Cumulative XP needed to reach each level. GENERATED by scripts/gen-levels.mjs from progression.json \`levelCurve\`:
# change the curve and run the script, do not edit by hand (test/level-curve.test.ts compares the two).
level,xp
1,0
2,156
3,561
4,2189
5,4877
6,8094
7,11744
8,15713
9,19867
10,24054
11,28102
12,32862
13,38387
14,44729
15,51938
16,60065
17,69159
18,79269
19,90442
20,102726
21,116166
22,130562
23,145937
24,162315
25,179718
26,198168
27,217687
28,238296
29,260015
30,282865
31,306865
32,332269
33,359121
34,387465
35,417345
36,448805
37,481890
38,516646
39,553119
40,591355
41,631401
42,673103
43,716498
44,761621
45,808510
46,857201
47,907732
48,960140
49,1014462
50,1070737
51,1129004
52,1189301
53,1251667
54,1316141
55,1382762
56,1451571
57,1522608
58,1595913
59,1671526
60,1749489
61,1829843
62,1912630
63,1997891
64,2085669
65,2176006
66,2268945
67,2364529
68,2462801
69,2563805
70,2667585
71,2774185
72,2883427
73,2995348
74,3109984
75,3227374
76,3347554
77,3470563
78,3596438
79,3725218
80,3856941
81,3991646
82,4129371
83,4270156
84,4414040
85,4561063
86,4711264
87,4864683
88,5021361
89,5181338
90,5344655
91,5511352
92,5681471
93,5855053
94,6032139
95,6212772
96,6396993
97,6584844
98,6776368
99,6971608
100,7170606
`,ce=`# XP of a kill by level difference (BAL-B2, rpg-balance-design §4.2). delta = enemy level − pilot level.
# Enemies far below give nothing (no farming of old zones); enemies above give a little more.
# Differences beyond the table use its first or last row.
delta,factor
-8,0
-7,0.1
-6,0.25
-5,0.45
-4,0.65
-3,0.8
-2,0.9
-1,1
0,1
1,1.05
2,1.1
3,1.15
4,1.2
`,le=`# Enemy ranks (BAL-B3, ranks-and-semibosses.md section 2.1). One row per rank and level tier: the row of the highest fromLevel the group's level reaches applies.
# hullMul / damageMul / xpMul multiply the archetype's own numbers. affixMin..affixMax: affixes rolled. chance: per group (the leader). lootRolls: times the enemy's drops.csv table is rolled.
# lootAs: the weapon_drops.csv / progression.json uniqueDrop source the rank loots as (each rank has its own row since B3-E).
# escortMin..escortMax: ships in the escort of an elite leader (D-R1, David 2026-12-10: the escort is MAGIC but softer than a free magic enemy).
# escortRank: rank the escort wears (normal or magic: the D-R1 alternative is this one cell). escortHullMul / escortDamageMul / escortXpMul replace the escort row multipliers.
# Every escort also carries ONE affix of its leader. A semiboss is a row of bosses.csv with rank semiboss (B3-E): this row dresses it (hull x6, damage x1.6, XP x15; its affix columns are not rolled yet), bosses.csv multiplies on top. boss is 1 everywhere: bosses.csv holds their numbers.
# Level tiers from 20 (CAMPAIGN-BAL-01, 2026-12-11): from level 20 the pilot outgrows its zone (gear, tree, dock: +3 to +6 NE by the campaign walk), so normal, magic and elite grow by tier: hull x(1.3^2C)^0.45 and damage x(1.3^2C)^0.55 for C = 1.5, 2, 2.75, 3.25, 3.75, 4.25, 4.5, 5 NE at 20..90; the rank ratios (magic 1.6/1.25, elite 2.5/1.4, escort 1.4/1) stay. A semiboss keeps its hull (each one is tuned on its own row of hulls.csv) and takes the same damage growth, so it never hits softer than an elite. Report: Documentation/Reports/Balance/CAMPAIGN-BAL-2026-12-11.md.
rank,fromLevel,hullMul,damageMul,xpMul,affixMin,affixMax,chance,lootRolls,escortMin,escortMax,lootAs,escortRank,escortHullMul,escortDamageMul,escortXpMul
normal,1,1,1,1,0,0,0,1,,,normal
normal,20,1.43,1.54,1,0,0,0,1,,,normal
normal,30,1.6,1.78,1,0,0,0,1,,,normal
normal,40,1.91,2.21,1,0,0,0,1,,,normal
normal,50,2.15,2.55,1,0,0,0,1,,,normal
normal,60,2.42,2.95,1,0,0,0,1,,,normal
normal,70,2.73,3.41,1,0,0,0,1,,,normal
normal,80,2.89,3.66,1,0,0,0,1,,,normal
normal,90,3.26,4.23,1,0,0,0,1,,,normal
magic,5,1.6,1.25,2.5,1,3,0.12,1,,,magic
magic,20,2.28,1.93,2.5,1,3,0.12,1,,,magic
magic,30,2.57,2.23,2.5,1,3,0.12,1,,,magic
magic,40,3.06,2.76,2.5,1,3,0.12,1,,,magic
magic,50,3.45,3.19,2.5,1,3,0.12,1,,,magic
magic,60,3.88,3.69,2.5,1,3,0.12,1,,,magic
magic,70,4.36,4.26,2.5,1,3,0.12,1,,,magic
magic,80,4.63,4.58,2.5,1,3,0.12,1,,,magic
magic,90,5.21,5.29,2.5,1,3,0.12,1,,,magic
elite,10,2.5,1.4,5,2,3,0.125,2,2,3,elite,magic,1.4,1,2.5
elite,20,3.56,2.16,5,2,3,0.125,2,2,3,elite,magic,2,1.54,2.5
elite,30,4.01,2.49,5,2,3,0.125,2,2,3,elite,magic,2.25,1.78,2.5
elite,40,4.79,3.1,5,2,3,0.125,2,2,3,elite,magic,2.68,2.21,2.5
elite,50,5.39,3.58,5,2,3,0.125,2,2,3,elite,magic,3.02,2.55,2.5
elite,60,6.06,4.13,5,2,3,0.125,2,2,3,elite,magic,3.39,2.95,2.5
elite,70,6.82,4.77,5,2,3,0.125,2,2,3,elite,magic,3.82,3.41,2.5
elite,80,7.23,5.13,5,2,3,0.125,2,2,3,elite,magic,4.05,3.66,2.5
elite,90,8.14,5.93,5,2,3,0.125,2,2,3,elite,magic,4.56,4.23,2.5
semiboss,1,6,1.6,15,3,3,0,2,,,semiboss
semiboss,20,6,2.47,15,3,3,0,2,,,semiboss
semiboss,30,6,2.85,15,3,3,0,2,,,semiboss
semiboss,40,6,3.54,15,3,3,0,2,,,semiboss
semiboss,50,6,4.09,15,3,3,0,2,,,semiboss
semiboss,60,6,4.72,15,3,3,0,2,,,semiboss
semiboss,70,6,5.46,15,3,3,0,2,,,semiboss
semiboss,80,6,5.86,15,3,3,0,2,,,semiboss
semiboss,90,6,6.77,15,3,3,0,2,,,semiboss
boss,1,1,1,1,0,0,0,1,,,boss
`,ue=`# Enemy affixes (BAL-B3, ranks-and-semibosses.md section 2.2): the properties shown as icons under a magic enemy's bar.
# minLevel: lowest group level that can roll it. weight: relative chance among the affixes the level has reached.
# mods: stat*mul, stat+add or stat+hull*fraction (an addition worth that share of the ship's own hull), separated by |, on the stats of hulls.csv.
# effect: a named behaviour (volatile, regen, multishot, hive, bonded, mirrored, herald) whose numbers live in combat.json enemyAffixEffects.
# element: an elemental affix (F5-02) gives the enemy that element: its shots carry it (elements.json themedAttackShare) and it takes
#   the element's row of resistances.csv. warded adds its own row of resistances.csv (every element).
# escort: no = an elite's escort never inherits it (hive would breed drones, multishot would make the escort stronger than a free magic enemy).
# The name is the i18n key affix.<id>; the icon shows under the enemy's bar.
id,minLevel,weight,icon,mods,effect,escort,element
swift,1,10,»,maxSpeed*0.4|acceleration*0.4,,yes
armored,1,10,■,hull*0.6,,yes
shielded,1,10,◎,shield+hull*0.4|shieldRegen*1,,yes
agile,1,10,↻,turretTurnRate*0.8|hullTurnRate*0.8,,yes
volatile,8,8,✸,,volatile,yes
regenerating,12,8,✚,,regen,yes
multishot,16,8,⁂,,multishot,no
hive,35,6,⬡,,hive,no
fiery,20,7,♨,,,yes,fire
frozen,20,7,❄,,,yes,ice
stormy,20,7,ϟ,,,yes,electric
ionized,24,7,◈,,,yes,plasma
warded,30,6,▣,,,yes,
# B3-H: the high affixes. bonded passes part of each hit to its nearest ally, mirrored soaks hits from the front and returns some,
# herald lifts the allies in its aura (not itself; an escort never inherits it, two heralds in one group would stack the group).
bonded,28,6,∞,,bonded,yes,
mirrored,45,5,◇,,mirrored,yes,
herald,55,5,✦,,herald,no,
`,de=`# Materials. stack = max per cargo slot; value = credits when sold at a port (0 = worth nothing).
# kind: currency | material | core | tech | quest | junk | treasure | goods. junk, treasure and goods are sell-only (ECON-a, JUNK-01, FB7-ECON-01).
# sellable: a port buys it. depositable: the one-tap deposit may move it to the shared storage (cores yes, junk no: sell it).
# minLevel: lowest zone level where a group drop (@junk, @treasure in drops.csv) can pick this item; treasures scale with it.
# maxLevel (optional): highest level where a group drop can pick it: a treasure leaves the pool when a costlier tier has taken its place.
# Selling price per unit (sim/resource-price.ts): material = value x material index of the port's level; junk, treasure and goods = value x credit
# index of minLevel (so a find keeps its worth in kills from level 1 to 100); the rest pay \`value\`. Reputation and the port's demand multiply on top.
# region (goods): the region (worldgen.json id) where it drops; the ports next door pay more for it. element (essences): the element it fixes at the Infusion.
# One material feeds exactly one upgrade system (test/economy-invariant.test.ts): scrap+iron hull, crystal weapons,
# volatile drones, core the last rank of all three. junk and treasure feed none.
# takesSlot: it fills a hold slot. false for rescued people and unique contract items: they ride apart, never fill the hold and are always picked up.
# icon: loot category drawn everywhere (render/resource-icon): credits | scrap | material | weapon | drone | survivor, plus
# treasure, crate and pod, which keep a shape of their own. Size grows with the amount only for credits, scrap and material
# (tiers in ui.json lootIcons); colour follows rarity only for weapon and drone; materials keep their own tint.
id,nameKey,color,stack,value,kind,sellable,depositable,minLevel,takesSlot,icon,maxLevel,region,element
credits,res.credits,ffd23f,500,1,currency,false,true,1,true,credits,,,
scrap,res.scrap,b8c0d0,50,2,material,true,true,1,true,scrap,,,
iron,res.iron,e0904f,40,3,material,true,true,1,true,material,,,
crystal,res.crystal,7fe8ff,20,9,material,true,true,1,true,material,,,
volatile,res.volatile,a6ff5c,20,6,material,true,true,1,true,material,,,
core,res.core,ff5fd2,5,0,core,false,true,1,true,material,,,
unknown,res.unknown,f4f0ff,10,0,tech,false,false,1,true,weapon,,,
unknown_drone,res.unknownDrone,bfe9ff,10,0,tech,false,false,1,true,drone,,,
crate,res.crate,c8a060,1,0,quest,false,false,1,false,crate,,,
cargo_pod,res.cargo_pod,e0b84f,1,0,quest,false,false,1,false,pod,,,
stranded_pilot,res.stranded_pilot,7fffd0,1,0,quest,false,false,1,false,survivor,,,
transport_pilot,res.transport_pilot,7fffd0,1,0,quest,false,false,1,false,survivor,,,
salvage_core,res.salvage_core,ff9f5a,1,0,quest,false,false,1,false,crate,,,
stranded_crew,res.stranded_crew,7fffd0,1,0,quest,false,false,1,false,survivor,,,
bent_plate,res.bent_plate,8a8f98,10,1,junk,true,false,1,true,scrap,,,
burnt_wiring,res.burnt_wiring,7d7468,10,1,junk,true,false,1,true,scrap,,,
cracked_lens,res.cracked_lens,8fa3a8,10,2,junk,true,false,1,true,scrap,,,
worn_gear,res.worn_gear,908a80,10,1,junk,true,false,1,true,scrap,,,
melted_chip,res.melted_chip,7b8a7f,10,2,junk,true,false,1,true,scrap,,,
gilded_chalice,res.gilded_chalice,ffcf5a,1,120,treasure,true,false,1,true,treasure,4,,
gold_idol,res.gold_idol,ffc233,1,150,treasure,true,false,2,true,treasure,8,,
star_gem,res.star_gem,fff0b8,1,150,treasure,true,false,4,true,treasure,16,,
precursor_relic,res.precursor_relic,ffb27a,1,150,treasure,true,false,6,true,treasure,24,,
monarch_crown,res.monarch_crown,ffe680,1,150,treasure,true,false,9,true,treasure,36,,
silver_astrolabe,res.silver_astrolabe,e8e4d0,1,100,treasure,true,false,16,true,treasure,64,,
ancestral_scepter,res.ancestral_scepter,ffd98a,1,100,treasure,true,false,32,true,treasure,100,,
golden_orrery,res.golden_orrery,ffcc5c,1,100,treasure,true,false,50,true,treasure,100,,
ark_fragment,res.ark_fragment,ffe9a8,1,100,treasure,true,false,70,true,treasure,100,,
sunken_crown,res.sunken_crown,fff2c4,1,100,treasure,true,false,90,true,treasure,100,,

# Regional goods (FB7-ECON-01): one per region 1-12, sell-only like junk and treasure. The price is value x the credit index of minLevel (the first level of the
# region), and the ports next door pay more for it (port_market.csv). They drop from the families and rocks of their region (@goods in drops.csv).
vein_ingot,res.vein_ingot,e0a060,5,60,goods,true,false,1,true,goods,,mine,
frost_bloom,res.frost_bloom,7ac4ff,5,60,goods,true,false,4,true,goods,,crystal,
archive_ink,res.archive_ink,9aa0c0,5,60,goods,true,false,10,true,goods,,deep,
ember_salt,res.ember_salt,ff7a3a,5,60,goods,true,false,16,true,goods,,ember,
kesh_doubloon,res.kesh_doubloon,ffc94a,5,60,goods,true,false,24,true,goods,,crossing,
bottled_bolt,res.bottled_bolt,b48cff,5,60,goods,true,false,32,true,goods,,tempest,
yard_seal,res.yard_seal,9ab8d0,5,60,goods,true,false,40,true,goods,,yards,
polyp_pearl,res.polyp_pearl,4ae8f0,5,60,goods,true,false,50,true,goods,,reef,
parhelion_lens,res.parhelion_lens,e090ff,5,60,goods,true,false,60,true,goods,,prism,
dog_tags,res.dog_tags,60e0b0,5,60,goods,true,false,70,true,goods,,graveyard,
gravity_dust,res.gravity_dust,a060ff,5,60,goods,true,false,80,true,goods,,maw,
dawn_scroll,res.dawn_scroll,ffd870,5,60,goods,true,false,90,true,goods,,sanctum,
# Elemental essences (FB7-ECON-01): mined from the rocks of a zone whose biome has their element, from minLevel on (the first level where that biome is met).
# Their only use is the Infusion (infusion.csv): they fix the element of a weapon. They are materials, so they pay the material index when sold.
ice_essence,res.ice_essence,9ab8ff,20,12,material,true,true,4,true,essence,,,ice
fire_essence,res.fire_essence,ff6a2a,20,12,material,true,true,16,true,essence,,,fire
volt_essence,res.volt_essence,c79bff,20,12,material,true,true,32,true,essence,,,electric
plasma_essence,res.plasma_essence,c040ff,20,12,material,true,true,10,true,essence,,,plasma
`,fe=`# Pilot skill tree (GDD 10). Radial: branch = direction, ring = layer (distance from the pilot, 1..10), slot = sideways offset.
# Big tree of 2026-12-16 (David): ~260 ranks against 144 points at level 100 (129 from levels: 1 per level, 2 on levels ending in 5,
# 3 on those ending in 0; 14 from story missions; 1 from the first drone), so about 55 % of it fills: two branches, or one and a half
# and the basics of the rest. Raise progression.json treeVersion whenever ids change meaning (saves get their points back).
# requires: node ids separated by | (any one is enough); every requirement sits exactly one ring below (strict layers).
# Each rank applies mul/add once more to stat. One rank costs one point. A negative mul lowers the stat (shield delay, heat, cooldowns).
# tier: minor = single-rank small bonus (small socket, the toll of a path), notable = a real choice, keystone = big outer-ring payoff.
# effect: a rule the node changes besides its number (keystones, BAL-B4); its numbers live in progression.json treeRules.
# Stats are hull stats or pilot bonuses: weaponDamage, weaponRate, weaponHeat, critChance, critDamage (adds to the crit multiplier),
# lockRange, leadIndicator, resist.* (resist.all = every element), killHeal (share of hull per kill), abilityCooldown, miningYield,
# magnetRadius, cargoSlots, safeSlots, stackSize, creditGain, magicFind, droneSlots, droneEnergy, droneDamage, droneHull, droneSpeed,
# droneCarry, droneRepair (repair speed), droneMining / droneHeal / droneBarrier (role power), jumpAnywhere, scanner (F5-03: enemy defences as icons),
# sensorShield (F5-12: share of a phenomenon's interference ignored, capped at worldgen hazards.phenomena.sensorShieldCap).
id,branch,ring,slot,ranks,requires,stat,mul,add,nameKey,tier,effect
ship_accel,ship,1,-0.94,4,,acceleration,0.06,0,tree.shipAccel,notable
ship_speed,ship,1,-0.31,4,,maxSpeed,0.06,0,tree.shipSpeed,notable
ship_brake,ship,1,0.31,2,,brake,0.12,0,tree.shipBrake,notable
ship_hull,ship,1,0.94,3,,hull,0.08,0,tree.shipHull,notable
ship_m01,ship,2,-2.16,1,ship_accel,acceleration,0.02,0,tree.minor.accel,minor
ship_m02,ship,3,-3.04,1,ship_m01,maxSpeed,0.015,0,tree.minor.speed,minor
ship_m03,ship,4,-3.75,1,ship_m02,acceleration,0.02,0,tree.minor.accel,minor
ship_m04,ship,5,-4.38,1,ship_m03,maxSpeed,0.015,0,tree.minor.speed,minor
ship_afterburner,ship,6,-4.98,2,ship_m04,acceleration,0.06,0,tree.shipAfterburner,notable
ship_m05,ship,7,-5.56,1,ship_afterburner,maxSpeed,0.015,0,tree.minor.speed,minor
ship_m06,ship,8,-6.13,1,ship_m05,acceleration,0.02,0,tree.minor.accel,minor
ship_apex,ship,9,-6.7,1,ship_m06|ship_m22,maxSpeed,0.15,0,tree.shipApex,keystone,apexRush
ship_m20,ship,2,-1.26,1,ship_speed,hullTurnRate,0.03,0,tree.minor.turn,minor
ship_turn,ship,3,-1.78,2,ship_m20,hullTurnRate,0.08,0,tree.shipTurn,notable
ship_m21,ship,4,-2.2,1,ship_turn,brake,0.02,0,tree.minor.brake,minor
ship_thrusters,ship,5,-2.57,2,ship_m21,maxSpeed,0.05,0,tree.shipThrusters,notable
ship_m19,ship,6,-2.91,1,ship_thrusters,hullTurnRate,0.03,0,tree.minor.turn,minor
ship_m23,ship,7,-3.25,1,ship_m19,maxSpeed,0.015,0,tree.minor.speed,minor
ship_m22,ship,8,-3.59,1,ship_m23,acceleration,0.02,0,tree.minor.accel,minor
ship_slipgate,ship,9,-3.92,1,ship_m22,jumpAnywhere,0,1,tree.shipSlipgate,keystone
ship_shield,ship,2,0,1,ship_speed|ship_brake,shield,0,40,tree.shipShield,notable
ship_m13,ship,3,0,1,ship_shield,shield,0,6,tree.minor.shield,minor
ship_regen,ship,4,0,3,ship_m13,shieldRegen,0.2,0,tree.shipRegen,notable
ship_m15,ship,5,0,1,ship_regen,shieldRegen,0.04,0,tree.minor.regen,minor
ship_sensors,ship,6,1.34,1,ship_m15,sensorShield,0,0.4,tree.shipSensors,notable,
ship_delay,ship,6,0,2,ship_m15,shieldDelay,-0.1,0,tree.shipDelay,notable
ship_m16,ship,7,0,1,ship_delay,shield,0,6,tree.minor.shield,minor
ship_m17,ship,8,0,1,ship_m16,shieldRegen,0.04,0,tree.minor.regen,minor
ship_m18,ship,9,0,1,ship_m17,shield,0,6,tree.minor.shield,minor
ship_aegis,ship,10,0,1,ship_m18,shield,0,50,tree.shipAegis,keystone,shieldUnderFire
ship_m24,ship,5,-1.18,1,ship_regen,resist.all,0,0.02,tree.minor.resist,minor
ship_ward,ship,6,-1.34,2,ship_m24,resist.all,0,0.02,tree.shipWard,notable
ship_m25,ship,7,-1.49,1,ship_ward,resist.fire,0,0.03,tree.minor.resistFire,minor
ship_ward_fire,ship,8,-1.65,2,ship_m25,resist.fire,0,0.06,tree.shipWardFire,notable
ship_m33,ship,9,-1.8,1,ship_ward_fire,resist.all,0,0.02,tree.minor.resist,minor
ship_prism,ship,10,-1.95,1,ship_m33,resist.all,0,0.06,tree.shipPrism,keystone
ship_m26,ship,7,1.49,1,ship_ward,resist.ice,0,0.03,tree.minor.resistIce,minor
ship_ward_ice,ship,8,1.65,2,ship_m26,resist.ice,0,0.06,tree.shipWardIce,notable
ship_m34,ship,9,1.8,1,ship_ward_ice,resist.electric,0,0.03,tree.minor.resistVolt,minor
ship_ward_volt,ship,10,1.95,2,ship_m34,resist.electric,0,0.06,tree.shipWardVolt,notable
ship_m07,ship,2,1.26,1,ship_hull,hull,0.02,0,tree.minor.hull,minor
ship_mend,ship,3,1.78,2,ship_m07,killHeal,0,0.004,tree.shipMend,notable
ship_m08,ship,4,2.2,1,ship_mend,hull,0.02,0,tree.minor.hull,minor
ship_bastion,ship,5,2.57,2,ship_m08,hull,0.07,0,tree.shipBastion,notable
ship_m09,ship,6,2.91,1,ship_bastion,killHeal,0,0.002,tree.minor.mend,minor
ship_systems,ship,7,3.25,2,ship_m09,abilityCooldown,-0.06,0,tree.shipSystems,notable
ship_m11,ship,8,3.59,1,ship_systems,hull,0.02,0,tree.minor.hull,minor
ship_titan,ship,9,3.92,1,ship_m11,hull,0.3,0,tree.shipTitan,keystone,heavyFrame
ship_m27,ship,2,2.16,1,ship_hull,brake,0.02,0,tree.minor.brake,minor
ship_m28,ship,3,3.04,1,ship_m27,hull,0.02,0,tree.minor.hull,minor
ship_m30,ship,4,3.75,1,ship_m28,abilityCooldown,-0.02,0,tree.minor.cooldown,minor
ship_m31,ship,5,4.38,1,ship_m30,hull,0.02,0,tree.minor.hull,minor
ship_m32,ship,6,4.98,1,ship_m31,abilityCooldown,-0.02,0,tree.minor.cooldown,minor
ship_m12,ship,7,5.56,1,ship_m32,hull,0.02,0,tree.minor.hull,minor
ship_overdrive,ship,8,6.13,1,ship_m12,abilityCooldown,-0.2,0,tree.shipOverdrive,keystone
arm_rate,weapons,1,-0.81,3,,weaponRate,0.05,0,tree.armRate,notable
arm_damage,weapons,1,0.81,3,,weaponDamage,0.06,0,tree.armDamage,notable
arm_m01,weapons,2,-2.24,1,arm_rate,weaponRate,0.012,0,tree.minor.rate,minor
arm_m02,weapons,3,-3.15,1,arm_m01,weaponHeat,-0.03,0,tree.minor.heat,minor
arm_m03,weapons,4,-3.89,1,arm_m02,weaponRate,0.012,0,tree.minor.rate,minor
arm_cooling,weapons,5,-4.54,2,arm_m03,weaponHeat,-0.08,0,tree.armCooling,notable
arm_m04,weapons,6,-5.16,1,arm_cooling,weaponRate,0.012,0,tree.minor.rate,minor
arm_m05,weapons,7,-5.76,1,arm_m04,weaponHeat,-0.03,0,tree.minor.heat,minor
arm_m20,weapons,8,-6.36,1,arm_m05,weaponRate,0.012,0,tree.minor.rate,minor
arm_rapid,weapons,9,-6.95,1,arm_m20|arm_m29,weaponRate,0.15,0,tree.armRapid,keystone,overheatFire
arm_m11,weapons,2,-1.31,1,arm_rate,weaponRate,0.012,0,tree.minor.rate,minor
arm_barrage,weapons,3,-1.85,2,arm_m11,weaponRate,0.04,0,tree.armBarrage,notable
arm_m13,weapons,4,-2.29,1,arm_barrage,weaponHeat,-0.03,0,tree.minor.heat,minor
arm_m21,weapons,5,-2.67,1,arm_m13,weaponRate,0.012,0,tree.minor.rate,minor
arm_vent,weapons,6,-3.03,2,arm_m21,weaponHeat,-0.08,0,tree.armVent,notable
arm_m17,weapons,7,-3.39,1,arm_vent,weaponRate,0.012,0,tree.minor.rate,minor
arm_m29,weapons,8,-3.74,1,arm_m17,weaponRate,0.012,0,tree.minor.rate,minor
arm_crit,weapons,2,0,3,arm_rate|arm_damage,critChance,0,0.025,tree.armCrit,notable
arm_m12,weapons,3,0,1,arm_crit,critChance,0,0.008,tree.minor.crit,minor
arm_lock,weapons,4,0,2,arm_m12,lockRange,0.15,0,tree.armLock,notable
arm_lead,weapons,5,0,1,arm_lock,leadIndicator,0,1,tree.armLead,notable
arm_m15,weapons,6,0,1,arm_lead,lockRange,0.03,0,tree.minor.lock,minor
arm_scan,weapons,6,1.46,1,arm_lead,scanner,0,1,tree.armScan,notable,
arm_precision,weapons,7,0,2,arm_m15,critDamage,0,0.08,tree.armPrecision,notable
arm_m16,weapons,8,0,1,arm_precision,critChance,0,0.008,tree.minor.crit,minor
arm_m19,weapons,9,0,1,arm_m16,critDamage,0,0.03,tree.minor.critDamage,minor
arm_deadeye,weapons,10,0,1,arm_m19,critChance,0,0.1,tree.armDeadeye,keystone,openerCrit
arm_m22,weapons,4,-1.1,1,arm_m12,critChance,0,0.008,tree.minor.crit,minor
arm_m23,weapons,5,-1.28,1,arm_m22,critDamage,0,0.03,tree.minor.critDamage,minor
arm_ruthless,weapons,6,-1.46,2,arm_m23,critDamage,0,0.08,tree.armRuthless,notable
arm_m24,weapons,7,-1.63,1,arm_ruthless,critChance,0,0.008,tree.minor.crit,minor
arm_m25,weapons,8,-1.79,1,arm_m24,critDamage,0,0.03,tree.minor.critDamage,minor
arm_executioner,weapons,9,-1.96,1,arm_m25,critDamage,0,0.25,tree.armExecutioner,keystone,execute
arm_m06,weapons,2,1.31,1,arm_damage,weaponDamage,0.015,0,tree.minor.damage,minor
arm_power,weapons,3,1.85,3,arm_m06,weaponDamage,0.05,0,tree.armPower,notable
arm_m14,weapons,4,2.29,1,arm_power,weaponDamage,0.015,0,tree.minor.damage,minor
arm_m26,weapons,5,2.67,1,arm_m14,lockRange,0.03,0,tree.minor.lock,minor
arm_overload,weapons,6,3.03,2,arm_m26,weaponDamage,0.05,0,tree.armOverload,notable
arm_m18,weapons,7,3.39,1,arm_overload,weaponDamage,0.015,0,tree.minor.damage,minor
arm_m30,weapons,8,3.74,1,arm_m18,weaponDamage,0.015,0,tree.minor.damage,minor
arm_m07,weapons,2,2.24,1,arm_damage,weaponDamage,0.015,0,tree.minor.damage,minor
arm_m08,weapons,3,3.15,1,arm_m07,critChance,0,0.008,tree.minor.crit,minor
arm_m09,weapons,4,3.89,1,arm_m08,weaponDamage,0.015,0,tree.minor.damage,minor
arm_calibre,weapons,5,4.54,2,arm_m09,weaponDamage,0.05,0,tree.armCalibre,notable
arm_m10,weapons,6,5.16,1,arm_calibre,weaponDamage,0.015,0,tree.minor.damage,minor
arm_m27,weapons,7,5.76,1,arm_m10,critDamage,0,0.03,tree.minor.critDamage,minor
arm_m28,weapons,8,6.36,1,arm_m27,weaponDamage,0.015,0,tree.minor.damage,minor
arm_devastate,weapons,9,6.95,1,arm_m28|arm_m30,weaponDamage,0.2,0,tree.armDevastate,keystone,critPierce
res_magnet,resources,1,0,3,,magnetRadius,0.15,0,tree.resMagnet,notable
res_m01,resources,2,-2.16,1,res_magnet,magnetRadius,0.03,0,tree.minor.magnet,minor
res_m03,resources,3,-3.04,1,res_m01,creditGain,0.03,0,tree.minor.credits,minor
res_broker,resources,4,-3.75,2,res_m03,creditGain,0.06,0,tree.resBroker,notable
res_m05,resources,5,-4.38,1,res_broker,magnetRadius,0.03,0,tree.minor.magnet,minor
res_m08,resources,6,-4.98,1,res_m05,creditGain,0.03,0,tree.minor.credits,minor
res_vacuum,resources,7,-5.56,2,res_m08,magnetRadius,0.2,0,tree.resVacuum,notable
res_m10,resources,8,-6.13,1,res_vacuum,magnetRadius,0.03,0,tree.minor.magnet,minor
res_magnetar,resources,9,-6.7,1,res_m10|res_m18,magnetRadius,0.5,0,tree.resMagnetar,keystone,combatRepair
res_cargo,resources,2,-1.18,3,res_magnet,cargoSlots,0,2,tree.resCargo,notable
res_m12,resources,3,-1.67,1,res_cargo,magnetRadius,0.03,0,tree.minor.magnet,minor
res_stack,resources,4,-2.06,2,res_m12,stackSize,0.25,0,tree.resStack,notable
res_m14,resources,5,-2.41,1,res_stack,magicFind,0.03,0,tree.minor.find,minor
res_prospector,resources,6,-2.73,2,res_m14,magicFind,0.06,0,tree.resProspector,notable
res_m16,resources,7,-3.05,1,res_prospector,magicFind,0.03,0,tree.minor.find,minor
res_m18,resources,8,-3.36,1,res_m16,magnetRadius,0.03,0,tree.minor.magnet,minor
res_treasure,resources,9,-3.68,1,res_m18,magicFind,0.2,0,tree.resTreasure,keystone
res_safe,resources,3,0,3,res_cargo|res_mining,safeSlots,0,1,tree.resSafe,notable
res_m07,resources,4,0,1,res_safe,stackSize,0.05,0,tree.minor.stack,minor
res_hold,resources,5,0,2,res_m07,cargoSlots,0,2,tree.resHold,notable
res_m19,resources,6,0,1,res_hold,stackSize,0.05,0,tree.minor.stack,minor
res_lockers,resources,7,0,2,res_m19,safeSlots,0,1,tree.resLockers,notable
res_m20,resources,8,0,1,res_lockers,stackSize,0.05,0,tree.minor.stack,minor
res_vault,resources,9,0,1,res_m20,safeSlots,0,2,tree.resVault,keystone
res_mining,resources,2,1.18,3,res_magnet,miningYield,0.12,0,tree.resMining,notable
res_m02,resources,3,1.67,1,res_mining,miningYield,0.03,0,tree.minor.mining,minor
res_refine,resources,4,2.06,2,res_m02,miningYield,0.1,0,tree.resRefine,notable
res_m04,resources,5,2.41,1,res_refine,droneMining,0.04,0,tree.minor.droneMining,minor
res_drill_link,resources,6,2.73,2,res_m04,droneMining,0.12,0,tree.resDrillLink,notable
res_m09,resources,7,3.05,1,res_drill_link,miningYield,0.03,0,tree.minor.mining,minor
res_m17,resources,8,3.36,1,res_m09,droneMining,0.04,0,tree.minor.droneMining,minor
res_motherlode,resources,9,3.68,1,res_m17|res_m23,miningYield,0.4,0,tree.resMotherlode,keystone,doubleRock
res_m06,resources,2,2.16,1,res_magnet,miningYield,0.03,0,tree.minor.mining,minor
res_m11,resources,3,3.04,1,res_m06,magnetRadius,0.03,0,tree.minor.magnet,minor
res_m13,resources,4,3.75,1,res_m11,miningYield,0.03,0,tree.minor.mining,minor
res_surveyor,resources,5,4.38,2,res_m13,miningYield,0.08,0,tree.resSurveyor,notable
res_m15,resources,6,4.98,1,res_surveyor,miningYield,0.03,0,tree.minor.mining,minor
res_m22,resources,7,5.56,1,res_m15,creditGain,0.03,0,tree.minor.credits,minor
res_m23,resources,8,6.13,1,res_m22,creditGain,0.03,0,tree.minor.credits,minor
res_tycoon,resources,9,6.7,1,res_m23,creditGain,0.2,0,tree.resTycoon,keystone
drn_damage,drones,1,1.01,3,,droneDamage,0.1,0,tree.drnDamage,notable
drn_slots,drones,1,0,1,,droneSlots,0,1,tree.drnSlots,notable
drn_repair,drones,1,-1.01,2,,droneRepair,0.4,0,tree.drnRepair,notable
drn_m01,drones,2,2.24,1,drn_damage,droneDamage,0.03,0,tree.minor.drone,minor
drn_m02,drones,3,3.15,1,drn_m01,droneHull,0.03,0,tree.minor.droneHull,minor
drn_overclock,drones,4,3.89,2,drn_m02,droneDamage,0.08,0,tree.drnOverclock,notable
drn_m04,drones,5,4.54,1,drn_overclock,droneDamage,0.03,0,tree.minor.drone,minor
drn_m07,drones,6,5.16,1,drn_m04,droneSpeed,0.03,0,tree.minor.droneSpeed,minor
drn_m10,drones,7,5.76,1,drn_m07,droneDamage,0.03,0,tree.minor.drone,minor
drn_hunters,drones,8,6.36,2,drn_m10,droneDamage,0.08,0,tree.drnHunters,notable
drn_m13,drones,9,6.95,1,drn_hunters,droneDamage,0.03,0,tree.minor.drone,minor
drn_swarm,drones,10,7.54,1,drn_m13,droneDamage,0.3,0,tree.drnSwarm,keystone,droneInherit
drn_m03,drones,2,1.31,1,drn_damage,droneHeal,0.04,0,tree.minor.droneHeal,minor
drn_medic,drones,3,1.85,2,drn_m03,droneHeal,0.12,0,tree.drnMedic,notable
drn_m05,drones,4,2.29,1,drn_medic,droneBarrier,0.04,0,tree.minor.droneBarrier,minor
drn_aegis,drones,5,2.67,2,drn_m05,droneBarrier,0.12,0,tree.drnAegis,notable
drn_m06,drones,6,3.03,1,drn_aegis,droneHull,0.03,0,tree.minor.droneHull,minor
drn_m09,drones,7,3.39,1,drn_m06,droneDamage,0.03,0,tree.minor.drone,minor
drn_m12,drones,8,3.74,1,drn_m09,droneHull,0.03,0,tree.minor.droneHull,minor
drn_bulwark,drones,9,4.09,1,drn_m12,droneHull,0.3,0,tree.drnBulwark,keystone
drn_energy,drones,2,0.26,2,drn_slots,droneEnergy,0,1,tree.drnEnergy,notable
drn_bay_2,drones,3,0.37,2,drn_energy,droneSlots,0,1,tree.drnBay2,notable
drn_m15,drones,4,0.46,1,drn_bay_2,droneEnergy,0,1,tree.minor.droneEnergy,minor
drn_bay_3,drones,5,0.53,3,drn_m15,droneSlots,0,1,tree.drnBay3,notable
drn_m16,drones,6,0.61,1,drn_bay_3,droneEnergy,0,1,tree.minor.droneEnergy,minor
drn_bay_4,drones,7,0.68,3,drn_m16,droneSlots,0,1,tree.drnBay4,notable
drn_m26,drones,8,0.75,1,drn_bay_4,droneEnergy,0,1,tree.minor.droneEnergy,minor
drn_bay_5,drones,9,0.82,3,drn_m26,droneSlots,0,1,tree.drnBay5,notable
drn_legion,drones,10,0.89,1,drn_bay_5,droneSlots,0,6,tree.drnLegion,keystone
drn_m17,drones,3,-1.11,1,drn_energy,droneEnergy,0,1,tree.minor.droneEnergy,minor
drn_grid,drones,4,-1.37,2,drn_m17,droneEnergy,0,1,tree.drnGrid,notable
drn_m18,drones,5,-1.6,1,drn_grid,droneEnergy,0,1,tree.minor.droneEnergy,minor
drn_capacitor,drones,6,-1.82,2,drn_m18,droneEnergy,0,1,tree.drnCapacitor,notable
drn_m19,drones,7,-2.03,1,drn_capacitor,droneEnergy,0,1,tree.minor.droneEnergy,minor
drn_m20,drones,8,-2.24,1,drn_m19,droneSpeed,0.03,0,tree.minor.droneSpeed,minor
drn_fusion,drones,9,-2.45,1,drn_m20,droneEnergy,0,4,tree.drnFusion,keystone
drn_m23,drones,2,-1.58,1,drn_repair,droneRepair,0.05,0,tree.minor.droneRepair,minor
drn_field,drones,3,-2.22,2,drn_m23,droneRepair,0.3,0,tree.drnField,notable
drn_m08,drones,2,-2.31,1,drn_repair,droneSpeed,0.03,0,tree.minor.droneSpeed,minor
drn_m11,drones,3,-3.26,1,drn_m08,droneHull,0.03,0,tree.minor.droneHull,minor
drn_plating,drones,4,-4.03,2,drn_m11,droneHull,0.08,0,tree.drnPlating,notable
drn_m14,drones,5,-4.7,1,drn_plating,droneRepair,0.05,0,tree.minor.droneRepair,minor
drn_m21,drones,6,-5.34,1,drn_m14,droneSpeed,0.03,0,tree.minor.droneSpeed,minor
drn_carry,drones,7,-5.96,2,drn_m21,droneCarry,0,1,tree.drnCarry,notable
drn_m22,drones,8,-6.58,1,drn_carry,droneHull,0.03,0,tree.minor.droneHull,minor
drn_relay,drones,9,-7.19,1,drn_m22,droneCarry,0,2,tree.drnRelay,keystone
`,pe=`# Port contracts (GDD 14, F3-QUEST). kind: kill (target = enemy id or any), mine (target = asteroid material),
# discover (new sectors; target unused), deliver (bring the target resource to any port; one-off, auto on docking),
# rescue / recover (a quest item, \`target\`, lies at a seeded spot near the nearest port; carry \`count\` of them to any port).
# deadline = game seconds from accepting (optional). rewardGoods = «resource:amount|…» paid for sure on top of rewardCredits;
# rewardPick: left empty on contracts: whether they offer a weapon to pick, and its minimum rarity, comes from their
#   importance (progression.json missions.rewards, FB11-MIS-05).
# countSpread = a seeded 0..N extra to the count of kill / mine / discover jobs (rewards grow with it).
# guard = «enemy:count|…» that may wait around the goal of a rescue, with chance guardChance (0..1); decided by the seed.
# rewardXpPct = experience paid, as a percentage of what the level the contract is played at needs to level up (BAL-B2):
#   never a fixed figure, so a contract is worth the same slice of a level at level 5 and at level 60.
# importance: main (story, gold), side (blue) or tertiary (gathering and errands, grey). One colour per importance everywhere.
# ports = «portA|portB» (optional): offered only at those ports; a main contract with none is offered at every port, the others
# are drawn per port (progression.json missions.board). Repeatable; offered when the pilot reaches minLevel.
#
# Story missions (STORY-ENG-04, ADR-009): rows with a \`chain\`. Never on a board, never repeatable, never abandoned.
# chain = main (one per region: accepted when the main mission before it ends or on entering the region, hideable, done on
#   liberating its port; NEVER a \`requires\`; its steps come from the region and its galaxy, sim/main-steps.ts),
#   coalition / treasures / nox (the long arcs) or side_<region>. step = position in the chain.
# Story kinds: liberate (target = port), defeat (target = enemy id; \`tbd:<actor>\` while the actor does not exist yet: it
#   can never be completed by a kill), flags (target = «flagA|flagB», done when all are set), duel (target = duel id, done
#   with its last reply), escort / defend / race (the script ends them with the effect \`completeMission\`).
# requires = conditions joined by & : flag:<id>, liberated:<port>, missionDone:<id>, choice:<id>=<option>, level:<n>.
# ports (story rows) = the port of the region the mission belongs to. rewardPoints = tree points paid on completion
#   (F5-11: 14 in the whole game, 11 for freeing a port and 3 for side arcs; never for a boss on its own nor for contracts). beats = «beatA|beatB».
# goal (story rows outside the main thread, FB11-MIS-02) = what the step points at: port, poi, guardian or none.
id,kind,target,count,minLevel,rewardCredits,rewardXpPct,importance,deadline,rewardGoods,rewardPick,countSpread,guardChance,guard,ports,chain,step,requires,repeatable,rewardPoints,beats,goal
clear_patrols,kill,patrol,4,1,60,3,side,,,,1,,,
first_steps,discover,,3,1,40,3,side,,,,,,,
iron_run,mine,iron,8,1,50,2,tertiary,,,,2,,,
bounty_any,kill,any,8,1,70,3,side,,,,2,,,
swarm_cull,kill,swarmer,6,2,90,3,side,,,,2,,,
crystal_hunt,mine,crystal,4,3,120,2,tertiary,,,,1,,,
interceptor_bounty,kill,interceptor,3,3,140,3,side,,,,1,,,
deep_survey,discover,,8,4,160,4,side,,,,2,,,
frontier_bounty,kill,any,16,4,200,4,side,,,,4,,,
guardian_breaker,kill,guardian,2,5,220,4,side,,,,,,,
lost_cargo,deliver,crate,1,1,180,3,tertiary,,,,,,,home
recover_pods,recover,cargo_pod,2,1,60,2,tertiary,,iron:10,,,,,
rescue_pilot,rescue,stranded_pilot,1,2,90,3,side,480,,,,0.5,interceptor:1|swarmer:1,
lost_transport,rescue,transport_pilot,1,6,160,5,side,900,,,,1,interceptor:2|swarmer:1,
recover_core,recover,salvage_core,1,3,110,3,side,600,crystal:8,,,,,
rescue_convoy,rescue,stranded_crew,2,4,150,6,main,720,crystal:10,,,0.8,interceptor:2|swarmer:2,
# --- Act I (Documentation/Design/act1-script.md §4). Rewards set by balance-designer (BAL-2026-12-17, STORY-ACT1-02):
#   story XP resolves at minLevel, so rewardXpPct is set against that step to pay ~17 % (main) or ~7 % (side) of the step of
#   the level the curve finishes them at (Mine 4, Crystal 8, Deep 14). GX-7 (2026-12-19, «XP por nivel ×3»): every
#   rewardXpPct was halved when a level started needing 3× the XP, so missions pay 1.5× the XP they did (more weight).
#   Credits: a liberation pays about one old level of income at that level, a side ~0.3 of one.
#   Goods: materials for one dock level or a few workshop ranks at half price. Points unchanged (F5-11). The main rows of
#   acts II-IV (main_ember to main_veil) stay PROVISIONAL.
main_home,flags,compass|met_dagny,1,1,50,12.5,main,,,,,,,home,main,0,,false,0,,port
scrap_wings,mine,iron,8,1,30,7.5,main,,,,,,,home,side_home,0,,false,0,,none
main_mine,liberate,mine,1,1,200,150,main,,,,,,,mine,main,1,,false,1,,guardian
main_crystal,liberate,crystal,1,4,300,27,main,,,,,,,crystal,main,2,,false,0,,guardian
main_deep,liberate,deep,1,10,525,31,main,,,,,,,deep,main,3,,false,1,,guardian
main_ember,liberate,ember,1,16,800,17,main,,,,,,,ember,main,4,,false,1,,guardian
main_crossing,liberate,crossing,1,24,1100,17,main,,,,,,,crossing,main,5,,false,1,,guardian
main_tempest,liberate,tempest,1,32,1400,17,main,,,,,,,tempest,main,6,,false,1,,guardian
main_yards,liberate,yards,1,40,1800,17,main,,,,,,,yards,main,7,,false,1,,guardian
main_reef,liberate,reef,1,50,2200,17,main,,,,,,,reef,main,8,,false,1,,guardian
main_prism,liberate,prism,1,60,2600,17,main,,,,,,,prism,main,9,,false,1,,guardian
main_graveyard,liberate,graveyard,1,70,3000,17,main,,,,,,,graveyard,main,10,,false,1,,guardian
main_maw,liberate,maw,1,80,3400,17,main,,,,,,,maw,main,11,,false,1,,guardian
main_sanctum,liberate,sanctum,1,90,3800,17,main,,,,,,,sanctum,main,12,,false,1,,guardian
main_veil,defeat,galaiko,1,100,4200,17,main,,,,,,,,main,13,,false,0,,none
side_ore,race,singing_rocks,1,2,35,15,side,,crystal:4,,,,,mine,side_mine,1,,false,0,
side_mott,defeat,mott,1,4,70,9,side,,scrap:15|iron:10,,,,,mine,side_mine,2,,false,0,
side_soloist,defeat,harrier,1,8,90,7.5,side,,crystal:6,,,,,crystal,side_crystal,1,,false,0,
side_loan,race,book_thief,1,12,120,7.5,side,,volatile:4,,,,,deep,side_deep,1,,false,0,
side_eye,defeat,sleepless_eye,1,15,180,7.5,side,,crystal:8,,,,,deep,side_deep,2,,false,0,
coal_0,defend,toaster,1,1,20,20,side,,iron:8,,,,,home,coalition,0,flag:met_dagny,false,0,
coal_1,escort,vesper_convoy,1,4,70,9,side,,scrap:15|iron:8,,,,,mine,coalition,1,liberated:mine,false,0,
coal_2,defend,choir_rehearsal,1,9,90,7.5,side,,crystal:6,,,,,crystal,coalition,2,liberated:crystal,false,1,
treasure_1,flags,needle_delivered,1,15,180,7.5,side,,crystal:8|volatile:4,,,,,deep,treasures,1,flag:compass,false,0,
nox_1,duel,nox_1,1,14,160,7.5,side,,crystal:8,,,,,deep,nox,1,,false,0,
# --- Acts II–IV side stories and arcs (Documentation/Design/act2-4-script.md §5). ALL REWARDS ARE PROVISIONAL. ---
# Their regions are not in the world yet (F5-10): \`ports\` stays empty until each port exists (then fill it with the
# region id). Nothing can start them before: their offers live in the ports of those regions.
side_photo,escort,ashborn_photo,1,20,460,4,side,,,,,,,ember,side_ember,1,,false,0,,
side_exit,escort,refugee_convoy,1,27,600,4,side,,,,,,,crossing,side_crossing,1,,false,0,,
side_garra,defeat,talon_sisters,1,30,660,4,side,,,,,,,crossing,side_crossing,2,,false,0,,
side_rod,defend,sparkjack_record,1,37,800,4,side,,,,,,,tempest,side_tempest,1,,false,0,,
side_dreadnought,escort,dreadnought_seven,1,44,940,4,side,,,,,,,yards,side_yards,1,,false,0,,
side_widow,defeat,widowed_hammer,1,48,1020,4,side,,,,,,,yards,side_yards,2,,false,0,,
side_clutch,defend,thalassa_clutch,1,54,1140,4,side,,,,,,,reef,side_reef,1,,false,0,,
side_shark,defeat,glass_shark,1,58,1220,4,side,,,,,,,reef,side_reef,2,,false,0,,
side_selfie,escort,prism_tourist,1,63,1320,4,side,,,,,,,prism,side_prism,1,,false,0,,
side_twins,defeat,iris_twins,1,66,1380,4,side,,,,,,,prism,side_prism,2,,false,0,,
side_funeral,defend,titan_funeral,1,74,1540,4,side,,,,,,,graveyard,side_graveyard,2,,false,0,,
side_ledo,defeat,raider_ripper,1,72,1500,4,side,,,,,,,graveyard,side_graveyard,1,,false,0,,
side_herald,defeat,herald,1,85,1760,4,side,,,,,,,maw,side_maw,1,,false,0,,
side_letter,escort,lapsed_faithful,1,88,1820,4,side,,,,,,,maw,side_maw,2,,false,0,,
side_faceless,defeat,faceless_warden,1,95,1960,4,side,,,,,,,sanctum,side_sanctum,1,,false,0,,
side_serial,race,serial_beacons,1,92,1880,4,side,,,,,,,sanctum,side_sanctum,2,,false,0,,
coal_3,defend,candle_moulds,1,20,460,4,side,,,,,,,ember,coalition,3,liberated:ember&missionDone:coal_2,false,0,,
coal_4,escort,patchwork_freighter,1,28,620,4,side,,,,,,,crossing,coalition,4,liberated:crossing&missionDone:coal_2,false,0,,
coal_5,defend,stormrod_tower,1,36,780,4,side,,,,,,,tempest,coalition,5,liberated:tempest&missionDone:coal_2,false,0,,
coal_6,escort,dreadnought_seven,1,46,980,4,side,,,,,,,yards,coalition,6,liberated:yards&missionDone:coal_2,false,0,,
coal_7,defend,atoll_nets,1,55,1160,4,side,,,,,,,reef,coalition,7,liberated:reef&missionDone:coal_2,false,1,,
treasure_2,flags,score_delivered,1,22,500,4,side,,,,,,,ember,treasures,2,missionDone:treasure_1,false,0,,
treasure_3,flags,mask_delivered,1,30,660,4,side,,,,,,,crossing,treasures,3,missionDone:treasure_2,false,0,,
treasure_4,flags,sextant_delivered,1,40,860,4,side,,,,,,,tempest,treasures,4,missionDone:treasure_3,false,0,,
treasure_5,flags,egg_found,1,50,1060,4,side,,,,,,,reef,treasures,5,missionDone:treasure_4,false,1,,
treasure_6,flags,musicbox_found,1,62,1300,4,side,,,,,,,prism,treasures,6,missionDone:treasure_5,false,0,,
treasure_auction,defeat,the_toll,1,68,1420,4,side,,,,,,,prism,treasures,7,missionDone:treasure_6,false,0,,
treasure_7,flags,tear_delivered,1,75,1560,4,side,,,,,,,graveyard,treasures,8,missionDone:treasure_auction,false,0,,
treasure_8,flags,horizon_delivered,1,88,1820,4,side,,,,,,,maw,treasures,9,missionDone:treasure_7,false,0,,
treasure_9,flags,shell_found,1,100,2060,4,side,,,,,,,,treasures,10,missionDone:treasure_8,false,0,,
nox_2,duel,nox_2,1,36,780,4,side,,,,,,,tempest,nox,2,missionDone:nox_1,false,0,,
nox_3,duel,nox_3,1,56,1180,4,side,,,,,,,reef,nox,3,missionDone:nox_2,false,0,,
nox_4,duel,nox_4,1,76,1580,4,side,,,,,,,graveyard,nox,4,missionDone:nox_3,false,0,,
echo_incursion,defend,veil_beacon,1,100,2400,10,side,,,,,,,sanctum,,,flag:epilogue_seen&choice:ending=replace,,,,
`,me=`# Rewards the story script hands out by id (ADR-009): effects \`credits\`, \`reputation\` and \`grantItem\` name a row here,
# so no figure ever lives in the story JSON. Texts show the amount with the placeholder {credits}.
# kind: credits (amount) | reputation (amount, may be negative; target = region id, empty = where the pilot is)
#       | weapon / unique / resource (amount of the item \`target\`; a weapon comes at \`level\`, or the pilot's level).
# Act I rows set by balance-designer (BAL-2026-12-17): seizing Ondra pays ~2 levels of income at level 4, double the liberation,
# against the reputation it costs. The rest are PROVISIONAL: balance-designer sets them (plan §4 rule 8).
id,kind,amount,target,level
ondra_seize_credits,credits,400,,
ondra_release_rep,reputation,15,mine,
ondra_seize_rep,reputation,-10,mine,
korva_keep_credits,credits,1200,,
hatchling_auction,unique,1,hatchling,
`,he=`# Drone affixes (DRN-2, drones-as-items §4). Same format as weapon_props.csv, with \`roles\` instead of \`families\`: the drone roles
# that can roll it separated by | (empty = all). They apply to the DRONE's own ship (source drone:item), never to the pilot.
# stat = a hull stat of the drone ship (weaponDamage, weaponRate, hull, maxSpeed), or one the drone systems read from the unit:
#   droneEnergy (add: energy drawn; the floor is progression.json drones.minEnergy), droneRange (mul: collector reach and grab radius, miner range and drill reach, healer reach, defender field radius, support aura and transport search radius),
#   droneCarry (add: pickups per trip, collector and transport), droneRepair (mul: faster return after a fall) and
#   droneMining (mul: the miner's drill damage), droneHeal (mul: the healer's mending), droneBarrier (mul: the defender's barrier) and droneBoost (mul: the support drone's aura).
# A magic drone holds at most one prefix and one suffix, like a magic weapon; a rare one takes any. Tier from the unit's level.
id,stat,mode,slot,group,roles,weight,min1,max1,min2,max2,min3,max3,min4,max4,nameKey,descKey
power,weaponDamage,mul,prefix,offense,offense,3,0.08,0.14,0.12,0.2,0.18,0.28,0.25,0.36,dprop.power,dprop.power.desc
haste,weaponRate,mul,prefix,offense,offense,3,0.06,0.1,0.09,0.14,0.13,0.19,0.18,0.25,dprop.haste,dprop.haste.desc
plating,hull,mul,prefix,utility,,3,0.1,0.18,0.15,0.25,0.22,0.34,0.3,0.45,dprop.plating,dprop.plating.desc
swift,maxSpeed,mul,prefix,utility,,2,0.06,0.1,0.09,0.14,0.12,0.18,0.16,0.24,dprop.swift,dprop.swift.desc
efficient,droneEnergy,add,suffix,utility,,1,-1,-1,-1,-1,-1,-1,-1,-1,dprop.efficient,dprop.efficient.desc
reach,droneRange,mul,suffix,utility,collector|miner|healer|defender|support|transport,2,0.1,0.18,0.15,0.25,0.22,0.34,0.3,0.45,dprop.reach,dprop.reach.desc
carry,droneCarry,add,suffix,utility,collector|transport,2,1,1,1,1,1,1,1,1,dprop.carry,dprop.carry.desc
repair,droneRepair,mul,suffix,utility,,2,0.1,0.2,0.15,0.25,0.2,0.3,0.25,0.4,dprop.repair,dprop.repair.desc
prospect,droneMining,mul,suffix,utility,miner,2,0.1,0.18,0.15,0.25,0.22,0.34,0.3,0.45,dprop.prospect,dprop.prospect.desc
mend,droneHeal,mul,suffix,utility,healer,2,0.1,0.2,0.15,0.25,0.2,0.3,0.25,0.4,dprop.mend,dprop.mend.desc
bulwark,droneBarrier,mul,prefix,utility,defender,2,0.1,0.18,0.15,0.25,0.22,0.34,0.3,0.45,dprop.bulwark,dprop.bulwark.desc
amplify,droneBoost,mul,suffix,utility,support,2,0.1,0.18,0.15,0.25,0.22,0.34,0.3,0.45,dprop.amplify,dprop.amplify.desc
`,ge=`# Weapon affixes (F4-WEAP-02, BAL-B1 §7.3, naming bible §3). A magic weapon rolls at most one prefix and one suffix; a rare one 3-4 of any slot.
# stat = hull stat or pilot bonus; mode = mul (percent) or add. slot = prefix or suffix (position in the name). group = offense / utility.
# families = weapon ids that can roll it, separated by | (empty = all). weight = relative chance.
# minN..maxN = value range of tier N; the tier comes from the level of the weapon (progression.json weaponLevel.affixTiers).
# minLevel = weapon level from which it can roll; minRarity = magic or rare (rare = only rare weapons roll it).
# stat "weapon.<field>" changes a field of the weapon itself (pellets, pierce, projectileSpeed, projectileLife, spread, heat, cooling,
# chargeMax, critMul, turnRate, range): mode mul = field*(1+value), add = field+value, cut = field*(1-value) (a reduction rolls as a positive number); whole-number fields round (CAT-C1).
# nameKey + ".N" is the name of tier N; descKey the line on the card.
id,stat,mode,slot,group,families,weight,minLevel,minRarity,min1,max1,min2,max2,min3,max3,min4,max4,nameKey,descKey
power,weaponDamage,mul,prefix,offense,,3,1,magic,0.08,0.14,0.12,0.2,0.18,0.28,0.25,0.36,prop.power,prop.power.desc
haste,weaponRate,mul,prefix,offense,,3,1,magic,0.06,0.1,0.09,0.14,0.13,0.19,0.18,0.25,prop.haste,prop.haste.desc
keen,critChance,add,prefix,offense,,2,1,magic,0.03,0.05,0.04,0.07,0.06,0.09,0.08,0.12,prop.keen,prop.keen.desc
prospector,miningYield,mul,suffix,utility,,2,1,magic,0.1,0.16,0.14,0.22,0.2,0.3,0.26,0.38,prop.prospector,prop.prospector.desc
magnetic,magnetRadius,mul,suffix,utility,,2,1,magic,0.12,0.18,0.16,0.24,0.22,0.3,0.28,0.38,prop.magnetic,prop.magnetic.desc
seeker,lockRange,mul,suffix,utility,,2,1,magic,0.1,0.15,0.14,0.2,0.18,0.26,0.24,0.32,prop.seeker,prop.seeker.desc
brutal,weapon.critMul,add,prefix,offense,,2,4,magic,0.15,0.25,0.2,0.35,0.3,0.5,0.4,0.65,prop.brutal,prop.brutal.desc
pierce,weapon.pierce,add,prefix,offense,pulse|cannon|railgun|burst|rotary|piercer|siege_rail,2,6,magic,1,1,1,1,2,2,2,2,prop.pierce,prop.pierce.desc
reach,weapon.projectileLife,mul,prefix,utility,pulse|scatter|cannon|railgun|missile|burst|rotary|piercer|salvo|flak|siege_rail,2,3,magic,0.12,0.2,0.18,0.3,0.26,0.4,0.35,0.55,prop.reach,prop.reach.desc
cool,weapon.heat,cut,prefix,utility,cannon|custodian|railgun|beam|rotary|piercer|longbeam|siege_rail|arc_caster|flamer|cryolance,2,5,magic,0.08,0.12,0.12,0.16,0.16,0.22,0.22,0.3,prop.cool,prop.cool.desc
quickcharge,weapon.chargeMax,cut,prefix,offense,railgun|siege_rail,2,5,magic,0.08,0.12,0.12,0.18,0.18,0.24,0.24,0.3,prop.quickcharge,prop.quickcharge.desc
volley,weapon.pellets,add,prefix,offense,scatter|flak|salvo,1,10,rare,1,1,1,1,1,1,1,1,prop.volley,prop.volley.desc
scholar,xpGain,mul,suffix,utility,,2,5,magic,0.05,0.08,0.07,0.11,0.09,0.15,0.12,0.2,prop.scholar,prop.scholar.desc
coin,creditGain,mul,suffix,utility,,2,3,magic,0.1,0.16,0.14,0.22,0.2,0.3,0.26,0.4,prop.coin,prop.coin.desc
fortune,magicFind,mul,suffix,utility,,1,12,rare,0.08,0.12,0.1,0.16,0.14,0.22,0.18,0.3,prop.fortune,prop.fortune.desc
leech,killHeal,add,prefix,utility,,1,15,magic,0.01,0.015,0.015,0.025,0.02,0.035,0.03,0.05,prop.leech,prop.leech.desc
arcs,weapon.jumps,add,suffix,offense,arc_caster,2,5,magic,1,1,1,1,2,2,2,2,prop.arcs,prop.arcs.desc
blast,weapon.blastRadius,mul,prefix,offense,mortar,2,5,magic,0.1,0.16,0.14,0.22,0.2,0.3,0.26,0.4,prop.blast,prop.blast.desc
# F5-02: elemental suffixes (group element: a weapon holds one, and never one against its family's own element, weapon_elements.csv). The value
# is the share of each hit in that element (the rest stays kinetic). rime freezes once its share reaches elements.json freezeMinShare.
embers,elem.fire,add,suffix,element,,2,3,magic,0.15,0.22,0.2,0.3,0.28,0.4,0.36,0.5,prop.embers,prop.embers.desc
rime,elem.ice,add,suffix,element,,2,3,magic,0.15,0.22,0.2,0.3,0.28,0.4,0.36,0.5,prop.rime,prop.rime.desc
volt,elem.electric,add,suffix,element,,2,6,magic,0.15,0.22,0.2,0.3,0.28,0.4,0.36,0.5,prop.volt,prop.volt.desc
plasma,elem.plasma,add,suffix,element,,2,10,magic,0.15,0.22,0.2,0.3,0.28,0.4,0.36,0.5,prop.plasma,prop.plasma.desc
# F5-02: resistance suffixes (naming bible §3.2, two steps: I for tiers 1-2, III for 3-4). The value is the share resisted, pilot cap in elements.json.
ward_fire,resist.fire,add,suffix,defense,,1,5,magic,0.08,0.14,0.08,0.14,0.15,0.25,0.15,0.25,prop.ward_fire,prop.ward_fire.desc
ward_ice,resist.ice,add,suffix,defense,,1,5,magic,0.08,0.14,0.08,0.14,0.15,0.25,0.15,0.25,prop.ward_ice,prop.ward_ice.desc
ward_electric,resist.electric,add,suffix,defense,,1,8,magic,0.08,0.14,0.08,0.14,0.15,0.25,0.15,0.25,prop.ward_electric,prop.ward_electric.desc
ward_plasma,resist.plasma,add,suffix,defense,,1,12,magic,0.08,0.14,0.08,0.14,0.15,0.25,0.15,0.25,prop.ward_plasma,prop.ward_plasma.desc
`,_e=`# Unique weapons (F4-WEAP-02): hand-made named items. Each is tied to one findable base weapon and carries fixed properties.
# props = prop:value pairs separated by | using ids from weapon_props.csv (3–4 of them, values may exceed the magic roll range).
# nameKey / flavorKey are i18n keys. A unique can drop again (POLISH-BOSS-17): every copy rolls each prop in value ±spread (blank = progression.json uniqueDrop.valueSpread; whole numbers stay fixed).
# A drone unique (DRN-6) has a drone model in \`base\`, ids from drone_props.csv and a \`rule\`: an id of progression.json drones.rules (chain, siphon, haul), its own effect on top of the props.
# minLevel: pilot level from which it can drop (D-CAT2): its base's own minLevel or later, so a late unique never falls early.
id,base,nameKey,flavorKey,props,rule,minLevel,spread
halobreaker,railgun,unique.halobreaker,unique.halobreaker.flavor,power:0.3|keen:0.08|seeker:0.2,,1
emberheart,pulse,unique.emberheart,unique.emberheart.flavor,haste:0.2|power:0.18|keen:0.06,,1
shepherd,missile,unique.shepherd,unique.shepherd.flavor,seeker:0.4|power:0.28|haste:0.12|keen:0.05,,1
goldrain,scatter,unique.goldrain,unique.goldrain.flavor,prospector:0.4|magnetic:0.35|power:0.2,,1
stormcoil,hornet,unique.stormcoil,unique.stormcoil.flavor,power:0.35|haste:0.25|plating:0.2|swift:0.12,chain,1
nightbuoy,bulwark,unique.nightbuoy,unique.nightbuoy.flavor,bulwark:0.45|plating:0.35|repair:0.3|efficient:-1,siphon,5
oremother,magpie,unique.oremother,unique.oremother.flavor,reach:0.4|swift:0.2|carry:1|repair:0.3|efficient:-1,haul,1
burst_drumroll,burst,unique.drumroll,unique.drumroll.flavor,haste:0.22|power:0.2|keen:0.1,,8
rotary_gale,rotary,unique.gale,unique.gale.flavor,haste:0.25|power:0.2|magnetic:0.3,,12
piercer_dawnneedle,piercer,unique.dawnneedle,unique.dawnneedle.flavor,power:0.32|keen:0.12|seeker:0.2,,16
salvo_litany,salvo,unique.litany,unique.litany.flavor,seeker:0.45|power:0.3|haste:0.15|keen:0.05,,20
longbeam_farlantern,longbeam,unique.farlantern,unique.farlantern.flavor,power:0.3|haste:0.12|magnetic:0.3|prospector:0.25,,24
flak_hailstorm,flak,unique.hailstorm,unique.hailstorm.flavor,power:0.3|haste:0.2|keen:0.08,,28
siege_lastsiege,siege_rail,unique.lastsiege,unique.lastsiege.flavor,power:0.38|keen:0.12|seeker:0.25,,40
prism_brokenaurora,prism,unique.brokenaurora,unique.brokenaurora.flavor,power:0.35|haste:0.15|keen:0.14|seeker:0.3,,60
# CAT-C5: the first unique of each new family. Stormtongue chains twice as far (5 jumps in all); the Mourning Bell has the widest blast of any mortar.
arc_stormtongue,arc_caster,unique.stormtongue,unique.stormtongue.flavor,arcs:2|power:0.3|haste:0.12|cool:0.2,,32
mortar_mourningbell,mortar,unique.mourningbell,unique.mourningbell.flavor,blast:0.35|power:0.3|haste:0.1|keen:0.1,,40
# CAT-C5b: Tongue of Pyre never seems to tire (heat down by a third); Stillwinter runs cooler and hits harder.
flamer_pyretongue,flamer,unique.pyretongue,unique.pyretongue.flavor,cool:0.35|power:0.3|haste:0.1,,16
cryo_stillwinter,cryolance,unique.stillwinter,unique.stillwinter.flavor,power:0.3|cool:0.25|keen:0.1,,50
# CAT-7: late drone uniques. Only the offense (chain) and defender (siphon) rules exist; a miner or healer unique waits for a rule of its own (CAT-C7).
preyer,mantis,unique.preyer,unique.preyer.flavor,power:0.4|haste:0.3|plating:0.25|swift:0.15,chain,30
bulwarkstar,pangolin,unique.bulwarkstar,unique.bulwarkstar.flavor,bulwark:0.5|plating:0.4|reach:0.3|repair:0.35|efficient:-1,siphon,40
# BOSS-B3: the Wandering Leviathan's unique drone (rolled by bosses.csv uniqueChance on every kill, granted straight into the drone collection).
leviathan_fang,mantis,unique.leviathan_fang,unique.leviathan_fang.flavor,power:0.45|haste:0.3|swift:0.2|plating:0.2,chain,40
# BOSS-B4: the Wandering Hive's unique drone (the Queen: a hornet whose shots jump from one hostile to the next, a swarm of one) and Corona's unique beam weapon.
hive_queen,hornet,unique.hive_queen,unique.hive_queen.flavor,power:0.4|haste:0.35|swift:0.25|plating:0.15,chain,14
corona_lance,longbeam,unique.corona_lance,unique.corona_lance.flavor,power:0.32|haste:0.14|keen:0.1|magnetic:0.2,,24
# BOSS-B5: Pira's unique weapon, a burst gun whose shots pierce (rolled by bosses.csv uniqueChance on every kill).
pira_ashwing,burst,unique.pira_ashwing,unique.pira_ashwing.flavor,pierce:1|power:0.3|haste:0.2|keen:0.08,,22
# POLISH-BOSS-01: the story bosses' uniques (rolled by bosses.csv uniqueChance on every kill). Ondra's drill, Glacia's choir (a drone that
# shields and a weapon that sings) and the Archivist's catalogue (a drone that fetches and a weapon that annotates every hit).
ondra_drillheart,cannon,unique.ondra_drillheart,unique.ondra_drillheart.flavor,pierce:1|power:0.28|prospector:0.3|keen:0.05,,4
glacia_choir,bulwark,unique.glacia_choir,unique.glacia_choir.flavor,bulwark:0.45|plating:0.3|reach:0.25|efficient:-1,siphon,7
glacia_rimesong,pulse,unique.glacia_rimesong,unique.glacia_rimesong.flavor,haste:0.22|keen:0.12|power:0.16,,7
archivist_cataloguer,magpie,unique.archivist_cataloguer,unique.archivist_cataloguer.flavor,reach:0.5|swift:0.3|carry:2|repair:0.2,haul,13
archivist_marginalia,rotary,unique.archivist_marginalia,unique.archivist_marginalia.flavor,haste:0.2|power:0.18|seeker:0.3|scholar:0.15,,13
# BOSS-B6: Baron Kesh's unique weapon, a cannon whose every kill pays more (rolled by bosses.csv uniqueChance on every kill).
kesh_levy,cannon,unique.kesh_levy,unique.kesh_levy.flavor,power:0.3|keen:0.12|haste:0.1|coin:0.4,,30
# BOSS-B7: Volta's unique weapon, a salvo of missiles that fly out as a swarm (rolled by bosses.csv uniqueChance on every kill).
volta_chorus,salvo,unique.volta_chorus,unique.volta_chorus.flavor,seeker:0.5|haste:0.25|power:0.25|keen:0.08,,38
# BOSS-B8: Admiral Ferro's unique weapon, a scattergun that fires one more pellet at every shot (rolled by bosses.csv uniqueChance on every kill).
ferro_broadside,scatter,unique.ferro_broadside,unique.ferro_broadside.flavor,volley:1|power:0.3|reach:0.2|keen:0.08,,48
# BOSS-B9: the Collector's three display pieces, one per arsenal (pellets, rail, rockets), and the Tessellate's drone and weapon (rolled by bosses.csv uniqueChance on every kill).
collector_pellets,flak,unique.collector_pellets,unique.collector_pellets.flavor,pierce:1|power:0.25|reach:0.25|keen:0.08,,62
collector_rails,railgun,unique.collector_rails,unique.collector_rails.flavor,power:0.32|quickcharge:0.25|keen:0.1|haste:0.12,,62
collector_rockets,missile,unique.collector_rockets,unique.collector_rockets.flavor,seeker:0.4|power:0.3|haste:0.2|keen:0.08,,62
tessellate_bastion,pangolin,unique.tessellate_bastion,unique.tessellate_bastion.flavor,bulwark:0.55|plating:0.4|reach:0.35|repair:0.35|efficient:-1,siphon,88
tessellate_lattice,prism,unique.tessellate_lattice,unique.tessellate_lattice.flavor,power:0.35|haste:0.18|keen:0.14|seeker:0.3,,88
# BOSS-B10: Talasa's unique weapon, a beam that is a lantern of the deep (rolled by bosses.csv uniqueChance on every kill).
talasa_lantern,beam,unique.talasa_lantern,unique.talasa_lantern.flavor,power:0.3|haste:0.18|seeker:0.35|cool:0.25,,58
# BOSS-B11: the Chimera's unique weapon, a laser that is a lens (rolled by bosses.csv uniqueChance on every kill).
chimera_refractor,laser,unique.chimera_refractor,unique.chimera_refractor.flavor,power:0.32|haste:0.16|keen:0.2|seeker:0.3,,68
# BOSS-B12: Nemesia's unique weapon, a siege rail that is a gravity well (rolled by bosses.csv uniqueChance on every kill): it pulls the loot in.
nemesia_gravewell,siege_rail,unique.nemesia_gravewell,unique.nemesia_gravewell.flavor,power:0.34|quickcharge:0.28|magnetic:0.5|reach:0.4,,78
# BOSS-B13: Gravida's unique weapon, a rotary that is an event horizon (rolled by bosses.csv uniqueChance on every kill): it pierces what it crosses.
gravida_horizon,rotary,unique.gravida_horizon,unique.gravida_horizon.flavor,power:0.3|haste:0.22|pierce:1|seeker:0.3,,88
# BOSS-B14: the Moon's unique weapon, a flak that is a dawn (rolled by bosses.csv uniqueChance on every kill, repeats included): its burst reaches further.
moon_dawnbreaker,flak,unique.moon_dawnbreaker,unique.moon_dawnbreaker.flavor,power:0.34|haste:0.2|keen:0.12|reach:0.4,,96
# BOSS-B15: the Architect's unique weapon, a rail whose slug is a drawn line (rolled by bosses.csv uniqueChance on every kill, repeats included): a hard hit that passes through one target.
architect_draft,siege_rail,unique.architect_draft,unique.architect_draft.flavor,power:0.34|keen:0.22|pierce:1|haste:0.1,,98
# BOSS-B16: the Echoes' unique weapon, a shard fan that comes back as its own afterimage (rolled by bosses.csv uniqueChance when the last Echo falls, repeats included): one more shard in every volley.
echoes_afterimage,shardfan,unique.echoes_afterimage,unique.echoes_afterimage.flavor,power:0.3|haste:0.2|volley:1|keen:0.1,,100
# BOSS-B16b: the unique of the Echo of Galaiko, a prism that sings every colour at once (rolled by bosses.csv uniqueChance on every kill, repeats included).
galaiko_chorus,prism,unique.galaiko_chorus,unique.galaiko_chorus.flavor,power:0.34|haste:0.18|keen:0.18|reach:0.3,,100
# Late uniques (CAT-C8 loot): one per late base, and the third-tier drones' own.
storm_skyfork,storm_coil,unique.skyfork,unique.skyfork.flavor,arcs:2|power:0.3|haste:0.12|cool:0.2,,66
swarm_mothercloud,swarm_pod,unique.mothercloud,unique.mothercloud.flavor,seeker:0.45|power:0.3|haste:0.15|keen:0.05,,74
scythe_lasttithe,scythe,unique.lasttithe,unique.lasttithe.flavor,pierce:1|power:0.32|keen:0.1|haste:0.12,,82
abyss_gaze,abyss_ray,unique.abyssgaze,unique.abyssgaze.flavor,power:0.32|haste:0.15|cool:0.25|seeker:0.3,,90
irontail,scorpion,unique.irontail,unique.irontail.flavor,power:0.45|haste:0.3|plating:0.25|swift:0.15,chain,55
shellhome,tortoise,unique.shellhome,unique.shellhome.flavor,bulwark:0.55|plating:0.45|reach:0.3|repair:0.35|efficient:-1,siphon,80
# STORY-ACT3-01 (GDD 09 «La cría»): the leviathan hatchling, a story drone (progression.json drones.story). It never drops: the pilot gets it
#   when Kesh's auction falls (story_rewards.csv hatchling_auction). A defender that eats the shots aimed at you and gives part back as hull.
hatchling,pangolin,unique.hatchling,unique.hatchling.flavor,bulwark:0.4|plating:0.3|repair:0.3|efficient:-1,siphon,40
`,ve=`# Set pieces (RAR-02, Diablo II-style sets): hand-made named weapons that belong to a set (set_bonuses.csv).
# A piece counts for its set while it is equipped in either weapon set (A or B): sets reward using the swap. A drone piece (DRN-6) counts while
# the drone sits in an OPEN bay socket (flying, out of energy or downed: it still counts).
# base: the findable weapon or drone model it is. props = prop:value pairs separated by | (ids of weapon_props.csv, or drone_props.csv for a drone), modest on purpose:
# the set bonus is the reward for gathering pieces. nameKey is the piece's i18n name; the set's name is i18n \`set.<set>\`.
# A piece you already own is not found again; one you sold or dismantled can drop again.
# minLevel: pilot level from which the piece can drop (D-CAT2): its base's own minLevel or later.
id,set,base,nameKey,props,minLevel
twinwatch_eye,twinwatch,railgun,setitem.twinwatch_eye,keen:0.04|seeker:0.12,1
twinwatch_fist,twinwatch,scatter,setitem.twinwatch_fist,power:0.12,1
ashswarm_sting,ashswarm,pulse,setitem.ashswarm_sting,haste:0.08,1
ashswarm_thread,ashswarm,laser,setitem.ashswarm_thread,power:0.1,3
ashswarm_queen,ashswarm,missile,setitem.ashswarm_queen,seeker:0.2,1
delvers_pick,delvers,cannon,setitem.delvers_pick,prospector:0.15,1
delvers_lamp,delvers,beam,setitem.delvers_lamp,magnetic:0.15,5
bastion_wall,bastion,custodian,setitem.bastion_wall,power:0.1,1
bastion_sentry,bastion,missile,setitem.bastion_sentry,haste:0.1,1
delvers_borer,delvers,borer,setitem.delvers_borer,prospect:0.12,2
vigil_stinger,vigil,hornet,setitem.vigil_stinger,haste:0.08,1
vigil_shield,vigil,bulwark,setitem.vigil_shield,plating:0.1,5
vigil_lantern,vigil,mender,setitem.vigil_lantern,mend:0.12,4
corsair_rotary,corsair,rotary,setitem.corsair_rotary,haste:0.08,12
corsair_flak,corsair,flak,setitem.corsair_flak,power:0.1,28
corsair_salvo,corsair,salvo,setitem.corsair_salvo,seeker:0.15,20
siege_piercer,siege,piercer,setitem.siege_piercer,keen:0.04,16
siege_rail,siege,siege_rail,setitem.siege_rail,power:0.1,40
# CAT-7: The Brood, a set of late drones (minLevel = the model's own).
brood_mantis,brood,mantis,setitem.brood_mantis,haste:0.1,30
brood_termite,brood,termite,setitem.brood_termite,prospect:0.15,30
brood_heron,brood,heron,setitem.brood_heron,mend:0.15,35
# BOSS-B3: a fourth piece of The Brood, dropped by the Wandering Leviathan (it sheds the brood: a scale of the ark).
brood_pangolin,brood,pangolin,setitem.brood_pangolin,plating:0.12,40
# Late sets (CAT-C8 loot, levels 55-100): The Storm (arc and beams, 66), The Shoal (third-tier drones, 55-80), The Abyss (82-90)
# and The Dawn (the end of the road, 96-100).
storm_coil,storm,storm_coil,setitem.storm_coil,haste:0.08,66
storm_arc,storm,arc_caster,setitem.storm_arc,power:0.1,66
storm_beam,storm,longbeam,setitem.storm_beam,keen:0.04,66
shoal_scorpion,shoal,scorpion,setitem.shoal_scorpion,haste:0.1,55
shoal_ibis,shoal,ibis,setitem.shoal_ibis,mend:0.15,65
shoal_tortoise,shoal,tortoise,setitem.shoal_tortoise,plating:0.12,80
abyss_scythe,abyss,scythe,setitem.abyss_scythe,power:0.1,82
abyss_swarm,abyss,swarm_pod,setitem.abyss_swarm,seeker:0.15,82
abyss_ray,abyss,abyss_ray,setitem.abyss_ray,cool:0.15,90
dawn_rail,dawn,siege_rail,setitem.dawn_rail,keen:0.05,96
dawn_prism,dawn,prism,setitem.dawn_prism,power:0.12,98
dawn_flak,dawn,flak,setitem.dawn_flak,haste:0.1,100
`,ye=`# Set bonuses (RAR-02). One piece alone gives only its own properties; each row unlocks when \`pieces\` pieces of the
# set are equipped (in either weapon set). stat = hull stat or pilot bonus, mode = mul (percent) or add, as in
# weapon_props.csv. descKey: the line on the card, «+{n} %…» with n = value × 100.
set,pieces,stat,mode,value,descKey
twinwatch,2,critChance,add,0.06,prop.keen.desc
twinwatch,2,lockRange,mul,0.2,prop.seeker.desc
ashswarm,2,weaponRate,mul,0.1,prop.haste.desc
ashswarm,3,weaponDamage,mul,0.18,prop.power.desc
delvers,2,miningYield,mul,0.3,prop.prospector.desc
delvers,2,magnetRadius,mul,0.2,prop.magnetic.desc
bastion,2,shield,mul,0.2,set.bonus.shield
bastion,2,hull,mul,0.1,set.bonus.hull
delvers,3,miningYield,mul,0.2,prop.prospector.desc
vigil,2,droneDamage,mul,0.15,set.bonus.droneDamage
vigil,3,droneHull,mul,0.25,set.bonus.droneHull
corsair,2,weaponRate,mul,0.1,prop.haste.desc
corsair,3,weaponDamage,mul,0.15,prop.power.desc
siege,2,critChance,add,0.06,prop.keen.desc
siege,2,weaponDamage,mul,0.12,prop.power.desc
brood,2,droneHull,mul,0.2,set.bonus.droneHull
brood,3,droneDamage,mul,0.25,set.bonus.droneDamage
storm,2,critChance,add,0.06,prop.keen.desc
storm,3,weaponDamage,mul,0.15,prop.power.desc
shoal,2,droneDamage,mul,0.2,set.bonus.droneDamage
shoal,3,droneHull,mul,0.3,set.bonus.droneHull
abyss,2,weaponRate,mul,0.12,prop.haste.desc
abyss,3,weaponDamage,mul,0.18,prop.power.desc
dawn,2,critChance,add,0.08,prop.keen.desc
dawn,2,lockRange,mul,0.2,prop.seeker.desc
dawn,3,weaponDamage,mul,0.2,prop.power.desc
`,be=`# Materials a weapon gives when dismantled at a port (FB7-REVEAL-01), one row per rarity and material.
# Uniques are never dismantled (they cannot be found again). Crystal is the weapon-upgrade material (see workshop.csv).
rarity,resource,amount
broken,scrap,3
broken,crystal,1
normal,crystal,2
normal,scrap,4
magic,crystal,4
magic,scrap,6
magic,iron,3
rare,crystal,12
rare,scrap,18
rare,iron,9
set,crystal,10
set,scrap,14
set,iron,8
`,xe=`# Gas a drone gives when dismantled at the Lab (DRN-3, drones-as-items §4): one volatile row per rarity, the material that feeds the drone workshop.
# Uniques are never dismantled (they cannot be found again). Favourites are protected like weapons.
rarity,resource,amount
broken,volatile,1
normal,volatile,3
magic,volatile,6
rare,volatile,12
set,volatile,10
`,Se=`# Weapon workshop (F4-WEAP-07, ECON-a, BAL-B1 §7.5): each rank raises the level of the weapon by one; rarity and affixes never change.
# How many ranks a weapon takes comes from its rarity (rarities.csv workshopRanks), never above pilot level + weaponLevel.equipGap.
# Every weapon upgrades with crystal (one material per system); credits are the fee, and the LAST rank also asks for \`core\`
# resonant cores. Cost of rank r (1, 2, 3...) of a weapon of level N:
# credits = credits × growth^(r-1) × credit index(N), material = materialAmount × growth^(r-1) × material index(N), rounded.
weapon,material,credits,materialAmount,growth,core
pulse,crystal,20,3,1.35,1
scatter,crystal,20,3,1.35,1
cannon,crystal,20,3,1.35,1
custodian,crystal,20,3,1.35,1
shardfan,crystal,20,3,1.35,1
pagerain,crystal,20,3,1.35,1
railgun,crystal,20,3,1.35,1
missile,crystal,20,3,1.35,1
beam,crystal,20,3,1.35,1
laser,crystal,20,3,1.35,1
burst,crystal,20,3,1.35,1
rotary,crystal,20,3,1.35,1
piercer,crystal,20,3,1.35,1
salvo,crystal,20,3,1.35,1
longbeam,crystal,20,3,1.35,1
flak,crystal,20,3,1.35,1
siege_rail,crystal,20,3,1.35,1
prism,crystal,20,3,1.35,1
arc_caster,crystal,20,3,1.35,1
mortar,crystal,20,3,1.35,1
flamer,crystal,20,3,1.35,1
cryolance,crystal,20,3,1.35,1
storm_coil,crystal,20,3,1.35,1
swarm_pod,crystal,20,3,1.35,1
scythe,crystal,20,3,1.35,1
abyss_ray,crystal,20,3,1.35,1
# Drone workshop (DRN-2, D1): drones upgrade like weapons, one row per model. The material is volatile gas (the old bay's); the
# fee, growth and the core on the last rank work as above. The ranks a unit takes come from its rarity (rarities.csv workshopRanks).
hornet,volatile,80,6,1.8,1
magpie,volatile,80,6,1.8,1
borer,volatile,60,4,1.8,1
mender,volatile,70,5,1.8,1
bulwark,volatile,80,5,1.8,1
mantis,volatile,110,8,1.8,1
termite,volatile,85,5,1.8,1
heron,volatile,100,7,1.8,1
pangolin,volatile,110,7,1.8,1
hummingbird,volatile,90,6,1.8,1
pelican,volatile,110,7,1.8,1
scorpion,volatile,140,10,1.8,1
ibis,volatile,125,9,1.8,1
tortoise,volatile,140,9,1.8,1
`,Ce=`# Weapon rarities (BAL-B1, rpg-balance-design §7.2 and §8.3; RAR-01 scale). One row per rarity, weakest first.
# Colours (render/palette.ts): damaged grey, normal white, magic blue, rare lilac, set green, unique yellow.
# weight: base weight of the rarity roll of a find. findPower: how much the magic find of the source helps it
#   (weight × magicFind^findPower; below 1 = diminishing returns). Uniques are not rolled here: progression.json \`uniqueDrop\`.
# minLevel: source level (enemy or zone) from which the rarity can drop at all; below it the roll ignores the row.
# propsMin..propsMax: affixes it rolls (set pieces carry fixed ones from set_items.csv). rangeLow: the roll uses the upper
#   part of the affix range from this fraction on (0 = whole range). qualityMul: scales the damage quality roll
#   (damaged pieces are worse than a normal one of the same level).
# workshopRanks: levels the workshop can add. sellMul: sale and dismantle credits over a normal weapon (0 = not for sale).
# droneCarry: pickups the Magpie carries per trip on top of progression.json drones.carryBase (2): a drone brings 2..5 (DRN-2).
id,weight,findPower,minLevel,propsMin,propsMax,rangeLow,qualityMul,workshopRanks,sellMul,droneCarry
broken,24,0,1,0,0,0,0.72,0,0.5,0
normal,46,0,1,0,0,0,1,2,1,0
magic,30,1,1,1,2,0,1,4,2,1
rare,3,0.6,7,3,4,0.5,1,6,6,2
set,2.5,0.6,4,0,0,0,1,6,5,2
unique,0,0,0,0,0,0,1,8,0,3
`,we=`# Weapons by source (BAL-B1, rpg-balance-design §8.2). The chance of a weapon is the \`unknown\` row of drops.csv times chanceMul (capped at 1).
# droneMagicFind: the same for sealed drones (DRN-SHOP-01): good drones are rare from common enemies and come above all from bosses.
# source: normal / magic / elite / semiboss / boss = enemy rank; chest = derelicts and machinery; giant = giant rock; mission = contract reward.
# levelMin..levelMax: level of the find against the level of the source (enemy level, or zone level for chests and rocks).
# magicFind: multiplies the weights of the better rarities (findPower in rarities.csv). minRarity: the least the find can be (empty = broken, the bottom of the scale; a rarity above the source level falls back to the best open one).
source,chanceMul,levelMin,levelMax,magicFind,minRarity,droneMagicFind
normal,1,-2,0,1,,0.4
magic,3,-1,1,2.5,,1.5
elite,7,0,1,4,,3
semiboss,20,0,2,8,magic,8
boss,20,1,2,15,rare,40
chest,1,-1,1,2,,1
giant,1,0,2,5,,3
mission,1,0,0,1,magic,1
`,Te=`# Hull dock (ECON-b): the cost and effect of reaching each level, for the Explorer. Every hull multiplies scrap, iron and
# credits by its own \`upgradeCostMul\` (hulls.csv); cores are never multiplied. Level 1 is the hull as sold.
# integrity / cargo / cooldown are CUMULATIVE bonuses at that level over the hull's base: integrity is a fraction of the
# hull's integrity, cargo adds hold slots, cooldown is a fraction of the hull ability's cooldown (negative = faster).
level,scrap,iron,credits,core,integrity,cargo,cooldown
2,15,10,60,0,0.1,0,0
3,30,18,110,0,0.2,1,0
4,50,30,180,0,0.3,1,-0.1
5,80,45,300,1,0.4,2,-0.2
`,Ee=`# Drone models (drones-as-items DRN-1). One row per model; every unit of the model shares it, and the unit (a DroneItem in the save)
# adds its own rarity, level, quality and affixes (drone_props.csv); its workshop cost is its row in workshop.csv.
# role: what it does in flight (offense = hunts what you lock, collector = fetches loose loot). hull: row of hulls.csv.
# energy: control energy it draws while flying (the ship supplies progression.json drones.energyBase plus the tree).
# repairTime: multiplies progression.json drones.respawnSeconds for a downed unit of this model.
# minLevel / findable: whether unknown_drone can reveal the model, from that pilot level (DRN-3). The rescue gives the first of each role; the rest drop.
# potency / interval / reach: the strength, the seconds between pulses and the range of the role action (drones-as-items §14).
#   miner: rock damage per pulse at power 1, seconds between drill pulses, drill reach from the rock's edge.
#   healer: share of the target's max hull mended per second at power 1 (0.012 = 1.2 %/s), seconds between mending pulses, beam reach.
#   defender: barrier capacity as a multiple of the drone's own max hull at power 1 (1.5 = 150 %), seconds the field stays off once broken, field radius.
#   support: share of the pilot stat \`boost\` it adds at power 1 (0.1 = +10 %), seconds between the beats of its link, and how far from the pilot it still helps (all support drones together stay under progression.json drones.roles.support.maxBonus).
#   offense / collector / transport: reach is the search radius of loose loot (collector, transport) or the fire range (offense), kept equal to progression.json for the first two by a test; \`carry\` is the pickups per trip before the unit's rarity, affixes and the tree add theirs (empty = progression.json drones.carryBase).
id,role,hull,energy,repairTime,minLevel,findable,nameKey,descKey,potency,interval,reach,carry,boost
hornet,offense,drone_gun,2,1,1,true,drone.offense,drone.offenseDesc,1,0,520,,
magpie,collector,drone_collector,1,1,1,true,drone.collector,drone.collectorDesc,1,0,700,,
borer,miner,drone_miner,1,1,2,true,drone.miner,drone.minerDesc,3.5,0.25,90,,
mender,healer,drone_mender,2,1,4,true,drone.mender,drone.menderDesc,0.012,0.5,260,,
bulwark,defender,drone_bulwark,2,1.2,5,true,drone.bulwark,drone.bulwarkDesc,1.5,5,34,,
# Late models (CAT-6): +1 energy, about +40 % potency over the early model of their role; same behaviour, no new rule.
mantis,offense,drone_mantis,3,1,30,true,drone.mantis,drone.mantisDesc,1,0,520,,
termite,miner,drone_termite,2,1,30,true,drone.termite,drone.termiteDesc,5,0.22,110,,
heron,healer,drone_heron,3,1,35,true,drone.heron,drone.heronDesc,0.017,0.4,320,,
pangolin,defender,drone_pangolin,3,1.4,40,true,drone.pangolin,drone.pangolinDesc,2.2,4,40,,
# Support and transport models (CAT-C7): the Hummingbird lends the pilot fire rate while it flies close; the Pelican is a slow hauler with a big load and a shorter reach than the Magpie.
hummingbird,support,drone_hummingbird,2,1,16,true,drone.hummingbird,drone.hummingbirdDesc,0.1,0.8,380,,weaponRate
pelican,transport,drone_pelican,3,1.2,24,true,drone.pelican,drone.pelicanDesc,0,0,520,5,
# Third-tier models (levels 55-80): +1 energy and about +40 % over the second tier of their role; same behaviour, no new rule.
scorpion,offense,drone_scorpion,4,1,55,true,drone.scorpion,drone.scorpionDesc,1,0,520,,
ibis,healer,drone_ibis,4,1,65,true,drone.ibis,drone.ibisDesc,0.022,0.36,380,,
tortoise,defender,drone_tortoise,4,1.6,80,true,drone.tortoise,drone.tortoiseDesc,3.1,3.6,46,,
`,De=`# Ship hulls. Speeds in units/s, rates in units/s² or rad/s, times in seconds.
# magnetRadius: pickup attraction radius (trimmed 25 % on 2026-12-08: it starts small and grows with the tree); cargoSlots: cargo grid size (player hulls).
# shield 0 = no shield (the player unlocks it later through the Ship tree).
# frontArmor: fraction of damage removed by hits inside the frontal arc (frontArc half-angle, rad).
# faceAim 1 = the hull turns to its aim instead of its velocity (armoured ships that must face you).
# boost*: dash/ram capability; boostSpeed 0 = not available. The Scout's (FUN-A2) is the first dash of GDD 10: 3x for 0.15 s, shorter
#   and slower than any Dart's.
# ability: row of hull_abilities.csv (empty = none). The dash ability reuses boostSpeed/boostTime; its cooldown lives in the ability row.
# upgradeCostMul: multiplies the credits, scrap and iron of this hull's dock upgrades (hull_upgrades.csv); empty = 1.
# style, tier (BAL-B5): pilot hulls only, the style line and its mark (1 = Mk I … 5 = Mk V); the tier's level and point budget are in
#   config/dev/power.json hullBudget, the sale level is progression.json hangar unlockLevel. Hostile rows leave them empty.
# baySlots, bayEnergy (CAT-C6b): drone sockets and control energy the hull adds to the pilot's (the carrier line). Empty = 0.
# primaries (F5-TWIN): primary weapons the hull fires at once (1 = one; empty = 1). Only the pilot hulls of tier 5 and 6 have 2: their weapon set gains a "second primary"
#   slot (WeaponSet.twin) that fires with the same trigger, with its own cadence and heat. Priced in power.json hullBudget.secondPrimary.
#   F5-TWIN (David, 2026-12-11): the second primary costs 25 points (secondPrimary), so the Mk V and VI rows were trimmed (7-17 points each) down to
#   hull, hold, magnet and shield recovery of their line's previous mark (pilot-hulls.test.ts: a line never shrinks there), acceleration and
#   turn rate; speed only off the slow lines (the dart keeps its speed, the miner its hold, the carrier its drone energy). They end 6-9 points
#   over their tier's budget, inside its tolerance.
id,maxSpeed,acceleration,brake,reverseBoost,hullTurnRate,turretTurnRate,turretReturnHalfLife,radius,hull,shield,shieldDelay,shieldRegen,frontArmor,frontArc,faceAim,boostSpeed,boostTime,boostCooldown,ramDamage,magnetRadius,cargoSlots,upgradeCostMul,weapon,altWeapon,ability,style,tier,baySlots,bayEnergy,primaries
scout,340,1150,1700,1.6,14,28,0.12,16,100,0,3.5,30,0,0,0,3,0.15,0,0,165,12,1,pulse,,dash,explorer,1,,
vanguard,300,950,1450,1.5,10,26,0.12,19,165,0,3.5,30,0.2,0.6,0,0,0,0,0,188,16,1.5,pulse,,nova_pulse,vanguard,1,,
dart,365,1300,1850,1.6,16,30,0.12,14,85,0,3.5,30,0,0,0,3.2,0.18,0,0,173,10,1.2,pulse,,dash,dart,1,,
badger,290,900,1300,1.5,9,22,0.12,21,150,0,3.5,30,0.1,0.6,0,0,0,0,0,230,20,1.4,pulse,,tractor_beam,miner,1,,
albatross,355,1250,1750,1.6,14,28,0.12,16,120,0,3.2,35,0,0,0,0,0,0,0,180,14,1.2,pulse,,recon_probe,explorer,2,,
breakwater,305,950,1450,1.5,10,26,0.12,19,195,0,3.2,35,0.25,0.6,0,0,0,0,0,200,18,1.8,pulse,,nova_pulse,vanguard,2,,
stiletto,380,1300,1850,1.6,16,30,0.12,14,100,0,3.2,35,0,0,0,3.4,0.18,0,0,185,11,1.45,pulse,,dash,dart,2,,
armadillo,300,900,1300,1.5,9,22,0.12,21,175,0,3.2,35,0.1,0.6,0,0,0,0,0,255,23,1.6,pulse,,tractor_beam,miner,2,,
# Pilot hulls of the CAT-8 batch (Mk III level 45, Mk IV level 70, Mk V level 90): the four existing styles continue the Mk II step.
# Budget 130/145/160 (tiers): hold, magnet and shield recovery grow with the tier. The heavy lines (vanguard, badger) keep growing hull up to Mk V so the pilot's hull grows to level 100 (CAMPAIGN-BAL-01: it stopped at 68); enemies grow by level tier in enemy_ranks.csv, and the hull waiver in power.json follows.
# The Mk IV passive ability and the Mk V elemental resistance of the design doc need new behaviour (CAT-C); the abilities here are the style's own.
peregrine,365,1350,1800,1.6,14,28,0.12,16,140,0,2.9,40,0,0,0,0,0,0,0,195,16,1.4,pulse,,recon_probe,explorer,3,,
condor,375,1450,1850,1.6,14,28,0.12,17,160,0,2.6,45,0,0,0,0,0,0,0,210,18,1.6,pulse,,target_mark,explorer,4,,
quetzal,385,1550,1900,1.6,14,28,0.12,18,180,0,2.3,50,0,0,0,0,0,0,0,225,20,1.8,pulse,,target_mark,explorer,5,,,2
citadel,310,1000,1500,1.5,10,26,0.12,20,215,0,3,38,0.2,0.65,0,0,0,0,0,212,20,2.1,pulse,,nova_pulse,vanguard,3,,
colossus,315,1050,1550,1.5,10,26,0.12,21,235,0,2.9,40,0.2,0.7,0,0,0,0,0,224,22,2.4,pulse,,overcharge,vanguard,4,,
leviathan,320,1100,1600,1.5,10,26,0.12,22,255,0,2.8,42,0.2,0.7,0,0,0,0,0,236,24,2.8,pulse,,overcharge,vanguard,5,,,2
rapier,395,1350,1900,1.6,17,30,0.12,14,115,0,2.9,40,0,0,0,3.6,0.18,0,0,197,12,1.7,pulse,,dash,dart,3,,
sabre,410,1400,1950,1.6,18,30,0.12,14,130,0,2.6,45,0,0,0,3.8,0.19,0,0,209,13,2,pulse,,dash,dart,4,,
moonblade,425,1450,2000,1.6,19,30,0.12,14,145,0,2.3,50,0,0,0,4,0.2,0,0,221,14,2.3,pulse,,dash,dart,5,,,2
scarab,305,950,1350,1.5,9,22,0.12,21,200,0,2.9,40,0.15,0.6,0,0,0,0,0,280,26,1.8,pulse,,tractor_beam,miner,3,,
golem,310,1000,1400,1.5,9,22,0.12,22,220,0,2.9,40,0.15,0.6,0,0,0,0,0,305,29,2,pulse,,tractor_beam,miner,4,,
behemoth,315,1050,1450,1.5,9,22,0.12,23,240,0,2.8,42,0.15,0.6,0,0,0,0,0,330,32,2.3,pulse,,tractor_beam,miner,5,,,2
# CAT-C6b: two new styles from Mk III. Carrier (matriarch, arcship, mothership): a slow hexagonal deck whose weapon is the escort
#   (+1 drone socket, +2/3/4 control energy) and whose surge relaunches and spurs it. Gunship (gunship, dreadnought, sunhammer):
#   a heavy wedge of guns, slow to turn, whose broadside fires the primary as a fan. Budgets as their tier (power.json hullBudget).
matriarch,330,1150,1600,1.5,11,26,0.12,20,150,0,2.9,40,0,0,0,0,0,0,0,215,16,1.9,pulse,,drone_surge,carrier,3,1,2
arcship,335,1200,1650,1.5,11,26,0.12,21,170,0,2.6,45,0,0,0,0,0,0,0,230,18,2.2,pulse,,drone_surge,carrier,4,1,3
mothership,340,1250,1700,1.5,11,26,0.12,22,190,0,2.3,50,0,0,0,0,0,0,0,245,20,2.6,pulse,,drone_surge,carrier,5,1,4,2
gunship,320,1050,1500,1.5,10,24,0.12,20,210,0,2.9,40,0.15,0.6,0,0,0,0,0,205,16,2,pulse,,broadside,gunship,3,,
dreadnought,325,1100,1550,1.5,10,24,0.12,21,230,0,2.6,45,0.15,0.6,0,0,0,0,0,215,18,2.4,pulse,,broadside,gunship,4,,
sunhammer,330,1150,1600,1.5,10,24,0.12,22,255,0,2.3,50,0.15,0.6,0,0,0,0,0,225,22,2.8,pulse,,broadside,gunship,5,,,2
# F5-05 top line (Mk VI, on sale together at level 96 like the CAT-8 tiers): one hull per style that stopped before the 95-100 band (the gunship already has the
#   Sunhammer at 95). Budget 175 (power.json hullBudget tier 6); each keeps its style's ability and continues its Mk IV-V step.
tern,395,1650,1950,1.6,14,28,0.12,18,200,0,2.0,55,0,0,0,0,0,0,0,240,22,2.1,pulse,,target_mark,explorer,6,,,2
aegis,330,1200,1650,1.5,10,26,0.12,23,260,0,2.8,43,0.2,0.7,0,0,0,0,0,252,28,3.2,pulse,,overcharge,vanguard,6,,,2
reaper,440,1500,2050,1.6,20,30,0.12,14,160,0,2.0,55,0,0,0,4.2,0.21,0,0,233,15,2.6,pulse,,dash,dart,6,,,2
mammoth,320,1100,1500,1.5,9,22,0.12,24,260,0,2.7,44,0.15,0.6,0,0,0,0,0,355,35,2.6,pulse,,tractor_beam,miner,6,,,2
empress,345,1300,1750,1.5,11,26,0.12,23,210,0,2.0,55,0,0,0,0,0,0,0,260,22,3.0,pulse,,drone_surge,carrier,6,1,5,2
patrol,200,600,800,1.3,5,6,0.2,18,40,20,4,10,0,0,0,0,0,0,0,0,0,,bolt,lance,
interceptor,250,1000,1000,1.4,7,8,0.2,15,30,0,4,10,0,0,0,2.6,0.45,0,26,0,0,,bolt,,
# guardian (BAL-B3 B3-B, flankable): hullTurnRate 0.8 rad/s. Circling it at full speed inside its preferred range (300) gets the pilot behind its front armour in a few seconds; farther out it keeps up and keeps facing you.
guardian,120,400,600,1.2,0.8,3,0.3,26,110,30,5,12,0.85,1.0,1,0,0,0,0,0,0,,heavy,,
swarmer,280,1000,1000,1.5,9,9,0.2,11,14,0,4,10,0,0,0,0,0,0,30,0,0,,bolt,,
warden,110,350,500,1.2,1.6,2.2,0.3,44,520,120,6,25,0.5,0.7,0,0,0,0,40,0,0,,warden_gun,warden_ring,
linker,180,600,750,1.3,4,4,0.2,16,60,40,4,15,0,0,0,0,0,0,0,0,0,,bolt,,
hauler,170,350,500,1.2,2.5,3,0.3,24,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
drone_gun,420,1700,1800,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_miner,400,1700,1800,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_mender,400,1700,1800,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_bulwark,380,1700,1800,1.6,14,20,0.12,8,40,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_collector,450,1800,1900,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
support_drone,380,1500,1700,1.6,12,16,0.15,8,26,0,4,10,0,0,0,0,0,0,0,0,0,,drone_bolt,,

# Hostile hulls of the CAT-1 batch (levels 4-16): marksman, rimecaster, rammer.
marksman,185,600,800,1.3,4,3.5,0.3,15,32,12,4,10,0,0,0,0,0,0,0,0,0,,needle,lance,
rimecaster,190,600,800,1.3,4.5,5,0.3,17,45,15,4,10,0,0,0,0,0,0,0,0,0,,rime_burst,,
rammer,230,1100,1000,1.4,6,6,0.2,21,75,0,4,10,0.5,0.7,0,3,0.55,0,38,0,0,,bolt,,

# Hostile hulls of the CAT-4 batch (levels 16-50): stoker, hunter, drover, sentry, ironclad. BAL-2026-12-17 (BAL-B7): sentry hull 250 -> 200 and ironclad 150 -> 110, so their elite groups fall near the guardian's with the pulse (25-28 s) and inside 30 s x 1.25 with the railgun, cannon and custodian (qa:campaign 40-80).
stoker,300,1100,1000,1.5,10,10,0.2,11,14,0,4,10,0,0,0,0,0,0,22,0,0,,bolt,,
hunter,270,1000,1000,1.4,7,8,0.2,17,45,15,4,10,0,0,0,3,0.5,0,20,0,0,,bolt,,
drover,190,600,800,1.3,4.5,5,0.3,20,70,20,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
sentry,60,200,400,1.2,2,4,0.3,24,200,50,5,12,0,0,1,0,0,0,0,0,0,,heavy,,
ironclad,110,380,600,1.2,2,2.8,0.3,28,110,30,5,12,0.9,1.1,1,0,0,0,0,0,0,,twin_heavy,,
# Late drone hulls (CAT-6): +1 energy and about +40 % potency over their early counterpart; the silhouettes are in render/views/ship-shapes-extra.ts.
drone_mantis,420,1700,1800,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_lance,,
drone_termite,400,1700,1800,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_heron,400,1700,1800,1.6,14,20,0.12,8,30,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_pangolin,380,1700,1800,1.6,14,20,0.12,8,55,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
# CAT-C7: the support drone is small and quick, the transport drone heavier and slower, so the two read apart from the escort.
drone_hummingbird,470,1900,2000,1.6,16,22,0.12,7,25,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_pelican,360,1500,1600,1.6,12,20,0.12,9,50,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
# CAT-C2: demolisher (slow bruiser whose shockwave pulse is its whole attack; ramDamage is the pulse damage) and frostlayer (light minelayer).
demolisher,175,700,900,1.3,3,3.5,0.3,24,100,20,4,10,0,0,0,0,0,0,40,0,0,,bolt,,
frostlayer,170,600,800,1.3,4,4.5,0.3,16,42,14,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
# BOSS-B1: Glacia (bell of crystal: no frontal armour, her shield comes from her crystals) and her crystals (small, still, they orbit her; a part is a ship, so it has a hull row).
glacia,110,350,500,1.2,1.6,2.2,0.3,60,520,100,6,25,0,0,0,0,0,0,40,0,0,,glacia_shard,,
glacia_crystal,100,300,400,1.2,3,3,0.3,24,110,0,6,25,0,0,0,0,0,0,0,0,0,,glacia_shard,,
# BOSS-B2: the Archivist (huge: radius 150, a ring library that barely moves) and his shelf (armour plate that circles him; a part is a ship, so it has a hull row).
archivist,60,200,300,1.2,1,2,0.3,150,2800,300,6,25,0,0,0,0,0,0,40,0,0,,archive_page,,
archive_shelf,100,300,400,1.2,3,3,0.3,42,400,0,6,25,0,0,0,0,0,0,0,0,0,,archive_page,,
# BOSS-B3: the Wandering Leviathan's hulls (the ark-serpent; \`ark\`, not \`leviathan\`, which is a pilot hull): colossal head of radius 420, ark_segment radius 190 (12 of them follow the head's trail, placed by its script) and ark_parasite, the small raider it sheds (an interceptor: a kamikaze would blow up its own body).
ark,150,90,140,1.2,0.9,1.2,0.3,420,5500,0,6,25,0,0,0,0,0,0,120,0,0,,leviathan_cannon,,
ark_segment,100,300,400,1.2,3,1.6,0.3,190,700,0,6,25,0,0,0,0,0,0,0,0,0,,leviathan_turret,,
ark_parasite,250,1000,1000,1.4,7,8,0.2,13,30,0,4,10,0,0,0,2.6,0.45,0,26,0,0,,bolt,,
# BOSS-B4: the Wandering Hive (large optional boss, radius 80: a hollow rock that rolls; boosts for its \`dash\` roll) and its four mouths (radius 30), and Corona (huge, radius 170: a ring of sun that circles its star; slow, it never boosts).
hive,160,350,500,1.2,1.2,2,0.3,80,4000,0,6,25,0,0,0,4.2,0.8,0,70,0,0,,hive_spore,,
hive_mouth,100,300,400,1.2,3,3,0.3,30,360,0,6,25,0,0,0,0,0,0,0,0,0,,hive_spore,,
corona,240,300,400,1.2,1,2,0.3,170,8500,400,6,25,0,0,0,0,0,0,40,0,0,,corona_ember,,
# BOSS-B5: Pira (huge boss, radius 150: a bird of embers that rolls in a fiery dash at 2.4x for a second) and her egg (radius 68, small beside her: when she falls the first time her body becomes this hull; it neither moves nor fires).
pira,240,320,400,1.2,1.4,2,0.3,150,8800,300,6,25,0,0,0,2.4,1,0,60,0,0,,pira_ember,,
pira_egg,100,300,400,1.2,3,3,0.3,68,420,0,6,25,0,0,0,0,0,0,0,0,0,,pira_ember,,
# BOSS-B6: Baron Kesh (large boss, radius 84: a gilded dreadnought that never boosts) and one of his coffers (radius 34: a paid chest that hangs off his hull; it buys him a shield and it neither moves nor fires).
kesh,200,320,420,1.2,1.4,2,0.3,84,3800,0,6,25,0,0,0,0,0,0,50,0,0,,kesh_doubloon,,
kesh_coffer,100,300,400,1.2,3,3,0.3,34,420,0,6,25,0,0,0,0,0,0,0,0,0,,kesh_doubloon,,
# BOSS-B7: Volta (huge boss, radius 140: the core of a swarm; it rolls at 2.4x for a second when the swarm is a spear) and one of her units (radius 22: a light spark of the swarm; the figure places it, it never steers or fires on its own).
volta,260,320,420,1.2,1.6,2,0.3,140,1600,300,6,25,0,0,0,2.4,1,0,70,0,0,,volta_bolt,,
volta_unit,100,300,400,1.2,3,3,0.3,22,380,0,6,25,0,0,0,0,0,0,0,0,0,,volta_bolt,,
# BOSS-B8: Admiral Ferro (huge boss, radius 170: a dreadnought that turns slowly to bring a broadside on you, hull turn 0.35 rad/s), one of his hull turrets (radius 38: it breaks one by one and fires its own slow shell) and one of his side belts (radius 70: armour plate on a flank, it does not fire).
ferro,140,260,420,1.2,0.35,1.2,0.3,170,7500,300,6,25,0,0,1,0,0,0,80,0,0,,ferro_gun,,
ferro_turret,100,300,400,1.2,3,1.6,0.3,38,520,0,6,25,0,0,0,0,0,0,0,0,0,,ferro_gun,,
ferro_belt,100,300,400,1.2,3,3,0.3,70,900,0,6,25,0,0,0,0,0,0,0,0,0,,ferro_gun,,
# BOSS-B9: the Collector (large boss, radius 86: a showcase ship), one of his display cases (radius 34: a soft part that orbits him), the Tessellate (huge boss, radius 150: a lattice of polygons) and one of its turrets (radius 40: it orbits the lattice).
collector,180,300,400,1.2,1.3,2,0.3,86,5000,0,6,25,0,0,0,0,0,0,60,0,0,,collector_pellet,,
collector_vitrine,100,300,400,1.2,3,3,0.3,34,420,0,6,25,0,0,0,0,0,0,0,0,0,,collector_pellet,,
tessellate,240,300,400,1.2,1,2,0.3,150,2900,0,6,25,0,0,0,0,0,0,60,0,0,,tess_shard,,
tess_turret,100,300,400,1.2,3,3,0.3,40,700,0,6,25,0,0,0,0,0,0,0,0,0,,tess_shard,,
# BOSS-B10: Talasa (huge boss, radius 160: the bell of an abyssal medusa, a slow drifter) and one of her tentacles (radius 34: a soft part that circles her and swings out to lash).
talasa,170,260,420,1.2,1.2,2,0.3,160,2500,0,6,25,0,0,0,0,0,0,80,0,0,,talasa_orb,,
talasa_tentacle,100,300,400,1.2,3,3,0.3,34,650,0,6,25,0,0,0,0,0,0,0,0,0,,talasa_barb,,
# BOSS-B11: the Prismatic Chimera (large boss, radius 82: the real one), her decoy copy (the same radius and look, no damage taken) and one of her mirrors (a plate of crystal that her beams bounce off).
chimera,200,300,400,1.2,3,3,0.3,82,3300,0,6,25,0,0,1,0,0,0,60,0,0,,chimera_shard,,
chimera_copy,100,300,400,1.2,3,3,0.3,82,900,0,6,25,0,0,1,0,0,0,0,0,0,,chimera_shard,,
chimera_prism,100,300,400,1.2,3,3,0.3,46,900,0,6,25,0,0,0,0,0,0,0,0,0,,chimera_shard,,
# BOSS-B12: Nemesia (huge boss, radius 200: a dark magnetic core that turns slowly), a plate of her armour (radius 70: a slab of real wreckage that orbits her and covers the core behind it) and one of her magnets (radius 40: a weak point that makes her field).
nemesia,150,260,420,1.2,0.8,2,0.3,200,2000,0,6,25,0,0,0,0,0,0,100,0,0,,nemesia_scrap,,
nemesia_plate,100,300,400,1.2,3,3,0.3,70,1100,0,6,25,0,0,0,0,0,0,0,0,0,,nemesia_scrap,,
nemesia_magnet,100,300,400,1.2,3,3,0.3,40,700,0,6,25,0,0,0,0,0,0,0,0,0,,nemesia_scrap,,
# BOSS-B13: Gravida (huge boss, radius 190: a black disc ringed by an accretion band) and one of her lenses (radius 44: a knot of bent light that orbits her; the weak points).
gravida,150,260,420,1.2,0.8,2,0.3,190,4000,0,6,25,0,0,0,0,0,0,100,0,0,,gravida_mote,,
gravida_lens,100,300,400,1.2,3,3,0.3,44,700,0,6,25,0,0,0,0,0,0,0,0,0,,gravida_mote,,
# BOSS-B14: the Architect's Moon (colossal boss, radius 420: the core of a moon-sized station; its shell is drawn bigger and its collision body is the hitCircles of its script), its shield generators (radius 64), weapon batteries (radius 70), hangar docking rings (radius 105) and a wingman of the fleet that fights beside the pilot (radius 14, never hurt: GDD 15 5.6).
moon,60,40,60,1.2,0.3,1.2,0.3,420,30000,0,6,25,0,0,0,0,0,0,150,0,0,,moon_shell,,
moon_generator,100,300,400,1.2,3,3,0.3,64,1300,0,6,25,0,0,0,0,0,0,0,0,0,,moon_flak,,
moon_battery,100,300,400,1.2,3,1.6,0.3,70,1000,0,6,25,0,0,0,0,0,0,0,0,0,,moon_shell,,
moon_hangar,100,300,400,1.2,3,1.6,0.3,105,1800,0,6,25,0,0,0,0,0,0,0,0,0,,moon_flak,,
moon_ally,420,900,900,1.2,7,8,0.2,14,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
# BOSS-B15: the Architect (large boss, radius 72: a white and gold hull in the pilot's own silhouette, with the boost to roll along a warned line when he answers a dash).
architect,260,520,700,1.2,3,4,0.3,72,4800,0,6,25,0,0,0,3.2,0.7,0,110,0,0,,architect_bolt,,
# BOSS-B16: an Echo of the Three Echoes (large boss, radius 64): the one stat row of the three; what changes from one to the next is the silhouette they wear (the pilot's three most flown hulls), the weapon and the ability they throw (script \`echoes\`). It has the boost to roll along a warned line when it answers a dash.
echo,270,520,700,1.2,3,4,0.3,64,1500,0,6,25,0,0,0,3.2,0.7,0,90,0,0,,echo_bolt,,
# BOSS-B16b: the Echo of Galaiko (colossal boss, radius 640: a vast spiral of light; its collision body is the hitCircles of its script). Anchored: it does not move, the galaxy does not chase anyone.
galaiko,60,40,60,1.2,0.3,1.2,0.3,640,18000,0,6,25,0,0,0,0,0,0,160,0,0,,galaiko_mote,,

# C3-1: Foreman Mott (semiboss of the Vesper Seams, level 3 by D-R5): a stocky drill tug. hull 200 x6 of the rank row = the 20-40 s band of ranks-and-semibosses.md section 4; the drill ram is his boost.
mott,120,380,520,1.2,1.8,2.6,0.3,48,200,0,6,25,0.3,0.7,0,4,0.7,0,26,0,0,,mott_rivet,,
# FUN-OPEN-01: the Gatecrasher, the first boss a pilot ever meets: big, slow and loud, and his ram is long but well warned.
gatecrasher,150,460,600,1.2,1.9,2.6,0.3,58,200,0,6,25,0,0,0,4.6,0.75,0,16,0,0,,mott_rivet,,

# C3-2: the Crystal Harrier (relay semiboss of the Crystal Rim, level 8 by D-R5): a quick raptor, no armour and a little shield; x6 of the rank row puts the fight in the 20-40 s band of ranks-and-semibosses.md section 4. His speed is the repositioning (orbit with a high strafe).
harrier,300,800,900,1.2,3.4,4.6,0.3,40,230,90,6,25,0,0,0,0,0,0,0,0,0,,harrier_shard,,

# C3-3: the Sleepless Eye (semiboss of the Ebon Trench, level 15 by D-R5): a slow watcher, no armour and no shield. hull x6 of the rank row puts the fight in the 20-40 s band; his speed (170) is what the sleeping phase cuts with a throttle of the stick.
sleepless_eye,170,420,560,1.2,2.2,3,0.3,46,260,0,6,25,0,0,0,0,0,0,0,0,0,,eye_tear,,

# Mission semibosses of the side stories (hull x6 of the rank row = the 20-40 s band): talon_sisters a fast pair that scissors in; widowed_hammer a heavy ram; glass_shark a quick biter; iris_twins slow lobes with a shield; raider_ripper a raider with a bite; herald a slow caller; faceless_warden a plated number; the_toll a coffer of a gate.
talon_sisters,290,780,880,1.2,3.2,4.2,0.3,44,270,70,6,25,0,0,0,4,0.7,0,30,0,0,,harrier_shard,,
widowed_hammer,150,420,560,1.2,1.6,2.4,0.3,58,330,0,6,25,0.4,0.7,0,5,0.9,0,45,0,0,,mott_rivet,,
glass_shark,330,850,950,1.2,3.6,4.6,0.3,40,260,120,6,25,0,0,0,3,0.4,0,34,0,0,,harrier_shard,,
iris_twins,200,520,640,1.2,2.6,3.4,0.3,50,420,100,6,25,0,0,0,0,0,0,0,0,0,,harrier_shard,,
raider_ripper,260,700,800,1.2,3,4,0.3,42,300,40,6,25,0.2,0.6,0,4,0.7,0,36,0,0,,mott_rivet,,
herald,160,400,520,1.2,2,3,0.3,52,480,0,6,25,0,0,0,0,0,0,0,0,0,,eye_tear,,
faceless_warden,200,520,640,1.2,2.4,3.2,0.3,48,340,80,6,25,0.3,0.8,0,0,0,0,0,0,0,,eye_tear,,
the_toll,170,430,560,1.2,2,2.8,0.3,56,360,0,6,25,0.3,0.7,0,0,0,0,0,0,0,,kesh_doubloon,,
# Nox Halfmoon, the rival pilot (arc Medialuna, GDD 16 §1.3): nox a quick crescent fighter that dodges and shows off (one row for his three duels:
#   his level is the encounter's); nox_titan the half-awake titan he rides in the Graveyard (encounter 4): slow, armoured at the front, rams.
nox,320,820,900,1.2,3.6,4.8,0.3,42,250,80,6,25,0,0,0,2.5,0.4,0,28,0,0,,harrier_shard,,
nox_titan,110,260,420,1.2,0.9,1.6,0.3,58,520,120,6,25,0.35,0.8,1,3,0.9,0,60,0,0,,mott_rivet,,
# The Dawn fleet: one hull per story ally (alba.json), the moon_ally numbers with its own silhouette and size (ship-shapes-allies.ts).
ally_miners,420,900,900,1.2,7,8,0.2,15,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_ondra,420,900,900,1.2,7,8,0.2,17,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_choir,420,900,900,1.2,7,8,0.2,15,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_forgers,420,900,900,1.2,7,8,0.2,16,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_remendada,420,900,900,1.2,7,8,0.2,19,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_chispazo,420,900,900,1.2,7,8,0.2,15,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_battleship,420,900,900,1.2,7,8,0.2,22,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_fishers,420,900,900,1.2,7,8,0.2,15,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_toaster,420,900,900,1.2,7,8,0.2,14,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_korva,420,900,900,1.2,7,8,0.2,15,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_nox,420,900,900,1.2,7,8,0.2,15,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,
ally_ledo,420,900,900,1.2,7,8,0.2,14,160,0,6,10,0,0,0,0,0,0,0,0,0,,moon_ally_bolt,,

# MISSION-RUNS-02: what escort, defend and race missions protect or chase (neutral, never fight; their toughness is \`hullSeconds\` of the run, not these numbers). Speed is what an escort or a runner flies at (the route throttle is 0.7).
msn_toaster,150,350,500,1.2,2.5,3,0.3,22,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_freighter,140,350,500,1.2,2.5,3,0.3,30,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_choir,130,350,500,1.2,2.5,3,0.3,28,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_foundry,120,350,500,1.2,2.5,3,0.3,34,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_tower,120,350,500,1.2,2.5,3,0.3,30,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_dreadnought,90,350,500,1.2,2.5,3,0.3,62,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_nets,110,350,500,1.2,2.5,3,0.3,36,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_clutch,110,350,500,1.2,2.5,3,0.3,28,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_skiff,210,350,500,1.2,2.5,3,0.3,18,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
msn_bier,100,350,500,1.2,2.5,3,0.3,40,80,30,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
# Hostile hulls of CAT-C8 (regions 6-13): squall, boarder, polyp, parhelion, reassembler, graviton (ramDamage = pulse damage), sexton, wraith.
squall,300,1150,1100,1.4,8,9,0.2,15,34,14,4,10,0,0,0,2.8,0.45,0,24,0,0,,bolt,,
boarder,240,1150,1000,1.4,6,6,0.2,22,80,0,4,10,0.6,0.8,0,3.1,0.6,0,44,0,0,,bolt,,
polyp,165,550,800,1.3,4,4.5,0.3,18,48,10,4,10,0,0,0,0,0,0,0,0,0,,bolt,,
parhelion,180,600,800,1.3,4,3.5,0.3,16,30,14,4,10,0,0,0,0,0,0,0,0,0,,needle,lance,
reassembler,105,380,600,1.2,2,2.8,0.3,27,130,20,5,12,0.6,1.0,1,0,0,0,0,0,0,,twin_heavy,,
graviton,170,650,900,1.3,3,3.5,0.3,25,95,20,4,10,0,0,0,0,0,0,46,0,0,,bolt,,
sexton,185,600,800,1.3,4.5,5,0.3,20,64,24,4,10,0,0,0,0,0,0,0,0,0,,heavy,,
wraith,290,1100,1000,1.4,7,8,0.2,16,38,12,4,10,0,0,0,3.1,0.5,0,20,0,0,,bolt,,
# Third-tier drone hulls (late CAT-C8 loot): about +40 % over the second tier.
drone_scorpion,440,1750,1850,1.6,14,20,0.12,8,42,0,4,10,0,0,0,0,0,0,0,0,0,,drone_sting,,
drone_ibis,420,1750,1850,1.6,14,20,0.12,8,42,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,
drone_tortoise,360,1650,1750,1.6,14,20,0.12,9,77,0,4,10,0,0,0,0,0,0,0,0,0,,drone_pulse,,

# C3-4 / C3-6: the lurker semibosses' own rows (they flew borrowed talon_sisters / harrier rows): same numbers, their own gun.
#   will_o_wisp a flame that blinks (dash boost) and spits embers; ball_lightning a quick sphere with no dash that spits bolts.
will_o_wisp,290,780,880,1.2,3.2,4.2,0.3,44,270,70,6,25,0,0,0,4,0.7,0,30,0,0,,pira_ember,,
ball_lightning,300,800,900,1.2,3.4,4.6,0.3,40,230,90,6,25,0,0,0,0,0,0,0,0,0,,volta_bolt,,
`,Oe="# Hull abilities (ADR-006): a property of the hull model, fired by ShipCommand.ability. Empty cell = 0.\n# kind wave = instant shockwave at the ship: `damage` at the centre falling to `damage*edgeDamage` at `radius`,\n#   `push` units/s outward, hostiles only; clearProjectiles = also deletes hostile projectiles inside the radius.\n# kind dash = a short burst reusing the hull's boostSpeed/boostTime (no invulnerability, GDD 03); needs boostSpeed > 0.\n# kick (dash) = fraction of the dash speed applied instantly at the start of the burst.\n# kind tractor (CAT-C6) = for `duration` s drags loot (`lootSpeed`), rocks and ships (`strength` u/s) inside `radius` toward the\n#   ship; ships only up to hull radius `maxRadius`, never bosses or giant rocks; things halt at `holdRadius`.\n# kind overcharge = for `duration` s: fire rate +`strength`, damage +`damageBonus`; when it ends it costs `cost` of the maximum\n#   hull (never lethal) and the cooldown is long, so it is a burst you choose.\n# kind mark = tags the locked, pointed or aimed hostile within `range` for `duration` s: it takes +`strength` damage from every\n#   source (+`bossCap` at most when it is a boss or a part of one). One mark at a time per ship.\n# kind probe = throws a probe up to `range` along the aim; for `duration` s it reveals loot, hidden ships, weak points and\n#   points of interest inside `radius` (the sectors of the points of interest it finds are charted on the star map).\n# cooldown in seconds, reduced by the pilot's abilityCooldown bonus (hull upgrades, later the tree).\n# kind surge (CAT-C6b, carrier) = drones of the formation that are down come back at once and the flying ones are mended to full;\n#   for `duration` s every drone fires +`strength` faster and hits +`damageBonus` harder. Without drones it is not used.\n# kind broadside (CAT-C6b, gunship) = the primary fires `count` shots at once across ±`arc` rad around the aim, carrying together\n#   `strength` seconds of its sustained damage (the weapon's own element and affixes). Sustained gain = strength / cooldown.\nid,kind,cooldown,damage,radius,push,edgeDamage,clearProjectiles,kick,duration,range,strength,damageBonus,lootSpeed,bossCap,maxRadius,holdRadius,cost,nameKey,descKey,count,arc\nnova_pulse,wave,6,28,260,420,0.5,true,0,,,,,,,,,,ability.nova_pulse,ability.nova_pulse.desc\ndash,dash,2.2,0,0,0,0,false,0.7,,,,,,,,,,ability.dash,ability.dash.desc\ntractor_beam,tractor,9,,480,,,,,3,,230,,700,,20,120,,ability.tractor_beam,ability.tractor_beam.desc\novercharge,overcharge,16,,,,,,,4,,0.45,0.25,,,,,0.12,ability.overcharge,ability.overcharge.desc\ntarget_mark,mark,10,,,,,,,6,900,0.35,,,0.15,,,,ability.target_mark,ability.target_mark.desc\nrecon_probe,probe,14,,600,,,,,8,700,,,,,,,,ability.recon_probe,ability.recon_probe.desc\ndrone_surge,surge,20,,,,,,,6,,0.4,0.3,,,,,,ability.drone_surge,ability.drone_surge.desc,,\nbroadside,broadside,12,,,,,,,,,3,,,,,,,ability.broadside,ability.broadside.desc,7,0.45\n",ke=`# Weapons. interval = seconds between shots; spread = random half-angle (rad); recoil = units/s per shot.
# style tells the presentation how a projectile reads (player shots and hostile shots must never look alike).
# critChance/critMul: chance of a critical hit and its damage multiplier.
# pellets = projectiles per shot (spread across \`spread\`). slot = primary|alt. player = can be found by the pilot.
# heat = heat added per trigger pull (1 = overheated, locks until fully cooled); cooling = heat shed per second.
# chargeMin/chargeMax = seconds of trigger hold to fire / to reach the cap; chargeDamageMul = damage at full charge (railgun).
# mode = projectile|beam|laser (rays: range = reach, hit width = projectileRadius; projectileSpeed/Life are unused, keep 1). minLevel = pilot level from which unknown tech can reveal it.
# CAT-C5: arc = instant short ray whose hit jumps \`jumps\` times to hostiles within \`jumpRange\`, each jump keeping \`jumpShare\` of the damage before it. mortar = a lobbed shell sent to a ground point between \`minRange\` and \`range\` at \`projectileSpeed\` (ground speed), blast of \`blastRadius\` that falls linearly to \`blastEdge\` of the damage at its rim.
# pierce = extra targets a slug passes through; turnRate (rad/s) and armTime (s) make a projectile home on the pilot's lock (missile).
# CAMPAIGN-BAL-02 (2026-12-11): railgun 22->46, cannon 17->41, custodian 9->16 of damage. Their sustained DPS (charge and overheat folded in, sim/combat/weapon-dps.ts) was 0.38, 0.35 and 0.47 of the pulse and heavies took 2-3x their band; now 0.78 (pierce and reach pay the rest), 0.85 and 0.85. The shard fan (4.5->8) and the page rain (3.2->5.7) follow the Orbcaster, keeping their share of its DPS.
# DPS-FAMILIES (2026-12-11, David): every player primary sits at 0.75-1.0 of the pulse in sustained DPS (sim/combat/weapon-dps.ts, test/weapon-dps-families.test.ts), lower the more utility it has (reach, pierce, chains, blast, element). Damage: beam 5.5->12, longbeam 4.5->10, abyss_ray 5.6->10.3, laser 30->43.5, prism 17->23.3, rotary 3.6->5.9, piercer 26->66, siege_rail 30->57, flak 4->4.4, arc_caster 13->18, storm_coil 9->18.2, mortar 62->79; shardfan 8->8.1 (it sat at 0.749); scythe 7->6 and pagerain 5.7->5.3 come down (pierce and fan were at the pulse). Heat per pull is now divided by the fire rate (David): railgun 46->47 and siege_rail ->57 keep 0.75 with the gear of every level (an overheat counts whole pulls).
id,interval,projectileSpeed,projectileLife,projectileRadius,damage,spread,muzzleOffset,inheritVelocity,recoil,style,critChance,critMul,pellets,slot,player,nameKey,heat,cooling,chargeMin,chargeMax,chargeDamageMul,pierce,turnRate,armTime,mode,range,minLevel,jumps,jumpRange,jumpShare,blastRadius,blastEdge,minRange
pulse,0.085,1500,0.9,5,6,0.035,22,0.4,6,pulse,0.08,2,1,primary,true,weapon.pulse,0,0.5,,,,,,,,,
bolt,1.15,450,2.2,7,3.7,0.05,22,0,0,bolt,0,1,1,primary,false,weapon.bolt,0,0.5,,,,,,,,,
lance,3.5,750,2.0,11,11,0,24,0,0,lance,0,1,1,alt,false,weapon.lance,0,0.5,,,,,,,,,
heavy,1.1,400,2.6,10,7.3,0.08,30,0,0,heavy,0,1,1,primary,false,weapon.heavy,0,0.5,,,,,,,,,
scatter,0.42,1300,0.45,5,4,0.2,22,0.4,14,pulse,0.05,2,6,primary,true,weapon.scatter,0,0.5,,,,,,,,,
cannon,0.48,2100,0.8,6,41,0,24,0.3,22,cannon,0.15,2.5,1,primary,true,weapon.cannon,0.11,0.45,,,,,,,,,
warden_gun,0.9,420,2.6,10,9,0.12,46,0,0,heavy,0,1,3,primary,false,weapon.wardenGun,0,0.5,,,,,,,,,
warden_ring,4,320,3.2,11,11,3.14159,30,0,0,heavy,0,1,22,alt,false,weapon.wardenRing,0,0.5,,,,,,,,,
drone_pulse,0.32,1300,0.7,4,3,0.04,10,0.3,0,pulse,0.05,2,1,primary,false,weapon.dronePulse,0,0.5,,,,,,,,,
custodian,0.62,980,1.4,8,16,0.1,26,0.3,18,orb,0.06,2,3,primary,true,weapon.custodian,0.07,0.5,,,,,,,,,
# POLISH-BOSS-01: the story bosses' own weapons, granted with the port like the Orbcaster (and kept out of loot until then). shardfan = Glacia's: a fan of five shards, wide and short-ranged. pagerain = the Archivist's: six light pages that each pass through one target.
shardfan,0.6,1150,0.75,4,8.1,0.26,24,0.3,16,shardfan,0.08,2,5,primary,true,weapon.shardfan,0.06,0.5,,,,,,,,,
pagerain,0.5,1250,0.8,4,5.3,0.2,22,0.3,10,pagerain,0.06,2,6,primary,true,weapon.pagerain,0,0.5,,,,1,,,,,
railgun,0.7,3800,0.55,5,47,0,26,0.1,70,railgun,0.1,2,1,primary,true,weapon.railgun,0.3,0.35,0.35,1.3,3.5,4,,,,,
missile,3.5,620,3.2,8,28,0,24,0.5,10,missile,0,1,1,alt,true,weapon.missile,0,0.5,,,,,4.2,0.2,,,
beam,0.1,1,1,9,12,0,26,0,0,beam,0.05,2,1,primary,true,weapon.beam,0.028,0.4,,,,0,,,beam,380,5
laser,0.8,1,1,5,43.5,0,26,0,10,laser,0.12,2,1,primary,true,weapon.laser,0,0.5,,,,0,,,laser,1100,3
burst,0.32,1600,0.85,5,7,0.05,22,0.4,10,pulse,0.1,2,3,primary,true,weapon.burst,0,0.5,,,,,,,,,8
rotary,0.05,1400,0.8,4,5.9,0.08,22,0.4,2,pulse,0.05,2,1,primary,true,weapon.rotary,0.018,0.6,,,,,,,,,12
piercer,0.75,2400,0.9,6,66,0,24,0.3,30,cannon,0.12,2.5,1,primary,true,weapon.piercer,0.14,0.4,,,,1,,,,,16
salvo,5,560,3,6,10,0.5,24,0.5,10,missile,0,1,4,alt,true,weapon.salvo,0,0.5,,,,,3.6,0.25,,,20
longbeam,0.1,1,1,7,10,0,26,0,0,beam,0.05,2,1,primary,true,weapon.longbeam,0.022,0.4,,,,0,,,beam,560,24
flak,0.6,1500,0.7,5,4.4,0.12,22,0.4,12,pulse,0.05,2,8,primary,true,weapon.flak,0,0.5,,,,,,,,,28
siege_rail,1.1,4200,0.6,5,57,0,26,0.1,110,railgun,0.1,2,1,primary,true,weapon.siegeRail,0.4,0.3,0.5,2,4.5,6,,,,,40
prism,0.45,1,1,5,23.3,0,26,0,8,laser,0.15,2,1,primary,true,weapon.prism,0,0.5,,,,0,,,laser,900,60
# CAT-C5: the first two new families. arc_caster = a short instant arc (width = projectileRadius) whose hit jumps to up to 3 hostiles, each keeping 70 % of the damage before it (lvl 32). mortar = a lobbed shell: ground speed 480, lands 170..780 away, blast 130 that falls to 35 % at its rim (lvl 40).
arc_caster,0.22,1,1,16,18,0.03,26,0,3,arccaster,0.08,2,1,primary,true,weapon.arcCaster,0.035,0.4,,,,,,,arc,420,32,3,260,0.7,,,
mortar,1.5,480,1,12,79,0,28,0,40,mortar,0.1,2,1,primary,true,weapon.mortar,0,0.5,,,,,,,mortar,780,40,,,,130,0.35,170
# CAT-C5b: the elemental families. flamer = a cone of fire (mode cone: spread is the cone's half-angle, 0.32 rad), 250 long, every pulse burns everything inside it (lvl 16, Ember Sea). cryolance = a ray of pure cold (mode beam, all ice, can freeze) that pierces two hostiles, 520 long (lvl 50, Celestial Reef).
flamer,0.1,1,1,10,10.6,0.32,26,0,0,flamer,0.05,2,1,primary,true,weapon.flamer,0.03,0.45,,,,0,,,cone,250,16,,,,,,
cryolance,0.1,1,1,8,10.6,0,26,0,0,cryolance,0.05,2,1,primary,true,weapon.cryolance,0.025,0.4,,,,2,,,beam,520,50,,,,,,
drone_bolt,1.7,430,2.2,5,3,0.06,10,0,0,bolt,0,1,1,primary,false,weapon.droneBolt,0,0.5,,,,,,,,,
# Hostile weapons of CAT-1 (never found by the pilot): the marksman's needle and the rimecaster's slow burst.
needle,2.4,1000,1.3,5,8,0.01,22,0,0,bolt,0,1,1,primary,false,weapon.needle,0,0.5,,,,,,,,,
rime_burst,1.8,360,2.4,8,2.95,0.22,24,0,0,heavy,0,1,3,primary,false,weapon.rimeBurst,0,0.5,,,,,,,,,
# Hostile weapon of CAT-4: the ironclad's twin heavy (two shells per shot, a little more DPS than the Guardian's heavy).
twin_heavy,1.4,420,2.6,10,4.6,0.06,32,0,0,heavy,0,1,2,primary,false,weapon.twinHeavy,0,0.5,,,,,,,,,
# CAT-6: the Mantis drone's lance, 10 DPS like the Hornet's pulse but with a pierce and a crit chance.
drone_lance,0.8,2200,0.5,4,8,0.03,10,0.3,0,pulse,0.1,2,1,primary,false,weapon.droneLance,0,0.5,,,,1,,,,,
# CAT-C2: the frostlayer's mine (never fired as a shot: sim/ai/area-attacks.ts drops it). projectileSpeed = drift speed, life = seconds before it fizzles, radius = trigger radius, armTime = harmless seconds after it is laid.
frost_mine,4,70,12,26,16,0,0,0,0,mine,0,1,1,primary,false,weapon.frostMine,0,0.5,,,,,,1.2,,,
# BOSS-B1: Glacia's hostile weapons. glacia_shard = her faceted shard (slow, round-edged diamond, never like the pilot's streaks). glacia_chill = the ray of her sweep (mode beam, never fired from a slot: the sweep pattern pulses it; damage per pulse, ~16 pulses a second).
glacia_shard,1.1,430,2.3,8,8,0.03,60,0,0,shard,0,1,1,primary,false,weapon.glaciaShard,0,0.5,,,,,,,,,
glacia_chill,0.06,1,1,9,5,0,50,0,0,chill,0,1,1,primary,false,weapon.glaciaChill,0,0.5,,,,0,,,beam,640,
# BOSS-B2: the Archivist's hostile weapons. archive_page = a page of the archive in a ring (slow amber card). archive_echo = a returned shot (faster, pale ghost; fired by the mirror pattern, never from a slot). archive_mine = a mine like the frost mine (harmless for armTime seconds, then it drifts at you).
archive_page,1.2,300,3.6,9,9,0.03,100,0,0,page,0,1,1,primary,false,weapon.archivePage,0,0.5,,,,,,,,,
archive_echo,1.2,380,3,9,10,0,100,0,0,echo,0,1,1,primary,false,weapon.archiveEcho,0,0.5,,,,,,,,,
archive_mine,4,70,12,26,18,0,0,0,0,mine,0,1,1,primary,false,weapon.archiveMine,0,0.5,,,,,,1.5,,,
# BOSS-B3: the Leviathan's hostile weapons, scaled up (radius >= 1.3x the usual) so they read at the colossal camera zoom. leviathan_cannon = the head's slow ark orb (fan volleys); leviathan_turret = a segment's aimed bolt; leviathan_ray = the head's sweeping beam (never fired from a slot: the sweep pattern pulses it, damage per pulse); leviathan_rock = a rock shed by its coil (slow, huge, long-lived: the rocks pattern).
leviathan_cannon,1.4,360,4.2,18,13,0,320,0,0,ark,0,1,1,primary,false,weapon.leviathanCannon,0,0.5,,,,,,,,,
leviathan_turret,2.6,330,3.4,14,9,0.03,190,0,0,ark,0,1,1,primary,false,weapon.leviathanTurret,0,0.5,,,,,,,,,
leviathan_ray,0.06,1,1,18,4,0,200,0,0,arkbeam,0,1,1,primary,false,weapon.leviathanRay,0,0.5,,,,0,,,beam,1700,
leviathan_rock,1,200,9,28,15,0,0,0,0,rock,0,1,1,primary,false,weapon.leviathanRock,0,0.5,,,,,,,,,
# BOSS-B4: hive_spore = the Hive's guided spore (a slow lime pod that homes in on the pilot after it arms; the swarm pattern fires it). corona_ember = Corona's slow fireball (rings). corona_flare = Corona's sweeping flare (a wide amber beam).
hive_spore,1,250,5,11,9,0,40,0,0,spore,0,1,1,primary,false,weapon.hiveSpore,0,0.5,,,,,1.5,0.4,,,
corona_ember,1.2,300,4,13,14,0,60,0,0,ember,0,1,1,primary,false,weapon.coronaEmber,0,0.5,,,,,,,,,
corona_flare,0.06,1,1,24,5,0,60,0,0,flare,0,1,1,primary,false,weapon.coronaFlare,0,0.5,,,,0,,,beam,1500,
# BOSS-B5: Pira, Mother of Ashes. pira_ember = a slow bolt of ash (her rings). pira_flame = her sweeping flame (a wide beam). pira_cinder = the ember her dash leaves behind: it never moves, blinks while it arms (armTime), burns for projectileLife seconds and is spent on the first hit.
pira_ember,1.2,290,4.2,16,14,0,90,0,0,ash,0,1,1,primary,false,weapon.piraEmber,0,0.5,,,,,,,,,
pira_flame,0.06,1,1,26,5,0,90,0,0,flame,0,1,1,primary,false,weapon.piraFlame,0,0.5,,,,0,,,beam,1300,
pira_cinder,1,1,7,34,11,0,0,0,0,cinder,0,1,1,primary,false,weapon.piraCinder,0,0.5,,,,,,0.9,,,
# BOSS-B6: Baron Kesh's hostile weapons. kesh_doubloon = a gold coin in his guard's fan (round, slow, tumbling). kesh_coin = his coin mine (a mine like the archive mine: harmless for armTime seconds, then drifts at the pilot; gold, never the blue mine of the frostlayer). kesh_writ = a sealed writ that homes in on the pilot after it arms (the swarm pattern fires it).
kesh_doubloon,1.1,400,2.6,9,10,0.04,60,0,0,doubloon,0,1,1,primary,false,weapon.keshDoubloon,0,0.5,,,,,,,,,
kesh_coin,4,70,12,26,18,0,0,0,0,coinmine,0,1,1,primary,false,weapon.keshCoin,0,0.5,,,,,,1.5,,,
kesh_writ,1,260,5,11,10,0,40,0,0,writ,0,1,1,primary,false,weapon.keshWrit,0,0.5,,,,,1.6,0.5,,,
# BOSS-B7: Volta's bolt, fired by every unit of her swarm in a volley (slow and violet, a bit of lightning that never looks like the pilot's yellow). The pattern fixes the direction; damage is the weapon's.
volta_bolt,1,330,3.2,10,10,0,30,0,0,arc,0,1,1,primary,false,weapon.voltaBolt,0,0.5,,,,,,,,,
# BOSS-B8: Admiral Ferro's guns. The turret shell is slow and aimed (pressure); the broadside shell leaves a flank in a lane (the pattern fixes the direction); the torpedo is a slow homing one. None looks like the pilot's yellow streak (steel and red).
ferro_gun,2.8,340,3.4,13,11,0.02,50,0,0,shell,0,1,1,primary,false,weapon.ferroGun,0,0.5,,,,,,,,,
ferro_shell,1,420,2.8,15,16,0,40,0,0,shell,0,1,1,primary,false,weapon.ferroShell,0,0.5,,,,,,,,,
ferro_torpedo,1,230,5.5,16,16,0,60,0,0,torpedo,0,1,1,primary,false,weapon.ferroTorpedo,0,0.5,,,,,1.1,0.6,,,
# BOSS-B9: the Collector's three arsenals, one per phase (gold pellets, magenta rail slugs, violet rockets; none looks like the pilot's yellow streak). The pattern fixes the direction; damage is the weapon's.
collector_pellet,1,420,2.4,8,10,0,50,0,0,pellet,0,1,1,primary,false,weapon.collectorPellet,0,0.5,,,,,,,,,
collector_slug,1,900,1.7,7,16,0,50,0,0,slug,0,1,1,primary,false,weapon.collectorSlug,0,0.5,,,,,,,,,
collector_rocket,1,260,5,11,14,0,50,0,0,rocket,0,1,1,primary,false,weapon.collectorRocket,0,0.5,,,,,1.3,0.4,,,
# BOSS-B9: the Tessellate's polygons. tess_shard is the turrets' slow aimed shot, tess_facet the spirals' and rings' (a small neon diamond), tess_tile one tile of a wall (big and slow; its life is set by the wall so a row crosses the whole arena).
tess_shard,2.4,330,3,9,12,0.02,50,0,0,facet,0,1,1,primary,false,weapon.tessShard,0,0.5,,,,,,,,,
tess_facet,1,340,2.6,8,11,0,40,0,0,facet,0,1,1,primary,false,weapon.tessFacet,0,0.5,,,,,,,,,
tess_tile,1,330,4.7,26,16,0,40,0,0,tile,0,1,1,primary,false,weapon.tessTile,0,0.5,,,,,,,,,
# BOSS-B10: Talasa's lights. The pulse orb is big, slow and glows teal (it is also the light of her pulse in the dark); the barb is a thin hooked spine a tentacle sheds from its tip; the jelly is a slow violet homing bell. All three carry their own light, so they are never lost in the dark, and none looks like the pilot's yellow streak.
talasa_orb,1,210,8,18,14,0,40,0,0,glow,0,1,1,primary,false,weapon.talasaOrb,0,0.5,,,,,,,,,
talasa_barb,1,300,4.2,9,12,0,40,0,0,barb,0,1,1,primary,false,weapon.talasaBarb,0,0.5,,,,,,,,,
talasa_jelly,1,150,9,14,12,0,40,0,0,jelly,0,1,1,primary,false,weapon.talasaJelly,0,0.5,,,,,0.9,0.7,,,
# BOSS-B11: the Prismatic Chimera's light. chimera_ray = the beam her bank bounces off the mirrors (mode beam, never fired from a slot: the prism pattern pulses it along the paths of its warning; damage per pulse). chimera_shard = the shard each copy throws in its refracted fan (slow, a split diamond in two colours, not the pilot's streak).
chimera_ray,0.06,1,1,14,7,0,0,0,0,prismray,0,1,1,primary,false,weapon.chimeraRay,0,0.5,,,,0,,,beam,1500,
chimera_shard,1,330,3,9,10,0,40,0,0,refract,0,1,1,primary,false,weapon.chimeraShard,0,0.5,,,,,,,,,
# BOSS-B12: Nemesia's debris. nemesia_wreck = a chunk of hull she flings along a warned line (big, slow and heavy, a tumbling slab of plating, never the pilot's streak); nemesia_scrap = the splinters of her rings and of her hull gun (small, dull orange-grey, they tumble).
nemesia_wreck,1,290,4.4,24,24,0,40,0,0,wreck,0,1,1,primary,false,weapon.nemesiaWreck,0,0.5,,,,,,,,,
nemesia_scrap,1,250,6,12,13,0,40,0,0,scrap,0,1,1,primary,false,weapon.nemesiaScrap,0,0.5,,,,,,,,,
# BOSS-B13: Gravida's shots, both bent by her lens (their paths are warned). gravida_mote = the small violet-white spark of her rings and spirals (fast enough to read, a streak that glows at its head); gravida_umbra = the slow dark orb with a bright rim of her slingshots (it is the one that swings round her).
gravida_mote,1,330,7,11,12,0,40,0,0,mote,0,1,1,primary,false,weapon.gravidaMote,0,0.5,,,,,,,,,
gravida_umbra,1,300,8,16,18,0,40,0,0,umbra,0,1,1,primary,false,weapon.gravidaUmbra,0,0.5,,,,,,,,,
# BOSS-B14: the Moon's hostile weapons, scaled up (radius >= 1.3x the usual) to read at the colossal zoom. moon_shell = the slow white-gold shell of a battery and of the hull gun; moon_flak = the quicker, smaller burst of a hangar ring; moon_spark = a bead of her rings, spirals and fans; moon_lance = the sweeping beam of the station's cannon (it warns for 2.4 s).
moon_shell,2.6,330,4.4,16,12,0.02,60,0,0,moonshell,0,1,1,primary,false,weapon.moonShell,0,0.5,,,,,,,,,
moon_flak,2.2,420,3.2,13,9,0.05,60,0,0,moonshell,0,1,1,primary,false,weapon.moonFlak,0,0.5,,,,,,,,,
moon_spark,1,300,5,13,10,0,40,0,0,moonspark,0,1,1,primary,false,weapon.moonSpark,0,0.5,,,,,,,,,
moon_lance,0.06,1,1,20,4,0,200,0,0,moonbeam,0,1,1,primary,false,weapon.moonLance,0,0.5,,,,0,,,beam,2000,
# BOSS-B14: the fleet's wingman bolt (the allies never fight the pilot: their shots only hurt hostile ships).
moon_ally_bolt,0.55,1100,1,5,5,0.03,12,0,0,pulse,0,1,1,primary,false,weapon.moonAllyBolt,0,0.5,,,,,,,,,
# BOSS-B14: moon_plate = one slab of the shutters (a wall of hangar plates that crosses the arena with a gap in it): big and slow, like a tile.
moon_plate,1,330,4.7,26,14,0,40,0,0,moonshell,0,1,1,primary,false,weapon.moonPlate,0,0.5,,,,,,,,,
# BOSS-B15: the Architect's hostile weapons, white and gold (never the pilot's yellow streak). architect_bolt = his needle (fast, thin: the stream, the fan with lead 1 and the hull gun); architect_shard = the spread of his answer to a scatter and the beads of his ring; architect_lance = the long white diamond he answers a railgun or a beam with; architect_missile = the homing star he answers a missile with. The patterns fix the direction; damage is the weapon's.
architect_bolt,1,560,2.2,6,10,0,40,0,0,archneedle,0,1,1,primary,false,weapon.architectBolt,0,0.5,,,,,,,,,
architect_shard,1,400,3,9,9,0,40,0,0,archstar,0,1,1,primary,false,weapon.architectShard,0,0.5,,,,,,,,,
architect_lance,1,760,1.8,8,18,0,40,0,0,archlance,0,1,1,primary,false,weapon.architectLance,0,0.5,,,,,,,,,
architect_missile,1,300,4.5,10,16,0,40,0,0,archstar,0,1,1,primary,false,weapon.architectMissile,0,0.5,,,,,1.5,0.5,,,
# BOSS-B16: the Echoes' hostile weapons, pale and ghostly (never the pilot's yellow streak). echo_bolt = the needle of their hull gun and their fan; echo_shard = the beads of a ring and the spread of their answer to a scatter; echo_lance = the long ghost line of a railgun or beam answer; echo_missile = the guided afterimage. The patterns fix the direction; damage is the weapon's.
echo_bolt,1,540,2.2,6,10,0,40,0,0,echoneedle,0,1,1,primary,false,weapon.echoBolt,0,0.5,,,,,,,,,
echo_shard,1,390,3,9,9,0,40,0,0,echoshard,0,1,1,primary,false,weapon.echoShard,0,0.5,,,,,,,,,
echo_lance,1,740,1.8,8,18,0,40,0,0,echolance,0,1,1,primary,false,weapon.echoLance,0,0.5,,,,,,,,,
echo_missile,1,290,4.5,10,16,0,40,0,0,echoshard,0,1,1,primary,false,weapon.echoMissile,0,0.5,,,,,1.5,0.5,,,
# BOSS-B16b: the weapons of the Echo of Galaiko. galaiko_mote = the pale-gold mote of its hull gun (pressure between attacks; radius >= 1.3x the usual so it reads at the colossal zoom). ondra_orb = Ondra's orb as a single shot, so her ring can be played back by a boss that has no alt slot (the warden's own ring is a 22-pellet slot weapon).
galaiko_mote,2.4,340,4.6,14,12,0.02,80,0,0,galaikomote,0,1,1,primary,false,weapon.galaikoMote,0,0.5,,,,,,,,,
ondra_orb,4,320,3.2,11,11,0,30,0,0,heavy,0,1,1,primary,false,weapon.ondraOrb,0,0.5,,,,,,,,,

# C3-1: Foreman Mott's rivet gun (a hot rivet, orange and slow; his fan throws five of them).
mott_rivet,1,420,2.4,8,6,0.03,40,0,0,rivet,0,1,1,primary,false,weapon.mottRivet,0,0.5,,,,,,,,,

# C3-2: the Crystal Harrier. harrier_shard = a glass splinter (his hull gun and his short fan); harrier_talon = the charged shot: one fast heavy talon of ice that leaves along the line he warns (style talon: a long white-rose spear).
harrier_shard,1.4,470,2.0,7,5,0.03,40,0,0,shard,0,1,1,primary,false,weapon.harrierShard,0,0.5,,,,,,,,,
harrier_talon,1,1000,1,9,11,0,40,0,0,talon,0,1,1,primary,false,weapon.harrierTalon,0,0.5,,,,,,,,,

# C3-3: the Sleepless Eye. eye_tear = a teardrop of red light (his hull gun and awake fan). eye_gaze = the ray of his look (mode beam, never fired from a slot: the sweep pattern pulses it; damage per pulse). eye_dream = the slow motes of the spiral he dreams while asleep (hits harder than a tear). eye_mine = a nightmare: a mine like the archive mine (harmless for armTime seconds, then it drifts at the pilot), the heaviest hit of the fight.
eye_tear,1.4,440,2.3,8,9,0.03,40,0,0,tear,0,1,1,primary,false,weapon.eyeTear,0,0.5,,,,,,,,,
eye_gaze,0.08,1,1,10,6,0,40,0,0,gaze,0,1,1,primary,false,weapon.eyeGaze,0,0.5,,,,0,,,beam,640,
eye_dream,1.5,250,2.8,9,14,0,40,0,0,dream,0,1,1,primary,false,weapon.eyeDream,0,0.5,,,,,,,,,
eye_mine,4,70,12,26,26,0,0,0,0,mine,0,1,1,primary,false,weapon.eyeMine,0,0.5,,,,,,1.8,,,
# CAT-C8: the Polyp's spore mine (a drifting mine like the Frostlayer's) and the Scorpion drone's sting.
polyp_spore,4,70,12,24,15,0,0,0,0,mine,0,1,1,primary,false,weapon.polypSpore,0,0.5,,,,,,1.2,,,
drone_sting,0.7,2300,0.5,4,10,0.03,10,0.3,0,pulse,0.12,2,1,primary,false,weapon.droneSting,0,0.5,,,,1,,,,,
# Late weapon bases (levels 66-90): Storm Coil (arc that jumps five times), Swarm Pod (eight small homing missiles), Scythe
# (a piercing fan) and Abyssal Ray (the long beam of the end).
storm_coil,0.24,1,1,14,18.2,0.03,26,0,3,arccaster,0.06,2,1,primary,true,weapon.stormCoil,0.03,0.42,,,,,,,arc,380,66,5,300,0.75,,,
swarm_pod,5.5,600,3.2,5,6,0.7,24,0.5,12,missile,0,1,8,alt,true,weapon.swarmPod,0,0.5,,,,,4.2,0.2,,,74
scythe,0.5,1700,0.45,6,6,0.3,22,0.4,16,cannon,0.08,2,5,primary,true,weapon.scythe,0,0.5,,,,1,,,,,82
abyss_ray,0.1,1,1,9,10.3,0,26,0,0,beam,0.05,2,1,primary,true,weapon.abyssRay,0.026,0.42,,,,0,,,beam,620,90
# C3-6: Ball Lightning's own weapons (rays: never fired from a slot). spark_beam = the violet ray of its sweep (damage per pulse, ~12 pulses a second). spark_arc = the lightning that joins two of its armed mines (cast mine to mine, damage per pulse at the pattern's rate): crossing between them is the hit, going round is the way.
spark_beam,0.08,1,1,10,5,0,40,0,0,sparkbeam,0,1,1,primary,false,weapon.sparkBeam,0,0.5,,,,0,,,beam,600,
spark_arc,0.12,1,1,9,3,0,0,0,0,sparkarc,0,1,1,primary,false,weapon.sparkArc,0,0.5,,,,0,,,beam,460,
`,Ae={ui:{scale:{baseWidth:1180,baseHeight:560,minScale:.6},text:{minFont:15},story:{card:{strip:{on:!0}}}},feel:{missionTracker:{right:86}}},je={masks:{cabin:{from:.3,half:.17},engine:.1,spineHalf:.32,glow:.5,glowBlur:.022,whiten:.3},rim:{width:.011,alpha:.85,boost:.6,close:.25},sharp:.95,matte:{body:.063,spill:.16,fleet:.36},rest:{cabin:.18,stripes:.12,spine:.08,engine:.25},beat:{seconds:1.5,cabin:.62,wave:.52,travel:.5},shot:{cabin:.55,spine:.5,stripes:.3,fade:9},surge:{from:1.12,full:2.2,stripes:.5,ease:14},thrust:{rise:12,fall:5,idle:.22,length:1.15,surge:.9,width:1.25,flicker:.1},bank:{roll:.62,depth:.34,turnRate:7,ease:.11,pop:.1},hit:{fade:8,alpha:.6,lights:.7},low:{from:.35,full:.1,dark:.72,rate:7,calm:.45}},Me={bpm:174,beatsPerBar:4,bars:41,cut:39.5,score:40.4,stall:8,shots:[{id:`note`,from:0},{id:`drift`,from:2},{id:`morning`,from:4},{id:`helmet`,from:6.5},{id:`calling`,from:9},{id:`headphones`,from:12.5},{id:`drop`,from:14},{id:`ice`,from:16},{id:`behind`,from:18},{id:`flip`,from:20},{id:`giants`,from:22},{id:`wall`,from:24},{id:`before`,from:26},{id:`eye`,from:28},{id:`notice`,from:29.5},{id:`hand`,from:33.5},{id:`ignition`,from:35.5},{id:`title`,from:37.5}],lines:[{at:4.15,until:8.95,speaker:`tuerca`,text:`cinematic.line.morning`},{at:9.15,until:12.5,speaker:`tuerca`,text:`cinematic.line.signal`},{at:29.6,until:33.45,speaker:`architect`,text:`cinematic.line.notice`},{at:34.05,until:35.45,speaker:`tuerca`,text:`cinematic.line.love`},{at:37.8,until:39.5,speaker:`architect`,text:`cinematic.line.ship`}],sounds:[{at:2.35,name:`charge_full`,gain:.35,pitch:.5},{at:5,name:`ui_confirm`,gain:.4,pitch:.6},{at:6.62,name:`hit_ice`,gain:.5,pitch:.7},{at:7.02,name:`hit_ice`,gain:.4,pitch:.8},{at:12.55,name:`ability_ready`,gain:.5,pitch:.8},{at:13.5,name:`dock`,gain:.8,pitch:.9},{at:14,name:`ability_dash`,gain:1,pitch:.8},{at:17,name:`hit_ice`,gain:.8,pitch:.6},{at:18,name:`raid_wing`,gain:.7,pitch:1},{at:20,name:`ability_surge`,gain:.8,pitch:1},{at:22,name:`boss_roar`,gain:.8,pitch:.9},{at:22.5,name:`boss_roar`,gain:.8,pitch:1.1},{at:23,name:`boss_roar`,gain:.9,pitch:.7},{at:28,name:`ability_wave`,gain:.6,pitch:.4},{at:33.9,name:`dock`,gain:.8,pitch:.7},{at:35.83,name:`ability_dash`,gain:.7,pitch:.6},{at:36.5,name:`ability_ready`,gain:.9,pitch:.7},{at:37.5,name:`ability_wave`,gain:.8,pitch:.6}],told:33.5,arrival:{close:3.1,roll:-.42,rise:5.2,scene:3,thrust:.7,turn:.55,clear:{ahead:520,side:110}}},Ne={version:2,flushSeconds:2,sampleSeconds:10,watchSeconds:.5,track:{seconds:1,mergeSeconds:1,mergeUnits:128},hitchMs:33.4,browserMaxSessions:5,share:{everySeconds:180,quitSeconds:6,nameLength:24},events:{shotFired:{mode:`count`,by:[`actor`,`weaponId`]},rayFired:{mode:`count`,by:[`actor`,`weaponId`]},arcFired:{mode:`count`,by:[`actor`,`weaponId`]},affixBonded:{mode:`count`,sum:[`amount`]},affixMirrored:{mode:`count`},droneDisconnected:{mode:`count`},coneFired:{mode:`count`,by:[`actor`,`weaponId`],sum:[`hits`]},mortarLaunched:{mode:`count`,by:[`actor`,`weaponId`]},mortarLanded:{mode:`count`,by:[`actor`,`weaponId`],sum:[`hits`,`rocks`]},weaponCharge:{mode:`count`,by:[`actor`,`state`]},projectileHit:{mode:`count`,by:[`actor`,`weaponId`],sum:[`damage`]},asteroidDestroyed:{mode:`count`,by:[`byPlayer`,`material`,`giant`]},asteroidImmune:{mode:`count`,by:[`faction`]},asteroidDamaged:{mode:`count`},asteroidImpact:{mode:`off`},explosion:{mode:`count`},monolithHit:{mode:`count`,by:[`faction`]},hazardEntered:{mode:`log`,omit:[`starKey`]},starArc:{mode:`count`,by:[`target`,`starId`]},riftShock:{mode:`count`,by:[`target`]},showerWarn:{mode:`log`,omit:[`dirX`,`dirY`]},showerEnded:{mode:`count`},meteorWarn:{mode:`count`},meteorImpact:{mode:`count`,by:[`biome`]},shipBump:{mode:`count`,by:[`actor`],sum:[`impulse`]},shipDamaged:{mode:`count`,by:[`target`,`actor`,`weaponId`,`kind`,`crit`],sum:[`hullDamage`,`shieldDamage`,`resisted`]},shieldBroken:{mode:`count`,by:[`actor`]},shieldRecharge:{mode:`count`,by:[`actor`,`state`]},shipDestroyed:{mode:`count`,by:[`actor`,`enemyId`,`rank`,`byPlayer`],sum:[`xp`]},playerRespawned:{mode:`log`},storyBeat:{mode:`log`},transmission:{mode:`log`},sceneQueued:{mode:`log`},portDialogQueued:{mode:`log`},fragmentGained:{mode:`log`},retortLearned:{mode:`log`},mailReceived:{mode:`log`},tuercaLine:{mode:`count`,by:[`event`]},enemyAlerted:{mode:`count`},enemyFled:{mode:`count`},mineLaid:{mode:`count`},telegraph:{mode:`count`,by:[`kind`]},lockChanged:{mode:`count`,by:[`reason`]},sectorEntered:{mode:`log`},droneGrabbed:{mode:`count`,by:[`resource`]},droneDelivered:{mode:`count`,sum:[`count`]},droneMining:{mode:`count`,by:[`active`]},droneDrillHit:{mode:`count`,by:[`material`]},droneHealing:{mode:`count`,by:[`active`]},droneSupport:{mode:`count`,by:[`active`]},droneSupportPulse:{mode:`count`},hullLeeched:{mode:`count`,sum:[`amount`]},droneHealed:{mode:`count`,sum:[`amount`]},barrierIntercept:{mode:`count`,sum:[`damage`]},droneChain:{mode:`count`},barrierBroken:{mode:`count`},barrierRestored:{mode:`count`},pickupRefused:{mode:`count`,by:[`resource`,`reason`]},resourceDiscovered:{mode:`log`},pickupCollected:{mode:`count`,by:[`resource`,`rarity`],sum:[`amount`]},lootDropped:{mode:`count`,by:[`rarity`]},treasureDropped:{mode:`log`},cargoFull:{mode:`count`},xpGained:{mode:`count`,sum:[`amount`]},levelUp:{mode:`log`},wreckCreated:{mode:`log`},refugeReached:{mode:`log`},raid:{mode:`log`},momentum:{mode:`count`},momentumLost:{mode:`log`},closeCall:{mode:`count`},firstFindTaken:{mode:`log`},homeSignalTaken:{mode:`log`},challengeStarted:{mode:`log`},challengeWave:{mode:`log`},challengeLeaving:{mode:`count`},challengeWon:{mode:`log`},challengeFailed:{mode:`log`},wreckRecovered:{mode:`log`},wreckSalvaged:{mode:`log`},docked:{mode:`log`},treeRank:{mode:`log`},portAction:{mode:`log`},sectorDiscovered:{mode:`log`},weaponRevealed:{mode:`log`},weaponSwapped:{mode:`count`,by:[`set`]},weaponOverheated:{mode:`count`,by:[`actor`]},weaponCooled:{mode:`count`,by:[`actor`]},weaponUpgraded:{mode:`log`},weaponInfused:{mode:`log`},hullChanged:{mode:`log`},hullAbilityUsed:{mode:`count`,by:[`actor`,`ability`]},hullAbilityReady:{mode:`off`},hullAbilityEnded:{mode:`off`},probeScanned:{mode:`off`},hullUpgraded:{mode:`log`},droneUpgraded:{mode:`log`},reputationChanged:{mode:`count`,by:[`region`],sum:[`delta`]},waypointReached:{mode:`log`},bossEncounter:{mode:`log`},bossReset:{mode:`log`},bossPhase:{mode:`log`},bossCycle:{mode:`log`},bossTelegraph:{mode:`count`},bossPattern:{mode:`count`},bossStagger:{mode:`log`},bossPartDestroyed:{mode:`log`},bossPartRegrown:{mode:`log`},bossFraming:{mode:`log`},bossWake:{mode:`log`},bossEcho:{mode:`off`},portLiberated:{mode:`log`},lairEncounter:{mode:`log`},leviathanSighted:{mode:`log`},leviathanReset:{mode:`log`},leviathanFelled:{mode:`log`},lurkerEncounter:{mode:`log`},lurkerOmen:{mode:`log`},lurkerReset:{mode:`log`},lurkerFelled:{mode:`log`},bossEgg:{mode:`log`},bossReborn:{mode:`log`},bossShieldBought:{mode:`log`},bossExposed:{mode:`log`},bossBroadside:{mode:`count`},bossLash:{mode:`count`},bossShuffle:{mode:`log`},bossPrism:{mode:`count`},bossLens:{mode:`log`},bossLayer:{mode:`log`},bossAllies:{mode:`log`},bossRadio:{mode:`count`},bossMark:{mode:`count`},bossBuild:{mode:`log`},bossEchoes:{mode:`log`},bossHandoff:{mode:`log`},bossAllyHelp:{mode:`log`},bossCompose:{mode:`log`},bossPhrase:{mode:`count`},glassHit:{mode:`count`},bossWall:{mode:`count`},droneGranted:{mode:`log`},lairCleared:{mode:`log`},lairReset:{mode:`log`},groupCleared:{mode:`count`},statusStarted:{mode:`count`,by:[`actor`,`status`]},statusEnded:{mode:`count`,by:[`actor`,`status`]},volatileArmed:{mode:`count`},treeRule:{mode:`count`,by:[`rule`]},treeRespec:{mode:`log`},bossRejoined:{mode:`log`},allyDown:{mode:`log`},allyBack:{mode:`log`},droneDispatched:{mode:`log`},cargoDelivered:{mode:`log`},droneReturned:{mode:`log`},playerJumped:{mode:`log`},galaxyRimTouched:{mode:`count`},ambientMoment:{mode:`count`,by:[`kind`]},pilotCalm:{mode:`count`,by:[`activity`]},phenomenonBorn:{mode:`count`,by:[`id`]},phenomenonWarn:{mode:`count`,by:[`id`]},phenomenonEnter:{mode:`log`},phenomenonExit:{mode:`log`},phenomenonStrikeWarn:{mode:`count`},phenomenonStrike:{mode:`count`,by:[`hitPilot`]},phenomenonPulseWarn:{mode:`count`},phenomenonPulse:{mode:`count`},phenomenonSilenced:{mode:`count`},cometShardSublimated:{mode:`count`},rivalStart:{mode:`log`},rivalCalm:{mode:`log`},rivalLine:{mode:`count`},rivalSealed:{mode:`log`},rivalGateLit:{mode:`count`},rivalGate:{mode:`log`},rivalCurrent:{mode:`count`},storyPointFound:{mode:`log`},liberationReady:{mode:`log`},explorationComplete:{mode:`log`},rescueAmbush:{mode:`log`},transportFound:{mode:`log`},droneRescued:{mode:`log`},escortRecall:{mode:`count`,by:[`active`]},droneLost:{mode:`log`},poiClaimed:{mode:`log`},veinFound:{mode:`log`},portSealed:{mode:`count`,by:[`portId`]},civilianAmbushed:{mode:`log`},civilianResolved:{mode:`log`},podDropped:{mode:`log`},passengerRescued:{mode:`log`},civilianWarned:{mode:`count`},civilianCalmed:{mode:`count`,by:[`phase`]},civilianHostile:{mode:`log`},missionRunStarted:{mode:`log`},missionRunWave:{mode:`log`},missionRunCheckpoint:{mode:`log`},missionRunFailed:{mode:`log`},missionRunWon:{mode:`log`},missionProgress:{mode:`count`,by:[`id`]},missionReady:{mode:`log`},missionFailed:{mode:`log`},breakerHint:{mode:`off`},missionCompleted:{mode:`log`},devWarpIn:{mode:`off`},devStress:{mode:`off`},devSpawned:{mode:`off`},arenaCleared:{mode:`off`},arenaBossDefeated:{mode:`off`}}};export{F as $,ie as A,i as At,J as B,de as C,d as Ct,se as D,s as Dt,ce as E,c as Et,$ as F,U as G,K as H,Q as I,B as J,H as K,Z as L,ne as M,n as Mt,te as N,t as Nt,oe as O,o as Ot,ee as P,e as Pt,I as Q,X as R,fe as S,f as St,le as T,l as Tt,G as U,q as V,W,R as X,z as Y,L as Z,_e as _,_ as _t,ke as a,k as at,me as b,m as bt,Ee as c,E as ct,Ce as d,C as dt,P as et,Se as f,S as ft,ve as g,v as gt,ye as h,y as ht,Ae as i,A as it,re as j,r as jt,ae as k,a as kt,Te as l,T as lt,be as m,b as mt,Me as n,M as nt,Oe as o,O as ot,xe as p,x as pt,V as q,je as r,j as rt,De as s,D as st,Ne as t,N as tt,we as u,w as ut,ge as v,g as vt,ue as w,u as wt,pe as x,p as xt,he as y,h as yt,Y as z};