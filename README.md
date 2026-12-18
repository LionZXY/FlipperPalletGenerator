
## How to

1) Export the color collection to .json, either way:
   - run `figma-export.js` through the Figma MCP `use_figma` tool with the file key of the kit and save the result; it needs view access only
   - or, with Edit access, use https://www.figma.com/community/plugin/1256972111705530093/export-import-variables
2) `./gradlew run --args="<pallet.json> [--platform macOS] [--exclude <other.json>]"`; the output goes to `out/`

## BUSY iOS

`out/iOS/ColorFat.swift` replaces a file in `StyleConstants/Sources/StyleConstants/Generated/` of the iOS repo:

| File | Source | Command |
|---|---|---|
| `ColorsV3.swift` | Mobile Kit → `MobileKit.json` | `./gradlew run --args="MobileKit.json"` |
| `Colors+macOS.swift` | Desktop Kit → `DesktopKit.json` | `./gradlew run --args="DesktopKit.json --platform macOS --exclude MobileKit.json"` |
| `ColorsV2.swift` | old light/dark palette → `BSB.json` | `./gradlew run --args="BSB.json"` |
