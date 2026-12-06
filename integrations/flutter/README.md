# gnome-ui theme for Flutter

**Level: Theme only.** `public/gnome_theme.dart` (served at `/gnome_theme.dart`) maps the gnome-ui design tokens to a Flutter
Material 3 `ThemeData`. It does not include gnome-ui widgets: the components are React (Base UI) and have no Flutter port. You
get the colours, radii and component themes (buttons, inputs, cards, dialogs, tabs, switches...), and you build screens
with the regular Material widgets.

## What the file exports

`class GnomeTheme` (private constructor, static members only):

| Member | Description |
| :--- | :--- |
| `GnomeTheme.lightTheme` / `GnomeTheme.darkTheme` | `ThemeData` with `useMaterial3: true`, a `ColorScheme`, a `TextTheme` and widget themes. |
| `light*` / `dark*` colours | `lightBackground`, `lightForeground`, `lightCard`, `lightPrimary`, `lightOnPrimary`, `lightDestructive`, `lightSuccess`, `lightWarning`, `lightBorder`, `lightInput`, `lightMuted`, `lightMutedForeground`, and the same with the `dark` prefix. |
| `radiusSm`, `radiusMd`, `radiusLg`, `radiusXl` | `4`, `6`, `8`, `12` logical pixels (`--radius: 0.5rem` = 8). |

`fontFamily` is `'Ubuntu'`.

## Install

1. Copy the file into your app:

   ```bash
   curl -o lib/gnome_theme.dart https://gnome-react-ui.vercel.app/gnome_theme.dart
   ```

   (once the docs site is deployed at that address), or copy `public/gnome_theme.dart` from this repository.

2. Bundle the Ubuntu font (download from [Google Fonts](https://fonts.google.com/specimen/Ubuntu)) and declare it in
   `pubspec.yaml`:

   ```yaml
   flutter:
     uses-material-design: true
     fonts:
       - family: Ubuntu
         fonts:
           - asset: assets/fonts/Ubuntu-Light.ttf
             weight: 300
           - asset: assets/fonts/Ubuntu-Regular.ttf
           - asset: assets/fonts/Ubuntu-Medium.ttf
             weight: 500
           - asset: assets/fonts/Ubuntu-Bold.ttf
             weight: 700
   ```

   If the font is missing Flutter falls back to the platform font; nothing breaks.

## Use

```dart
import 'package:flutter/material.dart';
import 'gnome_theme.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: GnomeTheme.lightTheme,
      darkTheme: GnomeTheme.darkTheme,
      themeMode: ThemeMode.system, // or ThemeMode.light / ThemeMode.dark
      home: Scaffold(
        appBar: AppBar(title: const Text('gnome-ui')),
        body: Center(
          child: ElevatedButton(onPressed: () {}, child: const Text('Save')),
        ),
      ),
    );
  }
}
```

Reading tokens directly:

```dart
Container(
  decoration: BoxDecoration(
    color: GnomeTheme.lightMuted,
    borderRadius: BorderRadius.circular(GnomeTheme.radiusLg),
  ),
);
```

## Colours and the web tokens

Each constant is the sRGB conversion of the matching oklch token in `app/global.css`:

| Token | Light | Dark |
| :--- | :--- | :--- |
| `--background` | `#FBFAF9` | `#140C14` |
| `--foreground` | `#222126` | `#F5F5F5` |
| `--card` | `#FFFFFF` | `#20171F` |
| `--primary` | `#D94F2D` | `#E75C3A` |
| `--primary-foreground` | `#F8F8F8` | `#F8F8F8` |
| `--destructive` | `#C53637` | `#D74745` |
| `--success` | `#05893E` | `#05893E` |
| `--warning` | `#E89D00` | `#E89D00` |
| `--border` | `#CECCD3` | `#493F47` |
| `--input` | `#CECCD3` | `#433942` |
| `--muted` | `#EBEAEE` | `#2F252E` |
| `--muted-foreground` | `#646268` | `#AFA9AE` |

The conversion (oklch to linear sRGB, gamut-clipped) was run with a script; it is a plain clipped conversion, so a browser's
gamut mapping may differ by a few units for the most saturated values. The accent themes (`data-theme="cyan"`, ...) are not part of the Flutter file:
override `ColorScheme.primary` with `GnomeTheme.lightTheme.copyWith(colorScheme: ...)` if you need another accent.

## Compatibility

- Material 3 only (`useMaterial3: true`).
- Written against the current widget-theme classes (`CardThemeData`, `DialogThemeData`, `TabBarThemeData`, `WidgetState`,
  `Color.withValues`), so use a recent Flutter (3.35 or newer is recommended; older versions were not tested).
- The `ThemeData` constructor is checked by `flutter analyze`, and a widget test builds an app with both themes.

## Verification

Run with Flutter 3.50.2 / Dart 3.14.2 (stable) on a fresh `flutter create` project:

- `flutter analyze`: no errors. Two `info` hints remain: `package:flutter/material.dart` is flagged as deprecated in favour of
  `package:material_ui/material_ui.dart` in that SDK; the import still works.
- `flutter test`: a widget test that pumps `MaterialApp(theme: GnomeTheme.lightTheme, darkTheme: GnomeTheme.darkTheme)` passes.
- Not verified: running on a device/emulator, the Ubuntu font bundle, and the `google_fonts` package
  (`GoogleFonts.ubuntuTextTheme(...)` produced a `TextTheme` type mismatch with the latest `google_fonts` on Flutter 3.50.2,
  so bundle the font files instead).
