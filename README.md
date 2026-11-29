# ₊˚ discord-dracula ˚₊

A cute Dracula theme for Discord, which partially restores the old layout from
before the *visual refresh*.

<img src=".github/assets/showcase_1.webp" alt="Theme preview of the chat">

<details>
<summary><b>More screenshots</b></summary>
<br/>
<img src=".github/assets/showcase_2.webp" alt="Another preview of the chat">
<br/><br/>
<img src=".github/assets/showcase_3.webp" alt="Theme preview of the chat">
<br/><br/>
<img src=".github/assets/showcase_4.webp" alt="Theme preview of the chat">
</details>

## Requirements

- A client that can load custom CSS: [Vencord], [Vesktop] or [BetterDiscord].
  The stock Discord client cannot load themes.
- **Dark mode.** Only Discord's dark themes are styled.

## Installation

Pick one of the two options below. Do not use both at the same time.

### Option 1: custom CSS (recommended)

Paste this at the **top** of your client's custom CSS, so it loads before your
own tweaks:

```css
@import url("https://xabbott1.github.io/discord-dracula/main.css");
```

| Client        | Where                             |
| ------------- | --------------------------------- |
| Vencord       | Settings → Vencord → Custom CSS   |
| Vesktop       | Settings → Vencord → Custom CSS   |
| BetterDiscord | Settings → Custom CSS             |

This version points at the published stylesheet, so theme updates arrive on
their own.

### Option 2: theme file

Download [`dracula.theme.css`] and put it in your client's themes folder, then
enable **dracula** in the themes list:

| Client        | Where                                              |
| ------------- | -------------------------------------------------- |
| Vencord       | Settings → Vencord → Themes → *Open Themes Folder* |
| Vesktop       | Settings → Vencord → Themes → *Open Themes Folder* |
| BetterDiscord | Settings → Themes → *Open Theme Folder*            |

### Recommended plugin

With Vencord or Vesktop, enable the **PlainFolderIcon** plugin to get the folder
icons shown in the screenshots.

### Experiments plugin

If the Experiments plugin is enabled with the "Toolbar Dev Menu" option, add
this to your custom CSS so the menu does not overlap the window buttons:

```css
section[class^="title_"] > div > div[class^="toolbar_"]::after {
	width: 190px;
}
```

## About this fork

This is a maintained fork of [`rushiiMachine/discord-dracula`], originally
created by rushii. Upstream is no longer maintained, so this fork carries
compatibility updates for current Discord versions. The guild bar revert is
based on the actively maintained [`scattagain/VencordStuff`].

Maintained by [`xabbott`].

## Credits

- Original theme: rushii ([`rushiiMachine/discord-dracula`]).
- Inspiration: the outdated [`fawni/dracula`] theme by fawn.
- Guild list visual-refresh revert: [`scattagain/VencordStuff`].
- Other visual-refresh reverts: [`MaiRiosIPla/unshittify-discord`].
- Selector benchmark: adapted from [`refact0r/system24`] (MIT).

If you like the theme, consider [sponsoring rushii ♡] or leaving a star.

## Developing

Requires [Node.js] 22+ and pnpm 10 (the version pinned in `package.json` is used
through corepack).

```shell
$ git clone https://github.com/xabbott1/discord-dracula
$ cd discord-dracula
$ corepack enable
$ pnpm install
$ cp .env.example .env
# Fill in the variables below, then:
$ pnpm watch
```

`.env`:

| Variable     | Used by                          | Meaning                                                                                                        |
| ------------ | -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `THEMES_DIR` | `pnpm dev`, `pnpm watch`         | Your client's `themes` folder. The compiled theme is written there as `dracula.theme.css` after every change. |
| `DISCORD_EXE`| `pnpm launchDiscord`, `pnpm bench`| Path to Discord's or Vesktop's executable.                                                                      |

`pnpm watch` overwrites `dracula.theme.css` in that folder with your local
build — that is what makes hot reload work. Download the released file again if
you want the published version back.

### Scripts

| Command                          | What it does                                                                 |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `pnpm watch`                     | Compile on every change and copy the result into `THEMES_DIR`                 |
| `pnpm dev`                       | Compile once                                                                  |
| `pnpm build`                     | Lint, then write the compressed `dist/main.css` and its source map            |
| `pnpm lint` / `pnpm lint:fix`    | Stylelint                                                                     |
| `pnpm test`                      | Unit tests for the benchmark's selector parser                                |
| `pnpm launchDiscord`             | Restart Discord with the Chrome debug port open                               |
| `pnpm bench`                     | Compile, then time every selector in the client started by `launchDiscord`    |

`launchDiscord` leaves the debug port open until you quit Discord. Close the
client after benchmarking.

## Publishing

`pnpm build` writes the compressed theme to `dist/main.css` and its source map
to `dist/main.css.map`. The GitHub Actions workflow runs the tests and the
build, then publishes those two files to the `builds` branch, which GitHub
Pages serves at <https://xabbott1.github.io/discord-dracula/main.css>. The
workflow creates the `builds` branch if it does not exist yet.

If Actions is disabled on a fork, commit those two files to the `builds` branch
manually.

[//]: # (@formatter:off)

[Vencord]: https://vencord.dev
[Vesktop]: https://github.com/Vencord/Vesktop
[BetterDiscord]: https://betterdiscord.app
[Node.js]: https://nodejs.org/en
[`dracula.theme.css`]: https://github.com/xabbott1/discord-dracula/blob/master/dracula.theme.css
[sponsoring rushii ♡]: https://github.com/sponsors/rushiiMachine
[`rushiiMachine/discord-dracula`]: https://github.com/rushiiMachine/discord-dracula
[`xabbott`]: https://github.com/xabbott1
[`fawni/dracula`]: https://github.com/fawni/dracula
[`scattagain/VencordStuff`]: https://github.com/scattagain/VencordStuff
[`MaiRiosIPla/unshittify-discord`]: https://github.com/MaiRiosIPla/unshittify-discord
[`refact0r/system24`]: https://github.com/refact0r/system24

[//]: # (@formatter:on)
