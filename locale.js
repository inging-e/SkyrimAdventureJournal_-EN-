/* =========================================================================
   Skyrim Adventure Journal — Global/EN Master Locale (v1.0) [Part 1 / 14]
   =========================================================================
   TRANSLATOR GUIDE:
   - Translate ONLY this file (locale.js). Do NOT edit index.html / Book.html.
   - Keep all object keys and {placeholders} (e.g. {name}, {loc}, {count}) intact.
   - To customize date formatting for your language, set dateFormat.useRawNumbers
     to true and edit gameDateTemplate / chronicleDateTemplate.
   - To use language-specific web fonts, edit the `fonts` block below.
   ========================================================================= */

window.SAJ_LOCALE = {
  meta: {
    lang: "en",
    htmlLang: "en",
    dir: "ltr",
    version: "1.0",
    localeName: "English (Global Master)",
    author: "Skyrim Adventure Journal"
  },

  fonts: {
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=EB+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap",
    title: "'Cinzel', 'Palatino Linotype', 'Book Antiqua', Georgia, serif",
    serif: "'EB Garamond', 'Garamond', 'Palatino Linotype', Georgia, serif",
    sans: "'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
  },

  dateFormat: {
    /* Set to true when translating to a non-English language so raw numbers
       (gameYear, gameMonth 0-11, gameDay) are formatted via the templates below. */
    useRawNumbers: false,
    months: [
      "Morning Star",
      "Sun's Dawn",
      "First Seed",
      "Rain's Hand",
      "Second Seed",
      "Midyear",
      "Sun's Height",
      "Last Seed",
      "Hearthfire",
      "Frostfall",
      "Sun's Dusk",
      "Evening Star"
    ],
    gameDateTemplate: "{dayOrdinal} of {month}, 4E {year}",
    chronicleDateTemplate: "{day} {month}, 4E {year}",
    dayLabelTemplate: "Day {day}",
    realDateSuffix: " ({date})",
    realDaySuffix: " (Session Day {day})",
    waxDateFallback: "4E 201",
    ordinalRules: {
      default: "th",
      1: "st",
      2: "nd",
      3: "rd"
    }
  },

  /* 18 Standard Skyrim Skill Keys (C++ DLL keys -> Localized Display Names) */
  skillNames: {
    "One-Handed": "One-Handed",
    "Two-Handed": "Two-Handed",
    "Archery": "Archery",
    "Block": "Block",
    "Smithing": "Smithing",
    "Heavy Armor": "Heavy Armor",
    "Light Armor": "Light Armor",
    "Pickpocket": "Pickpocket",
    "Lockpicking": "Lockpicking",
    "Sneak": "Sneak",
    "Alchemy": "Alchemy",
    "Speech": "Speech",
    "Alteration": "Alteration",
    "Conjuration": "Conjuration",
    "Destruction": "Destruction",
    "Illusion": "Illusion",
    "Restoration": "Restoration",
    "Enchanting": "Enchanting"
  },

  genderLabels: {
    female: "F",
    male: "M",
    femaleFull: "Female",
    maleFull: "Male"
  },
/* ==================== [END OF PART 1 / 14] ==================== */
  /* ==================== [START OF PART 2 / 14] ==================== */
  ui: {
    pageTitle: "Skyrim Adventure Journal — Book v1.0",
    toolbarTitle: "📖 Skyrim Adventure Journal v1.0",
    exitPreviewBtn: "Open Browser Tools (ESC)",
    missingLocaleBanner:
      "⚠️ locale.js was not found. Place locale.js in the same folder as this HTML file to restore full text and translations.",

    toolbar: {
      loadJson: "📂 Load JSON",
      loadJsonTitle: "Load *_journal_data.json exported by the SKSE plugin or an AI JSON overlay",
      loadPortrait: "🖼️ Set Portrait",
      loadPortraitTitle: "Choose a portrait for Page 1 (auto-compressed & saved in browser)",
      saveEmbeddedHtml: "💾 Save Embedded HTML",
      saveEmbeddedHtmlTitle: "Bake the current portrait permanently into a standalone HTML file",
      previewIngame: "🎮 In-Game Preview",
      exportSpreadJpg: "📸 Spread JPG",
      exportPosterJpg: "📜 Chronicle Poster JPG"
    },

    status: {
      ready: "Ready (you can also drag & drop a JSON file anywhere on this page)",
      loaded: "Loaded ({source}{aiSuffix}) · {factions} Factions / {achievements} Achievements / {chronicle} Entries",
      aiSuffix: " + AI Overlay",
      loadError: "Failed to load JSON",
      loadErrorAlert: "Could not parse the JSON file:\n{msg}",
      invalidJsonObj: "Not a valid JSON object.",
      portraitSaved: "Portrait applied & saved! Click [Save Embedded HTML] and overwrite your file to keep it in-game.",
      portraitError: "Could not load the portrait image.",
      htmlSavedWithPortrait: "Saved HTML with embedded portrait! Overwrite your existing file to display it automatically in-game.",
      htmlSavedNoPortrait: "Saved HTML file. (Add a portrait first if you want it baked into the file.)",
      achManualToggled: "Achievement status changed to '{state}'.",
      achStateDone: "Completed",
      achStateManual: "Incomplete (Manual)",
      factionHidden: "Hidden faction: {name}",
      factionsRestored: "Restored {count} hidden faction(s).",
      jpgPreparing: "Preparing high-resolution JPG renderer...",
      jpgRendering: "Generating high-resolution JPG image...",
      jpgSaved: "Saved: {filename}",
      jpgFailed: "JPG export failed",
      jpgErrorAlert: "An error occurred while exporting JPG:\n{msg}",
      jpgOfflineError: "Offline mode: could not load the JPG export library. Please connect to the internet and try again."
    },

    nav: {
      prevBtn: "◀ Prev Spread (A / ←)",
      nextBtn: "Next Spread (D / →) ▶",
      spreadCounter: "{cur} / {total} Spreads ({label})",
      hintText: "Click page edges · Use Arrow or A / D keys to turn pages",
      dropOverlay: "Drop your _journal_data.json or AI JSON file here!"
    },

    tabs: {
      profile: "Profile",
      factions: "Factions",
      location: "Places",
      adventures: "Quests",
      rumors: "Rumors",
      achievements: "Achievements",
      chronicle: "Chronicle"
    },

    defaults: {
      charName: "Dragonborn",
      race: "Nord",
      location: "Skyrim",
      wildsLocation: "Wilds of Skyrim",
      terrainLabel: "Wilds of Skyrim",
      journalTitleTemplate: "{name}'s Skyrim Journal",
      dayLabelFallback: "Day 1",
      gameDateFallback: "4E 201",
      fileSlugFallback: "Skyrim",
      spreadJpgFilename: "SkyrimJournal_{char}_{date}_Spread{num}.jpg",
      posterJpgFilename: "SkyrimChroniclePoster_{char}_{date}.jpg",
      embeddedHtmlFilename: "SkyrimAdventureJournal_Book.html"
    },

    profile: {
      datePrefix: "Date · ",
      portraitAlt: "Portrait",
      portraitPlaceholderTitle: "Character Portrait",
      portraitPlaceholderSub: "Auto-loaded on save,<br/>or set a custom portrait.",
      portraitMissingShort: "No Portrait",
      labelName: "Name",
      labelRace: "Race",
      labelLevel: "Level",
      labelLocation: "Location",
      labelEpithet: "Epithet",
      levelShort: "Lv. {level}",
      statAttack: "Attack",
      statArmor: "Armor",
      statMagicRes: "Magic Res",
      statHealth: "Health",
      statMagicka: "Magicka",
      statStamina: "Stamina",
      equipHeading: "⚔ Equipped Gear",
      resistSummary: "Fire {fire}% · Frost {frost}% · Shock {shock}%",
      slotRightHand: "R. Hand",
      slotLeftHand: "L. Hand",
      slotHead: "Head",
      slotBody: "Body",
      slotHands: "Hands",
      slotFeet: "Feet",
      slotAmulet: "Amulet",
      slotRing: "Ring",
      unequippedTitle: "Unequipped",
      emptyDash: "—",
      labelCompanions: "Allies",
      labelStone: "Stone",
      labelShrine: "Shrine",
      labelFaith: "Faith",
      aloneText: "Traveling solo",
      notInstalled: "Not Installed",
      noDeity: "No deity",
      kpiDiscovered: "Discovered",
      kpiQuests: "Quests Done",
      kpiDragons: "Dragons",
      kpiGold: "Gold",
      kpiBounty: "Bounty",
      kpiChildren: "Adopted",
      goldUnit: "{val}G",
      unknownVal: "Unknown"
    },

    skills: {
      sectionTitle: "Core Skills",
      headerCapMaster: "★ Top 2 · 100+ Beyond · {cap} Master",
      headerCapOver: "★ Top 2 · 100+ Beyond (Cap {cap})",
      headerCapNormal: "★ Top 2 · 18 Skills (Cap {cap})",
      headerVanillaMaster: "★ Top 2 · 100 Master",
      headerVanillaNormal: "★ Top 2 · 18 Skyrim Skills",
      tagMaster: "MAX",
      tagOver: "100+",
      epithetLoreTag: "Epithet Lore"
    },

    housing: {
      sectionHeading: "🏠 Owned Homes (Vanilla · DLC · CC)",
      noteWithUnknown: "Owned {owned} (Uninstalled = Unknown)",
      noteAllKnown: "Owned {owned} / {total}",
      sublabelVanilla: "Vanilla & Official DLC (Hearthfire · Dragonborn)",
      sublabelCc: "Creation Club Homes",
      stateOwned: "Owned",
      stateUnowned: "Unowned",
      stateUnknown: "Unknown",
      tooltipFormat: "{name} ({hold}) · {state}",
      tooltipCcFormat: "{name} · {state}"
    },

    factions: {
      sectionTitle: "Faction Standing",
      sectionCont: "Faction Standing (Cont.)",
      headerCount: "{count} Factions · Auto-detected Mods",
      headerSub: "Reputation as told by faction members",
      noticeSlot: "Joining new guilds or installed mod factions will automatically appear here.",
      statusUnjoined: "Unjoined",
      statusExhibition: "Curating",
      statusRankFallback: "Rank {rank}",
      statusModRank: "{title} (Rank {rank})",
      statusModJoined: "Member · Rank {rank}",
      collectionDefaultLabel: "Displays",
      lotdCollectionLabel: "Museum Displays",
      hofCollectionLabel: "Hall Displays",
      modFactionComment: "\"Word of {name}'s deeds often makes the rounds here in {faction}.\"",
      modFactionSourceFallback: "Mod Faction",
      hideBtnTooltip: "Hide this mod faction",
      restoreBtn: "↺ Restore {count} hidden",
      restoreBtnTooltip: "Restore all hidden mod factions"
    },
    },

    places: {
      sectionTitle: "Newly Discovered",
      headerCount: "{count} places visited this session",
      featuredKicker: "Highlight Discovery",
      sessionSubhead: "Places visited on this leg of the journey",
      moreChip: "+ {count} more (see Chronicle)",
      memoTitle: "✎ Field Note — {loc}",
      diarySectionTitle: "Adventurer's Field Diary",
      diaryHeaderSub: "Places, quests & companions woven together",
      diaryHeadline: "{day}, Notes from the Road",
      diaryFooterLocs: "Visited: {locs}",
      diaryFooterMore: " (+{count} more)",
      diaryFooterAuthor: "Recorded by {name}"
    },

    quests: {
      sectionTitle: "Quest Log",
      sectionRightTitle: "Tales & Errands",
      headerRightSub: "Side tales & miscellaneous tasks",
      grandTotalBadge: "Done {done} / {total}",
      cardMainTitle: "✦ Fate's Saga (Main / DLC / Major)",
      cardDaedricTitle: "✦ Whispers of Oblivion (Daedric)",
      cardSideTitle: "❖ Tales of Skyrim (Guild / Side)",
      cardMiscTitle: "❖ Small Errands (Miscellaneous)",
      catMainShort: "Fate's Saga",
      catDaedricShort: "Whispers of Oblivion",
      catSideShort: "Tales of Skyrim",
      catMiscShort: "Small Errands",
      cardStat: "Done {done} / Total {total}",
      activePrefix: "Active · {name}",
      moreQuestsNote: "+ {count} more active quests (continued on next spread)",
      moreMiscNote: "+ {count} more active errands (continued on next spread)",
      emptyQuests: "No active quests in this category.",
      emptyMisc: "No active errands right now.",
      miniNewLabel: "Newly Encountered",
      miniDoneLabel: "Completed This Session",
      overflowLeftTitle: "Active Quests Cont. ({cur}/{total})",
      overflowLeftSub: "Overflow quests auto-paginated",
      overflowRightTitle: "Active Quests Cont.",
      overflowRightSub: "Every active quest preserved without clipping",
      overflowBadgeActive: "Active",
      overflowBadgeMiscCount: "Active ({count})",
      overflowEmptyNote: "Additional active quests will automatically continue here."
    },

    rumors: {
      sectionTitle: "Word on the Road",
      sectionCont: "Word on the Road (Cont.)",
      headerUrgent: "Lv.{level} · {count} Recommended Now",
      headerSub: "Missable places, events & branching paths by level",
      emptyFiltered: "No rumors match this filter. Keep listening at taverns and crossroads for fresh leads.",
      noticeSlot: "Time-sensitive places and branching quests are automatically prioritized based on your level and progress.",
      filterAll: "All ({count})",
      filterActive: "Active ({count})",
      filterTimed: "Time-Sensitive",
      filterBranch: "Branch Warning",
      filterMod: "Mod Leads",
      filterEnded: "Resolved / Past",
      catTimed: "Time-Sensitive",
      catBranch: "Branch Warning",
      catMod: "Mod Lead",
      badgeUrgent: "🔥 Act Now",
      badgeWatch: "👂 Rumor",
      badgeUpcoming: "⏳ Ahead",
      badgeDone: "✓ Checked",
      badgeMissed: "⌛ Passed"
    },

    achievements: {
      sectionTitle: "Legendary Feats",
      sectionCont: "Legendary Feats (Cont.)",
      headerProgress: "Done {done}/{total}",
      headerFailedSuffix: " · Failed {failed}",
      headerSub: "Collections = % · Single = Active/Done/Failed · ✎ = Click to toggle",
      emptyFiltered: "No achievements match this filter.",
      filterAll: "All ({count})",
      filterActive: "Active / Failed",
      filterDone: "Done ({count})",
      catBase: "Base",
      catDawnguard: "Dawnguard",
      catHearthfire: "Hearthfire",
      catDragonborn: "Dragonborn",
      catMod: "Mod",
      badgeDone: "Done",
      badgeFailed: "Failed",
      badgeUnknown: "Unknown",
      badgeActive: "Active",
      manualTooltip: "Click to toggle completed / incomplete status manually",
      dlcMissingHint: "Required DLC is not installed, so this feat cannot be tracked.",
      masterCriminalUnknownHint:
        "Hold bounty stewards could not be read reliably. (Click the badge to toggle completion manually.)",
      warHeroUntrackedHint:
        "Both the peace council and Civil War states make fort capture impossible to verify automatically. Click the badge if you captured the fort in battle.",
      untrackedSuffix: " (Not tracked by engine stats · Click badge to mark manually)"
    },

    chronicle: {
      sectionTitle: "Footsteps of the Journey",
      sectionCont: "Chronicle (Cont.)",
      headerCount: "Showing {shown} / {total} Total",
      headerSub: "Ebony Blade & Fallen Ally records are permanently preserved even at the 2,000-entry cap",
      filterAll: "All",
      filterLocation: "Place",
      filterAdventure: "Quest",
      filterMilestone: "Log",
      sortLatest: "Newest",
      sortOldest: "Chronological",
      kindLocation: "Place",
      kindAdventure: "Quest",
      kindMilestone: "Log",
      kindEbony: "Ebony",
      kindFallen: "Fallen",
      emptyFiltered: "No chronicle entries match this filter yet. Discover new places or complete quests to fill these pages.",
      /* Regex strings used to detect & clean "accepted" quest details from DLL */
      acceptedPrefixRegex: "^(?:Quest\\s+Accepted|Accepted|모험\\s*수주)\\s*(?:·|-|:)?\\s*"
    },

    poster: {
      modalHeader:
        "<strong>📜 Skyrim Adventure Chronicle Poster</strong> · A single vertical summary sheet ready for high-res JPG export.",
      downloadBtn: "📥 Download Poster JPG",
      closeBtn: "Close (ESC)",
      subtitle: "{date} · Current Location: {loc}",
      cardFactions: "Faction Standing Summary",
      cardGear: "Gear · Combat · Allies",
      cardOverview: "Overview & Journey Stats",
      cardSkills: "Core Skills (18 Skyrim Skills{capSuffix})",
      cardSkillsCapSuffix: " · Cap {cap}",
      cardQuests: "Active Quests",
      cardPlacesDiary: "Highlight Discovery & Field Diary",
      labelAllies: "Allies",
      labelStone: "Stone",
      labelFaith: "Faith",
      labelBlessing: "Blessing",
      labelHomes: "Homes",
      labelAdopted: "Adopted",
      noneText: "None",
      homesCount: "{count}",
      adoptedCount: "{count}",
      kpiAchievements: "Feats",
      kpiAchFailedSuffix: " ({failed} failed)",
      trailPrefix: "Session Trail · {locs}",
      trailMore: " (+{count} more)",
      questNone: "No active quests in this category.",
      miscNone: "No active errands right now.",
      bubbleFemale:
        "\"Another thrilling leg across Skyrim in the books! I can't wait to see what wonders wait around the next bend.\"",
      bubbleMale:
        "\"Through bitter wind and ancient stone, the road carries on. Here stands the record of what was endured and won.\""
    }
  },
