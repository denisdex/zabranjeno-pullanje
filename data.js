// Podaci ekipe Zaprešić Horde. Ovo je jedino mjesto koje se mijenja kod ažuriranja:
// promijeni vrijednost, pa ponovno objavi stranicu (link ostaje isti).
window.HORDE = {
  ekipa: "Zaprešić Horde",
  guild: "Kafana na Balkanu",
  azurirano: "2026-11-20",

  // Vremena u UTC. Studeni je CET (UTC+1).
  // Rezervacija imena: do 3. 11. 2026. u 23:59 po Zagrebu.
  // Launch: Blizzard najavio 4. 11. u 15:00 PST, što je ponoć 4./5. 11. po Zagrebu.
  datumi: {
    rezervacijaOd: "2026-10-27T00:00:00+01:00",
    rezervacijaDo: "2026-11-03T23:59:00+01:00",
    launch: "2026-11-05T00:00:00+01:00",
    prviRaid: "2026-12-09T00:00:00+01:00"
  },

  discord: "https://discord.gg/jMuagAt9h",
  // armory: odakle skripte/armory.py vuče level, talente i opremu (realm upisati nakon launcha, vidi skripte/README.md)
  armory: { regija: "eu", realm: "" },
  // imena guild rangova (Blizzard API daje samo broj, 0 = Guild Master); upiši kako se zovu u igri
  guildRangovi: { 0: "Guild Master" },
  serverZona: "Europe/Paris",

  // intro: fora za svakog igrača u roster revealu (puni intro, prvi ulazak u danu); lagano i na račun igre
  intro: {
    fore: {
      Pero: "Charge prvo, pitanja poslije.",
      Niksa: "Ako umreš, to je bilo namjerno.",
      Venos: "Medvjed, mačka ili drvo. Ovisi o pullu.",
      "Žuga": "Stealth? Ne. Samo kasni.",
      Dex: "Mrtav je već. Ne može gore."
    },
    // montaža prije rostera: službeni kadrovi (izvori u assets/cinematic/IZVORI.md), oznaka iznad, natpis kao u traileru
    kadrovi: [
      { slika: "assets/cinematic/skyborne.jpg", oznaka: "New Horizons", natpis: "Azeroth se budi." },
      { slika: "assets/cinematic/sylvanas.jpg", oznaka: "Sylvanas Windrunner", natpis: "Mrtvi ne miruju." },
      { slika: "assets/cinematic/forsaken-paladin.jpg", oznaka: "Forsaken paladin", natpis: "Ni Svjetlo ih nije zaboravilo." },
      { slika: "assets/cinematic/horda-key-art.jpg", oznaka: "World of Warcraft: Forever", natpis: "Horda se skuplja." }
    ]
  },

  // Wall of Shame (smrti, smrti u dungeonu, need rollovi) i gold: gold API ne daje pa ga nema; smrti dolaze iz igre (data/likovi.json)

  // kino: videi u sekciji Kino na dnu stranice, redom kako stoje; novi mini video = novi red
  // { id (jedinstven), naslov, opis (jedna rečenica), trajanje ("m:ss"), poster (16:9, assets/kino/), url }
  // url se otvara u overlayu preko cijelog ekrana (stranica javi kraj porukom { zp: "kraj" }); bez url-a pušta intro weba
  kino: [
    { id: "zapresic", naslov: "Zaprešić → Azeroth", opis: "Noć u Zaprešiću, pet upaljenih ekrana i put u Azeroth.", trajanje: "0:56", poster: "assets/kino/zapresic.jpg", url: "zapresic.html?odmah&embed" },
    { id: "intro", naslov: "Intro", opis: "Žeravica, grb, kadrovi iz Forevera i ekipa jedan po jedan, svatko u svom kraju Azerotha.", trajanje: "0:34", poster: "assets/kino/intro.jpg", url: null }
  ],

  // achievementi: novi (koje posjetitelj još nije vidio) iskaču kao tost dolje u sredini, jedan po jedan
  // { id (jedinstven, ne mijenja se), naziv, opis, datum (GGGG-MM-DD), igraci: tko ga je dobio }
  achievementi: [
    { id: "web-online", naziv: "Web online", opis: "Ekipa ima svoju stranicu.", datum: "2026-10-29", igraci: ["Pero", "Niksa", "Karken", "Žuga", "Dex"] },
    { id: "ime-guilda", naziv: "Guild ima ime", opis: "Od sad smo Zabranjeno pullanje. Tabard još čeka gold.", datum: "2026-10-29", igraci: ["Pero", "Niksa", "Karken", "Žuga", "Dex"] },
    { id: "novo-ime-guilda", naziv: "Novo ime", opis: "Guild se sad zove Kafana na Balkanu. Niksa je GM, ekipa je na broju.", datum: "2026-11-06", igraci: ["Pero", "Niksa", "Karken", "Žuga", "Dex"] },
    { id: "imena-rezervirana", naziv: "Imena rezervirana", opis: "Niksa, Žuga i Dex imaju likove potvrđene u igri: Saman Saulic, Nikola Roguevic, Arsen Deadic.", datum: "2026-10-29", igraci: ["Niksa", "Žuga", "Dex"] }
  ],

  // hallOfFame: bivši članovi ekipe, sekcija Hall of Fame ispod Ekipe (statično, bez API-ja)
  // { igrac, lik, klasa, rasa, level (zadnji u ekipi), foto, boja, titula, od, do (GGGG-MM-DD), tekst }
  hallOfFame: [
    { igrac: "Karken", lik: "Janica Frostelich", klasa: "Mage", rasa: "Troll", level: 18, foto: "assets/likovi/janica-frostelic.jpg", boja: "#55D98B",
      titula: "Počasni član · u mirovini", od: "2026-10-29", do: "2026-11-30",
      tekst: "U ekipi od prvog dana. Voda za sve, Polymorph za svaki pull i Frost Nova kad zagusti. Mjesto u kafani ostaje." }
  ],

  // level: 0 do 60
  // foto: portret iz assets/likovi/ ili null (tada stoji zamjenski grb klase dok netko ne pošalje screenshot)
  // gold: koliko lik ima (cijeli goldi); profesije i skill su u profesije.json
  // zadaci: { naziv, od, do (level raspon), gotovo }; na profilu se prikazuju oni za trenutni level lika
  // profil: build, oprema i ciljevi za stranicu lika (#lik/ime-lika); plan: true = još nije stvaran build iz igre
  //   talenti: bodovi u tri stabla redom kako ih igra slaže
  //   vodic: { naziv, url, izvor, tocke: [kratke rečenice] } = vanjski guide za levelanje, link i sažetak na profilu
  //   oprema i ciljevi: { slot, ime, kvaliteta: poor|common|uncommon|rare|epic|legendary, ikona (Wowhead ikona, npr. "inv_axe_09"), wowhead (ID itema), izvor }
  // oci: položaji očiju na fotki u postocima [[x, y], [x, y]] za sjaj (samo Undead), inače izostavi
  // boja: boja igrača (#rrggbb) umjesto boje klase, na webu i u cinematicu; u ekipi je svaka klasa jedan igrač
  // siroka: široki kadar (16:9) za zaglavlje profila u ladici i veliku sliku u introu; ociSiroka: oči na njemu, kao oci
  // fokus: [x, y] glave na širokom kadru u postocima; intro po njemu reže sliku i vodi Ken Burns, a avatari izrezuju glavu
  //   uz siroka "<lik>-wide.jpg" ide i zamućena "<lik>-hero.jpg" (960 px) za pozadinu heroja
  // portret (foto) je 720×960 izrez iz istog kadra; oci i ociSiroka već uračunavaju 4 % povećanja slike na kartici
  // imena: gdje se govori o ljudima piše igrac (Pero, Niksa, Venos, Žuga, Dex); lik samo kao naslov kartice/profila i u kontekstu igre
  igraci: [
    { igrac: "Niksa",   lik: "Saman Saulic",    klasa: "Shaman",  rasa: "Orc",    uloga: "Healer",     level: 45, foto: "assets/likovi/saman-saulic.jpg",
      siroka: "assets/likovi/saman-saulic-wide.jpg", fokus: [50, 23],
      // savjeti po levelu, u profilu u bloku "Što sad"
      trikovi: [
        { od: 10, do: 30, tekst: "Lightning Shield prije pulla, Earth Shock prekida castere (geomancere, shamane)." },
        { od: 10, do: 40, tekst: "Heal tek kad tank padne ispod pola: mana je skuplja od overhealinga." },
        { od: 10, do: 40, tekst: "U grupi Strength of Earth ili Stoneskin totem, Searing Totem samo solo." },
        { od: 28, do: 32, tekst: "Reincarnation na 30: uvijek nosi Ankh u torbi." }
      ],
      zadaci: [
        { naziv: "Skinning i Mining (stanje u igri); Earth totem quest na 4", od: 1, do: 10, gotovo: false },
        { naziv: "Fire totem quest na 10", od: 10, do: 12, gotovo: false },
        { naziv: "Kožu šalji Žugi za Leatherworking, rudu spremaj ili na AH", od: 10, do: 40, gotovo: false },
        { naziv: "Water totem quest (Call of Water) na 20", od: 20, do: 22, gotovo: false },
        { naziv: "Air totem quest (Call of Air) na 30", od: 30, do: 32, gotovo: false },
        { naziv: "Dual spec: Resto za grupu", od: 40, do: 42, gotovo: false },
        { naziv: "Višak kože i rude na AH", od: 40, do: 60, gotovo: false },
        { naziv: "Devilsaur Leather iz Un'Gora šalji Žugi: Gauntlets i Leggings za Pera i Žugu", od: 50, do: 60, gotovo: false }
      ],
      profil: {
        specka: "Enhancement", talenti: [0, 31, 20], plan: true,
        opisBuilda: "Enhancement do Stormstrikea za leveling, Restoration za jače healove u dungeonima. Na 40 dual spec: čisti Resto za grupu.",
        oprema: [],
        ciljevi: [
          { ime: "Arcanite Reaper", slot: "Main Hand", kvaliteta: "rare", ikona: "inv_axe_09", wowhead: 12784, izvor: "Blacksmithing", gotovo: false },
          { ime: "Savage Gladiator Chain", slot: "Chest", kvaliteta: "epic", ikona: "inv_chest_chain_15", wowhead: 11726, izvor: "Blackrock Depths", gotovo: false },
          { ime: "Devilsaur Gauntlets", slot: "Hands", kvaliteta: "rare", ikona: "inv_gauntlets_26", wowhead: 15063, izvor: "Leatherworking", gotovo: false },
          { ime: "Cape of the Black Baron", slot: "Back", kvaliteta: "rare", ikona: "inv_misc_cape_20", wowhead: 13340, izvor: "Stratholme", gotovo: false },
          { ime: "Hand of Justice", slot: "Trinket", kvaliteta: "rare", ikona: "inv_jewelry_talisman_01", wowhead: 11815, izvor: "Blackrock Depths", gotovo: false },
          { ime: "Blackhand's Breadth", slot: "Trinket", kvaliteta: "rare", ikona: "inv_misc_armorkit_09", wowhead: 13965, izvor: "Upper Blackrock Spire", gotovo: false }
        ],
        biljeske: "Healer grupe. Kad kaže mana, svi stanu."
      } },
    { igrac: "Pero",    lik: "Melee Kitic",      klasa: "Warrior", rasa: "Orc",    uloga: "Melee DPS",  level: 36, foto: "assets/likovi/melee-kitic.jpg", boja: "#D9853B",
      siroka: "assets/likovi/melee-kitic-wide.jpg", fokus: [49.5, 33],
      // savjeti po levelu, u profilu u bloku "Što sad"
      trikovi: [
        { od: 10, do: 30, tekst: "Charge, Rend, pa Heroic Strike samo kad imaš viška Ragea." },
        { od: 10, do: 40, tekst: "Warrior nema heal: bandage i hrana nakon svakog većeg pulla." },
        { od: 12, do: 40, tekst: "Overpower odmah kad meta dodgea, Thunder Clap na dvije ili više meta, Hamstring na bjegunce." },
        { od: 10, do: 60, tekst: "Spori dvoručnjak (3.3+) udara jače po udarcu, a Heroic Strike i Overpower na to dodaju." }
      ],
      zadaci: [
        { naziv: "Mining (stanje u igri); drugo mjesto za profesiju još je slobodno", od: 1, do: 10, gotovo: false },
        { naziv: "Defensive Stance quest na 10 kod Warrior trenera", od: 10, do: 12, gotovo: false },
        { naziv: "Rudu i barove spremaj ili prodaj na AH", od: 10, do: 40, gotovo: false },
        { naziv: "Copper i Tin barovi na AH dok nitko nema Engineering ni Blacksmithing", od: 20, do: 40, gotovo: false },
        { naziv: "Berserker Stance quest na 30", od: 30, do: 32, gotovo: false },
        { naziv: "Hand of Justice i Savage Gladiator Chain iz BRD-a", od: 50, do: 60, gotovo: false },
        { naziv: "Arcanite Reaper: Arcanite bar s Alchemy transmutea ili s AH-a", od: 58, do: 60, gotovo: false }
      ],
      profil: {
        specka: "Arms 2H", talenti: [31, 20, 0], plan: true,
        opisBuilda: "Arms do Mortal Strikea, ostatak u Fury za crit i Rage. Dvoručno oružje, najlakši leveling za Warriora.",
        oprema: [],
        ciljevi: [
          { ime: "Arcanite Reaper", slot: "Main Hand", kvaliteta: "rare", ikona: "inv_axe_09", wowhead: 12784, izvor: "Blacksmithing", gotovo: false },
          { ime: "Lionheart Helm", slot: "Head", kvaliteta: "epic", ikona: "inv_helmet_36", wowhead: 12640, izvor: "Blacksmithing", gotovo: false },
          { ime: "Savage Gladiator Chain", slot: "Chest", kvaliteta: "epic", ikona: "inv_chest_chain_15", wowhead: 11726, izvor: "Blackrock Depths", gotovo: false },
          { ime: "Devilsaur Gauntlets", slot: "Hands", kvaliteta: "rare", ikona: "inv_gauntlets_26", wowhead: 15063, izvor: "Leatherworking", gotovo: false },
          { ime: "Devilsaur Leggings", slot: "Legs", kvaliteta: "rare", ikona: "inv_pants_wolf", wowhead: 15062, izvor: "Leatherworking", gotovo: false },
          { ime: "Cape of the Black Baron", slot: "Back", kvaliteta: "rare", ikona: "inv_misc_cape_20", wowhead: 13340, izvor: "Stratholme", gotovo: false },
          { ime: "Hand of Justice", slot: "Trinket", kvaliteta: "rare", ikona: "inv_jewelry_talisman_01", wowhead: 11815, izvor: "Blackrock Depths", gotovo: false },
          { ime: "Blackhand's Breadth", slot: "Trinket", kvaliteta: "rare", ikona: "inv_misc_armorkit_09", wowhead: 13965, izvor: "Upper Blackrock Spire", gotovo: false }
        ],
        biljeske: "Kao DPS ne pulla. Kad Dex nije tu, Warrior je rezervni tank."
      } },
    { igrac: "Venos", lik: "Venos Xx", klasa: "Druid", rasa: "Tauren", uloga: "Melee DPS", level: 54, foto: "assets/likovi/venos-xx.jpg",
      siroka: "assets/likovi/venos-xx-wide.jpg", fokus: [50, 28],
      // u ekipi od 30. 11. 2026. umjesto Karkena; level, talenti, oprema i profesije dolaze iz igre (data/likovi.json)
      trikovi: [
        { od: 40, do: 60, tekst: "Innervate na Niksu kad heal ostane bez mane, Rebirth na onoga tko je pao bitan." },
        { od: 40, do: 60, tekst: "Remove Curse i Abolish Poison: druid čisti grupu od curseva i otrova." }
      ],
      zadaci: [],
      profil: {
        specka: "", talenti: [0, 0, 0], plan: true,
        opisBuilda: "Build se puni iz igre.",
        oprema: [],
        ciljevi: [],
        biljeske: "Novi u ekipi, zamijenio Karkena."
      } },
    { igrac: "Žuga",    lik: "Nikola Roguevic",  klasa: "Rogue",   rasa: "Undead", uloga: "Melee DPS",  level: 40, foto: "assets/likovi/nikola-roguevic.jpg",
      siroka: "assets/likovi/nikola-roguevic-wide.jpg", fokus: [47, 15.5],
      // savjeti po levelu, u profilu u bloku "Što sad"
      trikovi: [
        { od: 10, do: 30, tekst: "Sinister Strike do 4–5 combo pointa, pa Slice and Dice na dužim borbama, Eviscerate na kraju." },
        { od: 10, do: 40, tekst: "Kick za castere, Gouge pa bandage kad zagusti." },
        { od: 10, do: 20, tekst: "Do poisona (20) Sharpening Stone na oružje." },
        { od: 10, do: 60, tekst: "Sprint i Vanish su za bijeg cijele ekipe, ne samo za tebe: javi prije." }
      ],
      zadaci: [
        { naziv: "Skinning i Leatherworking (stanje u igri)", od: 1, do: 10, gotovo: false },
        { naziv: "Sap na humanoide prije svakog pulla, kad Dex kaže", od: 10, do: 20, gotovo: false },
        { naziv: "Armor kitovi za ekipu; kožu dobivaš i od Nikse", od: 10, do: 40, gotovo: false },
        { naziv: "Poisons quest na 20", od: 20, do: 22, gotovo: false },
        { naziv: "Lockpicking za škrinje u dungeonima", od: 30, do: 40, gotovo: false },
        { naziv: "Mask of the Unforgiven, Cadaverous Armor i Devilsaur set", od: 50, do: 60, gotovo: false }
      ],
      profil: {
        specka: "Combat Swords", talenti: [15, 31, 5], plan: true,
        opisBuilda: "Combat s mačevima do Adrenaline Rusha, Assassination za crit i Ruthlessness. Stabilan DPS bez puno skrivanja.",
        oprema: [],
        ciljevi: [
          { ime: "Mask of the Unforgiven", slot: "Head", kvaliteta: "rare", ikona: "inv_misc_bandana_01", wowhead: 13404, izvor: "Stratholme", gotovo: false },
          { ime: "Cadaverous Armor", slot: "Chest", kvaliteta: "rare", ikona: "inv_chest_leather_03", wowhead: 14637, izvor: "Scholomance", gotovo: false },
          { ime: "Devilsaur Gauntlets", slot: "Hands", kvaliteta: "rare", ikona: "inv_gauntlets_26", wowhead: 15063, izvor: "Leatherworking", gotovo: false },
          { ime: "Devilsaur Leggings", slot: "Legs", kvaliteta: "rare", ikona: "inv_pants_wolf", wowhead: 15062, izvor: "Leatherworking", gotovo: false },
          { ime: "Cape of the Black Baron", slot: "Back", kvaliteta: "rare", ikona: "inv_misc_cape_20", wowhead: 13340, izvor: "Stratholme", gotovo: false },
          { ime: "Hand of Justice", slot: "Trinket", kvaliteta: "rare", ikona: "inv_jewelry_talisman_01", wowhead: 11815, izvor: "Blackrock Depths", gotovo: false },
          { ime: "Blackhand's Breadth", slot: "Trinket", kvaliteta: "rare", ikona: "inv_misc_armorkit_09", wowhead: 13965, izvor: "Upper Blackrock Spire", gotovo: false }
        ],
        biljeske: "Sap na drugi target prije pulla, kad Dex kaže."
      } },
    { igrac: "Dex",     lik: "Arsen Deadic",     klasa: "Paladin", rasa: "Undead", uloga: "Tank",       level: 33, foto: "assets/likovi/arsen-deadic.jpg",
      siroka: "assets/likovi/arsen-deadic-wide.jpg", fokus: [49, 28],
      // savjeti po levelu, u profilu u bloku "Što sad"
      trikovi: [
        { od: 10, do: 30, tekst: "Seal, Judgement, pa odmah novi seal: Judgement troši seal." },
        { od: 10, do: 40, tekst: "Blessing of Might na Pera i Žugu, Wisdom na Niksu i Venosa." },
        { od: 10, do: 40, tekst: "Devotion Aura u dungeonu, Retribution Aura solo." },
        { od: 10, do: 60, tekst: "Lay on Hands kad healer ili ti padnete nisko; Divine Shield ruši aggro, ne koristi ga kao tank osim za wipe." },
        { od: 42, do: 60, tekst: "Solo: Seal of the Crusader, Judgement jednom, pa Seal of Righteousness i Judgement na cooldown. Command ili Righteousness, ne oba." },
        { od: 42, do: 60, tekst: "Cleanse skida magic, poison i disease (Purify više ne treba). Curse ne možeš skinuti: to rade mage i druid." },
        { od: 45, do: 60, tekst: "Prije pulla pogledaj PallyPower: crven gumb znači da fali aura, seal, Righteous Fury ili nečiji blessing." },
        { od: 45, do: 60, tekst: "Cell: desni klik na okvir baci Cleanse, Shift/Ctrl + desni heal. Ljubičast okvir je curse, javi mageu ili druidu." },
        { od: 60, do: 60, tekst: "Prot jedna meta: Seal of Fury upaljen, Judgement čim se otvori (to je i taunt, domet 10 m), Holy Shield, Holy Strike, Exorcism na undead i demone, Consecration ako ima mane." },
        { od: 60, do: 60, tekst: "Prot pack: Consecration pod skupljene mobove (puna šteta na prva 4), Holy Shield, pa Judgement na onog kojeg DPS prvi tuče." },
        { od: 60, do: 60, tekst: "Nemaš interrupt ni AoE taunt: opasan cast prekidaš samo Hammer of Justice." },
        { od: 60, do: 60, tekst: "Templar's Bulwark i Divine Shield dijele Forbearance: iza Bulwarka ide Lay on Hands, ne bubble." },
        { od: 60, do: 60, tekst: "Cilj je 440 Defensea: tada te raid boss više ne može critati. Tek onda hit, pa Stamina i block." }
      ],
      zadaci: [
        { naziv: "Mining for Dummies quest u startnoj zoni, pa Mining i Herbalism; Righteous Fury u svakom dungeonu", od: 1, do: 10, gotovo: false },
        { naziv: "Redemption: prvi paladin class quest na 12", od: 12, do: 14, gotovo: false },
        { naziv: "Ragefire Chasm oko 15: Hidden Enemies daje oružje", od: 14, do: 18, gotovo: false },
        { naziv: "Jedini pullaš: nauči put kroz Ragefire i Wailing Caverns", od: 10, do: 20, gotovo: false },
        { naziv: "Seal of Command na 22 i spori dvoručnjak, 3.3 ili sporiji", od: 20, do: 24, gotovo: false },
        { naziv: "Wolfsbane class quest iz The Sepulchera prije Deadminesa, BFD-a i SFK-a", od: 20, do: 30, gotovo: false },
        { naziv: "Skupljaj tank opremu (štit, Stamina) za drugi spec", od: 30, do: 40, gotovo: false },
        { naziv: "Summon Warhorse i Unsealed Wrath odmah na 40", od: 40, do: 41, gotovo: false },
        { naziv: "Dual spec: Protection tank i Retribution; od sad i Intellect", od: 40, do: 42, gotovo: true },
        { naziv: "Tankaj devilsaure u Un'Goru, Niksa skina, koža ide Žugi", od: 40, do: 60, gotovo: true },
        { naziv: "Un'Goro iz Marshal's Refugea", od: 50, do: 53, gotovo: true },
        { naziv: "Felwood iz Bloodvenom Posta, usput Mithril; pa Winterspring ili Western Plaguelands oko 55", od: 52, do: 56, gotovo: false },
        { naziv: "BS 186–200: Heavy Mithril Gauntlet (6 Mithril Bar + 4 Mageweave), oko 85 Mithril Bar i 56 Mageweavea", od: 50, do: 56, gotovo: false },
        { naziv: "Mining: bodove daju samo žile (topljenje Mithrila i Truesilvera u Foreveru ne daje bod); na 200 Artisan Mining 5 g, na 250 Smelt Thorium 2 g, oboje kod Breka Stonehoofa (Thunder Bluff 34.5, 57.5), Makarua (Orgrimmar 73, 26.7) ili Pikklea (Gadgetzan 51, 28)", od: 50, do: 56, gotovo: false },
        { naziv: "BS 200: Artisan Blacksmithing kod Brikka Keencrafta u Booty Bayu, inače staješ na 225", od: 50, do: 58, gotovo: false },
        { naziv: "BS 200: Armorsmith quest kod Okothosa Ironragera (Orgrimmar 79.8, 23.8): 4 Ornate Mithril Helm, 2 Boots, 1 Breastplate", od: 50, do: 58, gotovo: false },
        { naziv: "BS 200–225: kod Brikka Keencrafta (Booty Bay) Artisan 5 g, Mithril Plate Pants (12 Mithril Bar) do 205, pa Mithril Coif ili Heavy Mithril Breastplate (16 Mithril Bar)", od: 50, do: 58, gotovo: false },
        { naziv: "BS 225–240: opet kod Brikka: Heavy Mithril Boots (14 Mithril Bar + 4 Thick Leather) i Dense Sharpening Stone (1 Dense Stone) do 235; iznad 240 trebaju planovi iz dropa ili questa (Thorium Belt/Bracers s AH-a)", od: 52, do: 60, gotovo: true },
        { naziv: "BS 245–260 s vlastitim Thoriumom: questaj Un'Goro, Burning Steppes i Felwood i usput kopaj; Mining 250, topi Thorium, Blue Power Crystal skupljaj s kristala u Un'Gorou; Thorium Bracers narančasti do 250, žuti do 260 (oko 17 komada, 204 Thorium Bara)", od: 54, do: 60, gotovo: true },
        { naziv: "A Taste of Flame: molt Cyrusu (Burning Steppes 94.8, 31.6), pa Bael'Gar u BRD-u", od: 52, do: 58, gotovo: false },
        { naziv: "The Knight of Mourning (Tirisfal 17.5, 67.5), pa The Reliquary of Tyr; solo oko 56", od: 55, do: 60, gotovo: false },
        { naziv: "Paladin questovi na 60: Due Sacrifice, Exorcising Terrordale, Justice and Retribution (epski konj)", od: 60, do: 60, gotovo: true },
        { naziv: "Pre-raid BiS lista s profila, Lionheart Helm kao cilj", od: 58, do: 60, gotovo: true },
        { naziv: "Mining do 300 u Winterspringu: Thorium krug od /way 55.7 44.3, od 275 Rich Thorium u špiljama Winterfall (68.6 37.4), Mazthoril (55.7 51.6) i Darkwhisper (59.5 77.6); Potion of Winterspring Shrouding prije špilje", od: 60, do: 60, gotovo: false },
        { naziv: "BS 275–300: Thorium Leggings (26 Thorium Bar i 4 Red Power Crystal po komadu), od 250 Thorium topiš sam", od: 60, do: 60, gotovo: false },
        { naziv: "Durotar Supply (Gor'mak i Dokimi, Crossroads): Friendly za Warder's Pauldrons, Honored za Waistguard, Wristguards i Sabatons", od: 60, do: 60, gotovo: false },
        { naziv: "LBRS: Seal of Ascension (Unadorned Seal i tri gema), pa ključ kod Emberstrifea i UBRS za Draconian Deflector, Gyth's Skull i Mastersmith's Hammer", od: 60, do: 60, gotovo: false },
        { naziv: "Tarnished Undermine Reali kod Pix Xizzixa (Booty Bay): Ring of Awareness 75, Libram of Law 50, Defender's Grip Stabilizer 125", od: 60, do: 60, gotovo: false },
        { naziv: "Hyjal solo: lanac za Horn of Ve'han (Ketharas), usput rep s Guardians of Hyjal, Watchersima i Barkskin Burrowom", od: 60, do: 60, gotovo: false },
        { naziv: "Scholomance (Deathbone, Band of the Steadfast Hero), Stratholme Live (Legplates of Vigilance), DM North tribute (Redoubt Cloak), BRD (Force of Will)", od: 60, do: 60, gotovo: false },
        { naziv: "Charger gotov 18. 12.", od: 60, do: 60, gotovo: true }
      ],
      profil: {
        specka: "Protection (tank)", talenti: [0, 35, 16], plan: true,
        opisBuilda: "Na 60 dual spec: Protection 0/35/16 za grupu i raid (set Team), Retribution 12/8/31 za solo i farmu (set Solo). Prot bez Anticipation 5/5 nema 440 Defensea. Leveling vodič ispod ostaje za referencu.",
        vodic: { naziv: "Paladin Leveling Guide 1–60", url: "https://mobalytics.gg/wow-forever/classes/paladin-leveling-guide", izvor: "Mobalytics · yumytv · 2. 11. 2026.",
          uvod: "Ret za levelanje: jaki udarci oružjem, seali, Judgement i Holy Strike, puno izdržljivosti pa malo sjedenja. S Retom se može tankati i healati dungeone; na 60 prelaziš na pravi tank ili heal build.",
          snage: ["Može tank, heal ili DPS", "Jaki buffovi za grupu i hitne tipke (Lay on Hands, Divine Shield, Blessing of Protection)", "Besplatan mount na 40"],
          slabosti: ["Spor, nema skok do mete", "Solo ubija sporije od prosjeka", "Aure i blessinge treba dogovarati s ekipom"],
          // talenti redom po levelima (Mobalytics, provjereno 5. 11. 2026.), prikazuju se u "Trenutni build"
          //   bodovi = koliko levela pokriva raspon; stablo = tab u igri; max = rangovi talenta; ikona = Wowhead ikona
          talentiPut: [
            { od: 10, do: 14, ime: "Deflection", stablo: "Retribution", max: 5, ikona: "ability_parry" },
            { od: 15, do: 17, ime: "Conviction", stablo: "Retribution", max: 3, ikona: "spell_holy_retributionaura" },
            { od: 18, do: 19, ime: "Improved Judgement", stablo: "Retribution", max: 2, ikona: "spell_holy_righteousfury" },
            { od: 20, do: 21, ime: "Pursuit of Justice", stablo: "Retribution", max: 2, ikona: "spell_holy_persuitofjustice" },
            { od: 22, do: 22, ime: "Seal of Command", stablo: "Retribution", max: 1, ikona: "ability_warrior_innerrage", kljucno: true },
            { od: 23, do: 24, ime: "Sanctified Judgement", stablo: "Retribution", max: 3, ikona: "ability_paladin_judgementblue" },
            { od: 25, do: 27, ime: "Two-Handed Weapon Specialization", stablo: "Retribution", max: 3, ikona: "inv_hammer_04" },
            { od: 28, do: 28, ime: "Sacred Arbiter", stablo: "Retribution", max: 1, ikona: "inv_sword_08" },
            { od: 29, do: 29, ime: "Sanctified Judgement", stablo: "Retribution", max: 3, ikona: "ability_paladin_judgementblue" },
            { od: 30, do: 32, ime: "Vengeance", stablo: "Retribution", max: 3, ikona: "ability_racial_avatar" },
            { od: 33, do: 33, ime: "Repentance", stablo: "Retribution", max: 1, ikona: "spell_holy_prayerofhealing" },
            { od: 34, do: 34, ime: "Benediction", stablo: "Retribution", max: 5, ikona: "spell_frost_windwalkon" },
            { od: 35, do: 39, ime: "Champion of the Light", stablo: "Retribution", max: 5, ikona: "ability_paladin_enlightenedjudgements" },
            { od: 40, do: 40, ime: "Unsealed Wrath", stablo: "Retribution", max: 1, ikona: "spell_holy_blessedresillience", kljucno: true },
            { od: 41, do: 45, ime: "Divine Strength", stablo: "Holy", max: 5, ikona: "ability_golemthunderclap" },
            { od: 46, do: 47, ime: "Reverence", stablo: "Holy", max: 2, ikona: "spell_holy_divineillumination" },
            { od: 48, do: 52, ime: "Improved Seals", stablo: "Holy", max: 5, ikona: "ability_thunderbolt" },
            { od: 53, do: 57, ime: "Divine Intellect", stablo: "Protection", max: 5, ikona: "spell_nature_sleep" },
            { od: 58, do: 60, ime: "Precision", stablo: "Protection", max: 3, ikona: "ability_rogue_ambush" }
          ],
          rotacija: [
            { faza: "1–19", tocke: [
              "Stalno upaljeno: Retribution Aura, Blessing of Might, Seal of Righteousness.",
              "Judgement i Holy Strike na cooldown, između auto-attack; seal obnovi kad padne.",
              "Jedan po jedan mob, više njih na ovim levelima ne isplati se."] },
            { faza: "20–39", tocke: [
              "Retribution Aura stalno; Blessing of Might, a Blessing of Wisdom kad ti mana počne usporavati.",
              "Mob koji živi 20+ sekundi: Seal of the Crusader > Judgement, pa Seal of Command.",
              "Exorcism na undead i demone, Consecration na 3+ moba.",
              "Judgement i Holy Strike na cooldown, po mogućnosti zajedno.",
              "Hammer of Justice prije Judgementa sa Seal of Command: više štete na omamljenog.",
              "Skoro mrtvog moba dovrši auto-attackom: mana se puni tek 5 s nakon zadnjeg casta."] },
            { faza: "40+", tocke: [
              "Retribution Aura i Blessing of Wisdom stalno.",
              "Duži fight: Seal of the Crusader > Judgement, pa Seal of Command.",
              "Exorcism na undead i demone, Consecration na 3+, Judgement i Holy Strike na cooldown.",
              "Na 3 stacka Unsealed Wrath prebaci na Seal of Righteousness i udari da ih potrošiš, pa natrag na Seal of Command.",
              "Ako je mob nisko, ostani na Seal of Righteousness i dovrši ga auto-attackom."] }
          ],
          leveli: [
            { faza: "1–10", tekst: "Učiš osnovne skillove i tučeš mob po mob. Seal of Righteousness, Retribution Aura i Blessing of Might uvijek gore, Holy Strike i Judgement na cooldown. U startnoj zoni napravi quest za Mining for Dummies: Mining učiš bez odlaska u grad." },
            { faza: "10–20", tekst: "Dobivaš većinu bitnih skillova. Koristi Divine Protection, Lay on Hands i Blessing of Protection na teškim mobovima, da se navikneš prije nego postane opasno. Na 12 class quest za Redemption kod trenera u gradu. Oko 15 prvi dungeon: Ragefire Chasm, quest Hidden Enemies daje dobro oružje." },
            { faza: "20–39", tekst: "Na 20 stižu Consecration i Seal of Command; Consecration je skup, štedi ga za 3+ moba. Uz Seal of Command uvijek oružje brzine 3.3 ili sporije, a Hammer of Justice pojača udarac. U ranim 20-ima class quest za Wolfsbane iz The Sepulchera: vodi kroz Deadmines, Blackfathom Deeps i Shadowfang Keep, pa ga uzmi prije tih dungeona." },
            { faza: "40+", tekst: "Na 40 kod trenera odmah Summon Warhorse: besplatan mount, spell u spellbooku. Stiže i Unsealed Wrath: dok udaraš sa Seal of Command skupljaš do 3 stacka, na 3 prebaci na Seal of Righteousness i udari, pa natrag. Guide za više levele dopunjuje se kad se otkriju questovi." }
          ],
          statovi: [
            { ime: "Šteta oružja", tekst: "Najvažnije. Spor dvoručnjak, brzina 3.3 ili više; brže samo ako ima 15 % više DPS-a." },
            { ime: "Stamina i Spirit", tekst: "Više HP-a i brža mana i HP između fightova, manje sjedenja." },
            { ime: "Intellect (od 40)", tekst: "Kad je Champion of the Light pun, Intellect daje i spell power, crit i manu." },
            { ime: "Strength i Spell Power", tekst: "Šteta, ali ne na račun Stamine i Spirita." },
            { ime: "Healing i Agility", tekst: "Lijepo imati, nije prioritet." },
            { ime: "Crit, Hit, Mp5", tekst: "Odlični, ali rijetki do 60: 1 % hita ili crita vrijedi otprilike 8–10 Strengtha." }
          ],
          potrosno: [
            "Hrana s buffom uvijek: većina daje 5 % više XP-a.",
            "Bandage (First Aid): HP bez trošenja mane, radi i u Divine Shieldu.",
            "Mana drinkovi, puno ako healaš dungeon.",
            "Healing i mana potioni: viši leveli često jeftino na AH.",
            "Sharpening stoneovi i Weightstoneovi (Blacksmithing) za oružje.",
            "Minor Wizard Oil: jeftin spell power za teške dijelove i dungeone."
          ],
          campfire: [
            "Campfire buff traje sat vremena; obnoviš ga minutom sjedenja kraj vatre.",
            "Paladin blessingi ne stackaju s istim campfire buffom: prvo pogledaj tko što ima.",
            "Sharpening Wheel: Strength. Lodestone pregazi Blessing of Might, pa tada daj Wisdom.",
            "Fish Bowl i Mana Well pregaze Blessing of Kings i Wisdom.",
            "Camp Tent daje rested XP (5 % levela): sjedni u tuđi šator u gradu."
          ],
          tocke: [
            "Raid-style party frameovi bliže sredini ekrana: lakši off-heal i buffovi.",
            "Svaki dungeon na svom levelu, sa svim questovima: XP i nagrade su ovdje jako jaki.",
            "Pally Power Forever ili EllesmereUI javljaju kad blessing, aura ili seal padne.",
            "Divine Shield i Blessing of Protection poništavaju pad: skači sa zepelina i litica.",
            "Mining: Find Minerals stalno upaljen, inače zaostaneš za rudom u zoni.",
            "Prvi Waylaid Crate: Journeyman Textiles predaj za veliku nagradu i jak recept."
          ] },
        oprema: [],
        ciljevi: [
          { ime: "Draconian Deflector", slot: "Shield", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/134966.jpg", wowhead: 12602, izvor: "UBRS, Drakkisath", gotovo: false },
          { ime: "Gyth's Skull", slot: "Head", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133125.jpg", wowhead: 12952, izvor: "UBRS, Gyth", gotovo: false },
          { ime: "Horn of Ve'han", slot: "Neck", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/134229.jpg", wowhead: 275736, izvor: "Hyjal, quest Work Well Done", gotovo: false },
          { ime: "Warder's Pauldrons", slot: "Shoulder", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/135034.jpg", wowhead: 250578, izvor: "Blacksmithing, Durotar Supply", gotovo: false },
          { ime: "Redoubt Cloak", slot: "Back", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133773.jpg", wowhead: 18495, izvor: "Dire Maul North, tribute", gotovo: false },
          { ime: "Deathbone Chestplate", slot: "Chest", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/132637.jpg", wowhead: 14624, izvor: "Scholomance", gotovo: false },
          { ime: "Warder's Wristguards", slot: "Wrist", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/132613.jpg", wowhead: 250583, izvor: "Blacksmithing, Durotar Supply", gotovo: false },
          { ime: "Deathbone Gauntlets", slot: "Hands", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/132962.jpg", wowhead: 14622, izvor: "Scholomance", gotovo: false },
          { ime: "Warder's Waistguard", slot: "Waist", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/132518.jpg", wowhead: 250573, izvor: "Blacksmithing, Durotar Supply", gotovo: false },
          { ime: "Legplates of Vigilance", slot: "Legs", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/134584.jpg", wowhead: 22328, izvor: "Stratholme Live", gotovo: false },
          { ime: "Warder's Sabatons", slot: "Feet", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/457760.jpg", wowhead: 250563, izvor: "Blacksmithing, Durotar Supply", gotovo: false },
          { ime: "Ring of Awareness", slot: "Finger", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133343.jpg", wowhead: 272409, izvor: "75 Tarnished Undermine Reala", gotovo: false },
          { ime: "Band of the Steadfast Hero", slot: "Finger", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133375.jpg", wowhead: 22331, izvor: "Scholomance, Kormok", gotovo: false },
          { ime: "Defender's Grip Stabilizer", slot: "Trinket", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/4620673.jpg", wowhead: 272440, izvor: "125 Tarnished Undermine Reala", gotovo: false },
          { ime: "Force of Will", slot: "Trinket", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133276.jpg", wowhead: 11810, izvor: "BRD, General Angerforge", gotovo: false },
          { ime: "Mastersmith's Hammer", slot: "Main Hand", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133043.jpg", wowhead: 18048, izvor: "UBRS, Goraluk", gotovo: false },
          { ime: "Libram of Law", slot: "Relic", kvaliteta: "rare", ikona: "https://render.worldofwarcraft.com/forever-eu/icons/56/133736.jpg", wowhead: 272435, izvor: "50 Tarnished Undermine Reala", gotovo: false }
        ],
        biljeske: "Tank grupe: jedini smije pullati. Righteous Fury uključen u dungeonu. Ciljevi su Prot pre-raid oprema za Barrow Deeps i Hyjal Summit (foreverstacks i Conquest Capped, 12. do 18. 12.)."
      } }
  ],

  // Rasponi iz Forevera (warcraft.wiki.gg, 29. 10. 2026.), samo ono što je Hordi blizu.
  // novo: dungeon koji je Forever dodao; odradeno: true kad ga ekipa prvi put očisti skupa
  // slika: putanja do slike dungeona (npr. "assets/dungeoni/wailing-caverns.jpg"), prikazuje se na kartici i u vodiču
  // vodic: kratki vodič za našu grupu (Vanilla 1.12 znanje; Forever je mogao mijenjati), otvara se na #dungeon/ime
  dungeoni: [
    { ime: "Ragefire Chasm",            gdje: "Orgrimmar", slika: "assets/dungeoni/ragefire-chasm.jpg",          od: 13, do: 19, odradeno: false,
      vodic: {
        ulaz: "Orgrimmar, Cleft of Shadow: spusti se u Cleft i prati tunel do lave. Najbliže moguće, Undead dolaze zeppelinom.",
        questovi: ["Searching for the Lost Satchel (Orgrimmar)", "Testing an Enemy's Strength (Orgrimmar)", "Slaying the Beast (Taragaman)", "Hidden Enemies (Thrallov lanac, nastavlja se ovdje)"],
        bossovi: [
          { ime: "Oggleflint", tekst: "Trogg vođa na početku, lagan. Dex pulla, ostali tek kad gleda u njega." },
          { ime: "Taragaman the Hungerer", tekst: "Fire Nova i Uppercut. Dex ga okrene od grupe, Niksa drži heal, melee iza leđa." },
          { ime: "Jergosh the Invoker", tekst: "Curse of Weakness i Immolate. Karken skida curse (Remove Lesser Curse), Pero i Žuga ga prekidaju." },
          { ime: "Bazzalan", tekst: "Poison i Sinister Strike. Niksa skida poison (Cure Poison)." }
        ],
        uloge: "Karken sheepa kultiste, Žuga sapa humanoide prije pulla. Troggovi dolaze u gomilama: Dex skuplja, ostali čekaju dva-tri udarca.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne trčati naprijed u lavu: troggovi se lančano pullaju.", "Lava peče i mrtve: obiđi je, ne skraćuj kroz nju."]
      } },
    { ime: "Ruins of Lordaeron",        gdje: "Undercity", slika: "assets/dungeoni/ruins-of-lordaeron.jpg",          od: 15, do: 22, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Ispod Undercityja (Tirisfal Glades). Dobar prvi dungeon za Undead stranu ekipe.", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } },
    { ime: "Wailing Caverns",           gdje: "Barrens", slika: "assets/dungeoni/wailing-caverns.jpg",            od: 19, do: 25, odradeno: false,
      vodic: {
        ulaz: "The Barrens, jugozapadno od Crossroadsa: špilja u brdu u obliku lica kod Lushwater Oasis. Ulaz u dungeon je duboko u špilji, iza raptora i druida.",
        questovi: ["Leaders of the Fang (Crossroads): odlične nagrade", "Serpentbloom (Apothecary, Crossroads)", "Trouble at the Docks", "Deviate Hides i Deviate Eradication (oaza ispred špilje)"],
        bossovi: [
          { ime: "Lady Anacondra", tekst: "Druid of the Fang: Sleep i Healing Touch. Pero i Žuga je prekidaju (Pummel, Kick), Niksa Earth Shockom." },
          { ime: "Lord Cobrahn", tekst: "Pretvara se u zmiju i baca poison. Niksa skida poison." },
          { ime: "Kresh", tekst: "Kornjača u vodi, lagana." },
          { ime: "Lord Pythas", tekst: "Healing Touch i Thunderclap. Prekidati heal." },
          { ime: "Skum", tekst: "Riba u vodi, Chained Bolt. Lagan." },
          { ime: "Lord Serpentis", tekst: "Zadnji Fang lord, Lightning Bolt i heal. Prekidati." },
          { ime: "Verdan the Everliving", tekst: "Velik, Grasping Vines udara cijelu grupu. Niksa healom prati." },
          { ime: "Mutanus the Devourer", tekst: "Nakon escorta Disciple of Naralex. Naralexov Terrify i Sleep: Dex drži aggro, ne razbježati se." }
        ],
        uloge: "Druidi Fanga lijeće i spavaju grupu: na svakom pullu tko god ima interrupt čeka njihov heal. Karken sheepa jednog druida.",
        loot: ["Mage: Crescent Staff (quest Leaders of the Fang)", "Rogue: Wingblade (quest Leaders of the Fang)", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne preskakati escort Naralexa, inače nema Mutanusa.", "Ne ići bez puta: špilja se lako izgubi, prati Dexa."]
      } },
    { ime: "Shadowfang Keep",           gdje: "Silverpine Forest", slika: "assets/dungeoni/shadowfang-keep.jpg",  od: 23, do: 29, odradeno: false,
      vodic: {
        ulaz: "Silverpine Forest, dvorac na brdu iznad Pyrewood Villagea, južno od Sepulchera.",
        questovi: ["Deathstalkers in Shadowfang (Sepulcher)", "The Book of Ur (Undercity)", "Arugal Must Die (Sepulcher)"],
        bossovi: [
          { ime: "Rethilgore", tekst: "Lagan. Nakon njega oslobodite Deathstalkere u ćelijama." },
          { ime: "Razorclaw the Butcher", tekst: "Fizički jak, Dex ga drži leđima od grupe." },
          { ime: "Baron Silverlaine", tekst: "Veil of Shadow smanjuje healanje. Brzo ga srušiti." },
          { ime: "Commander Springvale", tekst: "Paladin, lijeći se i štiti: Žuga i Pero prekidaju Holy Light." },
          { ime: "Odo the Blindwatcher", tekst: "Raste kad mu ljudi oko njega umiru: prvo ubijati wolfove, pa njega." },
          { ime: "Fenrus the Devourer", tekst: "Velik vuk, Toxic Saliva. Niksa skida poison." },
          { ime: "Wolf Master Nandos", tekst: "Doziva vukove. AoE od Janice dok Dex drži vukove." },
          { ime: "Archmage Arugal", tekst: "Teleportira se po sobi, Shadow Bolt i Arugal's Curse (lik postane worgen). Svi skupa, nitko ne bježi." }
        ],
        uloge: "Worgeni u gomilama: Karken Frost Nova pa Blizzard, Dex Consecration. Sapati se mogu samo humanoidi.",
        loot: ["Rogue i Warrior: Shadowfang (rijedak drop s trasha)", "Mage: Robes of Arugal", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne pullati dva worgen paka odjednom.", "Ne otvarati vrata Fenrusove sobe prije nego je grupa puna mane."]
      } },
    { ime: "Blackfathom Deeps",         gdje: "Ashenvale", slika: "assets/dungeoni/blackfathom-deeps.jpg",          od: 25, do: 31, odradeno: false,
      vodic: {
        ulaz: "Ashenvale, Zoram Strand na obali. Ulaz je u ruševini, dio puta pod vodom: Undead dišu pod vodom bez problema.",
        questovi: ["Allegiance to the Old Gods (Shrine of Aku'mai, Ashenvale)", "Baron Aquanis (Strange Water Globe s trasha)", "Amongst the Ruins (Zoram'gar)"],
        bossovi: [
          { ime: "Ghamoo-ra", tekst: "Kornjača, lagana." },
          { ime: "Lady Sarevess", tekst: "Naga s vojnicima: Karken sheepa jednog, Dex drži nju." },
          { ime: "Gelihast", tekst: "Murloci, Net. Lagan." },
          { ime: "Lorgus Jett", tekst: "Shaman s totemima: prvo totemi, pa on." },
          { ime: "Baron Aquanis", tekst: "Horde-only, pozvati ga kuglom s trasha. Frost Nova i Frostbolt." },
          { ime: "Twilight Lord Kelris", tekst: "Sleep i Mind Blast. Prekidati." },
          { ime: "Old Serra'kis", tekst: "U vodi. Ne odlaziti daleko od grupe." },
          { ime: "Aku'mai", tekst: "Frenzy i Poison Cloud: Dex ga drži na mjestu, ostali bježe iz oblaka, Niksa skida poison." }
        ],
        uloge: "Pred Aku'maijem upaliti četiri plamena pa dolaze valovi: Dex pokupi, Karken i Niksa AoE, svi skupa.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne plivati sam po jezeru, sve je puno moba.", "Plameni na kraju pale valove: tek kad je grupa spremna."]
      } },
    { ime: "City of Dalaran",           gdje: "Alterac Mountains", slika: "assets/dungeoni/city-of-dalaran.jpg",  od: 28, do: 33, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Alterac Mountains. Pazi: Horde je u gradu Dalaranu napadnuta na prvi pogled, ali dungeonu se može prići.", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } },
    { ime: "Razorfen Kraul",            gdje: "Barrens", slika: "assets/dungeoni/razorfen-kraul.jpg",            od: 30, do: 36, odradeno: false,
      vodic: {
        ulaz: "Južni Barrens, na granici s Thousand Needles: velika trnovita gomila zapadno od ceste.",
        questovi: ["Willix the Importer (escort na ulazu)", "Going, Going, Guano! (Crossroads)", "A Vengeful Fate (Thunder Bluff)", "Mortality Wanes"],
        bossovi: [
          { ime: "Roogug", tekst: "Geomancer, totemi i Lightning. Prvo totemi." },
          { ime: "Aggem Thorncurse", tekst: "Doziva Boarove, lijeći. Prekidati heal." },
          { ime: "Death Speaker Jargba", tekst: "Mind Control na jednog iz grupe: Karken sheepa kontroliranog ako treba." },
          { ime: "Overlord Ramtusk", tekst: "Fizički jak, Dex ga drži." },
          { ime: "Agathelos the Raging", tekst: "Bijesni vepar, Rampage. Kad podivlja, Niksa jače heala." },
          { ime: "Charlga Razorflank", tekst: "Purity, heal i Chain Bolt. Prvo adds, pa ona; prekidati heal." }
        ],
        uloge: "Quilboarovi su humanoidi: Žuga sapa, Karken sheepa, pullamo po jednu grupu. Vepar je ono što se ovdje NE pulla bez Dexa.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Vepar, pa još jedan vepar: tu je ime guilda nastalo.", "Patrolirajući quilboarovi se lančaju, čekati da prođu."]
      } },
    { ime: "Scarlet Monastery",         gdje: "Tirisfal, 4 krila", slika: "assets/dungeoni/scarlet-monastery.jpg",  od: 31, do: 45, odradeno: false,
      vodic: {
        ulaz: "Tirisfal Glades, sjeveroistočno, samostan iza Brilla. Četiri krila s odvojenim ulazima: Graveyard, Library, Armory, Cathedral.",
        questovi: ["In the Name of the Light (Undercity): Mograine, Whitemane, Doan, Herod", "Into the Scarlet Monastery (Undercity)", "Compendium of the Fallen (Library)", "Test of Lore"],
        bossovi: [
          { ime: "Graveyard: Interrogator Vishas i Bloodmage Thalnos", tekst: "Lagani, dobro za zagrijavanje." },
          { ime: "Library: Houndmaster Loksey", tekst: "Psi u čoporu, Dex skupi sve." },
          { ime: "Library: Arcanist Doan", tekst: "Na 50% Arcane Bubble pa Detonation: svi bježe od njega dok traje." },
          { ime: "Armory: Herod", tekst: "Whirlwind: kad viče, melee i Karken bježe, Dex ga drži; poslije njega val trainera kroz vrata." },
          { ime: "Cathedral: High Inquisitor Fairbanks", tekst: "Skriven iza vrata, opcionalan." },
          { ime: "Cathedral: Scarlet Commander Mograine", tekst: "Kad padne, Whitemane ga oživi: svi na Whitemane, Žuga kick, Pero Pummel." }
        ],
        uloge: "Puno humanoida: sap i sheep na svakom pullu. Scarlet monasi lijeće, ubijati ih prve.",
        loot: ["Warrior, Paladin, Shaman: Ravager (Herod)", "Warrior, Paladin: Mograine's Might", "Mage: Illusionary Rod (Doan)", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["U Cathedralu ne pullati cijelu dvoranu: monasi trče po pomoć.", "Herodov val nakon smrti: stati u hodnik prije nego se otvori."]
      } },
    { ime: "The Drowned City",          gdje: "Stranglethorn Vale", slika: "assets/dungeoni/the-drowned-city.jpg", od: 35, do: 40, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Stranglethorn Vale.", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } },
    { ime: "Razorfen Downs",            gdje: "Barrens", slika: "assets/dungeoni/razorfen-downs.jpg",            od: 38, do: 44, odradeno: false,
      vodic: {
        ulaz: "Barrens, na samoj granici s Thousand Needles, istočno od Razorfen Kraula.",
        questovi: ["Bring the End (Thunder Bluff)", "Extinguishing the Idol (Belnistrasz u dungeonu)", "An Unholy Alliance"],
        bossovi: [
          { ime: "Tuten'kash", tekst: "Pojavi se na gong, pauci prvo. Poison: Niksa ga skida." },
          { ime: "Mordresh Fire Eye", tekst: "Fireball i Fire Nova. Prekidati." },
          { ime: "Glutton", tekst: "Velik, Disease Cloud. Niksa skida bolesti (Cure Disease)." },
          { ime: "Amnennar the Coldbringer", tekst: "Frost Nova i Frostbolt, doziva Frost Spectre. Adds na Janicu i Pera, Dex drži njega." }
        ],
        uloge: "Escort Belnistrasza: brani ga od valova, Dex na ulazu u krug, svi AoE. Puno undead moba: Paladin ovdje briljira.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Belnistrasz mora preživjeti escort, inače nema questa.", "Ne udarati gong prije nego su svi na manu."]
      } },
    { ime: "Krol'dok Stronghold",       gdje: "Riverglades", slika: "assets/dungeoni/krol-dok-stronghold.jpg",        od: 40, do: 45, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Riverglades (nova Forever zona, brod iz Powderfuse Porta).", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } },
    { ime: "Uldaman",                   gdje: "Badlands", slika: "assets/dungeoni/uldaman.jpg",           od: 44, do: 50, odradeno: false,
      vodic: {
        ulaz: "Badlands, sjeverozapad. Horde obično ulazi stražnjim ulazom kroz Hall of the Keepers.",
        questovi: ["Power Stones", "Agmond's Fate", "The Platinum Discs (Disc of Norgannon)", "Uldaman Reagent Run"],
        bossovi: [
          { ime: "Revelosh", tekst: "Lagan, Chain Lightning." },
          { ime: "Ironaya", tekst: "Knockback i Arcing Smash: grupa iza leđa." },
          { ime: "Obsidian Sentinel", tekst: "Doziva manje sentinele, ubijati ih odmah." },
          { ime: "Ancient Stone Keeper", tekst: "Sand Storms po sobi, izbjegavati." },
          { ime: "Galgann Firehammer", tekst: "Fire Nova i Amplify Flames. Prekidati." },
          { ime: "Grimlok", tekst: "Troggovi; Lightning Bolt i Shrink." },
          { ime: "Archaedas", tekst: "Budi Earthen Guardiane i Wardene: Dex ih skuplja, Karken i Pero AoE, Niksa heala. Archaedas je spor, prvo adds." }
        ],
        uloge: "Dugačak dungeon: dogovoriti se idemo li cijeli ili samo do Archaedasa.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne dirati kipove u Archaedasovoj sobi prije nego je grupa spremna.", "Dwarfovi i troggovi u istom hodniku se lančaju."]
      } },
    { ime: "Zul'Farrak",                gdje: "Tanaris", slika: "assets/dungeoni/zul-farrak.jpg",            od: 45, do: 51, odradeno: false,
      vodic: {
        ulaz: "Tanaris, sjeverozapadno od Gadgetzana, veliki trolski grad u pustinji.",
        questovi: ["Divino-matic Rod", "Troll Temper", "Gahz'rilla (Mallet of Zul'Farrak, posebni quest)", "Tiara of the Deep", "Scarab Shells"],
        bossovi: [
          { ime: "Antu'sul", tekst: "Basilisci i healing ward, ubijati ward." },
          { ime: "Theka the Martyr", tekst: "Postaje imun na fizičku štetu: tad Karken i Niksa." },
          { ime: "Witch Doctor Zum'rah", tekst: "Zombiji iz grobova, Shadow Bolt. Prekidati, prvo zombiji." },
          { ime: "Nekrum i Shadowpriest Sezz'ziz", tekst: "Kraj piramide: Sezz'ziz lijeći, prekidati." },
          { ime: "Event na piramidi (Sergeant Bly)", tekst: "Valovi trolova na stepenicama: svi na vrhu, Dex Consecration, Karken Blizzard, Niksa heala. Nikome ne trčati dolje." },
          { ime: "Hydromancer Velratha", tekst: "Lagan." },
          { ime: "Gahz'rilla", tekst: "Na gong s Mallet of Zul'Farrak. Freeze Solid i Gahz'rilla Slam." },
          { ime: "Chief Ukorz Sandscalp i Ruuzlu", tekst: "Dva bossa zajedno: Ruuzlu prvo ili ga Dex drži odvojeno." }
        ],
        uloge: "Na piramidi je najviše posla za cijelu grupu: dogovor prije nego Bly otvori vrata.",
        loot: ["Warrior, Paladin: Sul'thraze the Lasher (Jang'thraze + Sang'thraze)", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne ići niz stepenice na piramidi.", "Gong samo s Malletom, inače nema Gahz'rille."]
      } },
    { ime: "Alcaz Prison",              gdje: "Dustwallow Marsh", slika: "assets/dungeoni/alcaz-prison.jpg",   od: 48, do: 53, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Dustwallow Marsh, otok Alcaz.", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } },
    { ime: "Maraudon",                  gdje: "Desolace", slika: "assets/dungeoni/maraudon.jpg",           od: 48, do: 54, odradeno: false,
      vodic: {
        ulaz: "Desolace, jugozapad: veliki kanjon, ulaz kroz Purple (Vyletongue) ili Orange (Noxxion) krilo.",
        questovi: ["Legends of Maraudon (Scepter of Celebras)", "Corruption of Earth and Seed", "Shadowshard Fragments", "Vyletongue Corruption"],
        bossovi: [
          { ime: "Noxxion", tekst: "Poison i spliti se na male: Dex skupi, AoE." },
          { ime: "Razorlash", tekst: "Lagan." },
          { ime: "Lord Vyletongue", tekst: "Blink i Smoke Bomb, satiri. Prekidati." },
          { ime: "Celebras the Cursed", tekst: "Za Scepter quest." },
          { ime: "Landslide", tekst: "Knockback i doziva elementale." },
          { ime: "Tinkerer Gizlock", tekst: "Bombe, raspršiti se malo." },
          { ime: "Rotgrip", tekst: "Velik krokodil, lagan." },
          { ime: "Princess Theradras", tekst: "Knockback, Dust Field: svi blizu nje, Dex okrenut." }
        ],
        uloge: "Dugačak dungeon: tri krila. Scepter of Celebras otvara prečac za sljedeći put.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne pullati elementale u velikim dvoranama bez dogovora.", "Satiri u Purple krilu stealthaju, Dex ide prvi."]
      } },
    { ime: "Sunken Temple",             gdje: "Swamp of Sorrows", slika: "assets/dungeoni/sunken-temple.jpg",   od: 52, do: 58, odradeno: false,
      vodic: {
        ulaz: "Swamp of Sorrows, potopljeni hram u jezeru; plivati do ulaza.",
        questovi: ["Class quest za 50+ (svaka klasa ima svoj)", "Into the Temple of Atal'Hakkar", "The God Hakkar (Avatar event)", "Jammal'an the Prophet"],
        bossovi: [
          { ime: "Atal'alarion", tekst: "Zagonetka s kipovima redom, pa boss. Udara jako, Dex drži." },
          { ime: "Dreamscythe i Weaver", tekst: "Zmajevi, Acid Breath: okrenuti od grupe." },
          { ime: "Jammal'an the Prophet", tekst: "Hex of Jammal'an pretvara člana u neprijatelja: ne ubijati svojega." },
          { ime: "Ogom the Wretched", tekst: "Uz Jammal'ana." },
          { ime: "Morphaz i Hazzas", tekst: "Zmajevi, isto kao gore." },
          { ime: "Avatar of Hakkar", tekst: "Event s Eggom; Cause Insanity. Niksa purga, Dex drži." },
          { ime: "Shade of Eranikus", tekst: "Sleep i Acid Breath: Dex okrenut, Niksa budi." }
        ],
        uloge: "Svaki od nas ima class quest ovdje: dogovoriti ih unaprijed.",
        loot: ["Svi: nagrade class questova", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Ne ubijati prijatelja pod Hexom.", "Zagonetka s kipovima mora biti točnim redom."]
      } },
    { ime: "Blackrock Depths",          gdje: "Blackrock Mountain", slika: "assets/dungeoni/blackrock-depths.jpg", od: 52, do: 60, odradeno: false,
      vodic: {
        ulaz: "Blackrock Mountain (između Searing Gorgea i Burning Steppesa). Ulaz dolje u planini, preko lanaca.",
        questovi: ["Attunement to the Core (ako Molten Core dođe)", "The Rise of the Machines", "Dark Iron Legacy", "Kharan's Tale / The Princess's Surprise", "Ring of Law quest"],
        bossovi: [
          { ime: "High Interrogator Gerstahn", tekst: "Shadow Word: Pain i Psychic Scream: Niksa Tremor Totem." },
          { ime: "Ring of Law", tekst: "Arena s nasumičnim bossom: svi skupa, Dex prvi." },
          { ime: "Lord Roccor i Bael'Gar", tekst: "Vatreni: Fire resist pomaže." },
          { ime: "General Angerforge", tekst: "Na 30% doziva vojsku: tad brzo dolje s njim." },
          { ime: "Golem Lord Argelmach", tekst: "Golemi okolo, prvo njih." },
          { ime: "Grim Guzzler (Hurley, Plugger)", tekst: "Krčma: ne razbijati bačve ako nećete tučnjavu." },
          { ime: "Ambassador Flamelash", tekst: "Gonzo vatre iz rune: ubijati elementale." },
          { ime: "Emperor Dagran Thaurissan", tekst: "Zadnji boss. Princeza Moira ga lijeći: interrupt na nju ili je Karken sheepa." }
        ],
        uloge: "Velik dungeon, dijeli se na više večeri. Hand of Justice i dosta pre-raid BiS-a pada ovdje.",
        loot: ["Svi melee: Hand of Justice", "Warrior, Paladin, Shaman: Savage Gladiator Chain (Ring of Law)", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["U Grim Guzzleru ne napadati barmena: cijela krčma napada.", "Ne skakati s lanaca na ulazu."]
      } },
    { ime: "Lower Blackrock Spire",     gdje: "Blackrock Mountain", slika: "assets/dungeoni/lower-blackrock-spire.jpg", od: 55, do: 60, odradeno: false,
      vodic: {
        ulaz: "Blackrock Mountain, gornji dio: ulaz u Spire iznad BRD-a.",
        questovi: ["Seal of Ascension (ključ za UBRS)", "Bijou's Belongings", "Warlord's Command", "The Matron Protectorate"],
        bossovi: [
          { ime: "Highlord Omokk", tekst: "Ogar, knockback. Ostali ogri prvo." },
          { ime: "Shadow Hunter Vosh'gajin", tekst: "Hex i curse: Karken skida curse." },
          { ime: "War Master Voone", tekst: "Baca sjekire, raspršeno." },
          { ime: "Mother Smolderweb", tekst: "Pauci, poison: Niksa." },
          { ime: "Urok Doomhowl", tekst: "Event sa zastavom, valovi ogra." },
          { ime: "Quartermaster Zigris", tekst: "Lagan." },
          { ime: "Halycon i Gizrul", tekst: "Vukovi, jak udarac." },
          { ime: "Overlord Wyrmthalak", tekst: "Na 50% doziva dva dodatna: Dex hvata, AoE." }
        ],
        uloge: "Ključ za UBRS se radi ovdje (Seal of Ascension). UBRS je raid za 10, zasad ne.",
        loot: ["Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Orci u hodnicima se lančaju preko mostova.", "Ne aktivirati Urokov event bez pune mane."]
      } },
    { ime: "Blackmaw Hold",             gdje: "Azshara", slika: "assets/dungeoni/blackmaw-hold.jpg",            od: 55, do: 60, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Azshara.", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } },
    { ime: "Dire Maul",                 gdje: "Feralas, 3 krila", slika: "assets/dungeoni/dire-maul.jpg",   od: 55, do: 60, odradeno: false,
      vodic: {
        ulaz: "Feralas, veliki grad u ruševinama. Tri krila: East (Warpwood Quarter), West (Capital Gardens), North (Gordok Commons).",
        questovi: ["Pusillin and the Elder Azj'Tordin (East)", "The Madness Within (West)", "Libram questovi", "Tribute run (North)"],
        bossovi: [
          { ime: "East: Lethtendris i Zevrim Thornhoof", tekst: "Lethtendris pojačava magijom, prekidati." },
          { ime: "East: Alzzin the Wildshaper", tekst: "Mijenja oblik, adds." },
          { ime: "West: Immol'thar", tekst: "Ubiti pet pylona pa Immol'thar: Dex ga drži, enrage na vrijeme." },
          { ime: "West: Prince Tortheldrin", tekst: "Whirlwind i Counterspell." },
          { ime: "North: King Gordok", tekst: "Tribute run: ne ubijati guardove da bi kralj ostavio škrinju." }
        ],
        uloge: "Tribute run (North) daje najviše lootova ako ostavimo stražare žive.",
        loot: ["Svi: Tribute škrinja (North)", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["U Northu ne ubijati Gordok stražare ako radimo tribute.", "Pyloni u Westu: svi skupa, ne raspršiti se."]
      } },
    { ime: "Scholomance",               gdje: "Western Plaguelands", slika: "assets/dungeoni/scholomance.jpg", od: 58, do: 60, odradeno: false,
      vodic: {
        ulaz: "Western Plaguelands, Caer Darrow (otok usred jezera). Treba Skeleton Key (quest).",
        questovi: ["Skeleton Key (The Key to Scholomance)", "Kirtonos the Herald", "Doctor Theolen Krastinov, the Butcher", "Barov Family Fortune"],
        bossovi: [
          { ime: "Kirtonos the Herald", tekst: "Na balkon s Blood of Innocents. Disarm i Swoop." },
          { ime: "Jandice Barov", tekst: "Pravi se kopijama, nađi pravu." },
          { ime: "Rattlegore", tekst: "Fizički jak, Dex drži." },
          { ime: "Ras Frostwhisper", tekst: "Frost Armor, Fear: Niksa Tremor Totem." },
          { ime: "Darkmaster Gandling", tekst: "Teleportira po jednog u sobe: tko ode, preživi sam do kraja." }
        ],
        uloge: "Puno undeada i casterera: Dex Consecration, Niksa Disease Cleansing Totem.",
        loot: ["Mage: Magister's dijelovi (Dungeon Set 1)", "Rogue: Cadaverous Armor", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["U Viewing Roomu ne pullati cijelu sobu.", "Gandlingov teleport: ne paničariti, sobu očistiti sam."]
      } },
    { ime: "Stratholme",                gdje: "Eastern Plaguelands", slika: "assets/dungeoni/stratholme.jpg", od: 58, do: 60, odradeno: false,
      vodic: {
        ulaz: "Eastern Plaguelands, sjeverozapad. Dva ulaza: Live (Scarlet strana, glavna vrata) i Undead (Service Entrance, Baron Rivendare).",
        questovi: ["The Archivist", "Houses of the Holy", "Dead Man's Plea (Baron run)", "Ramstein Run"],
        bossovi: [
          { ime: "Live: The Unforgiven", tekst: "Duhovi okolo, Frost Nova." },
          { ime: "Live: Timmy the Cruel", tekst: "Pojavi se kad se očisti trg." },
          { ime: "Live: Cannon Master Willey", tekst: "Puške, raspršeno." },
          { ime: "Live: Archivist Galford i Balnazzar", tekst: "Balnazzar mind control: Karken sheep kontroliranog." },
          { ime: "Undead: Baroness Anastari, Nerub'enkan, Maleki, Ramstein", tekst: "Ziguratovi pa Ramstein: veliki odvratnik, Dex drži." },
          { ime: "Undead: Baron Rivendare", tekst: "Death Pact i Raise Dead: ubijati skelete, Niksa heala. Baron run ima 45-minutni timer." }
        ],
        uloge: "Najjači pre-raid BiS dungeon za melee (Cape of the Black Baron, Mask of the Unforgiven).",
        loot: ["Rogue: Mask of the Unforgiven", "Svi melee: Cape of the Black Baron (Baron Rivendare)", "Točan loot po bossu: Wowhead vodič ispod."],
        greske: ["Baron run: ne pullati sporedne sobe, timer teče.", "Ne trčati kroz Live stranu s pola hp-a, sve se lanča."]
      } },
    { ime: "Shaper's Terrace",          gdje: "Un'Goro Crater", slika: "assets/dungeoni/shaper-s-terrace.jpg",     od: 58, do: 60, novo: true, odradeno: false,
      vodic: { nepoznato: true, ulaz: "Un'Goro Crater.", napomena: "Forever je ovaj dungeon tek dodao. Bossovi, taktike i loot još nisu javno poznati; vodič dopunjavamo kad se zna." } }
  ],

  // Patch notes: prijevod Blizzardovih development notes, najnovije gore.
  // Stavka: { tekst, za: [klase/rase ili "Svi"], tema: kratka oznaka što se mijenja (Racial, Spell, Rage, XP, Dungeoni, Loot, Zona...) }
  izvorNovosti: "https://us.forums.blizzard.com/en/wow/t/wow-forever-beta-development-notes-%E2%80%93-updated-november-2/2360696",
  novosti: [
    { datum: "2026-11-19", naslov: "Hotfixovi: Two-Handed Weapon Specialization, Dalaran i Seed Hybridizer", stavke: [
      { tekst: "Retribution: Two-Handed Weapon Specialization sad ispravno pojačava svu Holy štetu dok nosiš dvoručno oružje.", za: ["Paladin"], tema: "Bug fix" },
      { tekst: "City of Dalaran: Shade of the Archmage više ne nestaje čim počne borba. The Shaper's Terrace: Vitrix's Poison Shock radi manje štete.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Cultivation pouzdanije uspijeva na herbovima za koje imaš Herbalism skill i sad radi i na Purple Lotusu.", za: ["Tauren"], tema: "Racial" },
      { tekst: "Camping: Seed Hybridizer opet radi, s novim vrijednostima i šansom da spajanje sjemenki ne uspije; Scarce Herb Seeds se u njemu više ne mogu koristiti.", za: ["Svi"], tema: "Profesije" },
      { tekst: "Motes of Unstable Magic sad su soulbound; Squall-breaker's Potion se sad može obrisati.", za: ["Svi"], tema: "Loot" },
      { tekst: "Riverglades: Mosh'gra sad može dropati rare loot (zbog buga nije nikad); Silithid Hive Drone kod Rustmaul Dig Sitea u Shimmering Flatsu više nije zaglavljen ispod mape.", za: ["Svi"], tema: "Zona" },
      { tekst: "Questovi: na „Stormpike's Deciphering” možeš opet dobiti Ensorcelled Parchment ako si ga uništio; „Hunting for Ectoplasm” sad traži pravi tip mobova.", za: ["Svi"], tema: "Bug fix" }
    ] },
    { datum: "2026-11-17", naslov: "Hotfixovi: UBRS opet težak, Flurry, Soulforge Armor i kazne za Blackmaw Hold", stavke: [
      { tekst: "Upper Blackrock Spire: popravljen bug zbog kojeg su mobovi imali puno manje healtha i štete nego što treba; opet treba puna, ozbiljna grupa.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Flurry više ne gubi stackove kad udare napadi od Windfury Totema.", za: ["Shaman"], tema: "Bug fix" },
      { tekst: "Might of Stormwind i Warchief's Blessing sad se uvijek skidaju kad umreš i više se ne daju NPC-ovima.", za: ["Svi"], tema: "Bug fix" },
      { tekst: "Soulforge Armor (nadograđeni dungeon set za tankove) sad ima Spell Power umjesto Strengtha; Blizzard želi da Paladin tankovi štetu rade preko Spell Powera.", za: ["Paladin"], tema: "Loot" },
      { tekst: "Blackmaw Hold: grupa non-elite mobova bugom je dropala loot kao elite. Popravljeno; nekoliko stotina igrača koji su to namjerno farmali ostaje bez zarađenog zlata, a najgori dobivaju suspenziju. Tko je samo odradio dungeon par puta, nema problema.", za: ["Svi"], tema: "Loot" },
      { tekst: "Questovi za Battle for Alterac Valley traže level 58; u Warsong Gulchu se više ne možeš mountati u početnoj sobi.", za: ["Svi"], tema: "PvP" },
      { tekst: "Quest „The Old Ways” daje recept Orcish War Leggings kao item (zamjena kod Sumi ako ga nemaš); Bronze Mace je Bind on Equip; Cultivation radi na Mageroyalu.", za: ["Svi"], tema: "Profesije" },
      { tekst: "Shen'dralas questovi lakši (zajednički pylon objective, Depleted Crystal Heart dropa svima, više Spectral Iron Orea, „Agamaggan's Blood” više nije dungeon quest); ignore lista ostaje nakon logouta.", za: ["Svi"], tema: "Bug fix" }
    ] },
    { datum: "2026-11-16", naslov: "Hotfixovi: Windfury Totem, Fury Warrior, Vampiric Embrace i The Drowned City", stavke: [
      { tekst: "Windfury Totem popravljen: njegovi napadi više ne ignoriraju armor, imaju internal cooldown i daju Rage; Mutilate, Execute, Shield Slam, Shield Bash i pojačani Holy Strike (Shieldworn) više ga ne pokušavaju aktivirati dodatno.", za: ["Shaman", "Svi"], tema: "Bug fix" },
      { tekst: "Enhancement: jedan Maelstrom Weapon više ne može pojačati dva casta; Thundering Strikes daje crit chance i bez oružja u ruci.", za: ["Shaman"], tema: "Bug fix" },
      { tekst: "Fury: Cleave i Heroic Strike sad ispravno aktiviraju Unbridled Wrath i Reckless Swings i više ne troše Flurry stackove. Revered Champion sad nudi Legacy of Valor Warriorima koji ispunjavaju uvjete.", za: ["Warrior"], tema: "Bug fix" },
      { tekst: "Rankovi poisona ograničeni su na najviši rank; Shank više ne skida combo pointe s drugih meta kad nemaš talent Boot Knife.", za: ["Rogue"], tema: "Bug fix" },
      { tekst: "Vampiric Embrace heala za 10% Shadow štete (bilo 20%), a sam Priest od njega dobiva 100% više healinga, pa se solo ništa ne mijenja; Dark Inspiration se više ne stacka od više Shadow Priesta u grupi.", za: ["Priest"], tema: "Nerf" },
      { tekst: "The Drowned City: Captain Dreadrise više nije imun na stun, Braxton reagira na borbu, Abyssal Bubble više ne može block, dodge ni parry. Sunken Temple: Atal'alarion statue u Pit of Refuse više se ne zaglave ako ih aktiviraš krivim redom.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Enchant Boots - Speed s reputacije sad je Bind-on-Pickup; Outrider's Gloves rade kako treba; The Violet Tragan više ne prekida crowd control. Smrt u Gold Mineu u Arathi Basinu više te ne šalje na groblje u Riverglades.", za: ["Svi"], tema: "Loot" },
      { tekst: "Questovi: veći drop rate za Blood Red Bandanas; popravljeni The Talisman of Kazdor (spawn Witch Doctora Zum'raha) i The Return of the King? u Theramoreu; No Soldier Left Behind daje credit cijeloj grupi; Water Pouch Bounty više ne daje XP. Fishing Rack u kampu daje lure svima.", za: ["Svi"], tema: "Bug fix" }
    ] },
    { datum: "2026-11-14", naslov: "Ispravak XP-a u dungeonima i povrat zlata za izgubljeni trening", stavke: [
      { tekst: "XP u dungeonima: mobovi više ne daju 0 XP čim je u grupi netko viši; to se sad događa tek kad je najviši igrač više od 12 levela iznad mobova. Ne vrijedi za instance koje su već bile u tijeku.", za: ["Svi"], tema: "XP" },
      { tekst: "Tko je 9. 11. između 22:17 i 23:17 CET izgubio kupljene skillove kod trenera zbog problema sa serverima, dobio je zlato natrag poštom.", za: ["Svi"], tema: "Bug fix" }
    ] },
    { datum: "2026-11-13", naslov: "Hotfixovi: Windfury Totem, Berserker Rage protiv Sapa i XP u dungeonima", stavke: [
      { tekst: "Berserker Rage sad skida Sap (zbog buga nije).", za: ["Warrior"], tema: "Bug fix" },
      { tekst: "Windfury Totem se aktivira od svih melee abilityja, i onih bez main hand oružja; offhand udarci (npr. Whirlwind, Mutilate) ga ne aktiviraju, ali njihov main hand udarac da.", za: ["Shaman"], tema: "Spell" },
      { tekst: "Frost Nova sad puca od štete iz procova i od Blizzarda.", za: ["Mage"], tema: "Bug fix" },
      { tekst: "Judgement of Command opet aktivira on-hit efekte i računa se kao melee napad; ostali Judgementi ostaju ranged.", za: ["Paladin"], tema: "Spell" },
      { tekst: "Popravljen bug zbog kojeg stunovi na mobovima nisu imali diminishing returns.", za: ["Svi"], tema: "Bug fix" },
      { tekst: "U dungeonima mob koji je preslab (trivial) za bilo kojeg člana grupe sad daje 0 XP cijeloj grupi.", za: ["Svi"], tema: "XP" },
      { tekst: "Deadmines: Sneed ispada iz Shreddera kako treba; The Drowned City: obični mobovi se respawnaju nakon 2 h (bilo 1 h); Balnazzar u Stratholmeu broji se za Master Spelunker.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Brži respawn mobova u Stranglethorn Valeu (tigrovi, panteri, raptori), Badlandsu (Lesser Rock Elemental) i Gnomereganu (Techbot), sporiji kod Quillboara i Venture Co. u početnoj zoni Mulgorea.", za: ["Svi"], tema: "Zona" }
    ] },
    { datum: "2026-11-12", naslov: "Enhancement promjene tek sad u igri, AH promjene odgođene", stavke: [
      { tekst: "Promjene od 10. 11. (Stormstrike 100% weapon damagea uz 8 s cooldown, Mental Dexterity 33/66/100%, Maelstrom Weapon 20% po stacku i 6–10 aktivacija u minuti, imbue i totem zajedno) zbog kašnjenja su u igri tek od 12. 11. u 19:45 po našem vremenu.", za: ["Shaman"], tema: "Nerf" },
      { tekst: "Tooltip Maelstrom Weapona sad pokazuje šansu za aktivaciju po brzini main hand oružja (npr. s 5 bodova i oružjem brzine 3.6 piše 60%, s 2.0 piše 33%).", za: ["Shaman"], tema: "Talent" },
      { tekst: "Promjene na Auction Houseu (npr. minimalni deposit 1 copper) privremeno povučene; vraćaju se s tjednim maintenanceom 17. 11.", za: ["Svi"], tema: "Bug fix" }
    ] },
    { datum: "2026-11-11", naslov: "Hotfixovi: Judgement kao ranged napad, Tailoring torbe i Riverglades", stavke: [
      { tekst: "Judgement se sad računa kao Ranged Attack: više ne aktivira melee procove s itema i efekata i koristi Ranged Hit chance.", za: ["Paladin"], tema: "Spell" },
      { tekst: "Unsealed Fury (Retribution) više ne stvara echo od napada iz Windfury Totema.", za: ["Paladin"], tema: "Bug fix" },
      { tekst: "Flametongue Totem Rank 2 nije radio, sad radi.", za: ["Shaman"], tema: "Bug fix" },
      { tekst: "Volley više ne aktivira procove i prestaje channelati kad se pomakneš; Rend and Tear radi i na Pounce Bleed; Twilight Focus i Confounding Flash rade u Shadowformu.", za: ["Hunter", "Druid", "Priest"], tema: "Bug fix" },
      { tekst: "Riverglades: Smash od Twilight Enforcera radi puno manje štete, Executioner Morg slabiji, a Mark of Flames od Twilight Forgemastera daje +50 štete (bilo 1000).", za: ["Svi"], tema: "Zona" },
      { tekst: "Tailoring torbe skuplje, ali s ispravnim brojem slotova: Green i Red Woolen Bag 5 Bolt of Woolen Cloth (bilo 4), 10 slotova; Green Silk Pack 5 Bolt of Silk (bilo 4), 12 slotova; Black Silk Pack 6 (bilo 5), 12 slotova; Red Mageweave Bag 5 Bolt of Mageweave (bilo 4), 14 slotova.", za: ["Svi"], tema: "Profesije" },
      { tekst: "Bloody Claws of Attack daju +1 Fist Weapon skill kako treba; Earthen Silk Slippers više ne daju previše spell damagea.", za: ["Svi"], tema: "Loot" },
      { tekst: "Popravljeni questovi Scarlet Diversions (Western Plaguelands), The Giant in the Den (Witherbark Mallet, Arathi Highlands) i Freedom for All Creatures (Feralas); opet se može mountati u Shen'dralasu. Item Restoration privremeno ugašen zbog ozbiljnog buga.", za: ["Svi"], tema: "Bug fix" },
    ] },
    { datum: "2026-11-10", naslov: "Hotfixovi: class tuning (Enhancement, Affliction, petovi) i zlato za questove", stavke: [
      { tekst: "Enhancement tuning: Stormstrike radi 100% weapon damagea (bilo 150%) uz 8 s cooldown (bilo 6 s); Mental Dexterity daje 33/66/100% Intellecta kao Attack Power (bilo 50/100/150%); Maelstrom Weapon daje 20% brži cast i jeftiniji Mana cost po stacku na svim rankovima, a aktivira se 6/7/8/9/10 puta u minuti (bilo 20).", za: ["Shaman"], tema: "Nerf" },
      { tekst: "Weapon imbue i totem sada se mogu koristiti zajedno; Maelstrom Weapon se može pratiti u Cooldown Manageru; Rage of the Storm ima 16 Strengtha (bilo Intellect) i brzinu 3.6 (bilo 3.2).", za: ["Shaman"], tema: "Spell" },
      { tekst: "Wrack radi 30% manje štete i više ne pojačava periodičnu štetu; dok se channela, Siphon Life, Corruption i Bane of Agony tickaju 100% brže. Soul Siphon pojačava Drain Life, Drain Soul i Wrack za 4/8/12% po svakom od ta tri DoT-a, do 36%. Bane of Havoc sad ima global cooldown.", za: ["Warlock"], tema: "Spell" },
      { tekst: "Base health Impa, Voidwalkera, Incubusa i Succubusa veći je za oko 15%; prva 4 ranka Impovog Firebolta imaju veću base štetu.", za: ["Warlock"], tema: "Buff" },
      { tekst: "Health Hunter peta ispravljen sa 150% na 115% normalnog; Arcane Shot i Summon Hawk koštaju 11% base Mana na svim rankovima; melee šteta Hawka veća za oko 80%.", za: ["Hunter"], tema: "Spell" },
      { tekst: "Sweeping Strikes više ne gubi charge ako nije pogođena druga meta.", za: ["Warrior"], tema: "Bug fix" },
      { tekst: "Većina questova od levela 48 naviše sad daje i gold; popravljeni Call of Water, Helping Hands i Chief Engineer Scooty; više Glade Vipera u Riverglades i Nightbane stvorenja u Duskwoodu.", za: ["Svi"], tema: "XP" },
      { tekst: "Racial vendor mountovi su Bind-on-Pickup; minimalni deposit na Auction Houseu je 1 copper (bilo 1 silver); Tanning Rack, Coarse Grinding Stone (skill-upovi do 90) i Journeyman Campfire Kit (Cooking 90, bilo 140) lakši.", za: ["Svi"], tema: "Profesije" }
    ] },
    { datum: "2026-11-09", naslov: "Hotfixovi: Mage, Shaman, dungeoni i gužva u zonama", stavke: [
      { tekst: "Flamestrike tickovi na zemlji više ne troše Clearcasting; šansa za Arcane Concentration proc dijeli se na cast i svaki bolt (bilo 10 % na cast i opet po boltu).", za: ["Mage"], tema: "Spell" },
      { tekst: "Lightning Overload sad radi točnu štetu za Lightning Bolt; Lightning Mastery ima novi vizualni efekt.", za: ["Shaman"], tema: "Bug fix" },
      { tekst: "Consecration više ne prestaje raditi štetu kad meta u njemu despawna; Cooldown Manager ispravno prikazuje Seale.", za: ["Paladin"], tema: "Bug fix" },
      { tekst: "Thunder Clap u Cooldown Manageru pokazuje samo cooldown, ne i trajanje.", za: ["Warrior"], tema: "Bug fix" },
      { tekst: "Blackrock Depths: vrata prijestolne dvorane otvaraju se i nakon wipea na Emperoru Thaurissanu, Heart of the Mountain može se lootati više puta; Stratholme: više se ne može mountati unutra; Blackfathom Deeps: release nakon smrti opet radi.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "The Drowned City: mobovi radili oko 30 % više štete nego što treba, popravljeno; Deathless Marrow lakši (health mobova −25 %, Fireball Sorcerera −25 %, Charge Watchera −50 %).", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Waylaid Crates i Craftsman's Writs sad padaju i u dungeonima; Nifty Stopwatch više ne dijeli cooldown sa Sprintom, Blinkom i Dashom.", za: ["Svi"], tema: "Loot" },
      { tekst: "Cultivation ide na cooldown tek kad cast završi.", za: ["Tauren"], tema: "Racial" },
      { tekst: "Smanjen broj igrača po zoni gdje je bila gužva (više na PvP realmovima); flight path Camp Taurajo – Thunder Bluff više ne prolazi kroz objekte.", za: ["Svi"], tema: "Zona" }
    ] },
    { datum: "2026-11-08", naslov: "Više XP-a u dungeonima", stavke: [
      { tekst: "Kill XP u dungeonima povećan za 50 % (hotfix od 8. 11. oko 20:05 po našem vremenu), da se isplati ići na više runova.", za: ["Svi"], tema: "XP" }
    ] },
    { datum: "2026-11-06", naslov: "Hotfixovi: Mage, Rogue, dungeoni i najava class tuninga", stavke: [
      { tekst: "Research spell maknut (bio greškom u spellbooku); Arcane Blast traje 18 s kako i piše.", za: ["Mage"], tema: "Bug fix" },
      { tekst: "Shank tooltip pokazuje rank 1 i 2 te točan broj Combo Pointa uz Boot Knife.", za: ["Rogue"], tema: "Bug fix" },
      { tekst: "Command više ne daje prevelik bonus nekim Warlock petovima.", za: ["Orc"], tema: "Racial" },
      { tekst: "Zaetar's Spirit u Maraudonu opet se pojavljuje; mobovi u Blackmaw Holdu i The Drowned Cityju više ne bježe iz borbe, a portal u The Drowned City vodi gdje treba.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Quest Unending Torment za Hordu traži level 15 (bilo 16); Damp Note češće pada.", za: ["Horde"], tema: "Bug fix" },
      { tekst: "Ridgeshade Lurkeri u Durotaru opet dropaju loot; Pelluk u Swamp of Sorrows i troggovi u Grol'bolar Quarryju opet se pojavljuju.", za: ["Horde"], tema: "Loot" },
      { tekst: "Leatherworking: Tanning Rack traži skill 125 (bilo 140), pragovi skill-upova spušteni za 15.", za: ["Svi"], tema: "Profesije" },
      { tekst: "Reckless Swings tooltip sad piše da aktivira Gore Drinker.", za: ["Warrior"], tema: "Bug fix" },
      { tekst: "Cooldown Manager točno prikazuje trajanje CC-a i kad vrijede diminishing returns ili skraćenja poput Orc stun reduction; Voidwalker ima oko 40 HP više na svim levelima.", za: ["Svi", "Warlock"], tema: "Bug fix" },
      { tekst: "Najava za utorak 10. 11.: Enhancement bi trebao htjeti Strength i Attack Power umjesto Intellecta i Spell Powera (skupljaj STR/AP opremu već sad); Hunter petovi i Voidwalker bit će izdržljiviji kao tankovi.", za: ["Shaman", "Hunter", "Warlock"], tema: "Najava" }
    ] },
    { datum: "2026-11-05", naslov: "Hotfixovi: respawni, torbe i Plainsrunning", stavke: [
      { tekst: "Yarrog Baneshadow u Durotaru više ne respawna presporo.", za: ["Horde"], tema: "Bug fix" },
      { tekst: "Deathstalker Erland za quest Escorting Erland respawna puno brže.", za: ["Horde"], tema: "Bug fix" },
      { tekst: "Trade supply vendori na Zephras Isleu prodaju apprentice torbe za profesije.", za: ["Svi"], tema: "Profesije" },
      { tekst: "Lotheluum Starbreeze u Zephrasu sad trenira Druide.", za: ["Druid"], tema: "Bug fix" },
      { tekst: "Plainsrunning se više ne može stackati u pripremi battlegrounda, a stackovi padaju kad nosiš flag.", za: ["Tauren"], tema: "PvP" },
      { tekst: "Murloci u Dustwallow Marshu više ne respawnaju prebrzo; Pelluk u Swamp of Sorrows opet se pojavljuje.", za: ["Svi"], tema: "Bug fix" },
      { tekst: "Mild Spices se vendoru prodaju za 1 copper (bilo 2).", za: ["Svi"], tema: "Loot" }
    ] },
    { datum: "2026-11-04", naslov: "Dodatak: sučelje", stavke: [
      { tekst: "Swing Timer bar više ne nestaje zbog udaljenosti dok udarac ne završi.", za: ["Svi"], tema: "Bug fix" },
      { tekst: "Nameplatei sad ispravno prikazuju Elite status neprijatelja, a debuff ikone na njima mogu se klikati kroz.", za: ["Svi"], tema: "Bug fix" },
      { tekst: "Ubojstvo igrača na Honor capu više ne prikazuje dobiveni honor u floating textu ni chatu.", za: ["Svi"], tema: "PvP" },
      { tekst: "U izborniku keybindova prelazak mišem preko keybinda highlighta gumb na action baru.", za: ["Svi"], tema: "Bug fix" }
    ] },
    { datum: "2026-11-03", naslov: "Patch za launch: više štete, novi threat", stavke: [
      { tekst: "Damage svih klasa podignut, a mobovi viših levela dobili su više healtha da to izbalansira.", za: ["Svi"], tema: "Buff" },
      { tekst: "Defensive Stance daje 80% threata (bilo 30%); Slam ima 15 s cooldowna (bilo 18 s).", za: ["Warrior"], tema: "Spell" },
      { tekst: "Novi talent Reckless Swings (red 4): za 25% base healtha sljedeća 4 udarca daju po 5 Ragea više, 15 s cooldown.", za: ["Warrior"], tema: "Talent" },
      { tekst: "Righteous Fury se uči na levelu 10 (bilo 16): +33% sav threat i još +90% threata od Holy štete. Blessing of Light maknut.", za: ["Paladin"], tema: "Spell" },
      { tekst: "Lightning Bolt jači na svim rankovima (max rank +80%); Lava Burst maknut, umjesto njega Call of Thunder (+5% crita za Lightning Bolt i Chain Lightning).", za: ["Shaman"], tema: "Buff" },
      { tekst: "Frost Blast maknut; Ice Lance ima 8 s cooldowna, dijeljenog s Fire Blastom, i opet 300% štete po frozen metama.", za: ["Mage"], tema: "Spell" },
      { tekst: "Novi spell Shank na levelu 24: udarac off-hand oružjem za 50% weapon damagea, daje 15 Energyja, 10 s cooldown, ne može promašiti.", za: ["Rogue"], tema: "Novi spell" },
      { tekst: "Ruins of Lordaeron questovi sad svi traže najmanje level 15 (bio miks 15 i 16).", za: ["Horde"], tema: "Dungeoni" }
    ] },
    { datum: "2026-10-27", naslov: "Racijali, završna runda", stavke: [
      { tekst: "Blood Fury vraćen na 2 min cooldowna (bilo 3 min).", za: ["Orc"], tema: "Racial" },
      { tekst: "Berserking traje 15 s (bilo 10 s).", za: ["Troll"], tema: "Racial" },
      { tekst: "Touch of the Grave ima interni cooldown 15 s (bilo 25 s).", za: ["Undead"], tema: "Racial" }
    ] },
    { datum: "2026-10-26", naslov: "Classic loot je natrag", stavke: [
      { tekst: "Mob koji nije ništa dropao opet se može kliknuti, kao u Classicu.", za: ["Svi"], tema: "Loot" },
      { tekst: "Savage maknut, vraćen Command (+5% štete Hunter i Warlock petova).", za: ["Orc"], tema: "Racial" },
      { tekst: "Plainsrunning daje 2% brzine po stacku (bilo 1%), najviše 60% (bilo 30%), ali više ne ubrzava mount.", za: ["Tauren"], tema: "Racial" },
      { tekst: "Endurance sad daje samo +5% Healtha, bez ostalih bonusa.", za: ["Tauren"], tema: "Racial" },
      { tekst: "Wind-Blessed Haste smanjen na 2% (bilo 3%).", za: ["Skyborne"], tema: "Racial" },
      { tekst: "Read Leyline daje +50% regena mane i healtha (bilo 100%) na 15 s; na Ley Lineu dobiješ Attuned na 1 h, koji ga vraća na 100%. Ne radi uz Innervate.", za: ["Skyborne"], tema: "Racial" },
      { tekst: "Skysight daje +15% brzine (bilo 10%) na 15 s; na elemental convergenceu dobiješ Charged na 1 h, koji ga diže na 30%. Attuned i Charged ostaju nakon smrti, a nestaju ulaskom u raid.", za: ["Skyborne"], tema: "Racial" }
    ] },
    { datum: "2026-10-16", naslov: "Velika runda za klase", stavke: [
      { tekst: "Battle Shout je sad raid-wide, a Slam više ne prekida pushback.", za: ["Warrior"], tema: "Spell" },
      { tekst: "Chain Lightning troši oko 35% manje mane na sva četiri ranka.", za: ["Shaman"], tema: "Spell" },
      { tekst: "Novi spell Frost Blast, uči se na levelu 24.", za: ["Mage"], tema: "Novi spell" },
      { tekst: "Blessing of Salvation zamijenjen spellom Salvation.", za: ["Paladin"], tema: "Spell" },
      { tekst: "Regeneration daje 20% više zdravlja (bilo 10%).", za: ["Troll"], tema: "Racial" },
      { tekst: "Horde je u Dalaranu napadnuta na prvi pogled; dungeonu City of Dalaran se i dalje može prići.", za: ["Horde"], tema: "Zona" }
    ] },
    { datum: "2026-10-08", naslov: "Više XP-a iz dungeona", stavke: [
      { tekst: "XP od mobova u dungeonima oko 20% veći.", za: ["Svi"], tema: "Dungeoni" },
      { tekst: "Popravljen bug: niži level u grupi više ne gubi XP zbog višeg, svatko dobiva po svom levelu.", za: ["Svi"], tema: "XP" },
      { tekst: "Rage od primljene štete ispravljen, oko 20–40% štete vraća se kao Rage.", za: ["Warrior"], tema: "Rage" },
      { tekst: "Retribution Aura srezana oko 33%, natrag na Vanilla vrijednosti.", za: ["Paladin"], tema: "Nerf" }
    ] },
    { datum: "2026-10-01", naslov: "Rage i dungeon questovi", stavke: [
      { tekst: "Kritični udarci daju 75% više Ragea; Berserker Rage se uči na 30 (bilo 32).", za: ["Warrior"], tema: "Rage" },
      { tekst: "Dungeon questovi daju 50% manje dodatnog XP-a.", za: ["Svi"], tema: "XP" }
    ] }
  ],


  // Roadmap do 60: tempo ekipe; ciljani datumi faza računaju se iz ovoga (udio = dio ukupnog vremena do kraja faze)
  roadmap: {
    satiDnevno: 3,
    planiraniTjedni: 7,
    faze: [
      { od: 1,  do: 10, udio: .04, zone: "Durotar, Tirisfal Glades", dungeoni: [] },
      { od: 10, do: 20, udio: .13, zone: "The Barrens, Silverpine Forest", dungeoni: ["Ragefire Chasm 13–19", "Ruins of Lordaeron 15–22", "Wailing Caverns 19–25"] },
      { od: 20, do: 30, udio: .28, zone: "Ashenvale, Stonetalon Mountains, Hillsbrad Foothills", dungeoni: ["Shadowfang Keep 23–29", "Blackfathom Deeps 25–31"] },
      { od: 30, do: 40, udio: .46, zone: "Thousand Needles, Desolace, Arathi Highlands, Stranglethorn Vale", dungeoni: ["Razorfen Kraul 30–36", "Gnomeregan 31–37", "Scarlet Monastery 31–45"], kraj: "Na 40: mount i dual spec" },
      { od: 40, do: 50, udio: .69, zone: "Tanaris, Feralas, The Hinterlands", dungeoni: ["Uldaman 44–50", "Zul'Farrak 45–51", "Maraudon 48–54"] },
      { od: 50, do: 60, udio: 1,   zone: "Searing Gorge, Felwood, Un'Goro Crater, Western i Eastern Plaguelands, Winterspring", dungeoni: ["Sunken Temple 52–58", "Blackrock Depths 52–60", "Lower Blackrock Spire 55–60", "Scholomance i Stratholme 58–60"] },
      { od: 60, do: 60, udio: null, zone: "Pre-raid BiS i raidovi", dungeoni: ["Onyxia attunement", "Barrow Deeps i Hyjal Summit od 9. 12."], tekst: "Skupljanje pre-raid BiS-a iz dungeona i craftanja. Molten Core u Foreveru zasad nije najavljen." }
    ]
  },

  // Upute: opća pravila guilda
  upute: [
    { naslov: "Tko pulla", tekst: "Pulla samo Dex. Kad Dexa nema, pulla Pero. Svi ostali čekaju da mob gleda u tanka." },
    { naslov: "Loot", tekst: "Need samo za svoju klasu i glavni spec, za ostalo greed. Quest itemi svima, BoE epici: roll svi. Spor rješava /roll." },
    { naslov: "Mana je zakon", tekst: "Kad Niksa kaže mana, svi stanu i piju. Healer bez mane je samo Orc sa štapom." },
    { naslov: "Logiranje", tekst: "Javi kad ulaziš i izlaziš. Usred dungeona se ne odlazi bez najave; logout u gradu ili s vrećom za rested XP." },
    { naslov: "AH disciplina", tekst: "Sirovine prvo ekipi po tablici ispod, višak na AH. Nikad ispod cijene kod vendora; koristi Auctionator." },
    { naslov: "Banka guilda", tekst: "Jedan bank alt drži zajedničke materijale i gold za recepte. Za mountove štedi svatko sam, ne troši na sitnice." }
  ],

  // Ekonomija: tko kome što, gold ciljevi, zarada i AH; tokovi materijala su u profesije.json (flows)
  ekonomija: {
    // po profesijama iz igre (Blizzard API, 6. 11. 2026.): Niksa Skinning+Mining, Pero Mining, Karken Herbalism+Alchemy, Žuga Skinning+LW, Dex Mining+Herbalism
    duguje: [
      { tko: "Niksa", kome: "Žuga", sto: "Koža za Leatherworking", kad: "stalno" },
      { tko: "Žuga", kome: "Svi", sto: "Armor kitovi; Devilsaur set za Pera i sebe", kad: "od 10" },
      { tko: "Pero, Niksa, Dex", kome: "AH ili spremi", sto: "Ruda i barovi (nitko još nema Engineering ni Blacksmithing)", kad: "stalno" }
    ],
    ciljevi: [
      { naziv: "Prvi mount", level: 40, gold: 120, napomena: "100 g trening + 20 g mount, 60% brže. Honored s Hordom: 10% manje." },
      { naziv: "Brzi mount", level: 60, gold: 1200, napomena: "1000 g trening + 200 g mount, 100% brže." }
    ],
    // procjena zarade po igraču dnevno uz 2–3 h igre (min, max u goldu)
    dnevno: [
      { od: 1, do: 20, min: 1, max: 3 },
      { od: 20, do: 40, min: 5, max: 15 },
      { od: 40, do: 60, min: 20, max: 40 },
      { od: 60, do: 60, min: 50, max: 100 }
    ],
    prodaja: [
      { faza: "do 20", tekst: "Linen Cloth, Light Leather, Copper Bar, Peacebloom i Silverleaf. Sitniš, ali to je prvi gold za trenera." },
      { faza: "20–40", tekst: "Medium i Heavy Leather, Iron Ore, Silk i Mageweave, Kingsblood i Briarthorn. Iron i Mageweave se dobro prodaju." },
      { faza: "40–60", tekst: "Thick i Rugged Leather, Mithril i Thorium, Runecloth, Sungrass i Dreamfoil. Devilsaur Leather je najskuplja koža." },
      { faza: "60", tekst: "Arcane Crystal, Arcanite (dnevni transmute Niksinog druida), flaskovi, dust i essence s Enchantinga, Black Lotus ako ga netko nađe." }
    ]
  },

  // Prva noć: plan po fazama i pravila guilda
  prvaNoc: {
    cilj: "Svi level 10 i na istom mjestu",
    koraci: [
      { kad: "23:30", naslov: "Voice i login", tekst: "Svi na Discordu, klijent upaljen i ulogiran do odabira lika. U ponoć računaj na red čekanja; tko uđe prvi, ne čeka ostale." },
      { kad: "00:00", naslov: "Start zone", tekst: "Svatko kreće iz svoje zone. U istoj zoni odmah u grupu: kill questovi se dijele, a u gužvi prve noći grupa lakše dođe do mobova.", startovi: true },
      { kad: "lvl 5–6", naslov: "Profesije i hearthstone", tekst: "Gathering profesije uzmi čim izađeš iz start zone; treneri su u Razor Hillu i Orgrimmaru, odnosno u Brillu i Undercityju. Hearthstone veži u Razor Hill ili Brill." },
      { kad: "lvl 6–10", naslov: "Očisti zonu", tekst: "Durotar i Tirisfal do kraja. Na svaki parni level svratite treneru. Sive stvari prodaj, novac ide na spellove." },
      { kad: "lvl 10", naslov: "Zeppelin i okupljanje", tekst: "Undead strana zeppelinom s tornja kod Undercityja do Orgrimmara. Ekipa se nađe u Orgrimmaru, svatko pogleda class quest kod trenera." },
      { kad: "lvl 10–13", naslov: "Barrens i prvi dungeon", tekst: "Svi skupa u Barrens, hearthstone na Crossroads. Kad su svi 13+, Ragefire Chasm ispod Orgrimmara, Dex tanka." }
    ],
    pravila: [
      { naslov: "Tank ide prvi", tekst: "Pulla samo tank. Ostali čekaju da mob gleda u Dexa, tek onda udaraju." },
      { naslov: "Mana je zakon", tekst: "Kad Niksa kaže mana, svi stanu i piju. Healer bez mane je samo Orc sa štapom." },
      { naslov: "Need za svoju klasu", tekst: "Need samo ako je stvar za tvoju klasu, za ostalo greed. Spor se rješava s /roll." },
      { naslov: "Javi se prije AFK-a", tekst: "Tko mora ići, kaže na voiceu prije nego se odlogira usred grupe." }
    ]
  },

  // Tips & tricks: poredano po levelu, to je ujedno put do 60
  savjeti: [
    { broj: "1.60", jedinica: "", naslov: "Addoni prije starta", tekst: "Classic addoni ne rade. Na launchu uzmi samo Prvi dan iz Addona: ZP Route, Questie, Leatrix Plus, ForeverThreat i BugSack. WeakAuras nema." },
    { broj: "2", jedinica: "lvl", naslov: "Trener na parnim levelima", tekst: "Novi spellovi dolaze svaki parni level. Novac čuvaj za trenera, gear iz vendora ne kupuj." },
    { broj: "5", jedinica: "lvl", naslov: "Camping", tekst: "Quest chain \"The Great Outdoors\" otključava kamp. Kamp daje buffove; profesijski kampovi od skilla 20." },
    { broj: "14", jedinica: "lvl", naslov: "Cozy Sleeping Bag", tekst: "Scavenger hunt u Barrensu (ili Westfallu) daje vreću za spavanje: rested XP i kad si offline u divljini." },
    { broj: "40", jedinica: "lvl", naslov: "Prvi mount", tekst: "Apprentice Riding 100g + mount 20g, 60% brže. Na Honored s Hordom 10% jeftinije. Orc: Orgrimmar, Troll: Sen'jin Village, Undead: Brill. Paladin mount dobiva kroz class quest." },
    { broj: "40", jedinica: "lvl", naslov: "Dual spec", tekst: "10g kod class trenera. Spec mijenjaš kad hoćeš izvan borbe, respec s vremenom pada na 1g. Dex i Niksa mogu imati i DPS spec." },
    { broj: "60", jedinica: "lvl", naslov: "Cap i brzi mount", tekst: "Cap je trajno 60. Journeyman Riding 1000g + mount 200g, 100% brže. Letećih mountova nema i neće ih biti." },
    { broj: "9.12.", jedinica: "", naslov: "Prvi raidovi", tekst: "Barrow Deeps (10), Hyjal Summit (20) i Onyxia (40). Za Barrow Deeps trebamo još petoricu." }
  ]
};
