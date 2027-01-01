// Moonveil role availability. Edit this file or export it from roles-editor.html.
// Manual: status "open", "closed", or "pending" (omit both slot fields).
// Automatic: totalSlots and filledSlots determine status and open slots.
// Keep status for compatibility; the new editor updates it automatically.
// Student houses, unconfirmed roles and law enforcement (unknown capacities) remain manual.
// Confirmed faculty, village healer and merchant roles assume one slot each; Hogwarts has four healer slots.
window.MOONVEIL_ROLES = [
  {
  "name": "Students", "description": "Choose a house and begin your magical education.",
    "groups": [
    {
      "name": "Hogwarts Houses",
      "roles": [
        {
          "name": "Gryffindor",
          "status": "open",
          "totalSlots": 100,
          "filledSlots": 0
        },
        {
          "name": "Hufflepuff",
          "status": "open",
          "totalSlots": 100,
          "filledSlots": 0
        },
        {
          "name": "Ravenclaw",
          "status": "open",
          "totalSlots": 100,
          "filledSlots": 0
        },
        {
          "name": "Slytherin",
          "status": "open",
          "totalSlots": 100,
          "filledSlots": 0
        }
      ]
    }
  ]
},
  { "name": "Faculty", "description": "Teach and mentor the next generation of witches and wizards.", "groups": [
    { "name": "Professors", "roles": [
      {"name": "Alchemy Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Ancient Runes Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Arithmancy Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Astronomy Professor", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Care of Magical Creatures Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Charms Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Defense Against the Dark Arts Professor", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Divination Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Flying Instructor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Herbology Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "History of Magic Professor", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Magical Theory Professor", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Muggle Studies Professor", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Potions Professor", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Transfiguration Professor", "status": "closed", "totalSlots": 1, "filledSlots": 1}
    ]},
    { "name": "School Staff", "roles": [
      {"name": "Headmaster / Headmistress", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Deputy Head", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Librarian", "status": "closed", "totalSlots": 1, "filledSlots": 1},
      {"name": "Groundskeeper", "status": "pending"},
      {"name": "Caretaker", "status": "pending"}
    ]}
  ]},
  { "name": "Healers", "description": "Provide magical care in Hogwarts or one of the surrounding settlements.", "groups": [
    { "name": "Hogwarts Infirmary", "roles": [
      {"name": "Hogwarts Healer", "status": "open", "totalSlots": 4, "filledSlots": 2}
    ]},
    { "name": "Village Healers", "roles": [
      {"name": "Aranshire Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Bainburgh Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Brocburrow Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Cragcroft Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Feldcroft Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Hogsmeade Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Irondale Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Keenbridge Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Lower Hogsfield Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Marunweem Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Pitt-Upon-Ford Healer", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Upper Hogsfield Healer", "status": "open", "totalSlots": 1, "filledSlots": 0}
    ]}
  ]},
  { "name": "Aurors & Law Enforcement", "description": "Investigate magical crimes and protect the wizarding community.", "groups": [
    { "name": "Law Enforcement", "roles": [
      {"name": "Head Auror", "status": "pending"},
      {"name": "Auror", "status": "pending"},
      {"name": "Auror Trainee", "status": "open"},
      {"name": "Magical Law Enforcement Officer", "status": "open"}
    ]}
  ]},
  { "name": "Merchants & Professionals", "description": "Build a livelihood and provide services to the wizarding world.", "groups": [
    { "name": "Village Merchants", "roles": [
      {"name": "Aranshire Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Aranshire Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Aranshire Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Aranshire Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Bainburgh Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Bainburgh Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Bainburgh Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Bainburgh Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Brocburrow Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Brocburrow Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Brocburrow Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Brocburrow Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Cragcroft Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Cragcroft Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Cragcroft Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Cragcroft Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Feldcroft Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Feldcroft Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Feldcroft Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Feldcroft Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Hogsmeade Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Hogsmeade Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Hogsmeade Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Hogsmeade Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Irondale Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Irondale Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Irondale Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Irondale Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Keenbridge Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Keenbridge Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Keenbridge Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Keenbridge Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Lower Hogsfield Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Lower Hogsfield Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Lower Hogsfield Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Lower Hogsfield Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Marunweem Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Marunweem Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Marunweem Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Marunweem Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Pitt-Upon-Ford Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Pitt-Upon-Ford Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Pitt-Upon-Ford Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Pitt-Upon-Ford Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Upper Hogsfield Shopkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Upper Hogsfield Apothecary", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Upper Hogsfield Innkeeper", "status": "open", "totalSlots": 1, "filledSlots": 0},
      {"name": "Upper Hogsfield Magical Artisan", "status": "open", "totalSlots": 1, "filledSlots": 0}
    ]}
  ]},
  { "name": "Independent Characters", "description": "Create a character whose story extends beyond the school or formal institutions.", "groups": [
    { "name": "Other Roles", "roles": [
      {"name": "Wizarding Civilian", "status": "pending"},
      {"name": "Magical Researcher", "status": "pending"},
      {"name": "Traveling Merchant", "status": "pending"},
      {"name": "Independent Adventurer", "status": "pending"}
    ]}
  ]}
];