/* ==================== [END OF PART 2 / 14] ==================== */
  /* ==================== [START OF PART 3 / 14] ==================== */
  epithets: {
    defaultBadge: "Adventurer",
    defaultTitle: "Wanderer of Uncharted Skyrim",
    defaultDescF:
      "An adventurer roaming snow-swept passes and ancient ruins to gather forgotten legends and living tales. Every unmarked trail and glinting relic sparks a fresh thrill, filling the leather journal with bright memories page by page.",
    defaultDescM:
      "A seasoned wanderer crossing frost-bitten ridges and forgotten barrows to record the truths of Skyrim. Through bitter winds and quiet camps alike, each blank space on the map is claimed one steady mile at a time.",
    fallbackPairTitle: "Pathfinder of {a} & {b}",
    fallbackPairDesc:
      "Combining sharp instincts in {a} with the discipline of {b}, this traveler carves an unmistakable path through Skyrim's trials and ancient vaults, leaving a mark few chroniclers could forget.",

    topCombos: {
      "Sneak+Speech": {
        title: "Whisperer of Ancient Vaults",
        desc: "An explorer who unravels the grief of slumbering draugr and the hidden lore of sealed barrows without raising an alarm. Footsteps vanish into shadow, while a silver tongue opens doors no iron key could budge.",
        endF: "One moment they are trading jokes by the tavern hearth; the next, they have slipped out into the night mist without a sound.",
        endM: "From bustling market squares to stone keeps, folk speak of a traveler who shifts the board with one quiet word rather than drawn steel."
      },
      "Archery+Sneak": {
        title: "Silent Bowstring of the Mist",
        desc: "A marksman who stills danger across Skyrim's foggy valleys with a single loosed arrow. Before the mountain wind shifts, both hidden threats in the dark and forgotten relics beyond them are already spotted.",
        endF: "Everything settles in the blink of an eye, leaving only a breezy pat on the quiver and a knowing grin.",
        endM: "Where that bowstring hums, silence follows—making them the last shadow any bandit lookout wishes to cross."
      },
      "One-Handed+Block": {
        title: "Steadfast Shield of the Barrows",
        desc: "A stalwart guardian who holds the line even as crumbling crypts and ancient sentinels close in. Keen steel clears the corridor while a firm shield keeps companions whole through the worst of the dark.",
        endF: "Whenever trouble lunges from the gloom, that fearless raised shield is enough to put the whole party at ease.",
        endM: "Unshaken beneath a storm of blows, theirs is the first shoulder veterans trust when the line starts to bend."
      },
      "One-Handed+Light Armor": {
        title: "Swift Gale Across the Tundra",
        desc: "A nimble blade who trades heavy plate for wind-quick footwork on the field. Weaving past ancient traps and lunging edges like a dancer, they strike the opening before a foe can recover balance.",
        endF: "Dashing through flurries with bright steel flashing, they make even a deadly skirmish look effortlessly lively.",
        endM: "Light of step yet cold in resolve, they are the hardest sort of duelist to corner in tight canyons or ruins."
      },
      "One-Handed+Heavy Armor": {
        title: "Ironclad Knight of the Ruins",
        desc: "An unyielding knight who marches straight through ancient curses and fierce ambushes clad in solid plate. When heavy steel rings down a dark hall, even the dangers lurking ahead give ground.",
        endF: "Even weighed down in gleaming plate, their stride brims with excitement—winning cheers from village kids along every road.",
        endM: "No trial turns aside that measured march, and hard-won victories tend to follow in its wake."
      },
      "Two-Handed+Heavy Armor": {
        title: "Earthshaker of Sealed Gates",
        desc: "A powerhouse warrior who smashes past every barrier with towering steel and iron nerve. Even highland giants and ancient tomb guardians buckle beneath the sheer weight of that sweeping charge.",
        endF: "Swinging a greatsword nearly taller than themselves with an easy laugh, they leave every tavern table speechless.",
        endM: "A single earth-shaking blow can crack a battle wide open—a living battering ram clad in steel."
      },
      "Two-Handed+Smithing": {
        title: "Flame-Forged Greatsword Artisan",
        desc: "A warrior-smith who walks forgotten ruins bearing a heavy blade tempered by their own hands. An artisan's feel for the grain of steel meets relentless force, stamping fresh legend onto every weapon.",
        endF: "Eyes shining bright as forge coals whenever they show off a fresh blade, they earn nods from the pickiest blacksmiths.",
        endM: "Proving the worth of self-forged steel on the battlefield, they command quiet respect at every anvil in Skyrim."
      },
      "Two-Handed+Light Armor": {
        title: "Wild Tempest of the Snowfields",
        desc: "A daring blade who casts aside bulky plate to pair devastating reach with wind-fast momentum. Bold leaps and cleaving strikes sweep across the battlefield like a sudden mountain squall.",
        endF: "Light on their feet yet wielding massive steel with flair, they keep tongues wagging in every hold they pass.",
        endM: "Choosing breakthrough over shelter, they carve a path out of hopeless odds before foes can close the ring."
      },
      "Archery+Light Armor": {
        title: "Hawk-Eyed Scout of the Peaks",
        desc: "A swift trailblazer who rides the mountain wind to spot distant landmarks before anyone else. Skimming high ridges with an easy stride, they mark hidden ruins and perilous quarry in the same glance.",
        endF: "Perching on a high crag to spot an uncharted ruin, their eyes light up with pure joy every single time.",
        endM: "Steady breath and an unblinking gaze across jagged peaks make them the natural vanguard of any expedition."
      },
      "Destruction+Restoration": {
        title: "Seeker of Flame and Mending",
        desc: "A battle-mage who holds searing elemental fire in one hand and gentle restorative light in the other. Crossing freely between ruin and sanctuary, they endure even the deepest, most unforgiving crypts.",
        endF: "After lighting up a hall with dazzling spells, they always check every companion's scrapes with warm good cheer.",
        endM: "Quelling threats with disciplined elements and steadying the line with calm healing, they anchor any fight."
      },
      "Destruction+Enchanting": {
        title: "Runesmith of Elemental Fire",
        desc: "An arcanist who reads dormant currents inside ancient artifacts and wakes them with soul-gem brilliance. Crackling elemental bursts and intricate enchantments turn pitch-black vaults into blazing stages.",
        endF: "One glimpse of a rare soul gem sets their eyes sparkling, sketching strange runes between every stretch of road.",
        endM: "Tracing the arcane veins left by elder mages, they elevate ordinary arms into heirlooms worthy of the ages."
      },
      "Destruction+Conjuration": {
        title: "Sage of Storm and Summons",
        desc: "A bold spellcaster who commands roaring elemental torrents alongside allies called from beyond the veil. Even on solitary delves they never truly walk alone, meeting ancient guardians on equal terms.",
        endF: "Calling up elemental spirits like eager travel buddies while casually browsing the treasure chests takes real spirit.",
        endM: "Balancing the laws of Oblivion and the elements alike, they force open inner sanctums few dare approach."
      },
      "Conjuration+Alteration": {
        title: "Scholar of the Veil's Sigils",
        desc: "An inquisitive mystic who reshapes physical law and beckons entities across the planes with practiced ease. Wrapped in shimmering mage-flesh wards, they step boldly across unseen thresholds.",
        endF: "Unraveling tangled ancient wards like a favorite puzzle, they cram every arcane discovery into their journal margins.",
        endM: "A rare mind even by Winterhold standards—coolly dissecting the seams of reality where others see only dread."
      },
      "Illusion+Sneak": {
        title: "Mirage Walker Under Moonglow",
        desc: "A phantom traveler gliding along the border of light, shadow, and perception without leaving a trace. Minds unravel without a blade ever drawn, leaving only baffled guards and lingering riddles behind.",
        endF: "A playful wink and a shimmer in the air—and suddenly they are gone, leaving city watchmen scratching their helmets.",
        endM: "Claiming command of an encounter without spilling a drop of blood, they write a quiet legend in the dark."
      },
      "Restoration+Alteration": {
        title: "Warded Pilgrim of Ancient Shrines",
        desc: "A resolute protector who pairs warm healing light with unyielding arcane barriers. Even amid venom and draugr curses, they shine like an unquenchable lantern guiding the party home.",
        endF: "Bright wards and brighter words lift everyone's spirits, making them the first companion anyone hopes to travel with.",
        endM: "An ironclad bulwark against darkness and blight, bringing every expedition back intact against the odds."
      },
      "Smithing+Enchanting": {
        title: "Master Artisan of Forgotten Relics",
        desc: "A grand crafter who breathes new life into rusted relics at the anvil before crowning them with soul-gem radiance. Every piece that leaves their workbench marries old-world craft with fresh arcane might.",
        endF: "Darting happily between grindstone and arcane enchanter, they beam with pride over every gleaming masterpiece.",
        endM: "Caravan masters murmur that anyone seeking Skyrim's finest gear need only find this traveler's workbench."
      },
/* ==================== [END OF PART 3 / 14] ==================== */
/* ==================== [START OF PART 4 / 14] ==================== */
      "Smithing+Alchemy": {
        title: "All-Craft Wayfarer of Forge and Satchel",
        desc: "A resourceful adventurer who turns wild herbs and mined ore into the answer for every crisis. Packed with honed steel and gleaming elixirs, their travel pack is practically a walking workshop.",
        endF: "Always pulling the perfect potion or shiny tool right out of their satchel, they are the party's favorite problem-solver.",
        endM: "Backed by careful preparation and self-reliant craft, they carve their own way out of the harshest wilds."
      },
      "Smithing+Sneak": {
        title: "Silent Artisan of Shadowed Steel",
        desc: "A meticulous explorer who forges razor-fine gear in the roar of the hearth before slipping noiselessly into the dark. A smith's precision meets a shadow's patience in one decisive strike.",
        endF: "Cheerfully hammering away at the forge by day, then padding into ancient tombs quiet as a cat—their contrast is unforgettable.",
        endM: "Trading war cries for hand-forged steel and quiet execution, they let cold results speak for themselves."
      },
      "Sneak+Lockpicking": {
        title: "Keykeeper of Sealed Vaults",
        desc: "A deft delver who coaxes open centuries-old stone doors and rusted chests by fingertips alone. Without leaving a footprint behind, they bring long-buried stories back into the light.",
        endF: "Nothing makes their eyes sparkle faster than a stubborn lock and that crisp little click of victory.",
        endM: "No seal holds them out for long—a touch coveted equally by Thieves Guild veterans and ruin scholars."
      },
      "Lockpicking+Speech": {
        title: "Opener of Doors and Hearts",
        desc: "A charming wayfarer who unlocks iron chests and guarded folk alike with nimble fingers and quick wit. Wherever they wander, buried legends and curious jobs seem to introduce themselves first.",
        endF: "One warm joke melts away suspicion, and a swift twist of the pick pops the treasure chest right open.",
        endM: "Guided by the belief that every barrier has a key, they untangle locked roads through persuasion and finesse."
      },
      "Alchemy+Speech": {
        title: "Herb-Scented Chronicler of Tales",
        desc: "A curious wanderer who collects rare highland blossoms alongside old tavern folklore. Even a stray rumor or wild petal can point them straight toward a forgotten ruin.",
        endF: "Trailing the scent of mountain flowers while chatting up every innkeeper, they always stumble onto the best leads.",
        endM: "Reading both the properties of plants and the motives of folk, they keep cool heads and clever remedies on any road."
      },
      "Alchemy+Enchanting": {
        title: "Arcane Apothecary of Lore",
        desc: "A dedicated researcher blending natural essences with soul-gem radiance to unlock the true potential of ancient relics. Moving between inn desks and crypts, they chart the border where nature meets magic.",
        endF: "Hugging a notebook stuffed with shimmering vials and rune sketches, they light up at every fresh discovery.",
        endM: "Marrying earthly craft to arcane law, they turn ordinary gear into instruments of uncommon power."
      },
      "Pickpocket+Sneak": {
        title: "Shadow Collector on the Wind",
        desc: "A light-fingered phantom who lifts crucial keys and secret notes without the owner ever feeling a breeze. Roaming Skyrim's lamplit alleys with ease, they treat narrow scrapes as part of the fun.",
        endF: "Breezing past to snag the one vital letter—leaving marks chuckling in disbelief once they finally notice.",
        endM: "Claiming vital evidence without spilling a drop of blood, they have earned a quiet name in the underworld."
      },
      "One-Handed+Speech": {
        title: "Gallant Blade of Wit and Steel",
        desc: "A dashing adventurer who meets negotiable trouble with sharp humor and unavoidable danger with keen steel. Whether at a lively tavern bench or a cursed crypt, they naturally anchor the story.",
        endF: "A sunny smile holds the whole room—right up until steel clears the scabbard and their gaze turns razor-sharp.",
        endM: "Carrying a diplomat's poise alongside a swordsman's resolve, they make loyal allies and worthy rivals everywhere."
      },
      "One-Handed+Sneak": {
        title: "Whispering Dagger of the Crypts",
        desc: "A swift delver who clears danger in total silence before inspecting ancient treasures at leisure. Amid crumbling traps and waking guardians, their sharpest talent shines without a wasted motion.",
        endF: "Flashing through the gloom to open the path, then flashing a cheeky grin as if nothing happened at all.",
        endM: "Avoiding needless attrition in favor of one clean, decisive strike, they conquer deep ruins alone."
      },
      "Speech+Enchanting": {
        title: "Silver-Tongued Appraiser of Relics",
        desc: "A born connoisseur who reads both centuries of history and subtle arcane currents inside a single weathered artifact. Shrewd merchants and museum scholars alike lean in whenever they speak.",
        endF: "Spotting a genuine treasure buried among dusty trinkets makes them an honored guest at every caravan stall.",
        endM: "Weighing the true worth of relics and people with equal clarity, they earn lasting trust across the holds."
      },
      "Smithing+Heavy Armor": {
        title: "Master of the Living Fortress",
        desc: "An indomitable adventurer who endures any storm inside heavy plate tempered and reinforced by their own hammer. Every scratch across that iron shell reads like a hard-earned medal.",
        endF: "Striding right out front in freshly polished plate, they always draw proud grins from the companions behind them.",
        endM: "Resolve as solid as the armor they forged—no gale or ambush drives them back an inch."
      },
      "Smithing+One-Handed": {
        title: "Anvil-Tempered Swordsman",
        desc: "A classic blade who carves through Skyrim's rugged roads with steel balanced strictly to their own grip. A smith's eye for form meets relentless swordplay with zero wasted motion.",
        endF: "Lovingly honing their edge after every outing while daydreaming about tomorrow's trail, their zeal rubs off on everyone.",
        endM: "When the hand that forges the blade is the hand that swings it, little room remains for hesitation."
      },
      "Archery+Smithing": {
        title: "Wind-Carved Master Bowman",
        desc: "A sharpshooter who pierces threats across open skies using self-tended bows and hand-forged arrowheads. The care spent at the workbench carries straight into every unwavering shot.",
        endF: "Fussing over every feather and broadhead pays off—each bullseye adds another proud notch to their name.",
        endM: "Preparing the battle long before drawing the string, they govern the long range with cold precision."
      },
      "Archery+Alchemy": {
        title: "Venom-Tipped Wilds Tracker",
        desc: "A cunning hunter who distills Skyrim's rare flora onto arrow tips to tip the scales from afar. Woodcraft and keen marksmanship combine to fell towering beasts before they ever close distance.",
        endF: "Herb pouch jingling softly as they draw the string, they are every inch the clever hunter of the northern woods.",
        endM: "Choosing a wise shot over brute brawling, they know precisely how to outlast the unforgiving wilds."
      },
      "Block+Heavy Armor": {
        title: "Unbreakable Bulwark Against the Storm",
        desc: "A towering protector who braces heavy plate and a broad shield straight against dragonfire itself. The fiercer the assault, the steadier they stand as the party's living wall.",
        endF: "Bracing fearlessly behind their shield no matter what charges out of the dark, they earn cheers from every ally.",
        endM: "Firmer than castle ramparts—so long as they hold the center, the line will not break."
      },
      "Destruction+Light Armor": {
        title: "Dancing Meteor of the Battlefield",
        desc: "A mobile battlemage clad in light gear who rains dazzling elemental fury while darting across the fray. Before a blade can reach them, they have already shifted ground and painted the cavern in lightning and flame.",
        endF: "Twirling out of harm's way while popping bursts of starlight and flame—turning even grim caves into a show.",
        endM: "Pairing unbound agility with ruthless destruction magic, they dominate cramped corridors and open snowfields alike."
      }
    },
/* ==================== [END OF PART 4 / 14] ==================== */
/* ==================== [START OF PART 5 / 14] ==================== */
    matrixTitleTemplate: "{mod} {noun}",

    skillMatrix: {
      "One-Handed": {
        mod: "Keen-Bladed",
        noun: "Ruin Duelist",
        primary: "A nimble swordsman who carves a steady path through cramped crypts and bitter skirmishes alike.",
        secondary: "Paired with battle-honed one-handed precision, they seize back the upper hand even in sudden ambushes.",
        rumorF: "Folk in every tavern praise how brightly their blade flashes to clear a tight spot without losing a smile.",
        rumorM: "Through clean swordplay and cool judgment, they have cut straight through Skyrim's hardest trials."
      },
      "Two-Handed": {
        mod: "Earth-Cleaving",
        noun: "Tundra Greatsword",
        primary: "A powerhouse warrior who swings massive steel to shatter whatever barrier stands in the way.",
        secondary: "Backed by the thunderous reach of a two-handed weapon, few tomb guardians can withstand their momentum.",
        rumorF: "Handling towering steel with an upbeat grin turns heads at every crossroads and market square.",
        rumorM: "A single sweeping strike can turn a losing fight around—a heavy presence remembered across the holds."
      },
      "Archery": {
        mod: "True-Drawn",
        noun: "Mist Marksman",
        primary: "A sharpshooter who reads the faintest shift on the horizon and stills danger with one loosed arrow.",
        secondary: "Supported by crisp long-range marksmanship, half the fight is already decided before foes draw near.",
        rumorF: "Reading the mountain breeze like an open book, they have every expedition competing to hire their bow.",
        rumorM: "Unsteady snowstorms cannot shake their aim; calm breath and sharp sight open safe roads ahead."
      },
      "Block": {
        mod: "Iron-Warded",
        noun: "Hold Sentinel",
        primary: "A steadfast protector who yields not a single step against fierce onslaughts or ancient tomb traps.",
        secondary: "Reinforced by practiced shield work that turns aside heavy momentum, their stance leaves no easy opening.",
        rumorF: "Brushing off terrifying blows and answering with a breezy counter keeps every ally grateful to walk beside them.",
        rumorM: "Holding firm at the center of chaos, they bring both companions and chronicles home unbroken."
      },
      "Smithing": {
        mod: "Forge-Tempered",
        noun: "Steel Artisan",
        primary: "A dedicated craftsperson who reads the grain of ore and hammers out legendary gear at their own anvil.",
        secondary: "Strengthened by hand-tempered arms and armor, even humble iron performs like a storied heirloom.",
        rumorF: "Every freshly honed piece gleams with unmistakable care—enough to make seasoned town smiths lean in for a look.",
        rumorM: "Knowing that survival favors well-kept steel, they never take the road with anything less than their finest work."
      },
      "Heavy Armor": {
        mod: "Plate-Clad",
        noun: "Iron Pilgrim",
        primary: "An unyielding explorer who treks across jagged peaks and cursed vaults without flinching beneath solid steel.",
        secondary: "Bolstered by heavy plate that shrugs off glancing blows, they read the next move calmly even in the thick of a melee.",
        rumorF: "Clad in solid plate yet somehow bouncing down the trail with boundless energy, they charm every keep they visit.",
        rumorM: "Turning aside bitter gales and arrows alike, their measured march claims Skyrim's wilds piece by piece."
      },
      "Light Armor": {
        mod: "Wind-Footed",
        noun: "Snowfield Rover",
        primary: "An agile traveler who trades heavy steel for effortless mobility across forest trails and rocky passes.",
        secondary: "Enhanced by quick footwork that refuses to be pinned down, they turn tight scrapes into clean openings.",
        rumorF: "Skimming across snowy trails as lightly as if it were a morning stroll makes every long trek feel bright.",
        rumorM: "Moving only when needed and slipping clear at the right instant, they lead tough marches with quiet economy."
      },
      "Pickpocket": {
        mod: "Feather-Fingered",
        noun: "Alley Collector",
        primary: "A deft opportunist who lifts decisive keys and hidden notes before anyone notices a stir in the air.",
        secondary: "Aided by daring sleight of hand that flips the odds in a heartbeat, few can ever predict their next trick.",
        rumorF: "A playful grin hides lightning-quick fingers that leave even the wariest marks caught completely off guard.",
        rumorM: "Securing vital leads without drawing steel, they have built a quiet reputation wherever shadows gather."
      },
      "Lockpicking": {
        mod: "Vault-Opening",
        noun: "Crypt Pathfinder",
        primary: "A keen delver who coaxes open centuries-sealed chests and hidden stone doors by fingertip feel alone.",
        secondary: "Paired with steady composure before any stubborn lock, no forgotten treasure stays buried for long.",
        rumorF: "Eyes lighting up at every rusted keyhole, they turn sealed chambers into an endless stream of surprises.",
        rumorM: "Convinced that truth hides behind every barred door, they undo the seals of past eras one click at a time."
      },
      "Sneak": {
        mod: "Shadow-Cloaked",
        noun: "Silent Guide",
        primary: "A phantom scout gliding through mist and gloom to uncover what lies ahead without leaving a trace.",
        secondary: "Backed by patient stealth that surveys every danger first, they always meet trouble on their own terms.",
        rumorF: "Vanishing into the gloom one second and popping back out hugging a shiny relic—nobody does it quite like them.",
        rumorM: "Proving skill through quiet outcomes rather than loud boasts, they are most at home in the deepest dark."
      },
      "Alchemy": {
        mod: "Elixir-Brewing",
        noun: "Wilds Apothecary",
        primary: "An inquisitive explorer who distills Skyrim's rare blossoms and roots into clever remedies for the road.",
        secondary: "Armed with a satchel of tailored draughts and tinctures, unexpected crises become puzzles easily solved.",
        rumorF: "Never passing a single wildflower without tucking it away, their pack always clinks with curious bright vials.",
        rumorM: "Reading the quiet laws of herb and venom, they brew their own answers for whatever the road throws at them."
      },
      "Speech": {
        mod: "Silver-Tongued",
        noun: "Chronicle Wayfarer",
        primary: "A sharp-witted traveler who weaves friendships, leads, and old folklore across every hold in Skyrim.",
        secondary: "Supported by persuasive charm that softens even guarded folk, they open roads with words long before steel.",
        rumorF: "The moment they step into an inn, laughter starts rolling—and the juiciest rumors drift straight to their table.",
        rumorM: "Earning steady trust from caravan guards, jarls, and wanderers alike, their word carries real weight across the holds."
      },
      "Alteration": {
        mod: "Law-Shaping",
        noun: "Arcane Seeker",
        primary: "A thoughtful mystic who bends physical law, raising unseen wards and steady mage-light along uncharted paths.",
        secondary: "Reinforced by protective alteration spells that read and adapt to every hazard, unfamiliar terrain holds no fear.",
        rumorF: "Lighting up pitch-black caves with a cheerful orb of magelight, they stride ahead like a guiding star.",
        rumorM: "Understanding how the world is bound lets them solve ancient trials that brute strength alone cannot crack."
      },
      "Conjuration": {
        mod: "Veil-Calling",
        noun: "Threshold Summoner",
        primary: "A bold arcanist who reaches across the boundary of Oblivion to summon bound steel and spectral allies.",
        secondary: "Backed by summoned guardians ready at a snap, even solitary expeditions are never truly outnumbered.",
        rumorF: "Calling up elemental spirits like enthusiastic sidekicks to breeze through tough ruins takes serious flair.",
        rumorM: "Commanding forbidden thresholds with cold discipline, they walk into ancient depths few mortals survive."
      },
      "Destruction": {
        mod: "Storm-Kindled",
        noun: "Elemental Mage",
        primary: "A fierce spellcaster who weaves fire, frost, and lightning to split the darkness and command the field.",
        secondary: "Crowned with decisive elemental fury, even choked ruin corridors open up in a flash of crackling light.",
        rumorF: "Their crackling bursts of fire and frost light up gloomy caverns like northern auroras come down to earth.",
        rumorM: "Wielding Skyrim's raw fury in bare hands, they have become a name feared by every beast in the dark."
      },
      "Illusion": {
        mod: "Mirage-Weaving",
        noun: "Phantom Rover",
        primary: "A subtle mystic who slips between sight and thought to turn the tide of any encounter unseen.",
        secondary: "Aided by clever illusions that sow confusion and clear the way, even tense fights unfold like stagecraft.",
        rumorF: "A teasing half-smile and a shimmer of spellwork leave everyone wondering what on Nirn just happened.",
        rumorM: "Mastering perception rather than clashing head-on, they claim the greatest gains at the smallest cost."
      },
      "Restoration": {
        mod: "Sanctuary-Lit",
        noun: "Radiant Pilgrim",
        primary: "A devoted protector bearing warm restorative light and sacred wards that push back undead and despair alike.",
        secondary: "Sustained by enduring restorative grace that mends wounds and steadies tired steps, they simply do not fold.",
        rumorF: "Bringing cozy warmth and bright light into the bleakest crypts makes them welcome at every hearth in Skyrim.",
        rumorM: "Holding an unbroken lantern against curse and decay, they stand as a steady pillar for those who walk beside them."
      },
      "Enchanting": {
        mod: "Rune-Etching",
        noun: "Soulgem Sage",
        primary: "A refined arcanist who binds soul-gem radiance into steel and silver to awaken dormant power.",
        secondary: "Elevated by finely tuned enchantments across every piece of kit, even simple travel gear carries extraordinary weight.",
        rumorF: "Eyes shining whenever a curious rune turns up, they copy arcane sigils into their diary like a true scholar.",
        rumorM: "Reading the weave of ancient runes with calm mastery, they turn ordinary iron into relics worthy of song."
      }
    },
/* ==================== [END OF PART 5 / 14] ==================== */
/* ==================== [START OF PART 6 / 14] ==================== */
    multiMastery: {
      listSeparator: ", ",
      listMoreTemplate: "{first}, and {rest} more",

      allMax: {
        uncapped: {
          title: "Transcendent Sovereign Beyond All Limits",
          descF:
            "A peerless prodigy who has carried all eighteen arts of Skyrim—steel, shadow, sorcery, and craft—to the breathtaking height of {cap}. Having left the mortal ceiling of 100 far in the dust, they still set out every morning with sparkling eyes looking for the next uncharted footpath.",
          descM:
            "A peerless master who has forged all eighteen disciplines of Skyrim—combat, stealth, arcana, and craft—to the absolute height of {cap}. Far beyond the mortal ceiling of 100, history holds no measure left to weigh them, yet they walk the northern roads without pride or boast.",
          badge: "All Max ({cap})"
        },
        vanilla: {
          title: "Living Myth of All Eighteen Paths",
          descF:
            "A living legend who has mastered every one of Skyrim's eighteen disciplines—from blade and ward to lockpick and anvil. Even with all the world's skills at their fingertips, they still laugh easily by the tavern hearth, charming everyone they meet.",
          descM:
            "A living myth who has climbed to the summit of all eighteen arts across blade, shadow, sorcery, and craft. Carrying the quiet weight of one who has walked every road Tamriel offers, they stand unmatched beneath Skyrim's sky.",
          badge: "All 18 Maxed"
        }
      },

      trueCap: {
        capPhraseUncapped: "the transcendent summit of {cap}, far past mortal limits",
        capPhraseVanilla: "complete mastery",
        badgeUncapped: "Max({cap}) ×{count}",
        badgeVanilla: "Maxed ×{count}",
        descF:
          "A dazzling adventurer who has pushed {count} disciplines—including {list}—all the way to {capPhrase}. Never content with a single trick, their blend of mastered arts cracks open any obstacle Skyrim throws down, yet they still beam with excitement at every new road ahead.",
        descM:
          "A formidable veteran who has raised {count} disciplines—including {list}—to {capPhrase}. Refusing to rely on any single gift, they bring hard-won mastery to bear on every trial, earning quiet awe as a living legend across every hold they enter.",
        titles: {
          t3: {
            combat: "Tri-Path Sovereign of the Snowfields",
            stealth: "Night-Lord of Three Shadows",
            magic: "Arch-Sage of Three Arcane Laws",
            craft: "Grand Artisan of Three Crafts",
            allround: "Versatile Hero of Three Summits"
          },
          t4: {
            combat: "Living Avatar of Battlefield Law",
            stealth: "Phantom Virtuoso of Tamriel",
            magic: "Sovereign of Starlight and Elements",
            craft: "Golden-Handed Forger of Myth",
            allround: "Unmatched Master of Many Paths"
          },
          t6: {
            combat: "Undefeated Avatar of War",
            stealth: "Shadow-Seer of Every Secret in Skyrim",
            magic: "Transcendent Archmage of the Age",
            craft: "Grandmaster Shaping Tamriel's Era",
            allround: "Legend Beyond Mere Versatility"
          },
          t12: {
            combat: "Living Conqueror Above All Ranks",
            stealth: "Sovereign of the Border Between Light and Dark",
            magic: "Ascendant Sage Touching Aetherius",
            craft: "Divine-Handed Grand Artisan",
            allround: "Near-Ascendant Master of Tamriel's Lore"
          }
        }
      },

      over100: {
        badge: "100+ ×{count}",
        descF:
          "A trailblazer who has already vaulted past the mortal peak of 100 across {count} disciplines, including {list}. Yet 100 is only a milepost on their road—with the distant peak of {cap} still beckoning, they grin and push past every limit with effortless spark.",
        descM:
          "A relentless master who has shattered the mortal barrier of 100 across {count} disciplines, including {list}. Refusing to rest on hard-earned laurels, they keep their gaze fixed on the far summit of {cap} and press onward with steady discipline.",
        titles: {
          t3: {
            combat: "Tri-Blade Master Beyond the Hundredth Mark",
            stealth: "Shadow Virtuoso Past Mortal Bounds",
            magic: "Arcane Pioneer Beyond the Hundredth Mark",
            craft: "Master Crafter Forging Past the Limit",
            allround: "Pathbreaker Beyond the Mortal Ceiling"
          },
          t4: {
            combat: "Unbound Warrior of the Frozen Holds",
            stealth: "Night-Walker Beyond Mortal Reach",
            magic: "Seeker of the Bottomless Arcane Well",
            craft: "Grand Artisan of Uncharted Masterworks",
            allround: "Ascendant Adventurer Breaking Every Cap"
          },
          t6: {
            combat: "Relentless Vanguard Climbing Without End",
            stealth: "Master Shadow Outgrowing Skyrim's Bounds",
            magic: "Arch-Scholar Expanding the Arcane Horizon",
            craft: "Creator Outstripping the Era's Craft",
            allround: "Transcendent Pioneer of Many Summits"
          },
          t12: {
            combat: "Sovereign Marching Toward Martial Perfection",
            stealth: "Legend Outpacing Every Art of Shadow",
            magic: "Awakened Arch-Sage Shattering Arcane Limits",
            craft: "Awakened Grandmaster Reshaping Matter",
            allround: "Ascendant Seeker Past Twelve Mortal Peaks"
          }
        }
      }
    }
  },
