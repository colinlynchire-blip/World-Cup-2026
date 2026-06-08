const TEAMS = [
  {
    "id": "eng",
    "name": "England",
    "group": "D",
    "rating": 88,
    "players": [
      {
        "name": "Jordan Pickford",
        "pos": "GK",
        "atk": 20,
        "def": 84,
        "pas": 70,
        "ldr": 78,
        "sta": 86,
        "morale": 75
      },
      {
        "name": "Aaron Ramsdale",
        "pos": "GK",
        "atk": 18,
        "def": 80,
        "pas": 72,
        "ldr": 70,
        "sta": 82,
        "morale": 70
      },
      {
        "name": "Kyle Walker",
        "pos": "DEF",
        "atk": 55,
        "def": 86,
        "pas": 78,
        "ldr": 82,
        "sta": 88,
        "morale": 74
      },
      {
        "name": "John Stones",
        "pos": "DEF",
        "atk": 48,
        "def": 87,
        "pas": 84,
        "ldr": 82,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Marc Guehi",
        "pos": "DEF",
        "atk": 35,
        "def": 82,
        "pas": 76,
        "ldr": 72,
        "sta": 83,
        "morale": 73
      },
      {
        "name": "Luke Shaw",
        "pos": "DEF",
        "atk": 65,
        "def": 81,
        "pas": 80,
        "ldr": 70,
        "sta": 78,
        "morale": 72
      },
      {
        "name": "Trent Alexander-Arnold",
        "pos": "DEF",
        "atk": 74,
        "def": 78,
        "pas": 90,
        "ldr": 76,
        "sta": 80,
        "morale": 75
      },
      {
        "name": "Declan Rice",
        "pos": "MID",
        "atk": 68,
        "def": 89,
        "pas": 84,
        "ldr": 88,
        "sta": 90,
        "morale": 78
      },
      {
        "name": "Jude Bellingham",
        "pos": "MID",
        "atk": 88,
        "def": 80,
        "pas": 88,
        "ldr": 90,
        "sta": 88,
        "morale": 82
      },
      {
        "name": "Phil Foden",
        "pos": "MID",
        "atk": 87,
        "def": 55,
        "pas": 89,
        "ldr": 72,
        "sta": 84,
        "morale": 78
      },
      {
        "name": "Bukayo Saka",
        "pos": "FWD",
        "atk": 88,
        "def": 62,
        "pas": 84,
        "ldr": 76,
        "sta": 86,
        "morale": 80
      },
      {
        "name": "Harry Kane",
        "pos": "FWD",
        "atk": 92,
        "def": 48,
        "pas": 83,
        "ldr": 92,
        "sta": 82,
        "morale": 82
      },
      {
        "name": "Cole Palmer",
        "pos": "FWD",
        "atk": 87,
        "def": 48,
        "pas": 85,
        "ldr": 70,
        "sta": 82,
        "morale": 78
      },
      {
        "name": "Anthony Gordon",
        "pos": "FWD",
        "atk": 82,
        "def": 58,
        "pas": 78,
        "ldr": 64,
        "sta": 87,
        "morale": 73
      },
      {
        "name": "Ollie Watkins",
        "pos": "FWD",
        "atk": 84,
        "def": 50,
        "pas": 74,
        "ldr": 68,
        "sta": 86,
        "morale": 74
      }
    ]
  },
  {
    "id": "fra",
    "name": "France",
    "group": "I",
    "rating": 90,
    "players": [
      {
        "name": "Mike Maignan",
        "pos": "GK",
        "atk": 18,
        "def": 86,
        "pas": 74,
        "ldr": 78,
        "sta": 83,
        "morale": 78
      },
      {
        "name": "Theo Hernandez",
        "pos": "DEF",
        "atk": 78,
        "def": 84,
        "pas": 82,
        "ldr": 74,
        "sta": 88,
        "morale": 78
      },
      {
        "name": "William Saliba",
        "pos": "DEF",
        "atk": 42,
        "def": 88,
        "pas": 81,
        "ldr": 77,
        "sta": 85,
        "morale": 80
      },
      {
        "name": "Ibrahima Konate",
        "pos": "DEF",
        "atk": 38,
        "def": 85,
        "pas": 74,
        "ldr": 72,
        "sta": 83,
        "morale": 74
      },
      {
        "name": "Jules Kounde",
        "pos": "DEF",
        "atk": 50,
        "def": 84,
        "pas": 78,
        "ldr": 72,
        "sta": 84,
        "morale": 75
      },
      {
        "name": "Aurelien Tchouameni",
        "pos": "MID",
        "atk": 70,
        "def": 86,
        "pas": 84,
        "ldr": 78,
        "sta": 86,
        "morale": 76
      },
      {
        "name": "Eduardo Camavinga",
        "pos": "MID",
        "atk": 74,
        "def": 80,
        "pas": 85,
        "ldr": 70,
        "sta": 87,
        "morale": 76
      },
      {
        "name": "Antoine Griezmann",
        "pos": "MID",
        "atk": 84,
        "def": 68,
        "pas": 88,
        "ldr": 86,
        "sta": 82,
        "morale": 78
      },
      {
        "name": "Kylian Mbappe",
        "pos": "FWD",
        "atk": 95,
        "def": 45,
        "pas": 84,
        "ldr": 86,
        "sta": 90,
        "morale": 84
      },
      {
        "name": "Ousmane Dembele",
        "pos": "FWD",
        "atk": 88,
        "def": 45,
        "pas": 83,
        "ldr": 65,
        "sta": 82,
        "morale": 76
      },
      {
        "name": "Marcus Thuram",
        "pos": "FWD",
        "atk": 83,
        "def": 52,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 74
      }
    ]
  },
  {
    "id": "bra",
    "name": "Brazil",
    "group": "C",
    "rating": 89,
    "players": [
      {
        "name": "Alisson",
        "pos": "GK",
        "atk": 18,
        "def": 89,
        "pas": 80,
        "ldr": 82,
        "sta": 84,
        "morale": 80
      },
      {
        "name": "Ederson",
        "pos": "GK",
        "atk": 20,
        "def": 88,
        "pas": 88,
        "ldr": 78,
        "sta": 84,
        "morale": 78
      },
      {
        "name": "Marquinhos",
        "pos": "DEF",
        "atk": 42,
        "def": 86,
        "pas": 80,
        "ldr": 84,
        "sta": 82,
        "morale": 77
      },
      {
        "name": "Gabriel Magalhaes",
        "pos": "DEF",
        "atk": 45,
        "def": 86,
        "pas": 78,
        "ldr": 78,
        "sta": 84,
        "morale": 78
      },
      {
        "name": "Eder Militao",
        "pos": "DEF",
        "atk": 52,
        "def": 85,
        "pas": 77,
        "ldr": 74,
        "sta": 83,
        "morale": 75
      },
      {
        "name": "Bruno Guimaraes",
        "pos": "MID",
        "atk": 76,
        "def": 78,
        "pas": 86,
        "ldr": 80,
        "sta": 86,
        "morale": 78
      },
      {
        "name": "Lucas Paqueta",
        "pos": "MID",
        "atk": 78,
        "def": 66,
        "pas": 84,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Rodrygo",
        "pos": "FWD",
        "atk": 87,
        "def": 48,
        "pas": 82,
        "ldr": 70,
        "sta": 84,
        "morale": 78
      },
      {
        "name": "Vinicius Junior",
        "pos": "FWD",
        "atk": 93,
        "def": 42,
        "pas": 84,
        "ldr": 78,
        "sta": 90,
        "morale": 84
      },
      {
        "name": "Raphinha",
        "pos": "FWD",
        "atk": 86,
        "def": 55,
        "pas": 82,
        "ldr": 70,
        "sta": 87,
        "morale": 78
      },
      {
        "name": "Endrick",
        "pos": "FWD",
        "atk": 82,
        "def": 40,
        "pas": 72,
        "ldr": 60,
        "sta": 80,
        "morale": 76
      }
    ]
  },
  {
    "id": "arg",
    "name": "Argentina",
    "group": "J",
    "rating": 89,
    "players": [
      {
        "name": "Emiliano Martinez",
        "pos": "GK",
        "atk": 18,
        "def": 87,
        "pas": 74,
        "ldr": 86,
        "sta": 82,
        "morale": 80
      },
      {
        "name": "Cristian Romero",
        "pos": "DEF",
        "atk": 43,
        "def": 86,
        "pas": 76,
        "ldr": 82,
        "sta": 84,
        "morale": 78
      },
      {
        "name": "Lisandro Martinez",
        "pos": "DEF",
        "atk": 45,
        "def": 84,
        "pas": 81,
        "ldr": 80,
        "sta": 80,
        "morale": 75
      },
      {
        "name": "Rodrigo De Paul",
        "pos": "MID",
        "atk": 74,
        "def": 74,
        "pas": 84,
        "ldr": 82,
        "sta": 88,
        "morale": 77
      },
      {
        "name": "Enzo Fernandez",
        "pos": "MID",
        "atk": 76,
        "def": 72,
        "pas": 85,
        "ldr": 74,
        "sta": 84,
        "morale": 75
      },
      {
        "name": "Alexis Mac Allister",
        "pos": "MID",
        "atk": 78,
        "def": 76,
        "pas": 86,
        "ldr": 78,
        "sta": 86,
        "morale": 78
      },
      {
        "name": "Lionel Messi",
        "pos": "FWD",
        "atk": 90,
        "def": 35,
        "pas": 92,
        "ldr": 92,
        "sta": 74,
        "morale": 84
      },
      {
        "name": "Julian Alvarez",
        "pos": "FWD",
        "atk": 86,
        "def": 58,
        "pas": 80,
        "ldr": 74,
        "sta": 88,
        "morale": 78
      },
      {
        "name": "Lautaro Martinez",
        "pos": "FWD",
        "atk": 88,
        "def": 52,
        "pas": 76,
        "ldr": 78,
        "sta": 84,
        "morale": 78
      }
    ]
  },
  {
    "id": "esp",
    "name": "Spain",
    "group": "H",
    "rating": 88,
    "players": [
      {
        "name": "Unai Simon",
        "pos": "GK",
        "atk": 18,
        "def": 84,
        "pas": 78,
        "ldr": 75,
        "sta": 84,
        "morale": 75
      },
      {
        "name": "Dani Carvajal",
        "pos": "DEF",
        "atk": 66,
        "def": 85,
        "pas": 81,
        "ldr": 84,
        "sta": 82,
        "morale": 78
      },
      {
        "name": "Aymeric Laporte",
        "pos": "DEF",
        "atk": 42,
        "def": 84,
        "pas": 82,
        "ldr": 78,
        "sta": 80,
        "morale": 74
      },
      {
        "name": "Marc Cucurella",
        "pos": "DEF",
        "atk": 65,
        "def": 81,
        "pas": 80,
        "ldr": 72,
        "sta": 88,
        "morale": 76
      },
      {
        "name": "Rodri",
        "pos": "MID",
        "atk": 78,
        "def": 92,
        "pas": 91,
        "ldr": 88,
        "sta": 88,
        "morale": 82
      },
      {
        "name": "Pedri",
        "pos": "MID",
        "atk": 82,
        "def": 62,
        "pas": 90,
        "ldr": 72,
        "sta": 80,
        "morale": 78
      },
      {
        "name": "Gavi",
        "pos": "MID",
        "atk": 78,
        "def": 75,
        "pas": 85,
        "ldr": 76,
        "sta": 88,
        "morale": 76
      },
      {
        "name": "Nico Williams",
        "pos": "FWD",
        "atk": 86,
        "def": 50,
        "pas": 80,
        "ldr": 66,
        "sta": 88,
        "morale": 78
      },
      {
        "name": "Lamine Yamal",
        "pos": "FWD",
        "atk": 89,
        "def": 42,
        "pas": 86,
        "ldr": 65,
        "sta": 82,
        "morale": 82
      },
      {
        "name": "Alvaro Morata",
        "pos": "FWD",
        "atk": 83,
        "def": 50,
        "pas": 74,
        "ldr": 78,
        "sta": 80,
        "morale": 73
      }
    ]
  },
  {
    "id": "por",
    "name": "Portugal",
    "group": "K",
    "rating": 87,
    "players": [
      {
        "name": "Diogo Costa",
        "pos": "GK",
        "atk": 18,
        "def": 84,
        "pas": 76,
        "ldr": 72,
        "sta": 84,
        "morale": 76
      },
      {
        "name": "Ruben Dias",
        "pos": "DEF",
        "atk": 42,
        "def": 88,
        "pas": 80,
        "ldr": 86,
        "sta": 84,
        "morale": 80
      },
      {
        "name": "Joao Cancelo",
        "pos": "DEF",
        "atk": 76,
        "def": 82,
        "pas": 86,
        "ldr": 76,
        "sta": 84,
        "morale": 76
      },
      {
        "name": "Nuno Mendes",
        "pos": "DEF",
        "atk": 72,
        "def": 82,
        "pas": 80,
        "ldr": 66,
        "sta": 86,
        "morale": 76
      },
      {
        "name": "Bruno Fernandes",
        "pos": "MID",
        "atk": 86,
        "def": 68,
        "pas": 89,
        "ldr": 86,
        "sta": 88,
        "morale": 80
      },
      {
        "name": "Bernardo Silva",
        "pos": "MID",
        "atk": 84,
        "def": 70,
        "pas": 90,
        "ldr": 80,
        "sta": 88,
        "morale": 80
      },
      {
        "name": "Vitinha",
        "pos": "MID",
        "atk": 78,
        "def": 72,
        "pas": 88,
        "ldr": 72,
        "sta": 85,
        "morale": 78
      },
      {
        "name": "Cristiano Ronaldo",
        "pos": "FWD",
        "atk": 86,
        "def": 35,
        "pas": 76,
        "ldr": 92,
        "sta": 76,
        "morale": 80
      },
      {
        "name": "Rafael Leao",
        "pos": "FWD",
        "atk": 87,
        "def": 42,
        "pas": 79,
        "ldr": 65,
        "sta": 84,
        "morale": 76
      },
      {
        "name": "Goncalo Ramos",
        "pos": "FWD",
        "atk": 83,
        "def": 52,
        "pas": 72,
        "ldr": 66,
        "sta": 83,
        "morale": 74
      }
    ]
  },
  {
    "id": "mex",
    "name": "Mexico",
    "group": "A",
    "rating": 80,
    "players": [
      {
        "name": "Mexico Keeper",
        "pos": "GK",
        "atk": 18,
        "def": 80,
        "pas": 70,
        "ldr": 72,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Mexico Centre Back",
        "pos": "DEF",
        "atk": 40,
        "def": 80,
        "pas": 72,
        "ldr": 73,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Mexico Full Back",
        "pos": "DEF",
        "atk": 62,
        "def": 78,
        "pas": 75,
        "ldr": 68,
        "sta": 84,
        "morale": 72
      },
      {
        "name": "Mexico Anchor",
        "pos": "MID",
        "atk": 65,
        "def": 80,
        "pas": 76,
        "ldr": 74,
        "sta": 85,
        "morale": 72
      },
      {
        "name": "Mexico Playmaker",
        "pos": "MID",
        "atk": 80,
        "def": 62,
        "pas": 83,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Mexico Winger",
        "pos": "FWD",
        "atk": 82,
        "def": 45,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 73
      },
      {
        "name": "Mexico Striker",
        "pos": "FWD",
        "atk": 83,
        "def": 42,
        "pas": 70,
        "ldr": 70,
        "sta": 82,
        "morale": 74
      }
    ]
  },
  {
    "id": "usa",
    "name": "USA",
    "group": "B",
    "rating": 81,
    "players": [
      {
        "name": "USA Keeper",
        "pos": "GK",
        "atk": 18,
        "def": 81,
        "pas": 70,
        "ldr": 72,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "USA Centre Back",
        "pos": "DEF",
        "atk": 40,
        "def": 81,
        "pas": 72,
        "ldr": 73,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "USA Full Back",
        "pos": "DEF",
        "atk": 62,
        "def": 79,
        "pas": 75,
        "ldr": 68,
        "sta": 84,
        "morale": 72
      },
      {
        "name": "USA Anchor",
        "pos": "MID",
        "atk": 65,
        "def": 81,
        "pas": 76,
        "ldr": 74,
        "sta": 85,
        "morale": 72
      },
      {
        "name": "USA Playmaker",
        "pos": "MID",
        "atk": 81,
        "def": 62,
        "pas": 84,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "USA Winger",
        "pos": "FWD",
        "atk": 83,
        "def": 45,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 73
      },
      {
        "name": "USA Striker",
        "pos": "FWD",
        "atk": 84,
        "def": 42,
        "pas": 70,
        "ldr": 70,
        "sta": 82,
        "morale": 74
      }
    ]
  },
  {
    "id": "can",
    "name": "Canada",
    "group": "B",
    "rating": 79,
    "players": [
      {
        "name": "Canada Keeper",
        "pos": "GK",
        "atk": 18,
        "def": 79,
        "pas": 70,
        "ldr": 72,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Canada Centre Back",
        "pos": "DEF",
        "atk": 40,
        "def": 79,
        "pas": 72,
        "ldr": 73,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Canada Full Back",
        "pos": "DEF",
        "atk": 62,
        "def": 77,
        "pas": 75,
        "ldr": 68,
        "sta": 84,
        "morale": 72
      },
      {
        "name": "Canada Anchor",
        "pos": "MID",
        "atk": 65,
        "def": 79,
        "pas": 76,
        "ldr": 74,
        "sta": 85,
        "morale": 72
      },
      {
        "name": "Canada Playmaker",
        "pos": "MID",
        "atk": 79,
        "def": 62,
        "pas": 82,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Canada Winger",
        "pos": "FWD",
        "atk": 81,
        "def": 45,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 73
      },
      {
        "name": "Canada Striker",
        "pos": "FWD",
        "atk": 82,
        "def": 42,
        "pas": 70,
        "ldr": 70,
        "sta": 82,
        "morale": 74
      }
    ]
  },
  {
    "id": "ger",
    "name": "Germany",
    "group": "E",
    "rating": 87,
    "players": [
      {
        "name": "Germany Keeper",
        "pos": "GK",
        "atk": 18,
        "def": 87,
        "pas": 70,
        "ldr": 72,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Germany Centre Back",
        "pos": "DEF",
        "atk": 40,
        "def": 87,
        "pas": 72,
        "ldr": 73,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Germany Full Back",
        "pos": "DEF",
        "atk": 62,
        "def": 85,
        "pas": 75,
        "ldr": 68,
        "sta": 84,
        "morale": 72
      },
      {
        "name": "Germany Anchor",
        "pos": "MID",
        "atk": 65,
        "def": 87,
        "pas": 76,
        "ldr": 74,
        "sta": 85,
        "morale": 72
      },
      {
        "name": "Germany Playmaker",
        "pos": "MID",
        "atk": 87,
        "def": 62,
        "pas": 90,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Germany Winger",
        "pos": "FWD",
        "atk": 89,
        "def": 45,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 73
      },
      {
        "name": "Germany Striker",
        "pos": "FWD",
        "atk": 90,
        "def": 42,
        "pas": 70,
        "ldr": 70,
        "sta": 82,
        "morale": 74
      }
    ]
  },
  {
    "id": "net",
    "name": "Netherlands",
    "group": "F",
    "rating": 86,
    "players": [
      {
        "name": "Netherlands Keeper",
        "pos": "GK",
        "atk": 18,
        "def": 86,
        "pas": 70,
        "ldr": 72,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Netherlands Centre Back",
        "pos": "DEF",
        "atk": 40,
        "def": 86,
        "pas": 72,
        "ldr": 73,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Netherlands Full Back",
        "pos": "DEF",
        "atk": 62,
        "def": 84,
        "pas": 75,
        "ldr": 68,
        "sta": 84,
        "morale": 72
      },
      {
        "name": "Netherlands Anchor",
        "pos": "MID",
        "atk": 65,
        "def": 86,
        "pas": 76,
        "ldr": 74,
        "sta": 85,
        "morale": 72
      },
      {
        "name": "Netherlands Playmaker",
        "pos": "MID",
        "atk": 86,
        "def": 62,
        "pas": 89,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Netherlands Winger",
        "pos": "FWD",
        "atk": 88,
        "def": 45,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 73
      },
      {
        "name": "Netherlands Striker",
        "pos": "FWD",
        "atk": 89,
        "def": 42,
        "pas": 70,
        "ldr": 70,
        "sta": 82,
        "morale": 74
      }
    ]
  },
  {
    "id": "jap",
    "name": "Japan",
    "group": "L",
    "rating": 82,
    "players": [
      {
        "name": "Japan Keeper",
        "pos": "GK",
        "atk": 18,
        "def": 82,
        "pas": 70,
        "ldr": 72,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Japan Centre Back",
        "pos": "DEF",
        "atk": 40,
        "def": 82,
        "pas": 72,
        "ldr": 73,
        "sta": 82,
        "morale": 72
      },
      {
        "name": "Japan Full Back",
        "pos": "DEF",
        "atk": 62,
        "def": 80,
        "pas": 75,
        "ldr": 68,
        "sta": 84,
        "morale": 72
      },
      {
        "name": "Japan Anchor",
        "pos": "MID",
        "atk": 65,
        "def": 82,
        "pas": 76,
        "ldr": 74,
        "sta": 85,
        "morale": 72
      },
      {
        "name": "Japan Playmaker",
        "pos": "MID",
        "atk": 82,
        "def": 62,
        "pas": 85,
        "ldr": 72,
        "sta": 82,
        "morale": 74
      },
      {
        "name": "Japan Winger",
        "pos": "FWD",
        "atk": 84,
        "def": 45,
        "pas": 75,
        "ldr": 66,
        "sta": 84,
        "morale": 73
      },
      {
        "name": "Japan Striker",
        "pos": "FWD",
        "atk": 85,
        "def": 42,
        "pas": 70,
        "ldr": 70,
        "sta": 82,
        "morale": 74
      }
    ]
  }
];
