// =====================================================================
//  POP TV — CHANNEL LIST
//  This is the only file you need to edit to change what Pop watches.
//
//  Each channel has:
//    name    — the big bold label on the tile (keep it short)
//    icon    — one of: logs, gear, train, plane, can, book, gramophone, music, news
//    color   — tile colour (any CSS colour)
//    videos  — YouTube video IDs. The ID is the part after "v=" in a
//              link like https://www.youtube.com/watch?v=hUhisi2FBuw
//              Write each one in quotes, followed by a comma.
//              Anything after // on a line is a note for you; Pop never sees it.
//    alsoFrom (optional) — YouTube channel IDs (start with "UC").
//              After every few hand-picked videos, Pop TV plays a recent
//              full-length upload from one of these channels (never Shorts).
//              A channel with no videos at all plays only from alsoFrom.
//    topupEvery (optional) — how many hand-picked videos between those
//              (defaults to POP_TOPUP_EVERY at the bottom of this file).
//
//  Videos that YouTube won't let us embed, or that have been taken down,
//  are skipped automatically, so a bad ID is harmless.
// =====================================================================

window.POP_CHANNELS = [
  {
    name: "Log splitters",
    icon: "logs",
    color: "#b5562a",
    videos: [
      "z7kms5tRIAI", // Homemade firewood machines compilation
      "oIokBKCuUIY", // Logs to firewood in minutes (Eastonmade)
      "fUfCclx0KM8", // Splitting logs with a firewood processor
      "xDkXr-HhgIM", // Homemade firewood processor
      "ef9iIA0ZVeg", // Kinetic log splitter, steady splitting
      "cOUvHVr9Yvw", // All-wood log splitter and table
      "XFtqn0JaqWg", // Ultimate firewood combo with conveyor
      "YDHji7SgcfM", // 4-way split electric splitter
      "tP2APPPDtjc", // Processors, splitters, saws and tractors
      "nVOnuqsIQYk", // This log splitter pays for itself
      "YBncu56U6hI", // Testing 4 different splitters
      "l3ZZjhsM8g0", // DIY splitter from scrap metal
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UCdvUuK_-WHo-VDoL5cdQ6ZQ", // All Wood Log Splitters
      "UC2Vni9yuapURVemDLLc5pIg", // Forest Master
      "UC-DG3EdpxwpkTXkt9L3dbzQ", // FergusonFirewood
      "UCNtkEqFEthusyS2NTImXlZQ", // Twin City Firewood
      "UC3Wn-1OF07pzPaFAbqWh9Og", // Willey's Firewood
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "Old machines",
    icon: "gear",
    color: "#4f6b3a",
    videos: [
      "Qgn4auYAWO0", // Hit and miss engine heaven
      "WAEd7QDCHNk", // Fuller & Johnson engine at a grist mill
      "4eFom2L5CEo", // Kerosene hit & miss engines
      "Zd6NaBiIfgM", // Getting a 99 year old engine running
      "CrzhGY91lVI", // Engine-powered sock making machine
      "Ta86OocLyIM", // Looks and sounds of hit & miss engines
      "KO5PB8p5jfk", // Antique power threshing bee
      "RcMRyTdsfPc", // Machines that built America's farms
      "kmruk_4HlYw", // Hit and miss engine generator set
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UCflt6vD6DoZqDNOtI-wYEAw", // Hills Mill Homestead
      "UCm8kvQiQVxJBiCj0Jgeuc1w", // The Barn Brothers
      "UC2g-aSjsPKlIGpiVE7bjHAg", // oldSawyer
      "UCBCjbg6Vnvv1qzrcXJFChxw", // Thomas PCGuru ENGINES
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "Steam engines",
    icon: "train",
    color: "#3d4f6e",
    videos: [
      "Imw8L5p7mOk", // How a steam engine works (animated)
      "U8E5LqpcrDg", // How piston steam engines work
      "IP1YxYKCt0U", // How a steam engine works, classic machinery
      "MxOrJOE9ZbY", // Industrial Revolution: James Watt
      "xnClSss50pI", // How do steam engines work?
      "_Lw4kCURo9Y", // Will this 100 year old locomotive run?
      "nMHKvVypfYM", // Restoring a steam locomotive
      "CuAdoKlJ3sI", // The invention of the steam engine
      "ulGUXsrdQ2Q", // Historic steam train back on track
      "6A6iS-PhDiU", // 1776: James Watt and the steam engine
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UCjAWoJHoeHi64FCLn2AViSA", // Nevada Northern Railway
      "UCTLzo1F-Wnghx8nUJDrJh8A", // Trains, Bridges & Tunnels
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "World War II",
    icon: "plane",
    color: "#6b5a3a",
    videos: [
      "VBkRLcvUsio", // D-Day explained hour by hour
      "U6CUhAjpfcw", // Island hopping strategy
      "4PIsYuQB5rI", // War tactics that reshaped WWII
      "VuFDCPhptu4", // Operation Overlord animated overview
      "d9vuxteqAis", // Operation Barbarossa
      "oEahEUqz5fw", // 1944 drive into Europe animated map
      "3sVoT_MI3aQ", // Island hopping in 6 minutes
      "KZMZQRhK1FM", // 81 days from D-Day to Paris
      "f9axIBKuC0k", // D-Day, all 5 beaches in 24 hours
      "2kJJC2LSpsM", // Timelapse of the Normandy invasion
      "UVi8cmnmiws", // WWII: the global conflict
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UCL33X_uLPV9VUFNocgfyqwQ", // The Battle Lens
      "UCED-mVhtc9PDXcbAJne0tiQ", // Animated War Mapper
      "UCfImqcZkL_nnDoJo61Gfruw", // War Maps Animated
      "UC3fOzMSxcmCXZLmAM9vy1IQ", // War Stories
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "How it works",
    icon: "can",
    color: "#2f6f73",
    videos: [
      "hUhisi2FBuw", // The ingenious design of the aluminum can
      "AX9x_c4Wm64", // Engineering behind the beverage can
      "Ew4GQGJ1cDY", // How a car engine works, animated cutaway
      "3MUL65-vZHY", // How a mechanical watch works
      "SQC8yvMVsvc", // Why soda cans are shaped that way
      "XCUkg0ut61I", // How a car engine works (3D)
      "bXdZCGpXd34", // How a car engine works
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UC2bkHVIDjXS7sgrgjFtzOXQ", // engineerguy
      "UCdp4_l1vPmpN-gDbUwhaRUQ", // Branch Education
      "UCbtcMFuRIpCfgLI9rHwRCXw", // Exploded Works
      "UChm59IBcPyuGFZcXA7wfWaA", // Powertrain Lab
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "Pioneer stories",
    icon: "book",
    color: "#7a3b3b",
    // Pop watches this genre rather than one channel. Add stories you spot him
    // enjoying here; Boots & Roses fills in every other video.
    videos: [
      "xwdzuQ4sswc", // The hidden life of a medieval inn
      "A5Rzr4EaKKs", // The Tavern Knight (audiobook)
    ],
    alsoFrom: [
      "UCnkylnG5o91q0BTcmc9MW0A", // Boots & Roses (western audiobooks)
    ],
    topupEvery: 1, // alternate: one hand-picked, one from alsoFrom
  },
  {
    name: "Old songs",
    icon: "gramophone",
    color: "#5b4a7a",
    videos: [
      // Henry Burr
      "a6vp2y9_v-M", // Just a Baby's Prayer at Twilight (1918)
      "1AtWopzbZ1Y", // When You're a Long, Long Way From Home (1914)
      "0nE6C9Qo2Rc", // In the Valley of the Moon (with Helen Clark)
      "0EPQAlmkBVE", // Peg o' My Heart (1913)
      "iUzQk0AwAEY", // The Song That Stole My Heart Away (1914)
      "N7WLp-91hFw", // You Broke My Heart to Pass the Time Away (1914)
      "6DlM3S6tMYY", // Last Night Was the End of the World (1913)
      "-5klh5crsQ4", // Peerless Quartet: On the Old Dominion Line
      "P7ck0TRLTn0", // Stanley Kirkby: It's a Long Way to Tipperary (1915)
      // Arthur Tracy, the Street Singer
      "MxXdveIm8XY", // Red Sails in the Sunset (1935)
      "OqU7CXsGqf0", // Marta
      "MIU49086kcU", // Love Is a Many Splendored Thing
      // Richard Crooks
      "X4TNiwoBubI", // The Song of Songs (1930)
      "zpII60yELmg", // Songs My Mother Taught Me
      "vM2Y-KdMccs", // The Holy City
      "l8jRkR58OuQ", // Selected recordings 1928-1939
      "QTadHRFiqE8", // I'm Falling in Love with Someone (1929)
      // Victor Herbert
      "Sl7ky68e5ME", // Moonbeams (1906)
      "qzBt1OAStNw", // Moonbeams, a serenade (The Red Mill)
      "Swv8bVHSNfg", // Victor Herbert melodies, The Red Mill (1939)
      "gRd4HGIhfp8", // Selections from The Red Mill
      // John McDermott, John McCormack
      "pdpvZTx1vvY", // Mary of Argyle
      "dIwTBqlHMU4", // Mary of Argyle, live 2023
      "nyx4-LPSPWQ", // Mother Machree
      "104AqKrSMKw", // John McCormack: Bonnie Mary of Argyle
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UCki4oouUGhekjSDZJ6tI3Ng", // Pax41 Music Time Machine
      "UChoFpAUlRgArnCafiojHVSA", // CatsPjamas1
      "UC43oS1vZRDBWr3f2N7m8B8g", // The78Prof
      "UCtRvrDqERePGnsZbXwHbQtA", // Tim Gracyk
      "UCgrMKguiD918RSK9XQyTmKg", // John McDermott, Tenor
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "Italian songs",
    icon: "music",
    color: "#2e5d4b",
    videos: [
      // Sergio Franchi
      "36CCuBNf6Xg", // Core 'ngrato, Ed Sullivan Show
      "7kegl1hj5sA", // Core 'ngrato, Hollywood Palace 1964
      "4s36Al7ru_o", // Core 'ngrato
      "pbq7XIjBTao", // Core 'ngrato, Ed Sullivan Show (another)
      "-DJuKxfu4Pk", // Serenata & A Man Without Love
      "2vQvchBJnGY", // The Lord's Prayer
      "T0IpEb01H-M", // And This Is My Beloved
      "cvUKAh3aDsQ", // The Song of Santa Vittoria
      // Il Volo
      "dSmGMdKECbc", // O sole mio, Arena
      "-4RE1L4E2tw", // O sole mio, Matera
      // Mario Lanza
      "5fEld8UNi60", // Torna a Surriento
      "k3VCHP83Cvo", // Torna a Surriento, The Great Caruso
      // Gianluca Ginoble (Il Volo)
      "GtzMlOEZNDo", // Can't Help Falling in Love
      // Il Silenzio, Schlager Symphonica
      "mufSkxC-s3Q", // Il Silenzio, Enschede
      "rcecHtuNl3k", // Il Silenzio
    ],
    alsoFrom: [ // the "river": recent uploads from these creators are mixed in
      "UC0p-xiJiMjLs5EO-vzBcdWw", // Il Volo
      "UCixqWOOfwfjXqcwuJM9gsyA", // Folkert-Hans (Il Silenzio trumpet)
    ],
    topupEvery: 1, // alternate: one hand-picked, one from the river
  },
  {
    name: "News",
    icon: "news",
    color: "#3a3f47",
    videos: [],
    alsoFrom: [
      "UC6ZFN9Tx6xh-skXCuRHCDpQ", // PBS NewsHour
      "UC52X5wxOL_s5yw0dQk7NtgA", // Associated Press
    ],
  },
];

// How many hand-picked videos to play before slipping in one from "alsoFrom".
window.POP_TOPUP_EVERY = 3;

// Night dimming: the screen darkens gently around sunset and brightens around sunrise.
// Put Pop's town's latitude/longitude here (west and south are negative), e.g. { lat: 40.71, lon: -74.01 }.
// Without it, Pop TV assumes sunrise at 7 am and sunset at 7 pm.
window.POP_PLACE = null;
// How dark night gets: 0 = no dimming, 0.5 = half as bright, 0.8 = very dark.
window.POP_NIGHT_DIM = 0.5;