/* ==================== [END OF PART 6 / 14] ==================== */
/* ==================== [START OF PART 7 / 14] ==================== */
  /* Fallback names when localizedNames from the game client is unavailable */
  localizedFallbacks: {
    loc_solitude: "Solitude",
    loc_winterhold: "Winterhold",
    loc_riften: "Riften",
    loc_windhelm: "Windhelm",
    loc_whiterun: "Whiterun",
    loc_markarth: "Markarth",
    loc_falkreath: "Falkreath",
    loc_morthal: "Morthal",
    loc_dawnstar: "Dawnstar",
    loc_solstheim: "Solstheim",
    loc_hall_of_vigilant: "Hall of the Vigilant",
    loc_helgen: "Helgen",
    loc_bloated_grotto: "Bloated Man's Grotto",
    loc_loreius_farm: "Loreius Farm",
    loc_ivarstead: "Ivarstead",
    loc_thalmor_embassy: "Thalmor Embassy",
    loc_skuldafn: "Skuldafn",
    loc_high_hrothgar: "High Hrothgar",

    house_whiterun: "Breezehome",
    house_riften: "Honeyside",
    house_markarth: "Vlindrel Hall",
    house_windhelm: "Hjerim",
    house_solitude: "Proudspire Manor",
    house_falkreath: "Lakeview Manor",
    house_morthal: "Windstad Manor",
    house_dawnstar: "Heljarchen Hall",
    house_solstheim: "Severin Manor",
    house_cc_tundra: "Tundra Homestead",
    house_cc_shadowfoot: "Shadowfoot Sanctum",
    house_cc_hendraheim: "Hendraheim",
    house_cc_myrwatch: "Myrwatch",
    house_cc_goldenhills: "Goldenhills Plantation",
    house_cc_bloodchill: "Bloodchill Manor",
    house_cc_gallows: "Gallows Hall",
    house_cc_nchuanthumz: "Nchuanthumz",

    npc_auryen: "Auryen",
    npc_altano: "Altano",
    npc_vilkas: "Vilkas",
    npc_tolfdir: "Tolfdir",
    npc_brynjolf: "Brynjolf",
    npc_viarmo: "Viarmo",
    npc_nazir: "Nazir",
    npc_isran: "Isran",
    npc_rikke: "Rikke",
    npc_galmar: "Galmar",
    npc_arngeir: "Arngeir",
    npc_delphine: "Delphine",
    npc_barbas: "Barbas",
    npc_silus: "Silus",
    npc_verulus: "Verulus",
    npc_erandur: "Erandur",
    npc_astrid: "Astrid",
    npc_narfi: "Narfi",
    npc_evette: "Evette San",
    npc_malborn: "Malborn",
    npc_nahkriin: "Nahkriin"
  },

  /* 15 Core & Major Mod Factions (Keep `key` in English to match C++ DLL output) */
  factions: [
    {
      key: "Dragonborn Gallery",
      displayName: "Dragonborn Gallery",
      icon: "M",
      badgeActive: "gold",
      collectionKey: "lotd",
      modKey: "lotd",
      speakerTemplate: "Curator {npc_auryen}",
      unjoined: "\"Do drop by the museum in {loc_solitude}. I am always seeking a sharp-eyed relic hunter.\"",
      early: "\"Your first relics already bring these halls to life! I look forward to what else you uncover.\"",
      mid: "\"The gallery is filling fast! My scribes can scarcely keep up with every relic you haul in.\"",
      high: "\"Scholars travel from all across Tamriel to see our displays. Every legend here is thanks to you!\""
    },
    {
      key: "Hall of the Forgotten",
      displayName: "Hall of the Forgotten",
      icon: "H",
      badgeActive: "plum",
      collectionKey: "hof",
      modKey: "hof",
      speakerTemplate: "Hall of the Forgotten Curator",
      unjoined: "\"Lost relics slumber beneath the dust. One day, perhaps you will open these quiet doors.\"",
      early: "\"At last, the first echoes of forgotten eras have found their rightful place in this hall.\"",
      mid: "\"Even relics of vanished ages seem to answer your footsteps. A truly rare sight to behold.\"",
      high: "\"Never has this hall shone so brightly. You have rescued history from fading into silence.\""
    },
    {
      key: "Adventurer's Guild",
      displayName: "Adventurer's Guild",
      icon: "A",
      badgeActive: "green",
      modKey: "advGuild",
      speakerTemplate: "Adventurer's Guildmaster",
      unjoined: "\"Our roster is always open. Check the notice board—plenty of contracts fit your stride.\"",
      early: "\"Sharp work for a newcomer! Whenever a ruin contract goes up, you are first out the door.\"",
      mid: "\"The notice board is bare again—you swept it clean! Our guild's renown climbs every week.\"",
      high: "\"Recruits now study your exploits like scripture. You have become a living legend to the guild!\""
    },
    {
      key: "Vigilant of Stendarr",
      displayName: "Vigilant of Stendarr",
      icon: "V",
      badgeActive: "green",
      modKey: "vigilant",
      speakerTemplate: "Vigilant {npc_altano}",
      unjoined: "\"Daedric temptation lurks across this land. Walk with Stendarr's mercy, and keep your guard up.\"",
      early: "\"You walk near dark traces yet keep clear eyes. A steady ally in uncertain times.\"",
      mid: "\"Whenever Daedric shadows deepen, you step forward first. May Stendarr's light shield you.\"",
      high: "\"A true guardian who endured the abyss itself. Skyrim will not forget the peace you preserved.\""
    },
    {
      key: "The Companions",
      displayName: "The Companions",
      icon: "C",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "{npc_vilkas} of the Companions",
      unjoined: "\"If you have the spine to draw steel, knock on Jorrvaskr's door. Honor is proven in action.\"",
      early: "\"Looks aside, crossing blades in the yard showed me you have real iron in your grip.\"",
      mid: "\"Fierce and steady on the field—there is no finer shield-sibling to have at one's back.\"",
      high: "\"If Ysgramor's legend still walked among us, it would look much like you. Jorrvaskr is proud.\""
    },
    {
      key: "College of Winterhold",
      displayName: "College of Winterhold",
      icon: "W",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "Master {npc_tolfdir}",
      unjoined: "\"If ancient ruins and arcane craft stir your curiosity, {loc_winterhold}'s gates remain open.\"",
      early: "\"An eager apprentice! Your eyes light up at the slightest hint of Saarthal or ancient wards.\"",
      mid: "\"Your grasp of ancient arcane workings is remarkable. Lately I find myself asking you for advice.\"",
      high: "\"Not even the Arcanaeum holds enough parchment to record all you have done for this College.\""
    },
    {
      key: "Thieves Guild",
      displayName: "Thieves Guild",
      icon: "T",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "{npc_brynjolf}, Thieves Guild",
      unjoined: "\"Coin purse looks a bit light, friend. Come talk business in {loc_riften}'s market sometime.\"",
      early: "\"Light on your feet and handy with a lockpick. Definitely a recruit worth keeping an eye on.\"",
      mid: "\"Everyone at the Ragged Flagon talks about you—picking tomb traps as easily as noble vaults.\"",
      high: "\"The Guild shines in gold once more. Nobody reads ancient secrets and city shadows like you.\""
    },
    {
      key: "Bards College",
      displayName: "Bards College",
      icon: "B",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "Headmaster {npc_viarmo}",
      unjoined: "\"When your travels gather enough wonder, bring your tales to the College for a proper verse.\"",
      early: "\"Whenever you recount a delve, the students hang on every word with quills flying.\"",
      mid: "\"Your deeds already read like an epic! Every tavern in {loc_solitude} sings your verses now.\"",
      high: "\"Centuries from now, bards will still sing lines straight from your journal. A living epic!\""
    },
    {
      key: "Dark Brotherhood",
      displayName: "Dark Brotherhood",
      icon: "D",
      badgeActive: "crimson",
      modKey: null,
      speakerTemplate: "{npc_nazir} of the Sanctuary",
      unjoined: "\"It seems the Night Mother has not whispered your name yet. Shadow calls only the ready.\"",
      early: "\"Clean work, no loose ends. About time the Sanctuary brought in someone who knows their craft.\"",
      mid: "\"Nobles across Skyrim double-bolt their doors at night—all thanks to the silence you leave behind.\"",
      high: "\"Sithis smiles upon you. Even the midnight dark bows low when your name is spoken.\""
    },
    {
      key: "Dawnguard",
      displayName: "Dawnguard",
      icon: "G",
      badgeActive: "green",
      modKey: "dawnguard",
      optionalUntilJoined: true,
      speakerTemplate: "{npc_isran} of the Dawnguard",
      unjoined: "\"Vampires are crawling out of the woodwork. If you are ready to fight, head to Fort Dawnguard.\"",
      early: "\"Good form with a crossbow. We could use your grit against the monsters prowling the night.\"",
      mid: "\"Every hunter in the fort trusts you at their back. You have earned the name of dawn's ward.\"",
      high: "\"You safeguarded the sun itself. The Dawnguard will remember your name as long as stone stands.\""
    },
    {
      key: "Volkihar Clan",
      displayName: "Volkihar Clan",
      icon: "K",
      badgeActive: "crimson",
      modKey: "dawnguard",
      optionalUntilJoined: true,
      speakerTemplate: "Court of Castle Volkihar",
      unjoined: "\"Mortal traveler, do you dare trade fleeting warmth for eternal dominion beneath a crimson moon?\"",
      early: "\"A fresh child of the night walks our halls. Let us see what fate your blood awakens.\"",
      mid: "\"Even elder bloodlines hold their tongues before your rising sway. The night grows darker still.\"",
      high: "\"Sovereign of the crimson keep, Skyrim's endless night now kneels wholly at your feet.\""
    },
    {
      key: "Imperial Legion",
      displayName: "Imperial Legion",
      icon: "I",
      badgeActive: "blue",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "Legate {npc_rikke}",
      unjoined: "\"The Legion welcomes any capable hand willing to restore order and peace to Skyrim.\"",
      early: "\"Sharp tactical sense for an auxiliary. General Tullius has already taken note of your reports.\"",
      mid: "\"Every fort retaken lists your unit at the spearhead. You have become a pillar of the Empire.\"",
      high: "\"Imperial banners fly over Skyrim once more chiefly by your hand. You have the Legion's salute.\""
    },
    {
      key: "Stormcloaks",
      displayName: "Stormcloaks",
      icon: "S",
      badgeActive: "blue",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "{npc_galmar} Stone-Fist",
      unjoined: "\"Skyrim belongs to the Nords! If you mean to fight for true freedom, march to {loc_windhelm}.\"",
      early: "\"Survived the frozen sea without flinching. You have got real spine—welcome to the ranks.\"",
      mid: "\"Charging right beside Ulfric on every field! You have lit a fire under every Stormcloak alive.\"",
      high: "\"A true champion of a free Skyrim! Tonight the mead horns will not run dry!\""
    },
    {
      key: "Greybeards",
      displayName: "Greybeards",
      icon: "P",
      badgeActive: "gold",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "Master {npc_arngeir}",
      unjoined: "\"The Throat of the World waits in silence for the one called by the Voice.\"",
      early: "\"Your Thu'um awakens swiftly. Temper that gift with humility upon the Way of the Voice.\"",
      mid: "\"Few mortals grasp the Word so deeply. Remember that strength without wisdom swiftly ruins.\"",
      high: "\"Sky and mountain alike echo your name, Dovahkiin. Walk in balance along the path you choose.\""
    },
    {
      key: "The Blades",
      displayName: "The Blades",
      icon: "L",
      badgeActive: "crimson",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "{npc_delphine} of the Blades",
      unjoined: "\"Few remember the old oath of the Dragonslayers, yet the embers of the Blades still burn.\"",
      early: "\"Sky Haven Temple stirs again. With you leading the hunt, the dragons will learn fear.\"",
      mid: "\"Our recruits grow stronger every day under your banner. The ancient order rises once more.\"",
      high: "\"From Alduin's Wall to the skies of Skyrim, you have proven why the Blades serve the Dragonborn.\""
    }
  ],
