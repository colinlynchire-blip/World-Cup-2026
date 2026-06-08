const TEAMS = [
  {
    "id": "eng",
    "name": "England",
    "group": "D",
    "rating": 88,
    "players": [
      [
        "Jordan Pickford",
        "GK",
        83
      ],
      [
        "Aaron Ramsdale",
        "GK",
        80
      ],
      [
        "Kyle Walker",
        "DEF",
        84
      ],
      [
        "John Stones",
        "DEF",
        85
      ],
      [
        "Marc Guehi",
        "DEF",
        82
      ],
      [
        "Luke Shaw",
        "DEF",
        82
      ],
      [
        "Trent Alexander-Arnold",
        "DEF",
        85
      ],
      [
        "Declan Rice",
        "MID",
        87
      ],
      [
        "Jude Bellingham",
        "MID",
        92
      ],
      [
        "Phil Foden",
        "MID",
        89
      ],
      [
        "Bukayo Saka",
        "FWD",
        88
      ],
      [
        "Harry Kane",
        "FWD",
        90
      ],
      [
        "Cole Palmer",
        "FWD",
        86
      ],
      [
        "Anthony Gordon",
        "FWD",
        82
      ],
      [
        "Ollie Watkins",
        "FWD",
        84
      ]
    ]
  },
  {
    "id": "fra",
    "name": "France",
    "group": "I",
    "rating": 90,
    "players": [
      [
        "Mike Maignan",
        "GK",
        86
      ],
      [
        "Theo Hernandez",
        "DEF",
        86
      ],
      [
        "William Saliba",
        "DEF",
        87
      ],
      [
        "Ibrahima Konate",
        "DEF",
        84
      ],
      [
        "Jules Kounde",
        "DEF",
        84
      ],
      [
        "Aurelien Tchouameni",
        "MID",
        86
      ],
      [
        "Eduardo Camavinga",
        "MID",
        85
      ],
      [
        "Antoine Griezmann",
        "MID",
        86
      ],
      [
        "Kylian Mbappe",
        "FWD",
        94
      ],
      [
        "Ousmane Dembele",
        "FWD",
        87
      ],
      [
        "Marcus Thuram",
        "FWD",
        83
      ],
      [
        "Kingsley Coman",
        "FWD",
        84
      ]
    ]
  },
  {
    "id": "bra",
    "name": "Brazil",
    "group": "C",
    "rating": 89,
    "players": [
      [
        "Alisson",
        "GK",
        89
      ],
      [
        "Ederson",
        "GK",
        88
      ],
      [
        "Marquinhos",
        "DEF",
        86
      ],
      [
        "Gabriel Magalhaes",
        "DEF",
        86
      ],
      [
        "Eder Militao",
        "DEF",
        85
      ],
      [
        "Bruno Guimaraes",
        "MID",
        85
      ],
      [
        "Lucas Paqueta",
        "MID",
        83
      ],
      [
        "Rodrygo",
        "FWD",
        87
      ],
      [
        "Vinicius Junior",
        "FWD",
        92
      ],
      [
        "Raphinha",
        "FWD",
        86
      ],
      [
        "Endrick",
        "FWD",
        81
      ],
      [
        "Richarlison",
        "FWD",
        81
      ]
    ]
  },
  {
    "id": "arg",
    "name": "Argentina",
    "group": "J",
    "rating": 89,
    "players": [
      [
        "Emiliano Martinez",
        "GK",
        87
      ],
      [
        "Cristian Romero",
        "DEF",
        86
      ],
      [
        "Nicolas Otamendi",
        "DEF",
        82
      ],
      [
        "Lisandro Martinez",
        "DEF",
        84
      ],
      [
        "Rodrigo De Paul",
        "MID",
        84
      ],
      [
        "Enzo Fernandez",
        "MID",
        84
      ],
      [
        "Alexis Mac Allister",
        "MID",
        86
      ],
      [
        "Lionel Messi",
        "FWD",
        88
      ],
      [
        "Julian Alvarez",
        "FWD",
        86
      ],
      [
        "Lautaro Martinez",
        "FWD",
        88
      ],
      [
        "Angel Di Maria",
        "FWD",
        83
      ]
    ]
  },
  {
    "id": "esp",
    "name": "Spain",
    "group": "H",
    "rating": 88,
    "players": [
      [
        "Unai Simon",
        "GK",
        84
      ],
      [
        "Dani Carvajal",
        "DEF",
        85
      ],
      [
        "Aymeric Laporte",
        "DEF",
        84
      ],
      [
        "Robin Le Normand",
        "DEF",
        83
      ],
      [
        "Marc Cucurella",
        "DEF",
        82
      ],
      [
        "Rodri",
        "MID",
        91
      ],
      [
        "Pedri",
        "MID",
        87
      ],
      [
        "Gavi",
        "MID",
        86
      ],
      [
        "Nico Williams",
        "FWD",
        86
      ],
      [
        "Lamine Yamal",
        "FWD",
        89
      ],
      [
        "Alvaro Morata",
        "FWD",
        83
      ],
      [
        "Dani Olmo",
        "MID",
        85
      ]
    ]
  },
  {
    "id": "por",
    "name": "Portugal",
    "group": "K",
    "rating": 87,
    "players": [
      [
        "Diogo Costa",
        "GK",
        84
      ],
      [
        "Ruben Dias",
        "DEF",
        88
      ],
      [
        "Joao Cancelo",
        "DEF",
        85
      ],
      [
        "Nuno Mendes",
        "DEF",
        84
      ],
      [
        "Bruno Fernandes",
        "MID",
        88
      ],
      [
        "Bernardo Silva",
        "MID",
        88
      ],
      [
        "Vitinha",
        "MID",
        86
      ],
      [
        "Joao Neves",
        "MID",
        84
      ],
      [
        "Cristiano Ronaldo",
        "FWD",
        85
      ],
      [
        "Rafael Leao",
        "FWD",
        86
      ],
      [
        "Goncalo Ramos",
        "FWD",
        83
      ]
    ]
  },
  {
    "id": "mex",
    "name": "Mexico",
    "group": "A",
    "rating": 80,
    "players": [
      [
        "Guillermo Ochoa",
        "GK",
        79
      ],
      [
        "Luis Malagon",
        "GK",
        78
      ],
      [
        "Johan Vasquez",
        "DEF",
        79
      ],
      [
        "Cesar Montes",
        "DEF",
        80
      ],
      [
        "Edson Alvarez",
        "MID",
        82
      ],
      [
        "Luis Chavez",
        "MID",
        80
      ],
      [
        "Orbelin Pineda",
        "MID",
        78
      ],
      [
        "Hirving Lozano",
        "FWD",
        81
      ],
      [
        "Santiago Gimenez",
        "FWD",
        82
      ],
      [
        "Uriel Antuna",
        "FWD",
        77
      ]
    ]
  },
  {
    "id": "usa",
    "name": "USA",
    "group": "B",
    "rating": 81,
    "players": [
      [
        "Matt Turner",
        "GK",
        78
      ],
      [
        "Antonee Robinson",
        "DEF",
        82
      ],
      [
        "Tim Ream",
        "DEF",
        78
      ],
      [
        "Chris Richards",
        "DEF",
        79
      ],
      [
        "Weston McKennie",
        "MID",
        81
      ],
      [
        "Yunus Musah",
        "MID",
        80
      ],
      [
        "Tyler Adams",
        "MID",
        80
      ],
      [
        "Christian Pulisic",
        "FWD",
        84
      ],
      [
        "Tim Weah",
        "FWD",
        79
      ],
      [
        "Folarin Balogun",
        "FWD",
        80
      ],
      [
        "Gio Reyna",
        "MID",
        81
      ]
    ]
  },
  {
    "id": "can",
    "name": "Canada",
    "group": "B",
    "rating": 79,
    "players": [
      [
        "Milan Borjan",
        "GK",
        76
      ],
      [
        "Alphonso Davies",
        "DEF",
        86
      ],
      [
        "Alistair Johnston",
        "DEF",
        78
      ],
      [
        "Stephen Eustaquio",
        "MID",
        80
      ],
      [
        "Ismael Kone",
        "MID",
        78
      ],
      [
        "Jonathan David",
        "FWD",
        84
      ],
      [
        "Cyle Larin",
        "FWD",
        78
      ],
      [
        "Tajon Buchanan",
        "FWD",
        79
      ]
    ]
  },
  {
    "id": "ger",
    "name": "Germany",
    "group": "E",
    "rating": 87,
    "players": [
      [
        "Manuel Neuer",
        "GK",
        86
      ],
      [
        "Antonio Rudiger",
        "DEF",
        87
      ],
      [
        "Jonathan Tah",
        "DEF",
        84
      ],
      [
        "Joshua Kimmich",
        "MID",
        87
      ],
      [
        "Toni Kroos",
        "MID",
        85
      ],
      [
        "Jamal Musiala",
        "MID",
        90
      ],
      [
        "Florian Wirtz",
        "MID",
        89
      ],
      [
        "Kai Havertz",
        "FWD",
        84
      ],
      [
        "Leroy Sane",
        "FWD",
        85
      ],
      [
        "Niclas Fullkrug",
        "FWD",
        82
      ]
    ]
  },
  {
    "id": "ned",
    "name": "Netherlands",
    "group": "F",
    "rating": 86,
    "players": [
      [
        "Bart Verbruggen",
        "GK",
        80
      ],
      [
        "Virgil van Dijk",
        "DEF",
        88
      ],
      [
        "Nathan Ake",
        "DEF",
        84
      ],
      [
        "Denzel Dumfries",
        "DEF",
        82
      ],
      [
        "Frenkie de Jong",
        "MID",
        87
      ],
      [
        "Xavi Simons",
        "MID",
        84
      ],
      [
        "Tijjani Reijnders",
        "MID",
        83
      ],
      [
        "Cody Gakpo",
        "FWD",
        84
      ],
      [
        "Memphis Depay",
        "FWD",
        82
      ],
      [
        "Donyell Malen",
        "FWD",
        81
      ]
    ]
  },
  {
    "id": "jpn",
    "name": "Japan",
    "group": "L",
    "rating": 82,
    "players": [
      [
        "Zion Suzuki",
        "GK",
        77
      ],
      [
        "Takehiro Tomiyasu",
        "DEF",
        83
      ],
      [
        "Ko Itakura",
        "DEF",
        80
      ],
      [
        "Wataru Endo",
        "MID",
        82
      ],
      [
        "Kaoru Mitoma",
        "FWD",
        84
      ],
      [
        "Takefusa Kubo",
        "FWD",
        84
      ],
      [
        "Daichi Kamada",
        "MID",
        81
      ],
      [
        "Takumi Minamino",
        "FWD",
        80
      ],
      [
        "Ritsu Doan",
        "FWD",
        80
      ]
    ]
  }
];
