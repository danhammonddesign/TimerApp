"""The tune for each Brush Blast theme, played on recorded instruments by render.py.

`A4` is a note, `-` a rest, `x` a hit, `C4+E4` two at once, and `A4:2` lasts two beats.
A part that is shorter than the tune goes round again until it fills it.

Every tune is 32 bars of 4: the main tune (A) lightly, A again with the whole band,
a middle part (B), and A once more. That's about a minute, so it seldom repeats while brushing.
"""

STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
CHORDS = {"": [0, 4, 7], "m": [0, 3, 7], "7": [0, 4, 7, 10], "m7": [0, 3, 7, 10], "maj7": [0, 4, 7, 11]}
PART = 32  # beats in A, and in B


def pitch(name):
    """Middle C, C4, is 60."""
    bend = {"#": 1, "b": -1}.get(name[1], 0)
    return STEPS[name[0]] + bend + 12 * (int(name[-1]) + 1)


def comp(chords, pattern, low):
    """Each chord in turn with the same pattern; the numbers pick notes from the bottom of it up."""
    words = []
    for chord in chords.split():
        root = chord[:2] if chord[1:2] in ("#", "b") else chord[:1]
        tones = CHORDS[chord[len(root) :]]
        floor = pitch(low)
        base = floor + (pitch(root + "4") - floor) % 12
        for word in pattern.split():
            picks, _, beats = word.partition(":")
            notes = [base + tones[int(i) % len(tones)] + 12 * (int(i) // len(tones)) for i in picks.split("+") if i != "-"]
            names = "+".join(NAMES[n % 12] + str(n // 12 - 1) for n in notes) or "-"
            words.append(f"{names}:{beats}" if beats else names)
    return " ".join(words) + " "


def up(notes, steps):
    """The same notes so many semitones higher, or lower."""
    out = []
    for word in notes.split():
        names, colon, beats = word.partition(":")
        if names not in ("-", "|", "x"):
            moved = [pitch(n) + steps for n in names.split("+")]
            names = "+".join(NAMES[n % 12] + str(n // 12 - 1) for n in moved)
        out.append(names + colon + beats)
    return " ".join(out) + " "


def half(notes):
    """Quavers: every note that doesn't say lasts half a beat."""
    return " ".join(word if ":" in word or word == "|" else word + ":.5" for word in notes.split()) + " "


def bars(pattern, count=8):
    return (half(pattern) + " ") * count


R = f" -:{PART} "

# ------------------------------------------------------------------ Marble Drop: bouncy wooden bars
MARBLE_A = half("""G5 E5 C5 E5 G5:1 E5:1 | D5 B4 G4 B4 D5:1 G5:1 | C5 E5 A5 G5 E5:1 C5:1 | F5 G5 A5 F5 C5:1 A4:1 |
  G5 E5 C5 E5 G5:1 C6:1 | B5 A5 G5 D5 B4:1 D5:1 | G5 F5 D5 B4 D5:1 F5:1 | E5:1 G5:1 C5:2""")
MARBLE_B = half("""A5:1.5 G5 F5:1 C5:1 | E5:1.5 F5 G5:2 | G5:1.5 F5 D5:1 B4:1 | C5:1.5 D5 E5:2 |
  A5:1.5 G5 F5:1 A5:1 | G5:1.5 E5 C5:1 E5:1 | D5 F#5 A5 C6 A5:1 F#5:1 | G5 F5 D5 F5 G5:2""")
MARBLE = "C G Am F C G G7 C", "F C G Am F C D7 G"


def marble():
    a, b = MARBLE
    song = f"{a} {a} {b} {a}"
    return 120, 1.1, 0.2, [
        ("marimba", 1.1, MARBLE_A + MARBLE_A + R + MARBLE_A),
        ("xylophone", 0.35, R + up(MARBLE_A, 12) + R + up(MARBLE_A, 12)),
        ("flute", 0.75, R + R + MARBLE_B + R),
        ("glockenspiel", 0.28, R + R + comp(b, "3:1 4:1 5:2", "C5") + comp(a, "-:3 5:.5 4:.5", "C5")),
        ("pluckedViolins", 0.4, comp(song, "-:1 1+2+3:1 -:1 1+2+3:1", "G3")),
        ("pluckedCellos", 0.7, comp(song, "0:1.5 0:.5 2:1 1:1", "G2")),
        ("doubleBass", 0.5, R + comp(f"{a} {b} {a}", "0:2 2:2", "E2")),
        ("woodblock", 0.22, bars("- - x - - x x -")),
        ("shaker", 0.2, R + bars("x x x x x x x x", 24)),
        ("cajonLow", 0.45, R + bars("x:1.5 x x:2", 24)),
        ("cajonHigh", 0.35, R + bars("-:1 x:1 -:1 x:1", 24)),
    ]


# ------------------------------------------------------------------ Sand Art: a sunny beach
SAND_A = half("""C5 F5:1 A5 G5 F5 C5:1 | D5 F5:1 Bb5 A5 F5 D5:1 | C5 E5:1 G5 F5 E5 C5:1 | A4 C5:1 F5 C5:2 |
  C5 F5:1 A5 G5 F5 A5:1 | D6 Bb5:1 F5 D5:2 | E5 G5:1 Bb5 A5 G5 E5:1 | F5 A5:1 C5 F5:2""")
SAND_B = half("""D5:1.5 F5 Bb5:2 | A5:1.5 G5 F5:2 | G5:1.5 F5 E5:1 C5:1 | F5 G5 A5:1 C5:2 |
  D5:1.5 F5 Bb5:1 D6:1 | C6:1.5 A5 F5:2 | G5 B5 D6 B5 F5:1 D5:1 | E5 G5 Bb5 G5 C5:2""")
SAND = "F Bb C F F Bb C7 F", "Bb F C F Bb F G7 C7"


def sand():
    a, b = SAND
    song = f"{a} {a} {b} {a}"
    return 108, 1.0, 0.18, [
        ("ocarina", 0.8, SAND_A + R + R + SAND_A),
        ("marimba", 1.0, R + SAND_A + R + up(SAND_A, -12)),
        ("flute", 0.7, R + R + SAND_B + R),
        ("vibraphone", 0.35, R + R + comp(b, "1+2+3:1.5 1+2+3:2.5", "F3") + R),
        ("ukulele", 0.24, comp(song, "0:1 1+2+3:.5 1+2+3:1 1+2+3:.5 1+2+3:1", "G3")),
        ("doubleBass", 0.75, comp(song, "0:1.5 2:.5 3:1 2:1", "E2")),
        ("shaker", 0.25, bars("x x x x x x x x", 32)),
        ("congas", 0.42, R + bars("- - - x:1 x - x", 24)),
        ("lowConga", 0.5, R + bars("x:2.5 x:1.5", 24)),
        ("triangle", 0.15, "x:8"),
        ("windChimes", 0.1, "x:32"),
    ]


# ------------------------------------------------------------------ Secret Picture: tiptoeing detectives
TILES_A = half("""A4 - C5 - E5 D#5 E5:1 | A4 - C5 - E5:1 C5:1 | D5 - F5 - A5 G#5 A5:1 | G#5 E5 D5 B4 E5:2 |
  A4 - C5 - E5 D#5 E5:1 | A5 G5 E5 C5 A4:2 | B4 D5 G#4 B4 E5 D5 B4 G#4 | A4:1 E4:1 A4:1 -:1""")
TILES_B = half("""C5:1.5 D5 C5:1 A4:1 | G4:1.5 A4 G4:1 E4:1 | D5:1.5 E5 F5:1 D5:1 | C5:1.5 B4 A4:2 |
  A5:1.5 G5 F5:1 C5:1 | E5:1.5 F5 G5:1 E5:1 | D5 E5 D5 B4 G#4:1 B4:1 | E5 D5 B4 G#4 E4:2""")
TILES = "Am Am Dm E7 Am Am E7 Am", "F C Dm Am F C E7 E7"


def tiles():
    a, b = TILES
    song = f"{a} {a} {b} {a}"
    return 116, 1.2, 0.22, [
        ("clarinet", 0.8, TILES_A + R + TILES_B + TILES_A),
        ("celesta", 0.7, R + up(TILES_A, 12) + R + up(TILES_A, 12)),
        ("bassoon", 0.5, R + up(TILES_A, -12) + R + R),
        ("violas", 0.25, R + R + comp(b, "1:4", "C4") + R),
        ("violins", 0.25, R + R + comp(b, "2:4", "C4") + R),
        ("pluckedCellos", 0.85, comp(song, "0:1 2:1 3:1 2:1", "E2")),
        ("pluckedViolins", 0.4, comp(song, "-:1 2+3:.5 -:1.5 2+3:.5 -:.5", "A3")),
        ("vibraphone", 0.25, comp(a, "-:3.5 4:.5", "A3") * 2 + R + R),
        ("woodblock", 0.28, bars("x - - x - - x -")),
        ("hiHat", 0.2, R + bars("x - x x x - x x", 24)),
        ("cajonLow", 0.35, R + bars("x:2 x:2", 24)),
        ("tambourine", 0.22, R + R + bars("-:1 x:1 -:1 x:1", 16)),
    ]


# ------------------------------------------------------------------ Rocket Brush: a space adventure
SPACE_A = half("""D4:1.5 D4 A4:2 | F#4:1.5 A4 D5:2 | D5:1 B4 D5 G5:2 | F#5:1 E5 D5 A4:2 |
  B4:1.5 C#5 D5:1 F#5:1 | G5:1.5 F#5 D5:1 B4:1 | C#5:1 E5 C#5 A4:1 E5:1 | D5:3 -:1""")
SPACE_B = half("""F5:2 D5:1 Bb4:1 | E5:1.5 D5 C5:1 G5:1 | F#5:2 A5:2 | F#5:1 D5:1 A4:2 |
  D5:1 F5:1 Bb5:2 | G5:1 E5:1 C5:1 E5:1 | E5:2 C#5:2 | A4:1 C#5:1 E5:1 A5:1""")
SPACE = "D D G D Bm G A D", "Bb C D D Bb C A A"


def space():
    a, b = SPACE
    song = f"{a} {a} {b} {a}"
    return 124, 2.0, 0.28, [
        ("singingTrumpet", 0.85, SPACE_A + SPACE_A + R + SPACE_A),
        ("horns", 0.5, R + up(SPACE_A, -12) + comp(b, "0:4", "A3") + up(SPACE_A, -12)),
        ("violins", 0.65, comp(a, "4:4", "A3") + comp(a, "4:4", "A3") + SPACE_B + comp(a, "4:4", "A3")),
        ("violas", 0.35, comp(song, "2:4", "A3")),
        ("cellos", 0.45, comp(song, "0:.5 0:.5 2:.5 0:.5 3:.5 0:.5 2:.5 0:.5", "C3")),
        ("celesta", 0.35, comp(song, "3:.5 4:.5 5:.5 4:.5 6:.5 5:.5 4:.5 5:.5", "D4")),
        ("glockenspiel", 0.22, R + R + up(SPACE_B, 12) + R),
        ("doubleBass", 0.5, comp(song, "0:1 0:1 0:1 2:1", "E2")),
        ("snare", 0.35, R + bars("x:1 x:.25 x:.25 x x:1 x x", 24)),
        ("bassDrum", 0.6, bars("x:2 x:2", 32)),
        ("cymbal", 0.3, "x:32"),
    ]


# ------------------------------------------------------------------ Block Drop: a block party
OCEAN_A = half("""B4 D5 - G4 B4 D5 E5 D5 | B4:1.5 G4 E4:1 - G4 | C5 E5 - C5 E5 G5 E5 C5 | D5:1.5 A4 F#4:1 A4:1 |
  B4 D5 - G5 D5 B4 A4 G4 | E5:1.5 D5 B4:1 G4:1 | C5 D5 E5 G5 E5:1 C5:1 | D5 E5 D5 C5 A4:1 D5:1""")
OCEAN_B = half("""E5:1 G5 E5 B4:2 | C5:1 E5 G5 E5:2 | D5:1 G5 D5 B4:2 | A4 B4 D5 F#5 A5:1 F#5:1 |
  G5:1 E5 G5 B4:2 | E5 D5 C5 E5 G5:2 | A5 G5 E5 C5 A4:2 | A4 D5 F#5 A5 D5:2""")
OCEAN = "G Em C D G Em C D7", "Em C G D Em C Am D7"


def ocean():
    a, b = OCEAN
    song = f"{a} {a} {b} {a}"
    return 116, 0.8, 0.14, [
        ("saxophone", 0.85, OCEAN_A + OCEAN_A + R + OCEAN_A),
        ("mutedTrumpet", 0.7, R + R + OCEAN_B + R),
        ("vibraphone", 0.35, R + up(OCEAN_A, 12) + R + up(OCEAN_A, 12)),
        ("piano", 0.5, comp(song, "-:.5 1+2+3:1 1+2+3:1 1+2+3:.5 -:.5 1+2+3:.5", "D3")),
        ("doubleBass", 0.95, comp(song, "0:1 0:.5 2:1 0:.5 3:.5 2:.5", "E2")),
        ("cajonLow", 0.65, bars("x:1.5 x x:2", 32)),
        ("cajonHigh", 0.5, bars("-:1 x:1 -:1 x:.75 x:.25", 32)),
        ("hiHat", 0.25, R + bars("x x x x x x x x", 24)),
        ("claps", 0.35, R + bars("-:1 x:1 -:1 x:1", 24)),
        ("tambourine", 0.18, R + R + bars("x x x x x x x x", 16)),
    ]


# ------------------------------------------------------------------ Dino Stomp: big feet, little feet
DINO_A = half("""C3:1 Eb3 C3 G3:1 G3:1 | Eb3:1 D3 C3 G2:2 | Ab3:1 G3 F3 Eb3:1 C3:1 | D3:1 F3 D3 B2:1 G2:1 |
  C3:1 Eb3 C3 G3:1 C4:1 | Ab3 G3 F3 Ab3 C4:2 | B3:1 G3 F3 D3:1 B2:1 | C3:1 G2:1 C3:2""")
DINO_B = half("""G5 Bb5 G5 Eb5 G5:1 Bb5:1 | F5 Bb5 F5 D5 F5:2 | Eb5 G5 Eb5 C5 Eb5:1 G5:1 | Ab5 G5 F5 Eb5 C5:2 |
  G5 Bb5 G5 Eb5 Bb5:1 G5:1 | D5 F5 Bb5 F5 D5:2 | F5 Ab5 C6 Ab5 F5:1 C5:1 | D5 F5 G5 B5 G5:2""")
DINO = "Cm Cm Ab G Cm Fm G7 Cm", "Eb Bb Cm Ab Eb Bb Fm G7"


def dino():
    a, b = DINO
    song = f"{a} {a} {b} {a}"
    return 112, 1.3, 0.2, [
        ("trombone", 1.0, DINO_A + DINO_A + R + DINO_A),
        ("bassoon", 0.5, up(DINO_A, 12) + up(DINO_A, 12) + comp(b, "0:1 2:1 0:1 2:1", "Bb2") + up(DINO_A, 12)),
        ("clarinet", 0.6, R + up(DINO_A, 24) + R + up(DINO_A, 24)),
        ("piccolo", 0.4, R + R + up(DINO_B, 12) + R),
        ("marimba", 0.8, comp(a, "-:.5 3+4:.5 -:.5 3+4:.5 -:.5 3+4:.5 -:.5 3+4:.5", "G3") * 2 + DINO_B
            + comp(a, "-:.5 3+4:.5 -:.5 3+4:.5 -:.5 3+4:.5 -:.5 3+4:.5", "G3")),
        ("tuba", 0.8, comp(song, "0:1 -:1 2:1 -:1", "E2")),
        ("tomLow", 0.55, bars("x:1 -:1 x:1 x x", 32)),
        ("tomHigh", 0.4, R + bars("-:1 x:1 -:1 x:.5 x:.5", 24)),
        ("bassDrum", 0.55, bars("x:2 x:2", 32)),
        ("woodblock", 0.25, R + R + bars("x - x x x - x x", 8) + R),
        ("shaker", 0.2, R + bars("x x x x x x x x", 24)),
    ]


# ------------------------------------------------------------------ Brick Builder: a building-site ragtime
RAG_A = half("""D5 D#5 E5 G5:1 E5 D5 B4 | G5:1 B5:1 G5 D5 B4:1 | E5 F5 F#5 G5:1 E5 C5 G4 | B4 D5:1 G5 D5:2 |
  D5 D#5 E5 G5:1 E5 G5 B5 | B5 G5:1 E5 G5:2 | A5 G5 E5 C#5 A4:1 C#5:1 | D5 F#5 A5 C6 A5:1 F#5:1""")
RAG_B = half("""C5:1 E5:1 G5 A5 G5 E5 | D5:1 G5:1 B5:2 | A5 F#5 D5 F#5 A5:1 C6:1 | B5 A5 G5 D5 B4:2 |
  E5:1 G5:1 C6 B5 A5 G5 | B5:1 G5 D5 G5:2 | F#5 A5 C6 A5 F#5 E5 D5 C5 | B4:1 D5:1 G5:2""")
RAG = "G G C G G Em A7 D7", "C G D7 G C G D7 G"


def rainbow():
    a, b = RAG
    song = f"{a} {a} {b} {a}"
    return 120, 0.8, 0.13, [
        ("oldPiano", 1.0, RAG_A + RAG_A + comp(b, "-:1 1+2+3:1 -:1 1+2+3:1", "G3") + RAG_A),
        ("piccolo", 0.3, R + up(RAG_A, 12) + R + up(RAG_A, 12)),
        ("clarinet", 0.75, R + R + RAG_B + R),
        ("banjo", 0.35, comp(song, "-:1 1+2+3:.5 1+2+3:.5 -:1 1+2+3:.5 1+2+3:.5", "G3")),
        ("tuba", 0.75, comp(song, "0:1 -:1 2:1 -:1", "E2")),
        ("doubleBass", 0.5, comp(song, "0:2 2:2", "E2")),
        ("woodblock", 0.3, bars("x - x x - x x -", 8) + R + bars("x - x x - x x -", 8) + R),
        ("snare", 0.25, R + bars("-:1 x:1 -:1 x:1", 24)),
        ("tambourine", 0.22, R + R + bars("- x - x - x - x", 16)),
        ("bassDrum", 0.45, R + bars("x:2 x:2", 24)),
        ("triangle", 0.15, "x:16"),
    ]


# ------------------------------------------------------------------ Marble Run: a clockwork machine
ROBOT_A = half("""E5:1 B4 E5 G5 F#5 E5:1 | B4:1 G4 B4 E5:2 | G5:1 E5 G5 C6 B5 G5:1 | A5:1 F#5 D5 A4:2 |
  E5:1 B4 E5 G5 A5 B5:1 | G5 F#5 E5 B4 E5:2 | A5 G5 E5 C5 A4:1 C5:1 | B4 D#5 F#5 A5 F#5:1 D#5:1""")
ROBOT_B = half("""D5:1.5 G5 B5:1 G5:1 | A5:1.5 F#5 D5:2 | G5:1.5 E5 B4:1 E5:1 | C5 E5 G5 E5 C5:2 |
  B5:1.5 G5 D5:1 G5:1 | F#5 A5 D6 A5 F#5:2 | E5 A5 C6 A5 E5:1 C5:1 | D#5 F#5 B5 F#5 D#5 B4 A4 F#4""")
ROBOT = "Em Em C D Em Em Am B7", "G D Em C G D Am B7"


def robot():
    a, b = ROBOT
    song = f"{a} {a} {b} {a}"
    return 126, 1.0, 0.18, [
        ("musicBox", 1.3, ROBOT_A + R + R + ROBOT_A),
        ("brightZither", 0.7, R + ROBOT_A + R + ROBOT_A),
        ("recorder", 0.7, R + R + ROBOT_B + R),
        ("xylophone", 0.4, comp(song, "0:.5 2:.5 3:.5 2:.5 4:.5 2:.5 3:.5 2:.5", "E4")),
        ("pluckedCellos", 0.75, comp(song, "0:.5 0:.5 -:.5 0:.5 2:.5 -:.5 3:.5 2:.5", "E2")),
        ("doubleBass", 0.5, R + comp(f"{a} {b} {a}", "0:2 2:2", "E2")),
        ("violins", 0.22, R + R + comp(b, "2:4", "B3") + comp(a, "2:4", "B3")),
        ("hiHat", 0.25, bars("x x x x x x x x", 32)),
        ("woodblock", 0.28, bars("- x - x - - x -", 32)),
        ("cajonLow", 0.5, R + bars("x:1 x:1 x:1 x:1", 24)),
        ("cajonHigh", 0.4, R + bars("-:1 x:1 -:1 x:1", 24)),
    ]


# Drums carry the brushing beat, so they play up.
DRUMS = {"woodblock", "shaker", "cajonLow", "cajonHigh", "congas", "lowConga", "hiHat", "tambourine", "claps", "snare", "bassDrum", "tomLow", "tomHigh"}
SCORES = {}
for make in (marble, sand, tiles, space, ocean, dino, rainbow, robot):
    speed, room, echo, parts = make()
    parts = [(by, vol * (1.8 if by in DRUMS else 1), notes) for by, vol, notes in parts]
    SCORES[make.__name__] = {"speed": speed, "room": room, "echo": echo, "parts": parts}