/* ==================== [END OF PART 7 / 14] ==================== */
/* ==================== [START OF PART 8 / 14] ==================== */
  /* Field Notes by Terrain Type (13 types × Female/Male × 2 variations, uses {loc}) */
  terrainMemos: {
    city: {
      female: [
        "Stepping through the gates of {loc}, the clatter of cobblestones and lively market chatter greeted me all at once! Before dropping my pack at the inn, I simply have to explore the back alleys and curiosities first.",
        "Strolling the flagstones of {loc}, I took my time admiring the carved battlements. Big cities are living storybooks—every tavern corner and merchant stall hides a fresh rumor waiting to be caught!"
      ],
      male: [
        "Passed through the gates of {loc}. Weathered stone ramparts and crowded stalls reveal the true pulse of Skyrim. Once my gear is stowed at the inn, I will listen for the hold's quieter rumors.",
        "Walked the stone streets of {loc}, taking stock of the keep's layout and the faces of its folk. The larger the city, the deeper the real contracts and secrets tend to hide."
      ]
    },
    town: {
      female: [
        "Arrived in cozy little {loc}! Folk in quiet villages always carry the best hints about nearby ruins—time to grab a hot bowl of stew and coax a tale or two out of the locals.",
        "Caught my breath in {loc} beneath drifting chimney smoke. Past these peaceful rooftops, I can't help wondering what bright secrets wait at the end of the next dirt lane!"
      ],
      male: [
        "Reached the quiet settlement of {loc}. Small villages often hold older memories and sharper leads than grand keeps. I took a warm meal at the inn and updated my survey of the surrounding roads.",
        "Paused beneath the chimney smoke of {loc} to steady my stride. Marked the outlying mountain tracks on my map—even the calmest hamlet borders untamed ground."
      ]
    },
    dwemer: {
      female: [
        "Whoa—standing right before the towering bronze doors of {loc}! Just hearing the hiss of ancient steam pipes makes my heart race. Time to peek carefully into every gleaming corner!",
        "Hurried to sketch the intricate brass gears and strange reliefs inside {loc}. What grand dreams were the vanished Dwemer chasing when they carved an entire golden city beneath the earth?"
      ],
      male: [
        "Stood before the heavy bronze doors of {loc}. After millennia, the low thrum of steam machinery still vibrates through the stonework. Keep steel ready and watch every corridor.",
        "Recorded the interlocking gears and geometric carvings of {loc} in my ledger. Whatever drove the Dwemer to vanish, their craft still commands equal parts awe and wary respect."
      ]
    },
    nordic: {
      female: [
        "Standing beneath the mossy stone arches of {loc}, you can practically feel the breath of ancient Nords drifting past! As long as the draugr stay polite, there are bound to be dazzling murals and treasures inside.",
        "Torchlight flickers across every carved wall of {loc}! Brushing dust off the ancient reliefs feels like the heroes of old are leaning in to say welcome."
      ],
      male: [
        "Paused beneath the moss-grown arches of {loc}. Cold barrow air carries the unmistakable weight of ancient Nordic stone. Checked my edge for waking guardians before stepping inside.",
        "By shifting torchlight, the weathered murals of {loc} came into view. Each dust-covered sarcophagus and glyph stands as silent testimony to Skyrim's oldest eras."
      ]
    },
    cave: {
      female: [
        "Lit a bright torch and stepped into {loc}! Seeing ore veins glint along damp rock walls and strange trails deeper in always makes my feet hurry ahead on their own.",
        "Explored all the way into the echoing depths of {loc}! Cool, shadowy caverns almost always hide a surprise stash—or a secret hideout—tucked away in the dark."
      ],
      male: [
        "Raised a torch and moved into the gloom of {loc}. Listened closely to dripping water and distant footsteps echoing off damp stone while advancing inch by inch.",
        "Surveyed the deeper reaches of {loc}. Where sunlight never touches, bandit caches and forgotten relics are far more likely to rest undisturbed."
      ]
    },
    fort: {
      female: [
        "Every crumbling wall of {loc} tells a tale of bygone battles! Far too grand a fortress to leave to bandits—at least every tower and rampart is neatly sketched into my map now.",
        "Climbed up to the watchtower of {loc} to catch the breeze and scan the valley! From way up here, picking the next route feels like gazing down at a tabletop map."
      ],
      male: [
        "The battered ramparts of {loc} still bear the scars of older campaigns. Outlaws may squat within these walls today, yet its strategic command over the road remains plain.",
        "Mounted the watchtower of {loc} into the wind to read the surrounding ridges and passes. Surveying the high ground early spares plenty of trouble on tomorrow's march."
      ]
    },
    dragon: {
      female: [
        "Climbed right up to the wind-whipped summit of {loc}! Seeing an ancient Word Wall towering against the clouds gave me a chill down my spine—and the wildest rush of excitement!",
        "High among the clouds atop {loc}, I felt the deep hum of ancient dragon speech! Standing face to face with relics of the sky's rulers made today truly unforgettable."
      ],
      male: [
        "Reached the wind-lashed peak of {loc}. A towering Word Wall looms against the sky, resonating with an ancient weight that brooks no carelessness. Stand firm and stay alert.",
        "At the cloud-wrapped crest of {loc}, the echo of the dragon tongue hung heavy in the frost. Facing the legacy of Skyrim's skies naturally straightens a traveler's spine."
      ]
    },
    camp: {
      female: [
        "Came across {loc}, complete with weathered canvas tents and faint campfire embers. I poked around carefully just in case someone left behind a scribbled map or juicy note!",
        "Paused at {loc} out on the open wilds. Even after the fire fades, it feels like the warmth and stories of the folk who camped here still linger in the ashes."
      ],
      male: [
        "Examined the pitched tents and cooling ashes of {loc}. A few discarded supplies and tracks in the dirt are enough to tell what sort of company passed through.",
        "Logged {loc} across the open expanse. Out here in the rough country, every ring of blackened stones speaks to the countless travelers who endured the same northern nights."
      ]
    },
    shrine: {
      female: [
        "Found {loc}, where a hushed, mystical breeze drifts through the stones! I carefully copied the graceful carvings into my journal and whispered a quick wish for safe roads ahead.",
        "Folded my hands for a quiet moment before {loc}. Old shrines and forgotten sanctuaries always carry a gentle warmth that lifts the spirit right up."
      ],
      male: [
        "Arrived at {loc}, where a quiet reverence settles over the weathered stone. Transcribed the faded sigils into my journal and paused a moment to wish for steady footing ahead.",
        "Halted in the stillness surrounding {loc}. Places shaped by centuries of devotion hold a solemn gravity that no sword or coin can replicate."
      ]
    },
    coast: {
      female: [
        "Made it to the frosty shoreline of {loc}, where icy waves crash right over the rocks! I swear the splinters of those old shipwrecks are hiding glittering curios from across the sea.",
        "The salt spray along {loc} nipped my cheeks, sure—but watching ice floes drift across that endless horizon cleared my head in an instant!"
      ],
      male: [
        "Stood on the frozen shore of {loc} as heavy surf broke against the ice. Scanned the shattered timber of old wrecks for relics or manifests washed in from distant waters.",
        "Faced the biting sea wind along {loc} with drifting ice stretching to the horizon. Cold northern salt air has a way of cutting every distraction down to bone."
      ]
    },
    forest: {
      female: [
        "Wandered along the dappled woodland path of {loc}, sunlight sparkling right through the tall pines! Every mossy boulder looks like a secret doorway for old forest spirits.",
        "Soaked up the sweet pine scent of {loc} while gathering rare herbs and noting crooked trail markers. Even the rustling canopy sounded like a cheerful travel tune!"
      ],
      male: [
        "Tracked through the dense pines of {loc} where thin shafts of light pierced the canopy. Calm woods invite carelessness—kept one hand near steel while watching the brush.",
        "Gathered useful herbs and verified worn trail markers beneath the tall timber of {loc}. The deep hush of the forest offered a welcome breather from harsher roads."
      ]
    },
    mountain: {
      female: [
        "Huffed and puffed all the way over the steep ridge to {loc}! My boots were begging for mercy, yet one look at the snow-blanketed expanse below melted every bit of fatigue away!",
        "Unrolled my map along the snowy pass of {loc} with snowflakes swirling overhead. From peaks this high, all of Skyrim opens up like a grand storybook!"
      ],
      male: [
        "Crested the steep alpine pass into {loc}. Catching my breath above the white expanse of Skyrim below put every hard mile behind me into clear perspective.",
        "Spread the map across a sheltered rock along the snowy ridge of {loc}. High ground lays bare the sweep of valleys and peaks, clarifying the course for days to come."
      ]
    },
    wilds: {
      female: [
        "The sweeping view beyond {loc} took my breath away! Who knows what marvelous twist of fate is hiding just down the next unmarked deer trail?",
        "Let my feet wander freely until I landed at {loc}! Between the windswept boulders and wild blossoms, it feels like older adventurers left footprints just waiting for me to follow."
      ],
      male: [
        "Beyond {loc} stretches Skyrim's untamed frontier. Off the main cobbled roads, new discoveries and sudden hazards wait behind every rise.",
        "Followed the terrain until reaching {loc}. Remote and unyielding country, yet it reveals Skyrim in its rawest, most honest form."
      ]
    }
  },
