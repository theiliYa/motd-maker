# MOTD Maker

A small web tool for writing Minecraft server messages (MOTD) with color codes and previewing them like the server list. Built with plain HTML, CSS and JavaScript.

![Preview of MOTD Maker](./preview.png)

**Live demo:** [theiliya.github.io/motd-maker](https://theiliya.github.io/motd-maker/)

## Features

- Two-line message editor with live preview in a Minecraft-style server list entry
- All 16 Minecraft color codes (`&0`–`&f`) and style codes (`&l`, `&o`, `&n`, `&m`, `&k`, `&r`)
- Click a color or style button to insert its code at the cursor
- Swap the two lines with one click
- Reset back to the default example with one click
- Generates the ready-to-paste `motd=` line for `server.properties` (with `§` codes and `\n`)
- Copy button with a short confirmation message
- Supports both `&` and `§` as the code character
- No dependencies or build step

## Run it

Open `index.html` in any modern browser, or try the live demo above.

## Color codes

| Code | Color | Code | Color |
|------|-------|------|-------|
| `&0` | Black | `&8` | Dark gray |
| `&1` | Dark blue | `&9` | Blue |
| `&2` | Dark green | `&a` | Green |
| `&3` | Dark aqua | `&b` | Aqua |
| `&4` | Dark red | `&c` | Red |
| `&5` | Dark purple | `&d` | Light purple |
| `&6` | Gold | `&e` | Yellow |
| `&7` | Gray | `&f` | White |

Styles: `&l` bold, `&o` italic, `&n` underline, `&m` strikethrough, `&k` obfuscated, `&r` reset. A color code also resets active styles, just like in Minecraft.

## What I practiced

- Parsing a small text format into styled DOM nodes (without `innerHTML`)
- Working with input selections and inserting text at the cursor
- Event delegation and live preview updates
- Generating an escaped `.properties` value
- Using the Clipboard API with a fallback

## License

MIT