/* ==================== [END OF PART 8 / 14] ==================== */
/* ==================== [START OF PART 9 / 14] ==================== */
  closingNotes: {
    female: [
      "\"Back from the trail with a pack full of bright stories and sparkling memories! I can't wait to see what thrilling adventure tomorrow brings.\"",
      "\"Setting my damp boots by the hearth as I close this leather journal—Skyrim's map still brims with places that make my heart leap!\"",
      "\"Jotting down today's footsteps by the campfire melts every ache away. Morning can't get here fast enough!\"",
      "\"Dusty crypts and howling ridges alike turn into treasure once they're inked onto the page. Ready to charge into the next leg!\""
    ],
    male: [
      "\"Today's ledger stands complete. The pack grows heavier with hard-won miles, and tomorrow calls for a farther horizon.\"",
      "\"Leaving mud-caked boots beside the embers, I close the leather cover. Skyrim still holds more uncharted ground than one lifetime can claim.\"",
      "\"Sorting through the road behind and the faces met along it steadies the mind. At dawn, steel and map go back on my belt.\"",
      "\"Even jagged peaks and dark tombs endure as history once set down in ink. Tomorrow, the march continues without flinching.\""
    ]
  },

  /* Adventurer's Field Diary Templates (Gender-branched, Order-independent placeholders) */
  diary: {
    listSeparator: ", ",
    quoteItem: "'{item}'",

    female: {
      compWith: "side by side with {companions}",
      compSolo: "with my leather pack cinched tight on my own",
      p1Many:
        "This stretch began {compPhrase}, ticking off {others} one by one to fill the blank corners of my map! When I finally broke through the biting wind to reach {loc}, the view ahead was so dazzling I completely forgot how heavy my boots felt.",
      p1Two:
        "I set off {compPhrase} along the unfamiliar track linking {loc1} to {loc2}. Keeping an eye on every crooked signpost and ridge paid off—even a quiet dirt path feels eager to whisper old stories if you actually listen!",
      p1One:
        "I took my time {compPhrase} exploring every nook of {loc}, jotting down landmarks and weathered traces along the way. Skyrim's wind bites hard, sure, yet the spark of a fresh discovery burns warmer than any hearth.",
      p2Both:
        "Plenty kept me busy on the road, too! I wrapped up {done} without a hitch, and barely caught my breath before picking up fresh leads like {newQuests}. {weaponClause}",
      p2Weapon:
        "Having {weapon} snug in hand helped me carve a calm way out of every tight scrape!",
      p2NoWeapon:
        "Good prep and quick wits carried me smoothly past the trickiest turns!",
      p2Done:
        "Along the way, I neatly tied off {done}! Every quest finished leaves behind more than loot—it leaves the living stories of the folk who walked this land.",
      p2New:
        "Picked up some intriguing new leads on the road, including {newQuests}! My list of mysteries keeps growing, though every new clue just makes filling this journal twice as fun.",
      p2Idle:
        "No sense rushing past the good parts! Stopping to sketch a weathered rune or pocket a stray camp note is just how {name} explores. {weaponIdleClause}",
      p2WeaponIdle:
        "I gave {weapon} a thorough polish and started daydreaming about the next trail.",
      p2NoWeaponIdle:
        "I penciled the next promising landmark onto my map for tomorrow.",
      p3Lotd:
        "As dusk settled and tavern lanterns flickered to life, I shook the snow off my boots and summed up the day. Already {count} relics curated at the museum—makes my chest swell with pride! What bright treasures wait around tomorrow's bend?{faithClause}",
      p3LotdFaith: " (Time to turn in warmly under the grace of {faith}.)",
      p3Normal:
        "Once the sun dipped low, I curled up near the campfire to copy today's footsteps and encounters into my leather journal. {faithClause}Closing my eyes now, already grinning for what tomorrow's road will bring!",
      p3NormalFaith: "After offering a quiet prayer to {faith}, "
    },

    male: {
      compWith: "alongside {companions}",
      compSolo: "alone after checking my gear",
      p1Many:
        "This leg of the journey began {compPhrase}, pushing through {others} in turn to claim the empty reaches of the map. Breaking out of the wind to stand at {loc}, I paused to take in the sweep of Skyrim before pressing on.",
      p1Two:
        "Moved {compPhrase} along the uncharted track from {loc1} toward {loc2}. Watching every weathered marker and fold in the ground rewarded the patience—even the quietest mountain pass carries the weight of older eras.",
      p1One:
        "Surveyed the ground around {loc} {compPhrase}, logging the terrain and old ruins with care. The northern wind cuts deep through wool and steel, yet an explorer's stride holds steady.",
      p2Both:
        "The road brought serious work as well. Closed the book on {done}, and scarcely had the dust settled before new threads like {newQuests} demanded attention. {weaponClause}",
      p2Weapon:
        "The familiar balance of {weapon} saw me cleanly through the worst of it.",
      p2NoWeapon:
        "Steady preparation and cool judgment carried me safely over the rough ground.",
      p2Done:
        "Brought {done} to a clean finish on this stretch. Each completed contract proves once again that what endures is not the coin, but the weight of the lives caught up in it.",
      p2New:
        "Encountered fresh contracts and rumors along the way, among them {newQuests}. The ledger of unfinished business grows heavier, yet each clue sharpens the road ahead.",
      p2Idle:
        "Haste rarely serves a traveler well. Recording every carved stone and camp dispatch is simply how {name} works. {weaponIdleClause}",
      p2WeaponIdle:
        "Honed the edge of {weapon} and weighed the routes ahead.",
      p2NoWeaponIdle:
        "Marked the next destination firmly on the map before nightfall.",
      p3Lotd:
        "By the time inn lanterns broke through the dusk, I knocked the frost from my boots and brought the ledger up to date. The gallery now holds {count} relics. Whatever piece of history waits tomorrow, I will be ready.{faithClause}",
      p3LotdFaith: " (A quiet night beneath the watch of {faith}.)",
      p3Normal:
        "With dusk settling in, I sat by the embers to record today's miles and encounters in leather and ink. {faithClause}Resting now to meet tomorrow's road with a clear head.",
      p3NormalFaith: "After a brief word of devotion to {faith}, "
    },

    companionExtras: {
      ebonyFallbackVictim: "a trusting companion",
      ebonyFallbackLoc: "a dark stretch of Skyrim",
      ebonySingleF:
        "The chill of {loc} still clings to my fingertips... The instant I turned the Ebony Blade against {victim}, who had walked beside me in trust, the dark steel hummed with a low, eager whisper. Carrying a betrayal I can never undo, I press only their name into the margin tonight.",
      ebonyMultiF:
        "The dark blade drank again. Counting {victim}, who fell at {loc}, I have now severed the trust of {count} souls by my own hand... The Ebony Blade's whispers grow sweeter and colder every time, yet no dark strength can fill the silence left at my back.",
      ebonySingleM:
        "What happened at {loc} will not wash clean. When I raised the Ebony Blade against {victim}—someone who trusted me with their back—the black steel trembled in grim satisfaction. Bearing the price of an irreversible betrayal, I set their cold name down here in silence.",
      ebonyMultiM:
        "The dark blade's thirst knows no end. With {victim} falling at {loc}, {count} trusting companions have now died by my betrayal. The Ebony Blade grows sharper in power, and the shadow behind me grows deeper still.",
      fallenFallbackName: "a dear companion",
      fallenFallbackLoc: "a bitter battlefield",
      fallenSingleF:
        "An aching empty space lingers beside tonight's entry. {name}, who stood faithfully at my side through thick and thin, never walked back out of {loc}... I won't hear those footsteps beside mine again, so I'm keeping every laugh we shared safe inside these pages.",
      fallenMultiF:
        "The campfire feels noticeably quieter tonight. Including {name} at {loc}, I have had to leave {count} precious companions behind on the road. I'll keep walking tall for all of them, carrying their courage all the way to Skyrim's furthest horizon.",
      fallenSingleM:
        "This stretch leaves a loss that will not fade. At the end of the fighting in {loc}, {name}—who held the line beside me without complaint—did not rise again. I carve a friend's name into this page and carry their share forward on the road ahead.",
      fallenMultiM:
        "The names left along the trail have grown to {count}. Remembering {name}, fallen at {loc}, I poured a quiet measure by the embers tonight. Their sacrifice will not be wasted—I will see this chronicle through to the final page."
    }
  },
/* ==================== [END OF PART 9 / 14] ==================== */
  /* ==================== [START OF PART 10 / 14] ==================== */
  houses: {
    vanilla: [
      { id: "whiterun",  name: "Breezehome",       locKey: "house_whiterun",  hold: "Whiterun",  holdLocKey: "loc_whiterun",  dlc: null },
      { id: "riften",    name: "Honeyside",        locKey: "house_riften",    hold: "Riften",    holdLocKey: "loc_riften",    dlc: null },
      { id: "markarth",  name: "Vlindrel Hall",    locKey: "house_markarth",  hold: "Markarth",  holdLocKey: "loc_markarth",  dlc: null },
      { id: "windhelm",  name: "Hjerim",           locKey: "house_windhelm",  hold: "Windhelm",  holdLocKey: "loc_windhelm",  dlc: null },
      { id: "solitude",  name: "Proudspire Manor", locKey: "house_solitude",  hold: "Solitude",  holdLocKey: "loc_solitude",  dlc: null },
      { id: "falkreath", name: "Lakeview Manor",   locKey: "house_falkreath", hold: "Falkreath", holdLocKey: "loc_falkreath", dlc: "hearthfire" },
      { id: "morthal",   name: "Windstad Manor",   locKey: "house_morthal",   hold: "Morthal",   holdLocKey: "loc_morthal",   dlc: "hearthfire" },
      { id: "dawnstar",  name: "Heljarchen Hall",  locKey: "house_dawnstar",  hold: "Dawnstar",  holdLocKey: "loc_dawnstar",  dlc: "hearthfire" },
      { id: "solstheim", name: "Severin Manor",    locKey: "house_solstheim", hold: "Solstheim", holdLocKey: "loc_solstheim", dlc: "dragonborn" }
    ],
    cc: [
      { id: "cc_tundra",      name: "Tundra Homestead",       locKey: "house_cc_tundra",      ccKey: "cc_tundra" },
      { id: "cc_shadowfoot",  name: "Shadowfoot Sanctum",     locKey: "house_cc_shadowfoot",  ccKey: "cc_shadowfoot" },
      { id: "cc_hendraheim",  name: "Hendraheim",             locKey: "house_cc_hendraheim",  ccKey: "cc_hendraheim" },
      { id: "cc_myrwatch",    name: "Myrwatch",               locKey: "house_cc_myrwatch",    ccKey: "cc_myrwatch" },
      { id: "cc_goldenhills", name: "Goldenhills Plantation", locKey: "house_cc_goldenhills", ccKey: "cc_goldenhills" },
      { id: "cc_bloodchill",  name: "Bloodchill Manor",       locKey: "house_cc_bloodchill",  ccKey: "cc_bloodchill" },
      { id: "cc_gallows",     name: "Gallows Hall",           locKey: "house_cc_gallows",     ccKey: "cc_gallows" },
      { id: "cc_nchuanthumz", name: "Nchuanthumz",            locKey: "house_cc_nchuanthumz", ccKey: "cc_nchuanthumz" }
    ]
  },

  /* 13 Missable / Branching Rumors (Lore-verified & Gender-branched) */
  rumors: {
    hall_of_vigilant: {
      icon: "🕯",
      title: "Shadows Gathering Near {loc_hall_of_vigilant}",
      region: "Southern Snowfields of {loc_dawnstar} (The Pale)",
      timingDefault: "Best before Lv.10",
      timingVisited: "Visited while intact",
      timingBurned: "Reduced to ashes",
      timingImminent: "Dawnguard imminent · Act now!",
      timingLevel: "Currently Lv.{level} · Visit before Lv.10!",
      textMissedF:
        "South of {loc_dawnstar}, the {loc_hall_of_vigilant} couldn't escape the night raid and fell to ashes... If only I had made it there a little sooner while its hearth still burned warm.",
      textMissedM:
        "South of {loc_dawnstar}, the {loc_hall_of_vigilant} fell to a night assault and lies in ruin. Its intact halls belong only to memory now.",
      textActiveF:
        "Travelers say eerie shadows have been prowling near the {loc_hall_of_vigilant} south of {loc_dawnstar}. Better swing by while its lanterns are still burning bright!",
      textActiveM:
        "Word has it dark figures have been spotted prowling near the {loc_hall_of_vigilant} south of {loc_dawnstar}. Best pay a visit while the hall still stands intact."
    },

    ap_helgen_intact: {
      icon: "🏰",
      title: "Calm Before the Storm: Intact {loc_helgen}",
      region: "Southern Pass · {loc_helgen} Keep",
      timingDone: "After the dragon's fire",
      timingActive: "Before Main Quest begins",
      textDoneF:
        "The cozy tavern lights of peaceful {loc_helgen} have now passed into history beneath black wings.",
      textDoneM:
        "The quiet streets of {loc_helgen} gave way to dragonfire, opening the grand saga of this era.",
      textActiveF:
        "Right now {loc_helgen} is still a peaceful walled town with warm inn lanterns glowing! Why not stroll its lanes and chat with the locals before destiny drops out of the sky?",
      textActiveM:
        "{loc_helgen} still stands untouched by flame for now. Seeing the town as it was before fate descends is well worth the detour."
    },

    bloated_mans_grotto: {
      icon: "⚔",
      title: "{loc_bloated_grotto} & the Forgotten Oathblade",
      region: "Southwest of {loc_whiterun} · {loc_bloated_grotto}",
      timingDefault: "Before {loc_falkreath}'s 'Ill Met by Moonlight'",
      timingDone: "Grotto explored",
      timingDa05Active: "Hunt active · Restores 30 days after completion",
      timingDa05Done: "Hunt ended · Restores to normal after 30 days",
      textAltF:
        "While the red moon's hunt sweeps through {loc_bloated_grotto}, the old Blades sword and note vanish for a while. Give it about thirty in-game days after the hunt ends—the grotto resets back to normal so we can still visit!",
      textAltM:
        "While Hircine's hunt occupies {loc_bloated_grotto}, the Blades relic and note are hidden away. Roughly thirty in-game days after the hunt concludes, the grotto restores itself and can be explored again.",
      textActiveF:
        "Deep inside {loc_bloated_grotto} southwest of {loc_whiterun}, an old Blades swordsman left a unique katana and note by Talos's shrine! Since {loc_falkreath}'s red-moon hunt temporarily alters the cave, dropping by beforehand saves a wait.",
      textActiveM:
        "Southwest of {loc_whiterun}, {loc_bloated_grotto} holds a Blades relic and writ left beside a shrine of Talos. Because {loc_falkreath}'s werewolf hunt temporarily overwrites the cave, exploring it beforehand is the cleanest route."
    },

    cicero_cart: {
      icon: "🎡",
      title: "A Broken Wagon Outside {loc_loreius_farm}",
      region: "North Road of {loc_whiterun} · {loc_loreius_farm}",
      timingDone: "Wagon affair resolved",
      timingMissed: "After 'Innocence Lost'",
      timingActive: "Before finishing 'Innocence Lost'",
      textMissedF:
        "Once that dark contract in {loc_windhelm} wrapped up, the peculiar jester and his broken wagon north of {loc_whiterun} slipped right back into the mist.",
      textMissedM:
        "Following 'Innocence Lost', the broken wagon outside {loc_loreius_farm} is gone. That encounter only waits before ties with the Brotherhood begin.",
      textActiveF:
        "Some eccentric jester is stuck fussing over a busted wagon wheel outside {loc_loreius_farm} north of {loc_whiterun}! He disappears once {loc_windhelm}'s boy gets his wish ('Innocence Lost'), so it's worth peeking in on the way north.",
      textActiveM:
        "An odd traveler stands beside a broken wagon along the road by {loc_loreius_farm} north of {loc_whiterun}. The cart vanishes once 'Innocence Lost' is completed, making it worth checking early."
    },

    narfi_sister: {
      icon: "🌊",
      title: "A Lonely Vigil by {loc_ivarstead}'s Bridge",
      region: "Ruined House across {loc_ivarstead} Bridge",
      timingDefault: "Before Dark Brotherhood contracts",
      timingDone: "Story resolved",
      timingMissed: "After Dark Brotherhood contract",
      timingUrgent: "Check before taking Brotherhood work!",
      textMissedF:
        "Only cold river water rushes past the ruined shack in {loc_ivarstead} now... {npc_narfi}'s quiet wait for his sister ended before he ever heard the truth.",
      textMissedM:
        "The ruined shack across {loc_ivarstead}'s bridge stands empty. With the Brotherhood's contract fulfilled, {npc_narfi}'s search for his sister died with him.",
      textActiveF:
        "Down by the river below the Seven Thousand Steps in {loc_ivarstead}, a grieving young man named {npc_narfi} still waits for his missing sister. Let's lend him a kind hand before any dark contract ever puts his name on parchment.",
      textActiveM:
        "Across {loc_ivarstead}'s bridge lives {npc_narfi}, still waiting on news of his vanished sister. Settling his plea before Dark Brotherhood contracts reach him spares needless regret."
    },

    spiced_wine: {
      icon: "🍷",
      title: "Spiced Wine in {loc_solitude}'s Market",
      region: "{loc_solitude} Market · {npc_evette}",
      timingDone: "Delivery settled",
      timingMissed: "After the {loc_solitude} wedding",
      timingActive: "Before the {loc_solitude} wedding",
      textMissedF:
        "After the tragic wedding shook {loc_solitude}'s ramparts, that spiced wine shipment tied up at the docks never went through.",
      textMissedM:
        "Following the upheaval at {loc_solitude}'s wedding, the East Empire Company spiced wine arrangement fell through permanently.",
      textActiveF:
        "Merchant {npc_evette} in {loc_solitude}'s market is fretting over spiced wine stuck at the East Empire docks! Helping her out before any big trouble hits the city might earn us a fragrant thank-you.",
      textActiveM:
        "{npc_evette} in {loc_solitude}'s market needs help clearing a spiced wine shipment at the docks. Handle this errand before major unrest strikes {loc_solitude}."
    },

    blood_on_ice: {
      icon: "❄",
      title: "Cold Whispers in {loc_windhelm}'s Graveyard",
      region: "{loc_windhelm} · Graveyard & {house_windhelm}",
      timingDefault: "Best before late Brotherhood contracts",
      timingDone: "Case closed",
      timingNilsine: "Family tragedy struck · Recover key to proceed",
      textNilsineF:
        "A grim tragedy struck the Shatter-Shield family, yet retrieving the manor key still lets us uncover the {loc_windhelm} murders. Better finish investigating {house_windhelm} soon before things tangle further!",
      textNilsineM:
        "Tragedy has struck the Shatter-Shield household, though recovering the key still allows the {loc_windhelm} investigation to continue. Close the case at {house_windhelm} before further complications arise.",
      textActiveF:
        "Chilling rumors of a night stalker haunt {loc_windhelm}'s graveyard. If further misfortune hits the Shatter-Shield family, both their story and the investigation can get messy—better solve it early!",
      textActiveM:
        "A string of killings has left {loc_windhelm} on edge. Resolving the graveyard investigation early avoids tangled triggers and clears the path to purchasing {house_windhelm}."
    },

    thalmor_embassy: {
      icon: "🥂",
      title: "The {loc_thalmor_embassy} Gala & Your Inside Ally",
      region: "Northwest of {loc_solitude} · {loc_thalmor_embassy}",
      timingDone: "Infiltration complete",
      timingActive: "In progress now · Watch closely!",
      timingUpcoming: "During Main Quest 'Diplomatic Immunity'",
      textActiveF:
        "Once we leave the {loc_thalmor_embassy} main hall, the gates lock for good—so grab every dossier inside and keep {npc_malborn} alive for his follow-up lead! (Don't stress if you miss the gem in the escape cave—you can re-enter that cave later.)",
      textActiveM:
        "The {loc_thalmor_embassy} main building cannot be re-entered once exited; secure all documents inside and ensure {npc_malborn} survives to unlock his follow-up quest. (Any collectible in the escape cave can still be retrieved later from its exterior entrance.)"
    },

    daedric_choices: {
      icon: "☾",
      title: "Daedric Trials & Four Crucial Crossroads",
      region: "{loc_falkreath} · {loc_dawnstar} · {loc_markarth}",
      timingDone: "All 15 artifacts claimed",
      timingMissed: "Artifact missed ({missed})",
      timingProgress: "{count}/15 claimed · Choose carefully",
      textMissedF:
        "At one of the Daedric crossroads ({missed}), we picked a different path instead of the artifact. Collecting all 15 would mean rewinding to before that choice.",
      textMissedM:
        "A choice made during a Daedric trial ({missed}) cost its artifact. Securing all fifteen would require returning to a save prior to that decision.",
      textActiveF:
        "Four Daedric trials can permanently lock out their artifact if you choose mercy or the rival prize! Stay sharp with {loc_falkreath}'s talking dog ({npc_barbas}), {loc_dawnstar}'s museum and nightmare, and {loc_markarth}'s Hall of the Dead.",
      textActiveM:
        "Four Daedric trials ({npc_barbas}, the Mythic Dawn Museum, the Hall of the Dead, and {loc_dawnstar}'s nightmare) permanently forfeit their artifacts depending on your choice. Weigh every decision if aiming for all fifteen."
    },

    civil_war_truce: {
      icon: "⚑",
      title: "The Civil War & the Peace Council of the Peaks",
      region: "{loc_solitude} · {loc_windhelm} · {loc_high_hrothgar}",
      timingDone: "Civil War concluded",
      timingActive: "Check before ending the Civil War",
      textActiveF:
        "Wrap up the Civil War too early and you'll skip the historic truce council ('Season Unending') atop {loc_high_hrothgar}! Yet handing away key forts at the council can block 'War Hero'—plan the order carefully!",
      textActiveM:
        "Ending the Civil War early bypasses the {loc_high_hrothgar} peace council, whereas trading key forts during negotiations can lock out the War Hero feat. Plan the sequence of both storylines beforehand."
    },

    skuldafn_point_of_no_return: {
      icon: "🐉",
      title: "{loc_skuldafn}: The Temple of No Return",
      region: "Eastern Mountains · {loc_skuldafn}",
      timingDone: "Sovngarde expedition complete",
      timingUrgent: "Departure imminent · Check your pack!",
      timingUpcoming: "Final act of the Main Quest",
      textActiveF:
        "Once we fly on dragonback to {loc_skuldafn} and return, we can never set foot there again! Before stepping through the portal, double-check that Dragon Priest {npc_nahkriin}'s mask and every hidden treasure are safe in our pack!",
      textActiveM:
        "{loc_skuldafn} in the eastern peaks can be visited only once. Before crossing the portal, verify that {npc_nahkriin}'s mask and every relic within the temple are secured."
    },

    lotd_early_relics: {
      icon: "🏛",
      title: "Curator {npc_auryen}'s Word of Advice",
      region: "{loc_solitude} · Dragonborn Gallery",
      timing: "{count} displayed · Guard unique finds",
      textActiveF:
        "Curator {npc_auryen} in {loc_solitude} begged me never to pawn uniquely named blades, jewelry, or rare old books without checking the museum first—plenty of early treasures can't be replaced once sold!",
      textActiveM:
        "Curator {npc_auryen} of {loc_solitude} advises checking uniquely named weapons, trinkets, and rare tomes for museum display before selling them. Many early finds cannot be recovered once lost."
    },

    vigilant_altano: {
      icon: "⚖",
      title: "Vigilant {npc_altano} at {loc_dawnstar}'s Inn",
      region: "{loc_dawnstar} · Windpeak Inn",
      timingDone: "Dark ordeal underway",
      timingReady: "Lv.15+ · Prepare well before starting",
      timingUpcoming: "Late-game saga · Lv.15+ recommended",
      textActiveF:
        "A grim Vigilant named {npc_altano} is waiting in the corner of {loc_dawnstar}'s inn. Word says his summons launches a long, harrowing journey into the dark—best stock up on top gear and potions before saying hello!",
      textActiveM:
        "Vigilant {npc_altano} waits inside {loc_dawnstar}'s Windpeak Inn for a seasoned hand. Answering his call begins a lengthy, unforgiving ordeal; ensure gear and supplies are ready before speaking with him."
    }
  },
/* ==================== [END OF PART 10 / 14] ==================== */
/* ==================== [START OF PART 11 / 14] ==================== */
  achievements: {
    failReasons: {
      DA03: "Slew {npc_barbas} for the Rueful Axe in Clavicus Vile's trial, forfeiting the Masque.",
      DA07: "Spared {npc_silus} in {loc_dawnstar}, leaving Mehrunes' Razor shattered.",
      DA11: "Saved Brother {npc_verulus} in {loc_markarth}'s Hall of the Dead, forfeiting the Ring of Namira.",
      DA16: "Allowed {npc_erandur} to destroy the Skull of Corruption during {loc_dawnstar}'s nightmare.",
      daedricFallback: "Missed the Daedric artifact during {code}.",
      daedricSuffix: " Reloading an earlier save before that choice is required to collect all 15.",
      daedricHintsSuffix: " (Remaining leads: {hints})",
      dbDestroyed:
        "Eliminated {npc_astrid} in the Abandoned Shack, extinguishing the Dark Brotherhood. Reloading a save prior to the shack is required for the Brotherhood storyline.",
      warHeroMissed:
        "The key fort changed hands through the {loc_high_hrothgar} peace council without a battle. Reloading a save before the truce is required for War Hero."
    },

    /* 75 Official Skyrim Achievements (Base 50 + Dawnguard 10 + Hearthfire 5 + Dragonborn 10) */
    list: [
      /* -------------------- [Base Game: Main Quest 8] -------------------- */
      {
        id: "unbound", catKey: "base", icon: "✦", title: "Unbound", mode: "single", dlc: null,
        hint: "Escape the flames and black wings over Helgen to draw your first free breath in Skyrim."
      },
      {
        id: "bleak_falls", catKey: "base", icon: "✦", title: "Bleak Falls Barrow", mode: "single", dlc: null,
        hint: "Venture into the snow-swept ancient barrow above Riverwood and recover the Dragonstone."
      },
      {
        id: "way_of_voice", catKey: "base", icon: "✦", title: "The Way of the Voice", mode: "single", dlc: null,
        hint: "Climb the Seven Thousand Steps to High Hrothgar and answer the Greybeards' call."
      },
      {
        id: "diplomatic_immunity", catKey: "base", icon: "✦", title: "Diplomatic Immunity", mode: "single", dlc: null,
        hint: "Slip past the gilded masks of the Thalmor Embassy gala and uncover their hidden dossiers."
      },
      {
        id: "ald_wall", catKey: "base", icon: "✦", title: "Alduin's Wall", mode: "single", dlc: null,
        hint: "Reach Sky Haven Temple beyond the Karth River to stand before the ancient prophecy of the Blades."
      },
      {
        id: "elder_knowledge", catKey: "base", icon: "✦", title: "Elder Knowledge", mode: "single", dlc: null,
        hint: "Descend into the subterranean expanse of Blackreach to claim an Elder Scroll."
      },
      {
        id: "the_fallen", catKey: "base", icon: "✦", title: "The Fallen", mode: "single", dlc: null,
        hint: "Spring a trap upon the Great Porch of Dragonsreach and summon a dragon to open the way to Sovngarde."
      },
      {
        id: "dragonslayer", catKey: "base", icon: "👑", title: "Dragonslayer", mode: "single", dlc: null,
        hint: "Beneath the mist-lit skies of Sovngarde, vanquish Alduin the World-Eater and end the prophecy."
      },

      /* -------------------- [Base Game: Guilds & Civil War 15] -------------------- */
      {
        id: "take_up_arms", catKey: "base", icon: "⚔", title: "Take Up Arms", mode: "single", dlc: null,
        hint: "Step into Jorrvaskr in Whiterun and prove your mettle to join the Companions."
      },
      {
        id: "blood_oath", catKey: "base", icon: "🐺", title: "Blood Oath", mode: "single", dlc: null,
        hint: "Undergo the hidden blood ritual beneath the Underforge to enter the Companions' inner Circle."
      },
      {
        id: "glory_dead", catKey: "base", icon: "🛡", title: "Glory of the Dead", mode: "single", dlc: null,
        hint: "Free the spirit of the fallen Harbinger in Ysgramor's Tomb and take up leadership of Jorrvaskr."
      },
      {
        id: "gatekeeper", catKey: "base", icon: "🔮", title: "Gatekeeper", mode: "single", dlc: null,
        hint: "Cross the frost-bitten bridge of Winterhold and pass the College's entrance test."
      },
      {
        id: "revealing_unseen", catKey: "base", icon: "🔮", title: "Revealing the Unseen", mode: "single", dlc: null,
        hint: "Focus the Dwarven Oculory inside Mzulft to chart hidden currents of magicka across Tamriel."
      },
      {
        id: "eye_magnus", catKey: "base", icon: "✨", title: "The Eye of Magnus", mode: "single", dlc: null,
        hint: "Wield the Staff of Magnus to quell the unstable relic and save the College of Winterhold."
      },
      {
        id: "taking_care_business", catKey: "base", icon: "🗝", title: "Taking Care of Business", mode: "single", dlc: null,
        hint: "Follow market whispers in Riften down into the Ratway and join the Thieves Guild."
      },
      {
        id: "darkness_returns", catKey: "base", icon: "🌙", title: "Darkness Returns", mode: "single", dlc: null,
        hint: "Return the Skeleton Key to the Twilight Sepulcher and restore Nocturnal's shadow."
      },
      {
        id: "one_with_shadows", catKey: "base", icon: "🗝", title: "One with the Shadows", mode: "single", dlc: null,
        hint: "Restore the Thieves Guild's influence across Skyrim's major holds to reclaim its former glory."
      },
      {
        id: "with_friends", catKey: "base", icon: "🗡", title: "With Friends Like These...", mode: "single", dlc: null, failable: "db",
        hint: "Answer the Black Sacrament in Windhelm and pass the Dark Brotherhood's trial in the Abandoned Shack."
      },
      {
        id: "bound_until_death", catKey: "base", icon: "🗡", title: "Bound Until Death", mode: "single", dlc: null, failable: "db",
        hint: "Fulfill the Brotherhood's lethal contract beneath the wedding bells of Solitude."
      },
      {
        id: "hail_sithis", catKey: "base", icon: "☠", title: "Hail Sithis!", mode: "single", dlc: null, failable: "db",
        hint: "Complete the final contract aimed at the heart of the Empire and forge a new legend for the Brotherhood."
      },
      {
        id: "taking_sides", catKey: "base", icon: "⚑", title: "Taking Sides", mode: "single", dlc: null,
        hint: "Swear your blade to either the Imperial Legion in Solitude or the Stormcloaks in Windhelm."
      },
      {
        id: "war_hero", catKey: "base", icon: "⚑", title: "War Hero", mode: "single", dlc: null, failable: "war_hero",
        hint: "Capture Fort Sungard or Fort Greenwall in open battle during the Civil War."
      },
      {
        id: "hero_of_skyrim", catKey: "base", icon: "⚔", title: "Hero of Skyrim", mode: "single", dlc: null,
        hint: "Lead the final siege of Solitude or Windhelm to bring Skyrim's Civil War to a close."
      },
/* ==================== [END OF PART 11 / 14] ==================== */
/* ==================== [START OF PART 12 / 14] ==================== */
      /* -------------------- [Base Game: Exploration, Life & Collection 27] -------------------- */
      {
        id: "sideways", catKey: "base", icon: "📜", title: "Sideways", mode: "collect", target: 10, unit: "", dlc: null,
        hint: "Skyrim's side roads brim with unforgettable stories. Complete 10 side quests off the beaten path."
      },
      {
        id: "hero_of_people", catKey: "base", icon: "📜", title: "Hero of the People", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "Lend a hand across taverns and villages by completing 50 miscellaneous objectives."
      },
      {
        id: "hard_worker", catKey: "base", icon: "⚒", title: "Hard Worker", mode: "collect", target: 3, unit: "", dlc: null,
        hint: "Chop firewood, mine ore from a vein, and cook food over a pot to try all three honest trades."
      },
      {
        id: "thief", catKey: "base", icon: "🔓", title: "Thief", mode: "collect", target: 100, unit: "", dlc: null,
        hint: "Pick 50 locks and pick 50 pockets to prove your deft touch in the shadows."
      },
      {
        id: "snake_tongue", catKey: "base", icon: "💬", title: "Snake Tongue", mode: "collect", target: 3, unit: "", dlc: null,
        hint: "Successfully persuade, bribe, and intimidate your way through Skyrim's conversations."
      },
      {
        id: "blessed", catKey: "base", icon: "🪨", title: "Blessed", mode: "single", dlc: null,
        hint: "Seek out an ancient Standing Stone and receive the blessing of its sign."
      },
      {
        id: "standing_stones", catKey: "base", icon: "🪨", title: "Standing Stones", mode: "collect", target: 13, unit: "", dlc: null,
        hint: "Discover all 13 ancient Standing Stones scattered across the wilds of Skyrim."
      },
      {
        id: "citizen", catKey: "base", icon: "🏠", title: "Citizen", mode: "single", dlc: null,
        hint: "Earn a hold's trust and purchase a cozy house of your own in one of Skyrim's cities."
      },
      {
        id: "wanted", catKey: "base", icon: "⛓", title: "Wanted", mode: "single", dlc: null,
        hint: "Slip past the iron bars of a hold dungeon and pull off a daring jailbreak."
      },
      {
        id: "married", catKey: "base", icon: "💍", title: "Married", mode: "single", dlc: null,
        hint: "Wear an Amulet of Mara and exchange vows at the Temple of Mara in Riften."
      },
      {
        id: "artificer", catKey: "base", icon: "⚗", title: "Artificer", mode: "collect", target: 3, unit: "", dlc: null,
        hint: "Smith a piece of gear, enchant an item, and brew a potion to master all three crafts."
      },
      {
        id: "master_criminal", catKey: "base", icon: "⚖", title: "Master Criminal", mode: "collect", target: 9, unit: "", dlc: null, manualOnUnknown: true,
        hint: "Accumulate a bounty of 1,000 gold simultaneously across all nine holds of Skyrim."
      },
      {
        id: "golden_touch", catKey: "base", icon: "🪙", title: "Golden Touch", mode: "collect", target: 100000, unit: "G", dlc: null,
        hint: "Amass 100,000 gold through delves, contracts, and shrewd trade."
      },
      {
        id: "delver", catKey: "base", icon: "🕯", title: "Delver", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "Clear 50 dungeons, caverns, and ancient barrows all the way to their deepest chambers."
      },
      {
        id: "skill_master", catKey: "base", icon: "★", title: "Skill Master", mode: "collect", target: 100, unit: "", dlc: null,
        hint: "Hone any single skill all the way to 100 to enter the ranks of Skyrim's true masters."
      },
      {
        id: "explorer", catKey: "base", icon: "🧭", title: "Explorer", mode: "collect", target: 100, unit: "", dlc: null,
        hint: "Fill out the blank corners of your map by discovering 100 locations across Skyrim."
      },
      {
        id: "reader", catKey: "base", icon: "📚", title: "Reader", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "Track down and read 50 skill books tucked away in ruins, studies, and tavern shelves."
      },
      {
        id: "daedric_influence", catKey: "base", icon: "☾", title: "Daedric Influence", mode: "single", dlc: null,
        hint: "Endure a Daedric Prince's trial and claim your first forbidden artifact."
      },
      {
        id: "oblivion_walker", catKey: "base", icon: "☾", title: "Oblivion Walker", mode: "collect", target: 15, unit: "", dlc: null, failable: "daedric",
        hint: "Collect all 15 Daedric artifacts scattered by the Princes of Oblivion without forfeiting a single one."
      },
      {
        id: "dragon_soul", catKey: "base", icon: "🐉", title: "Dragon Soul", mode: "single", dlc: null,
        hint: "Absorb the soul of a slain dragon and awaken the blood of the Dragonborn."
      },
      {
        id: "dragon_hunter", catKey: "base", icon: "🐉", title: "Dragon Hunter", mode: "collect", target: 20, unit: "", dlc: null,
        hint: "Absorb 20 dragon souls beneath Skyrim's northern skies."
      },
      {
        id: "words_of_power", catKey: "base", icon: "🗣", title: "Words of Power", mode: "single", dlc: null,
        hint: "Learn all three words of a single Shout to unleash its complete resonance."
      },
      {
        id: "thuum_master", catKey: "base", icon: "🗣", title: "Thu'um Master", mode: "collect", target: 20, unit: "", dlc: null,
        hint: "Seek out ancient Word Walls and learn 20 different Shouts across the land."
      },
      {
        id: "apprentice", catKey: "base", icon: "▲", title: "Apprentice", mode: "collect", target: 5, unit: "", dlc: null,
        hint: "Leave your greenhorn days behind by reaching Level 5."
      },
      {
        id: "adept", catKey: "base", icon: "▲", title: "Adept", mode: "collect", target: 10, unit: "", dlc: null,
        hint: "Grow seasoned on Skyrim's rugged roads by reaching Level 10."
      },
      {
        id: "expert", catKey: "base", icon: "▲", title: "Expert", mode: "collect", target: 25, unit: "", dlc: null,
        hint: "Reach Level 25 and make your name known across every hold."
      },
      {
        id: "master", catKey: "base", icon: "★", title: "Master", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "Climb to Level 50 and stand among Skyrim's most formidable veterans."
      },
/* ==================== [END OF PART 12 / 14] ==================== */
/* ==================== [START OF PART 13 / 14] ==================== */
      /* -------------------- [Dawnguard DLC 10] -------------------- */
      {
        id: "dg_awakening", catKey: "dawnguard", icon: "🦇", title: "Awakening", mode: "single", dlc: "dawnguard",
        hint: "Descend into Dimhollow Crypt and awaken an ancient presence sealed inside its deepest monolith."
      },
      {
        id: "dg_beyond_death", catKey: "dawnguard", icon: "🦇", title: "Beyond Death", mode: "single", dlc: "dawnguard",
        hint: "Cross into the ash-gray wastes of the Soul Cairn to uncover hidden truths and reclaim an Elder Scroll."
      },
      {
        id: "dg_kindred", catKey: "dawnguard", icon: "☀", title: "Kindred Judgment", mode: "single", dlc: "dawnguard",
        hint: "Settle the crimson showdown at Castle Volkihar and put the Tyranny of the Sun prophecy to rest."
      },
      {
        id: "dg_lost_ages", catKey: "dawnguard", icon: "⚙", title: "Lost to the Ages", mode: "single", dlc: "dawnguard",
        hint: "Trace the history of the Aetherium Wars, gather the shards, and unlock the fabled Aetherium Forge."
      },
      {
        id: "dg_soul_tear", catKey: "dawnguard", icon: "🗣", title: "Soul Tear", mode: "single", dlc: "dawnguard",
        hint: "Summon the ancient dragon Durnehviir into Tamriel's skies three times to learn all three words of Soul Tear."
      },
      {
        id: "dg_auriel_bow", catKey: "dawnguard", icon: "🏹", title: "Auriel's Bow", mode: "single", dlc: "dawnguard",
        hint: "Brave the snowfields of the Forgotten Vale and claim the sacred relic Auriel's Bow from the Snow Elf sanctum."
      },
      {
        id: "dg_werewolf_mastered", catKey: "dawnguard", icon: "🐺", title: "Werewolf Mastered", mode: "collect", target: 11, unit: "", dlc: "dawnguard",
        hint: "Embrace the beast beneath the moons and acquire all 11 Werewolf perks."
      },
      {
        id: "dg_vampire_mastered", catKey: "dawnguard", icon: "🩸", title: "Vampire Mastered", mode: "collect", target: 11, unit: "", dlc: "dawnguard",
        hint: "Hone the dark majesty of the night and acquire all 11 Vampire Lord perks."
      },
      {
        id: "dg_new_you", catKey: "dawnguard", icon: "🪞", title: "A New You", mode: "single", dlc: "dawnguard",
        hint: "Seek out the Face Sculptor in Riften's Ragged Flagon and emerge with a brand-new visage."
      },
      {
        id: "dg_legend", catKey: "dawnguard", icon: "🐉", title: "Legend", mode: "single", dlc: "dawnguard", manualAlways: true,
        hint: "Rumor says a Legendary Dragon appears across mountain peaks past Level 78, though in modded realms no ledger can tell for sure whether a slain dragon was truly Legendary. (Click the badge to mark manually)"
      },

      /* -------------------- [Hearthfire DLC 5] -------------------- */
      {
        id: "hf_proud_parent", catKey: "hearthfire", icon: "🧸", title: "Proud Parent", mode: "single", dlc: "hearthfire",
        hint: "Prepare a warm bed in your home and welcome an adopted child into a new family."
      },
      {
        id: "hf_landowner", catKey: "hearthfire", icon: "🪵", title: "Landowner", mode: "single", dlc: "hearthfire",
        hint: "Earn the favor of Falkreath, Morthal, or Dawnstar and purchase your first plot of land."
      },
      {
        id: "hf_architect", catKey: "hearthfire", icon: "🔨", title: "Architect", mode: "collect", target: 3, unit: "", dlc: "hearthfire",
        hint: "Haul timber and quarried stone to build all three wings of a custom homestead."
      },
      {
        id: "hf_land_baron", catKey: "hearthfire", icon: "🗺", title: "Land Baron", mode: "collect", target: 3, unit: "", dlc: "hearthfire",
        hint: "Purchase all three homestead plots across Falkreath, Morthal, and Dawnstar."
      },
      {
        id: "hf_master_architect", catKey: "hearthfire", icon: "🏰", title: "Master Architect", mode: "collect", target: 3, unit: "", dlc: "hearthfire",
        hint: "Construct all three grand manors, complete with every wing, across Skyrim's holds."
      },

      /* -------------------- [Dragonborn DLC 10] -------------------- */
      {
        id: "db_outlander", catKey: "dragonborn", icon: "⛵", title: "Outlander", mode: "single", dlc: "dragonborn",
        hint: "Raise sail from Windhelm's docks and set foot upon the ash-swept shores of Solstheim."
      },
      {
        id: "db_temple_miraak", catKey: "dragonborn", icon: "👁", title: "The Temple of Miraak", mode: "single", dlc: "dragonborn",
        hint: "Delve into the uncanny temple raised to the First Dragonborn and confront the Black Book within."
      },
      {
        id: "db_path_knowledge", catKey: "dragonborn", icon: "📖", title: "The Path of Knowledge", mode: "single", dlc: "dragonborn",
        hint: "Journey with Master Neloth of Tel Mithryn to unseal the flooded Dwemer ruin of Nchardak."
      },
      {
        id: "db_summit_apocrypha", catKey: "dragonborn", icon: "👑", title: "At the Summit of Apocrypha", mode: "single", dlc: "dragonborn",
        hint: "Stand atop the ink-black seas of Apocrypha and settle your fated duel with Miraak."
      },
      {
        id: "db_dragon_aspect", catKey: "dragonborn", icon: "🔥", title: "Dragon Aspect", mode: "single", dlc: "dragonborn",
        hint: "Track down all three Word Walls across Solstheim to master the golden armor of Dragon Aspect."
      },
      {
        id: "db_dragonrider", catKey: "dragonborn", icon: "🐉", title: "Dragonrider", mode: "collect", target: 5, unit: "", dlc: "dragonborn",
        hint: "Tame and ride five dragons with the Bend Will Shout across the skies of Solstheim and Skyrim."
      },
      {
        id: "db_raven_rock_owner", catKey: "dragonborn", icon: "🏠", title: "Raven Rock Owner", mode: "single", dlc: "dragonborn",
        hint: "Uncover the conspiracy threatening Raven Rock and earn the deed to Severin Manor."
      },
      {
        id: "db_solstheim_explorer", catKey: "dragonborn", icon: "🧭", title: "Solstheim Explorer", mode: "collect", target: 30, unit: "", dlc: "dragonborn",
        hint: "Chart 30 locations across Solstheim, from ash plains to the frozen heights of Skaal Village."
      },
      {
        id: "db_stalhrim_crafter", catKey: "dragonborn", icon: "❄", title: "Stalhrim Crafter", mode: "single", dlc: "dragonborn",
        hint: "Safeguard the Skaal smith's secret and forge a piece of gear from enchanted Stalhrim ice."
      },
      {
        id: "db_hidden_knowledge", catKey: "dragonborn", icon: "📚", title: "Hidden Knowledge", mode: "collect", target: 5, unit: "", dlc: "dragonborn",
        hint: "Unseal all 5 Black Books hidden across Solstheim and glimpse Hermaeus Mora's forbidden lore."
      }
    ],

    lotdBonus: {
      id: "mod_lotd_curator",
      icon: "🏛",
      title: "Chief Museum Curator",
      unit: "",
      hintDone: "Every gallery hall of the Dragonborn Museum in Solitude gleams with radiant history.",
      hintProgress: "Empty pedestals still wait inside Solitude's museum. Curate {remaining} more relics to reach the next milestone."
    }
  },
/* ==================== [END OF PART 13 / 14] ==================== */
  /* ==================== [START OF PART 14 / 14] ==================== */
  /* English Demo Data (Shown in browser before loading a real *_journal_data.json) */
  sampleData: {
    version: "1.0",
    journalTitle: "Ari's Skyrim Journal",
    dayLabel: "Day 18",
    gameDate: "3rd of Hearthfire, 4E 201",
    gameYear: 201,
    gameMonth: 8,
    gameDay: 3,
    daysPassed: 17,
    realDate: "26/12/05",
    realDay: 3,
    waxDate: "4E 201",
    installedDlc: { dawnguard: true, hearthfire: true, dragonborn: true },
    installedMods: {
      lotd: true,
      hof: true,
      advGuild: true,
      vigilant: true,
      alternatePerspective: true,
      cc_tundra: true,
      cc_shadowfoot: true,
      cc_hendraheim: true,
      cc_myrwatch: true,
      cc_goldenhills: true,
      cc_bloodchill: false,
      cc_gallows: false,
      cc_nchuanthumz: false
    },
    character: {
      name: "Ari",
      gender: "female",
      race: "Nord",
      level: 24,
      currentLocation: "Alftand Glacial Ruins",
      topSkills: ["Sneak", "Speech"],
      skillCap: 255,
      uncapperDetected: true,
      mastered100Skills: ["Sneak", "Speech"],
      cappedSkills: [],
      combatStats: {
        attackDamage: 54,
        armorRating: 218,
        magicResist: 35,
        fireResist: 20,
        frostResist: 40,
        shockResist: 15,
        maxHealth: 240,
        maxMagicka: 160,
        maxStamina: 210
      },
      equipment: {
        rightHand: "Dawnbreaker (Fine)",
        leftHand: "Healing",
        head: "Explorer's Hat",
        body: "Nightingale Armor",
        hands: "Nightingale Gloves",
        feet: "Nightingale Boots",
        amulet: "Amulet of Dibella",
        ring: "Silver Ring of Sneaking"
      },
      blessings: {
        companions: ["Serana", "Lucien"],
        standingStone: "The Thief Stone",
        shrineBlessing: "Blessing of Dibella",
        wintersunInstalled: true,
        wintersunDeity: "Follower of Akatosh",
        wintersunFavor: 118
      }
    },
    journeyStats: {
      locationsDiscovered: 42,
      adventuresCompleted: 30,
      dragonsSlain: 7,
      gold: 28450,
      bounty: 0,
      bountyUnknown: false,
      adoptedChildren: 2,
      adoptedChildrenUnknown: false,
      skillBooksRead: 14
    },
    housing: {
      vanilla: {
        whiterun: true,
        riften: true,
        markarth: false,
        windhelm: false,
        solitude: false,
        falkreath: true,
        morthal: false,
        dawnstar: false,
        solstheim: false
      },
      cc: {
        cc_tundra: true,
        cc_shadowfoot: false,
        cc_hendraheim: false,
        cc_myrwatch: false,
        cc_goldenhills: true,
        cc_bloodchill: null,
        cc_gallows: null,
        cc_nchuanthumz: null
      }
    },
    skills: {
      "One-Handed": 64,
      "Two-Handed": 25,
      "Archery": 78,
      "Block": 32,
      "Smithing": 62,
      "Heavy Armor": 36,
      "Light Armor": 71,
      "Pickpocket": 38,
      "Lockpicking": 84,
      "Sneak": 135,
      "Alchemy": 49,
      "Speech": 112,
      "Alteration": 39,
      "Conjuration": 41,
      "Destruction": 34,
      "Illusion": 55,
      "Restoration": 48,
      "Enchanting": 66
    },
    collections: {
      lotd: { current: 312, total: 7888 },
      hof: { current: 47, total: 4692 }
    },
    joinedFactions: [
      { name: "Dragonborn Gallery", rank: 2, rankTitle: "Relic Hunter", source: "LegacyoftheDragonborn.esm" },
      { name: "Adventurer's Guild", rank: 3, rankTitle: "C-Rank Adventurer", source: "HoneyPopcorn.esp" },
      { name: "The Companions", rank: 1, rankTitle: "Whelp", source: "Skyrim.esm" },
      { name: "Bards College", rank: 1, rankTitle: "Apprentice", source: "Skyrim.esm" },
      { name: "College of Winterhold", rank: 1, rankTitle: "Apprentice Mage", source: "Skyrim.esm" },
      { name: "Vigilant of Stendarr", rank: 1, rankTitle: "Ally", source: "Vigilant.esm" },
      { name: "Dawnguard", rank: 1, rankTitle: "Vampire Hunter", source: "Dawnguard.esm" }
    ],
    location: {
      name: "Alftand Glacial Ruins",
      terrainType: "dwemer",
      terrainLabel: "Ancient Dwemer Ruin",
      sessionDiscovered: [
        "Alftand Glacial Ruins",
        "Winterhold Coast Cave",
        "Frostflow Lighthouse",
        "Ancient Stone Shrine"
      ]
    },
    adventures: {
      main: {
        sessionCompleted: 1,
        totalCompleted: 6,
        active: [
          {
            name: "The Horn of Jurgen Windcaller",
            objectives: [
              { text: "Enter the depths of Ustengrav", done: true },
              { text: "Recover the Horn of Jurgen Windcaller", done: false }
            ]
          },
          {
            name: "Awakening (Dawnguard)",
            objectives: [
              { text: "Investigate Dimhollow Crypt", done: false }
            ]
          },
          {
            name: "Dragonborn (Solstheim)",
            objectives: [
              { text: "Find passage to Solstheim at Windhelm Docks", done: false }
            ]
          }
        ],
        newlyReceived: ["A Blade in the Dark"],
        completedThisSession: ["The Way of the Voice"]
      },
      daedric: {
        sessionCompleted: 0,
        totalCompleted: 2,
        active: [
          {
            name: "The Break of Dawn",
            objectives: [
              { text: "Bring Meridia's Beacon to Mount Kilkreath", done: false }
            ]
          },
          {
            name: "The Black Star",
            objectives: [
              { text: "Speak with Aranea at the Shrine of Azura", done: false }
            ]
          },
          {
            name: "A Daedra's Best Friend",
            objectives: [
              { text: "Find the stray dog outside Falkreath's gate", done: false }
            ]
          }
        ],
        newlyReceived: ["The Break of Dawn"],
        completedThisSession: []
      },
      side: {
        sessionCompleted: 2,
        totalCompleted: 9,
        active: [
          {
            name: "Filling the First Gallery Displays",
            objectives: [
              { text: "Deliver relics to the Dragonborn Museum in Solitude", done: false }
            ]
          },
          {
            name: "Under Saarthal",
            objectives: [
              { text: "Follow Tolfdir through the ancient excavations", done: false }
            ]
          },
          {
            name: "The Lost Expedition",
            objectives: [
              { text: "Recover expedition journals in Markarth's Dwemer ruin", done: false }
            ]
          }
        ],
        newlyReceived: ["The Lost Expedition", "Under Saarthal"],
        completedThisSession: ["The Golden Claw", "Tending the Flames"]
      },
      misc: {
        sessionCompleted: 3,
        totalCompleted: 13,
        active: [
          { name: "Whiterun Inn Bounty Contract", objectives: [] },
          { name: "Deliver sword for Solitude's blacksmith", objectives: [] },
          { name: "Gather 10 herbs for Riften Market", objectives: [] }
        ],
        newlyReceived: ["Collect lavender for Solitude Inn", "Run an errand for Whiterun's smith"],
        completedThisSession: ["Deliver letter in Riverwood", "Gather herbs at Dragon Bridge", "Innkeeper's bandit bounty"]
      }
    },
    achievementProgress: {
      daedricDone: 2,
      daedricTotal: 15,
      daedricMissed: [],
      daedricHints: ["Abandoned House in Markarth", "Nightmare rumors in Dawnstar", "Road outside Falkreath"],
      darkBrotherhoodDestroyed: false,
      warHeroMissed: false,
      maxSkill: 135,
      skillsOver100: 2
    },
    achievementStates: {
      unbound: { done: true },
      bleak_falls: { done: true },
      way_of_voice: { done: true },
      take_up_arms: { done: true },
      gatekeeper: { done: true },
      blessed: { done: true },
      citizen: { done: true },
      dragon_soul: { done: true },
      daedric_influence: { done: true },
      hf_proud_parent: { done: true },
      hf_landowner: { done: true }
    },
    rumorFlags: {
      mq101Done: true,
      mq103Done: true,
      mq105Done: true,
      mq201Done: false,
      mq201Active: false,
      mq301Started: false,
      mq305Done: false,
      dawnguardStarted: false,
      hallOfVigilantVisited: false,
      db01Done: false,
      dbJoined: false,
      dbDestroyed: false,
      dbWeddingDone: false,
      dbNilsineDead: false,
      cwFinaleDone: false,
      truceDone: false,
      da05Started: false,
      da05Done: false,
      bloatedGrottoVisited: false,
      ciceroCartDone: false,
      narfiQuestDone: false,
      narfiContractDone: false,
      spicedWineDone: false,
      bloodOnIceDone: false,
      vigilantStarted: false
    },
    ebonyBlade: { kills: 0, victims: [] },
    fallenCompanions: [],
    chronicle: [
      { kind: "milestone", gameDate: "17 Last Seed, 4E 201", title: "First Page of the Skyrim Journal", detail: "A new journey begins", tag: "start" },
      { kind: "location", gameDate: "17 Last Seed, 4E 201", title: "Helgen", detail: "First Discovery", tag: "town" },
      { kind: "location", gameDate: "18 Last Seed, 4E 201", title: "Riverwood", detail: "First Discovery", tag: "town" },
      { kind: "adventure", gameDate: "18 Last Seed, 4E 201", title: "The Golden Claw", detail: "Quest Accepted · Riverwood (Lucan Valerius)", tag: "accepted" },
      { kind: "location", gameDate: "19 Last Seed, 4E 201", title: "Bleak Falls Barrow", detail: "First Discovery", tag: "nordic" },
      { kind: "adventure", gameDate: "19 Last Seed, 4E 201", title: "The Golden Claw", detail: "Quest Completed", tag: "completed" },
      { kind: "location", gameDate: "20 Last Seed, 4E 201", title: "Whiterun", detail: "First Discovery", tag: "city" },
      { kind: "adventure", gameDate: "20 Last Seed, 4E 201", title: "In My Time of Need", detail: "Quest Accepted · Whiterun (Alik'r Warrior)", tag: "accepted" },
      { kind: "adventure", gameDate: "21 Last Seed, 4E 201", title: "Speak to the Jarl of Falkreath", detail: "Quest Accepted · Near Whiterun (Read: Letter from the Jarl of Falkreath)", tag: "accepted" },
      { kind: "adventure", gameDate: "21 Last Seed, 4E 201", title: "Dragon Rising", detail: "Quest Completed", tag: "completed" },
      { kind: "location", gameDate: "22 Last Seed, 4E 201", title: "Solitude", detail: "First Discovery", tag: "city" },
      { kind: "location", gameDate: "22 Last Seed, 4E 201", title: "Dragonborn Gallery", detail: "First Discovery", tag: "city" },
      { kind: "adventure", gameDate: "25 Last Seed, 4E 201", title: "The Way of the Voice", detail: "Quest Completed", tag: "completed" },
      { kind: "location", gameDate: "1 Hearthfire, 4E 201", title: "Frostflow Lighthouse", detail: "First Discovery", tag: "coast" },
      { kind: "location", gameDate: "3 Hearthfire, 4E 201", title: "Alftand Glacial Ruins", detail: "First Discovery", tag: "dwemer" }
    ]
  }
};
/* ==================== [END OF PART 14 / 14] ==================== */
