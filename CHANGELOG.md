# Changelog

## [6.27.0](https://github.com/yao-pkg/pkg/compare/v6.26.3...v6.27.0) (2026-12-21)

### Features

- bump fetch 3.6.11 with nodejs 22.24.0, 24.24.0, 26.15.1 ([#351](https://github.com/yao-pkg/pkg/issues/351)) ([1c015c6](https://github.com/yao-pkg/pkg/commit/1c015c68355f90430f3ec10d8822bae9cf0c7a8c))

### Bug Fixes

- **deps:** upgrade tar to v8.1.8 ([#346](https://github.com/yao-pkg/pkg/issues/346)) ([94d13c7](https://github.com/yao-pkg/pkg/commit/94d13c7e61efc5cdbe2b33230972696f98116e1e))

### Documentation

- add Cybus as sponsor, move dotenvx to past sponsors ([#348](https://github.com/yao-pkg/pkg/issues/348)) ([61a6aef](https://github.com/yao-pkg/pkg/commit/61a6aefe297290f6ee2e9001a1035d2750df7bf6))

## [6.26.3](https://github.com/yao-pkg/pkg/compare/v6.26.2...v6.26.3) (2026-12-05)

### Features

- bump fetch 3.6.10 ([#342](https://github.com/yao-pkg/pkg/issues/342)) ([34e8a13](https://github.com/yao-pkg/pkg/commit/34e8a134e632ddd100b1363befd3507d3de58e71))

## [6.26.2](https://github.com/yao-pkg/pkg/compare/v6.26.1...v6.26.2) (2026-12-04)

### Features

- bump fetch 3.6.9 with nodejs 24.23.0, 26.14.0 ([#339](https://github.com/yao-pkg/pkg/issues/339)) ([e1c3bfe](https://github.com/yao-pkg/pkg/commit/e1c3bfe46f94e7beb6d3e2f17edbd114166362dd))

## [6.26.1](https://github.com/yao-pkg/pkg/compare/v6.26.0...v6.26.1) (2026-11-27)

### Bug Fixes

- match Node's argument handling in patched child_process ([#335](https://github.com/yao-pkg/pkg/issues/335)) ([feda456](https://github.com/yao-pkg/pkg/commit/feda456fed803a48fe03d586a7b7d546b0180a0a)), closes [#334](https://github.com/yao-pkg/pkg/issues/334)

## [6.26.0](https://github.com/yao-pkg/pkg/compare/v6.25.0...v6.26.0) (2026-11-21)

### Features

- bump fetch 3.6.8 with nodejs 22.23.5, 24.22.3, 26.13.1 ([#327](https://github.com/yao-pkg/pkg/issues/327)) ([ff27399](https://github.com/yao-pkg/pkg/commit/ff273991d58e7aedb052e95f455bbddf4bf218cc))

### Bug Fixes

- resolve ESM-only exports conditions when packaging ([#281](https://github.com/yao-pkg/pkg/issues/281)) ([#283](https://github.com/yao-pkg/pkg/issues/283)) ([6056784](https://github.com/yao-pkg/pkg/commit/60567842704e21a511a84dfb57a92e9a95b69c78))
- **sea:** patch child_process in worker threads ([#325](https://github.com/yao-pkg/pkg/issues/325)) ([20bd9a4](https://github.com/yao-pkg/pkg/commit/20bd9a4a59004ed8d7b0abafc47e20043606370a))
- **sea:** support alpine (musl) targets ([#324](https://github.com/yao-pkg/pkg/issues/324)) ([ec34ac4](https://github.com/yao-pkg/pkg/commit/ec34ac4baa67ddf5fbc684102f46d035623e69de))
- support package.json "imports" (subpath imports like [#name](https://github.com/yao-pkg/pkg/issues/name)) ([#322](https://github.com/yao-pkg/pkg/issues/322)) ([c71fa01](https://github.com/yao-pkg/pkg/commit/c71fa013c7bab5434a6a7b70347e6b6c5ba292b7)), closes [#328](https://github.com/yao-pkg/pkg/issues/328)

## [6.25.0](https://github.com/yao-pkg/pkg/compare/v6.24.0...v6.25.0) (2026-11-02)

### Bug Fixes

- **fabricator:** stop bytecode hangs from header aliasing and stdout traces ([#294](https://github.com/yao-pkg/pkg/issues/294)) ([169287a](https://github.com/yao-pkg/pkg/commit/169287a057c2ceed7500305759c60dbfc932cc21))
- **prelude:** resolve symlinks consistently in classic and SEA modes ([#296](https://github.com/yao-pkg/pkg/issues/296)) ([f5af0a0](https://github.com/yao-pkg/pkg/commit/f5af0a07b6a1510fd1cc71dac5e68f6f73c74791)), closes [#295](https://github.com/yao-pkg/pkg/issues/295) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [test-99-#108](https://github.com/yao-pkg/test-99-/issues/108) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [#295](https://github.com/yao-pkg/pkg/issues/295) [#295](https://github.com/yao-pkg/pkg/issues/295) [#299](https://github.com/yao-pkg/pkg/issues/299) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [robertsLando/vfs#4](https://github.com/robertsLando/vfs/issues/4) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [robertsLando/vfs#4](https://github.com/robertsLando/vfs/issues/4) [robertsLando/vfs#4](https://github.com/robertsLando/vfs/issues/4) [test-99-#295](https://github.com/yao-pkg/test-99-/issues/295) [robertsLando/vfs#4](https://github.com/robertsLando/vfs/issues/4) [test-99-#1505](https://github.com/yao-pkg/test-99-/issues/1505) [#305](https://github.com/yao-pkg/pkg/issues/305) [#295](https://github.com/yao-pkg/pkg/issues/295)
- publish native addon cache files atomically ([#313](https://github.com/yao-pkg/pkg/issues/313)) ([8ddf2aa](https://github.com/yao-pkg/pkg/commit/8ddf2aa02d08d3cedfb7ea03b3257802833d1bcf))
- report snapshot symlinks as links in lstat, readlink and readdir ([#310](https://github.com/yao-pkg/pkg/issues/310)) ([d6ee147](https://github.com/yao-pkg/pkg/commit/d6ee147a0aee61df857812cf682c97325113210a)), closes [robertsLando/vfs#4](https://github.com/robertsLando/vfs/issues/4)

## [6.24.0](https://github.com/yao-pkg/pkg/compare/v6.23.0...v6.24.0) (2026-10-23)

### Features

- bump fetch 3.6.7 with nodejs 22.23.4, 24.22.1, 26.12.1 ([#319](https://github.com/yao-pkg/pkg/issues/319)) ([f139a3e](https://github.com/yao-pkg/pkg/commit/f139a3ef2ab1a50d45212181c5867fa60adb062f))

### Bug Fixes

- **prelude:** extract compressed files into the native addon cache dir ([#309](https://github.com/yao-pkg/pkg/issues/309)) ([c819e37](https://github.com/yao-pkg/pkg/commit/c819e3795f771e148b1c9760346322c626949f52))
- **prelude:** import homedir and create ~/.pkg-cache before mkdtemp ([#316](https://github.com/yao-pkg/pkg/issues/316)) ([19c899e](https://github.com/yao-pkg/pkg/commit/19c899e525906c0fdf01f7599a8f27b9f3437a51)), closes [#166](https://github.com/yao-pkg/pkg/issues/166)
- **sea:** always load the VFS polyfill instead of node:vfs ([#318](https://github.com/yao-pkg/pkg/issues/318)) ([28b9fb4](https://github.com/yao-pkg/pkg/commit/28b9fb44af5bf75a59982f00aac16432128137c0)), closes [nodejs/node#66318](https://github.com/nodejs/node/issues/66318) [#317](https://github.com/yao-pkg/pkg/issues/317)
- use cache directory in users home instead of system-wide tmp dir ([#166](https://github.com/yao-pkg/pkg/issues/166)) ([43feb8b](https://github.com/yao-pkg/pkg/commit/43feb8bba68b1db74f9090823679efda6907c2db))

## [6.23.0](https://github.com/yao-pkg/pkg/compare/v6.22.0...v6.23.0) (2026-09-29)

### Features

- bump fetch 3.6.6 with nodejs 24.20.0, 26.8.1 ([#298](https://github.com/yao-pkg/pkg/issues/298)) ([30924f0](https://github.com/yao-pkg/pkg/commit/30924f0980fbb7440552bed84439402f56cb70cd))

### Bug Fixes

- **sea:** patch process.dlopen in worker threads ([#297](https://github.com/yao-pkg/pkg/issues/297)) ([fd33206](https://github.com/yao-pkg/pkg/commit/fd332066684156c3b2af196ffe455c38e6fbefdc)), closes [#293](https://github.com/yao-pkg/pkg/issues/293)
- treat private class methods as function boundaries in TLA detection ([#307](https://github.com/yao-pkg/pkg/issues/307)) ([d3e91a9](https://github.com/yao-pkg/pkg/commit/d3e91a91432caaf162fd0aec3c2a0041904630cc))

### Test added

- pin node-opcua to 2.181.0 in test-80 ([#308](https://github.com/yao-pkg/pkg/issues/308)) ([36f18af](https://github.com/yao-pkg/pkg/commit/36f18af161c222baf62d1e1074f1add78ff4e7f3))

## [6.22.0](https://github.com/yao-pkg/pkg/compare/v6.21.0...v6.22.0) (2026-07-30)

### Features

- bump fetch 3.6.5 with nodejs 22.23.2, 24.18.1, 26.5.1 ([#291](https://github.com/yao-pkg/pkg/issues/291)) ([e1a96ae](https://github.com/yao-pkg/pkg/commit/e1a96ae0efae0013f4a66a066442a4eef1f52d38))

### Bug Fixes

- **prelude:** throw instead of crashing on Intl.Segmenter with small-icu ([#290](https://github.com/yao-pkg/pkg/issues/290)) ([cbc7629](https://github.com/yao-pkg/pkg/commit/cbc7629cc5b427c8b062a30738f026a4fba86fe4))

### Chores

- **ci:** use node 24.x for release, drop npm upgrade step ([c1e10f5](https://github.com/yao-pkg/pkg/commit/c1e10f542a00843d758325027ae81b69b5bcf51f))

## [6.21.0](https://github.com/yao-pkg/pkg/compare/v6.19.0...v6.21.0) (2026-06-30)

### Features

- build hooks (preBuild, postBuild, per-file transform) ([#273](https://github.com/yao-pkg/pkg/issues/273)) ([3667383](https://github.com/yao-pkg/pkg/commit/3667383c983b3e1819e3af8888491ce13ea964d6)), closes [package.json#pkg](https://github.com/yao-pkg/package.json/issues/pkg)
- bump fetch 3.6.3 with node 22.22.3, 24.15.0 and 26.2.0 ([#277](https://github.com/yao-pkg/pkg/issues/277)) ([546bbf0](https://github.com/yao-pkg/pkg/commit/546bbf02f1cff07527c770cc0853b0d9d586eac7))
- bump fetch 3.6.4 with nodejs 22.23.1, 24.18.0, 26.4.0 ([#288](https://github.com/yao-pkg/pkg/issues/288)) ([3520d26](https://github.com/yao-pkg/pkg/commit/3520d26250d4b9bc957f8b3b4970897d7cb94c3a))

### Bug Fixes

- **detector:** pick up six more silent-drop shapes (re-exports, new URL, multi-arg path.join, path.resolve(\_\_dirname,…), createRequire aliases, import.meta.resolve) ([#272](https://github.com/yao-pkg/pkg/issues/272)) ([ea66111](https://github.com/yao-pkg/pkg/commit/ea66111a675bc11a802abab2ab58d91c4897711f)), closes [#269](https://github.com/yao-pkg/pkg/issues/269)
- **sea:** set process.pkg in worker threads ([#270](https://github.com/yao-pkg/pkg/issues/270)) ([376e2a4](https://github.com/yao-pkg/pkg/commit/376e2a44c2048f79912cd45e53b907ddcfeb2bbb))

### Test added

- **fetch-all:** track supported node majors, drop node20 ([#286](https://github.com/yao-pkg/pkg/issues/286)) ([1b0002f](https://github.com/yao-pkg/pkg/commit/1b0002ff643e46a9ad2f51003cff1e0cfc0dbc0d))
- split unit tests into node:test suite, add c8 coverage ([#271](https://github.com/yao-pkg/pkg/issues/271)) ([26f10a3](https://github.com/yao-pkg/pkg/commit/26f10a3e5a499d0d1d9f61eee40dfb4c2b1f6244)), closes [#267](https://github.com/yao-pkg/pkg/issues/267) [#267](https://github.com/yao-pkg/pkg/issues/267)

### Chores

- add worktrees to gitignore ([d585e27](https://github.com/yao-pkg/pkg/commit/d585e2707090fe3da143b262f69baeefd03bad1d))
- **deps:** bump esbuild to >=0.28.1 to fix security vuln ([#282](https://github.com/yao-pkg/pkg/issues/282)) ([#284](https://github.com/yao-pkg/pkg/issues/284)) ([68f41d5](https://github.com/yao-pkg/pkg/commit/68f41d5df50842a1edd7e3719fb48c8fddfb8d26))

## [6.19.0](https://github.com/yao-pkg/pkg/compare/v6.18.2...v6.19.0) (2026-04-24)

### Features

- **config:** accept CLI-only build flags in pkg config ([#263](https://github.com/yao-pkg/pkg/issues/263)) ([a8e91df](https://github.com/yao-pkg/pkg/commit/a8e91df360e731ae9b84884abc83e4715afcba4b))

### Bug Fixes

- **deps:** update [@roberts](https://github.com/roberts)\_lando/vfs to version 0.3.3 ([#266](https://github.com/yao-pkg/pkg/issues/266)) ([d155e24](https://github.com/yao-pkg/pkg/commit/d155e24a8cff2f068913d1a986440aba5cc805bb))
- **detector:** stop silent dependency drops in SEA mode (ESM parse, dynamic import, decorators) ([#268](https://github.com/yao-pkg/pkg/issues/268)) ([81c6c88](https://github.com/yao-pkg/pkg/commit/81c6c88ecc87959d7a4d29a70523bf6f0d406a41))
- **sea:** silence benign LIEF warnings during postject injection ([#265](https://github.com/yao-pkg/pkg/issues/265)) ([974df53](https://github.com/yao-pkg/pkg/commit/974df53420774a51ccf4d66694a7d9ea652a3119))

## [6.18.2](https://github.com/yao-pkg/pkg/compare/v6.18.1...v6.18.2) (2026-04-22)

### Bug Fixes

- **sea:** match blob generator to target Node version ([#247](https://github.com/yao-pkg/pkg/issues/247)) ([ad2a336](https://github.com/yao-pkg/pkg/commit/ad2a33684b4cf217c0dff3296e0190962badbeb7)), closes [#236](https://github.com/yao-pkg/pkg/issues/236) [#236](https://github.com/yao-pkg/pkg/issues/236) [#236](https://github.com/yao-pkg/pkg/issues/236) [#236](https://github.com/yao-pkg/pkg/issues/236) [#236](https://github.com/yao-pkg/pkg/issues/236) [#236](https://github.com/yao-pkg/pkg/issues/236) [#236](https://github.com/yao-pkg/pkg/issues/236)
- **sea:** strip trailing slashes in manifest key lookup ([#261](https://github.com/yao-pkg/pkg/issues/261)) ([af0c086](https://github.com/yao-pkg/pkg/commit/af0c0863f258a27dfabf3505d539d7087cb0a124))

## [6.18.1](https://github.com/yao-pkg/pkg/compare/v6.18.0...v6.18.1) (2026-04-21)

### Bug Fixes

- **pkg:** ship all .d.ts files in npm package ([#258](https://github.com/yao-pkg/pkg/issues/258)) ([7e10ce2](https://github.com/yao-pkg/pkg/commit/7e10ce2123b26d75afc6d4de24a02e272fa628cf))

## [6.18.0](https://github.com/yao-pkg/pkg/compare/v6.17.0...v6.18.0) (2026-04-20)

### Features

- **api:** typed options object for exec() ([#253](https://github.com/yao-pkg/pkg/issues/253)) ([f061f72](https://github.com/yao-pkg/pkg/commit/f061f7250915e1fa176a9e5bceb7be34bd0edac2)), closes [#242](https://github.com/yao-pkg/pkg/issues/242)
- auto-discover .pkgrc / pkg.config.{js,cjs,mjs} ([#254](https://github.com/yao-pkg/pkg/issues/254)) ([53ce68b](https://github.com/yao-pkg/pkg/commit/53ce68be30efa2a34a3d8324111bcf987e9460c2)), closes [#238](https://github.com/yao-pkg/pkg/issues/238)

### Documentation

- tighten guide pages — remove AI-slop headings and verbose framing ([cc331fa](https://github.com/yao-pkg/pkg/commit/cc331fa161216ef0b10f8364d04d9fb3694ea886))

## [6.17.0](https://github.com/yao-pkg/pkg/compare/v6.16.0...v6.17.0) (2026-04-18)

### Features

- **sea:** add per-file compression to SEA archive (closes [#250](https://github.com/yao-pkg/pkg/issues/250)) ([#251](https://github.com/yao-pkg/pkg/issues/251)) ([fdf8046](https://github.com/yao-pkg/pkg/commit/fdf8046dd74bc34719845f4700c8d68afe23fe3b))

### Documentation

- add in-depth comparison vs Bun and Deno ([#249](https://github.com/yao-pkg/pkg/issues/249)) ([0cf75a8](https://github.com/yao-pkg/pkg/commit/0cf75a8dfbbf763479f1abafddb999447e554475))

## [6.16.0](https://github.com/yao-pkg/pkg/compare/v6.15.0...v6.16.0) (2026-04-17)

### Features

- add --fallback-to-source flag for bytecode failures ([#246](https://github.com/yao-pkg/pkg/issues/246)) ([5eb4681](https://github.com/yao-pkg/pkg/commit/5eb468153fee6d066ee718586e447740e7da3156)), closes [#87](https://github.com/yao-pkg/pkg/issues/87) [#181](https://github.com/yao-pkg/pkg/issues/181)

### Bug Fixes

- **docs:** repair migration link and mermaid label clipping ([#237](https://github.com/yao-pkg/pkg/issues/237)) ([7a97430](https://github.com/yao-pkg/pkg/commit/7a97430ab4a97a86ac13eaf676e15f52ef3e6ccc))
- fall back to source on bytecode fabrication failure ([46a7f8e](https://github.com/yao-pkg/pkg/commit/46a7f8e0caff6673d505eb1fb292790ccbfdcb46)), closes [#87](https://github.com/yao-pkg/pkg/issues/87) [#181](https://github.com/yao-pkg/pkg/issues/181)
- **sea:** prevent sentinel duplication when pkg is in dependencies ([#243](https://github.com/yao-pkg/pkg/issues/243)) ([79f3f2d](https://github.com/yao-pkg/pkg/commit/79f3f2db408629b6f22758686270f63d5bab3f14))

### Documentation

- add dotenvx sponsor logo to README ([d315eaa](https://github.com/yao-pkg/pkg/commit/d315eaaaddee7c74852bf37e6f72f20d4fc452a5))
- host documentation on GitHub Pages with VitePress ([#234](https://github.com/yao-pkg/pkg/issues/234)) ([22fc2ed](https://github.com/yao-pkg/pkg/commit/22fc2ed6279509afe7a70cba3ced6b0bc57c9676)), closes [#231](https://github.com/yao-pkg/pkg/issues/231) [#231](https://github.com/yao-pkg/pkg/issues/231) [#87](https://github.com/yao-pkg/pkg/issues/87) [#181](https://github.com/yao-pkg/pkg/issues/181) [#229](https://github.com/yao-pkg/pkg/issues/229)

## [6.15.0](https://github.com/yao-pkg/pkg/compare/v6.14.2...v6.15.0) (2026-04-14)

### Features

- enhanced SEA mode with walker integration and VFS ([#229](https://github.com/yao-pkg/pkg/issues/229)) ([daf76c5](https://github.com/yao-pkg/pkg/commit/daf76c568807bfb2eeea978a28158f31e7c62eb7)), closes [#204](https://github.com/yao-pkg/pkg/issues/204) [#204](https://github.com/yao-pkg/pkg/issues/204) [#1492](https://github.com/yao-pkg/pkg/issues/1492) [#1611](https://github.com/yao-pkg/pkg/issues/1611) [nodejs/node#62726](https://github.com/nodejs/node/issues/62726) [nodejs/node#62726](https://github.com/nodejs/node/issues/62726)

### Bug Fixes

- update default release type to empty in workflow inputs ([073bc88](https://github.com/yao-pkg/pkg/commit/073bc8800470ff8426b18a50747bf920466cf2e8))

### Chores

- update Node.js version in release workflow to 22.22.1 ([985fbc7](https://github.com/yao-pkg/pkg/commit/985fbc777a939f2ea7d5249e7a7d8a5fb7d92618))

### Documentation

- update README with new npm badges and correct target node versions ([95f4f63](https://github.com/yao-pkg/pkg/commit/95f4f634cd940b2918a8f3def970ff623dac3739))

## [6.14.2](https://github.com/yao-pkg/pkg/compare/v6.14.1...v6.14.2) (2026-04-01)

### Features

- add workflow to bump pkg-fetch dependency automatically ([7450d31](https://github.com/yao-pkg/pkg/commit/7450d31d6956cccc6f8d4e68de8c287cb9916584))
- bump fetch 3.5.33 with nodejs 20.20.2, 22.22.2, 24.14.1 ([#226](https://github.com/yao-pkg/pkg/issues/226)) ([439c64e](https://github.com/yao-pkg/pkg/commit/439c64e64ca4979a9dc7e814ecd5c8811d1ac65c))

### Bug Fixes

- improve formatting of pull request title for pkg-fetch version bump ([022f69d](https://github.com/yao-pkg/pkg/commit/022f69df3aa3ca79c80b9c7dad4969d1f23f1f77))

### Chores

- switch to npm trusted publisher with OIDC provenance ([#225](https://github.com/yao-pkg/pkg/issues/225)) ([b9fd3fd](https://github.com/yao-pkg/pkg/commit/b9fd3fd372d62866265789e27dfea22404dbd8d1))

## [6.14.1](https://github.com/yao-pkg/pkg/compare/v6.14.0...v6.14.1) (2026-02-20)

### Bug Fixes

- MODULE_NOT_FOUND for ESM internal .mjs imports at runtime ([#218](https://github.com/yao-pkg/pkg/issues/218)) ([290d9ba](https://github.com/yao-pkg/pkg/commit/290d9ba2f6840b36163180133462875633127482))

### Chores

- add CLAUDE.md referencing shared copilot instructions ([#216](https://github.com/yao-pkg/pkg/issues/216)) ([2bd6e47](https://github.com/yao-pkg/pkg/commit/2bd6e478dc40159a041f5054df1444a07b88029a))

## [6.14.0](https://github.com/yao-pkg/pkg/compare/v6.13.1...v6.14.0) (2026-02-16)

### Features

- bump eslint and its deps to latest ([#212](https://github.com/yao-pkg/pkg/issues/212)) ([9fee672](https://github.com/yao-pkg/pkg/commit/9fee672d3c7b95b57899333996e749e84e568bbb))

### Bug Fixes

- remove downlevelIteration option from tsconfig.json ([#210](https://github.com/yao-pkg/pkg/issues/210)) ([1737d03](https://github.com/yao-pkg/pkg/commit/1737d0372e347760a41f17b507c8fecba79b621c))
- resolve security vulnerabilities in dependencies ([#211](https://github.com/yao-pkg/pkg/issues/211)) ([1715693](https://github.com/yao-pkg/pkg/commit/17156930452f87204d12738e0ebf2a4a4c23672c))

### Chores

- update dependencies, drop Node.js 18, add Node.js 22/24 support, and fix test compatibility ([#214](https://github.com/yao-pkg/pkg/issues/214)) ([0f43831](https://github.com/yao-pkg/pkg/commit/0f438313e6fb7209c4f40a631fe1725c5f1518fc))

## [6.13.1](https://github.com/yao-pkg/pkg/compare/v6.13.0...v6.13.1) (2026-02-11)

### Features

- comprehensive ESM support with top-level await and import.meta polyfills ([#206](https://github.com/yao-pkg/pkg/issues/206)) ([332c188](https://github.com/yao-pkg/pkg/commit/332c1881998574d3170707ffcd8407bf3dcdd783)), closes [#208](https://github.com/yao-pkg/pkg/issues/208) [#208](https://github.com/yao-pkg/pkg/issues/208) [#208](https://github.com/yao-pkg/pkg/issues/208) [#208](https://github.com/yao-pkg/pkg/issues/208)

### Bug Fixes

- add import.meta polyfill for ESM to CJS transformation ([#208](https://github.com/yao-pkg/pkg/issues/208)) ([731b014](https://github.com/yao-pkg/pkg/commit/731b014db86107ba00eeee095aef2fcebb752350))

## [6.13.0](https://github.com/yao-pkg/pkg/compare/v6.12.0...v6.13.0) (2026-02-10)

### Features

- detect and warn about unsupported ESM features ([#202](https://github.com/yao-pkg/pkg/issues/202)) ([40e71c6](https://github.com/yao-pkg/pkg/commit/40e71c656d7d81ca454febe6617e79c6fcf3c52a))
- esm support ([#192](https://github.com/yao-pkg/pkg/issues/192)) ([45cbc2c](https://github.com/yao-pkg/pkg/commit/45cbc2ca7f0f93a7dc3c90535b949a28ebdb294f))

### Bug Fixes

- bump tar to 7.5.6 to fix security vulnerabilities ([#200](https://github.com/yao-pkg/pkg/issues/200)) ([1f160ac](https://github.com/yao-pkg/pkg/commit/1f160ac8c06c483f9555878741496b1b0730d6a1))

### Chores

- change tsconfig target to es2022 ([#198](https://github.com/yao-pkg/pkg/issues/198)) ([b72fee9](https://github.com/yao-pkg/pkg/commit/b72fee9ae4158ad23ccd132e44e373429aaaabb7))

## [6.12.0](https://github.com/yao-pkg/pkg/compare/v6.11.0...v6.12.0) (2026-01-15)

### Features

- bump fetch with node 22.20.0 22.22.0 24.13.0 ([#199](https://github.com/yao-pkg/pkg/issues/199)) ([5807ed2](https://github.com/yao-pkg/pkg/commit/5807ed2fef6d6fc6088261f27968cac83054db83))

## [6.11.0](https://github.com/yao-pkg/pkg/compare/v6.10.1...v6.11.0) (2025-12-11)

### Features

- add PKG_NATIVE_CACHE_PATH environment variable ([#190](https://github.com/yao-pkg/pkg/issues/190)) ([528f997](https://github.com/yao-pkg/pkg/commit/528f9974b581bf561b3ca83d0cf15bcc989035dc))
- update @yao-pkg/pkg-fetch to version 3.5.31 with node 24.12.0 and 20.19.6 ([6fe9259](https://github.com/yao-pkg/pkg/commit/6fe9259f3aa26a408c7775359808013aed28f5ea))

## [6.10.1](https://github.com/yao-pkg/pkg/compare/v6.10.0...v6.10.1) (2025-11-01)

### Bug Fixes

- avoid EEXIST on race condition in createDirRecursively and copyFolderRecursiveSync ([#154](https://github.com/yao-pkg/pkg/issues/154)) ([36ea8b1](https://github.com/yao-pkg/pkg/commit/36ea8b14f7ff847919d71bcc0fadbf60df81b3f2))

## [6.10.0](https://github.com/yao-pkg/pkg/compare/v6.9.0...v6.10.0) (2025-10-29)

### Features

- automatically create output directory with `--sea` option ([#182](https://github.com/yao-pkg/pkg/issues/182)) ([68b19ec](https://github.com/yao-pkg/pkg/commit/68b19ec9d9515f9a30917b2151e3abe0eb36e475))
- bump fetch 3.5.30 with node 24.11.0 and 22.21.1 ([1853549](https://github.com/yao-pkg/pkg/commit/1853549741188dcc4ed0bc46b034cff92d94d44f))

## [6.9.0](https://github.com/yao-pkg/pkg/compare/v6.8.0...v6.9.0) (2025-10-15)

### Features

- bump fetch with node 22.20.0 and 24.10.0 support ([73fcf64](https://github.com/yao-pkg/pkg/commit/73fcf6420ab42716986d7aed81c54a37ef167125))

## [6.7.0](https://github.com/yao-pkg/pkg/compare/v6.6.0...v6.7.0) (2025-09-26)

### Features

- bump fetch v3.5.25 with node 20.19.5, 22.19.0, and 24.8.0, special thanks to [@faulpeltz](https://github.com/faulpeltz) ([7ce1085](https://github.com/yao-pkg/pkg/commit/7ce1085ef0601c51c175579fe16609299de8225a))

### Documentation

- behavior of `ignore` on dotfiles ([#170](https://github.com/yao-pkg/pkg/issues/170)) ([de1e819](https://github.com/yao-pkg/pkg/commit/de1e819464aae8cfd19d6415012ffc31d0889834))
- instructions for injecting Windows exe metadata ([#174](https://github.com/yao-pkg/pkg/issues/174)) ([14e7df0](https://github.com/yao-pkg/pkg/commit/14e7df0c0fe0ad6fa28c8cba9da2b51d58b72bf6))

## [6.6.0](https://github.com/yao-pkg/pkg/compare/v6.5.1...v6.6.0) (2025-07-19)

### Features

- pkg-fetch@3.5.24 with Node.js versions 20.19.4 and 22.17.1 ([6a04030](https://github.com/yao-pkg/pkg/commit/6a0403084f4713ba4eede5e2cc7c79fdc232cc3e))

### Documentation

- add guidance on unsupported architectures to README.md ([#160](https://github.com/yao-pkg/pkg/issues/160)) ([c22e442](https://github.com/yao-pkg/pkg/commit/c22e4424def6b8f11f759dcdf47d5a7037dc4d26))

## [6.5.1](https://github.com/yao-pkg/pkg/compare/v6.5.0...v6.5.1) (2025-05-17)

### Bug Fixes

- bump pkg-fetch to address issues related to mismatching shas ([8f38df7](https://github.com/yao-pkg/pkg/commit/8f38df739478cb50a3e82235a1f837fbf5bac884))

## [6.5.0](https://github.com/yao-pkg/pkg/compare/v6.4.1...v6.5.0) (2025-05-15)

### Features

- bump pkg-fetch with node v20.19.1 and v22.15.1 ([3087561](https://github.com/yao-pkg/pkg/commit/3087561fdbb108a914cade0ab35f0bdb1475c8ce))

## [6.4.1](https://github.com/yao-pkg/pkg/compare/v6.4.0...v6.4.1) (2025-04-30)

### Bug Fixes

- prefer `module.isBuiltin` when checking core modules ([3a57036](https://github.com/yao-pkg/pkg/commit/3a57036e4b31bd105b20d97b7646cd23d41c97d7))

## [6.4.0](https://github.com/yao-pkg/pkg/compare/v6.3.2...v6.4.0) (2025-04-08)

### Features

- bump pkg-fetch@3.5.21 with node v18.20.8 and v22.14.0 ([1a381eb](https://github.com/yao-pkg/pkg/commit/1a381eba4255ff413dd8d13bdd609229a39258c3))

### Documentation

- update README.md ([0238e3c](https://github.com/yao-pkg/pkg/commit/0238e3c91d76087dda93c81081650a6192dfda50))

## [6.3.2](https://github.com/yao-pkg/pkg/compare/v6.3.1...v6.3.2) (2025-03-03)

### Bug Fixes

- update resolve package to version 1.22.10 and add is-core-module dependency ([90af1c2](https://github.com/yao-pkg/pkg/commit/90af1c271a8ce71f37b5481373a387850d95863d)), closes [#138](https://github.com/yao-pkg/pkg/issues/138)

### Test added

- add hybrid ESM test setup with libphonenumber-js ([#139](https://github.com/yao-pkg/pkg/issues/139)) ([3bd1ccf](https://github.com/yao-pkg/pkg/commit/3bd1ccfb9ec4e42078348c6ec7f473dd6871d03d))

## [6.3.1](https://github.com/yao-pkg/pkg/compare/v6.3.0...v6.3.1) (2025-02-18)

### Bug Fixes

- correct promisification of fs.statfs in bootstrap.js ([6e150e9](https://github.com/yao-pkg/pkg/commit/6e150e95141c4ca55229087e2d6e2638e141458c))
- upgrade tinyglobby ([#121](https://github.com/yao-pkg/pkg/issues/121)) ([d2d38f9](https://github.com/yao-pkg/pkg/commit/d2d38f92449a9698226df3fb498d2367921827de))

### Chores

- update GitHub Actions to use checkout@v4 and setup-node@v4 ([e1f8f41](https://github.com/yao-pkg/pkg/commit/e1f8f41913bc80c627709c0d68c8d268c5032f13))

## [6.3.0](https://github.com/yao-pkg/pkg/compare/v6.2.0...v6.3.0) (2025-01-30)

### Features

- bump fetch 3.5.19 with node v18.20.6, v20.18.2 and v22.13.1 ([9863769](https://github.com/yao-pkg/pkg/commit/986376963920c25114e826fef85057f877406f60))

## [6.2.0](https://github.com/yao-pkg/pkg/compare/v6.1.1...v6.2.0) (2024-12-28)

### Features

- bump fetch with Node v22.12.0 and v20.18.1 ([a8568a5](https://github.com/yao-pkg/pkg/commit/a8568a56d8c30f077f9add61e9c256764333b225))
- use unofficial builds in SEA ([#126](https://github.com/yao-pkg/pkg/issues/126)) ([20e8dda](https://github.com/yao-pkg/pkg/commit/20e8ddaf2944867569b0f63d45d09c2f6abc9c11))

### Bug Fixes

- navigate back to previous directory after SEA build ([#131](https://github.com/yao-pkg/pkg/issues/131)) ([1489e94](https://github.com/yao-pkg/pkg/commit/1489e946332f6cba69e4be5fe0b66e798b8a23ce))

## [6.1.1](https://github.com/yao-pkg/pkg/compare/v6.1.0...v6.1.1) (2024-11-13)

### Bug Fixes

- missing `fs/promises` patches to resolve `Not found` error ([#124](https://github.com/yao-pkg/pkg/issues/124)) ([93fed60](https://github.com/yao-pkg/pkg/commit/93fed60943fef354e0cefde58b72fa48eb8ff23e))

## [6.1.0](https://github.com/yao-pkg/pkg/compare/v6.0.1...v6.1.0) (2024-11-04)

### Features

- bump fetch 3.5.17 with node 22.11.0 support ([2aae943](https://github.com/yao-pkg/pkg/commit/2aae94355b55537c361aedc2f81223b2c847955f))

### Chores

- fix yarn.lock issues ([fa4f911](https://github.com/yao-pkg/pkg/commit/fa4f91110b93c805b931c720ed3e5e45a3c2b28f))

## [6.0.1](https://github.com/yao-pkg/pkg/compare/v6.0.0...v6.0.1) (2024-11-04)

### Bug Fixes

- avoid endless loop when handling symlinks ([#109](https://github.com/yao-pkg/pkg/issues/109)) by [@q0rban](https://github.com/q0rban) ([#109](https://github.com/yao-pkg/pkg/issues/109)) ([e41355c](https://github.com/yao-pkg/pkg/commit/e41355c5de3ad8a2597e61c6708cefe065d5ab0d))
- deprecated `_extend` in bootstrap.js ([#118](https://github.com/yao-pkg/pkg/issues/118)) ([4acb187](https://github.com/yao-pkg/pkg/commit/4acb1879343287204957ae2f5bf4790cd83451e5))
- follow exact SEA baking procedure for Mac ([#116](https://github.com/yao-pkg/pkg/issues/116)) ([d818a04](https://github.com/yao-pkg/pkg/commit/d818a043b20e55d381cc978220f1158e9059e160))

### Test added

- fix verify pkg version test ([81bd04a](https://github.com/yao-pkg/pkg/commit/81bd04ae5be7826bf695033de8e80b21c9cb7beb))

## [6.0.0](https://github.com/yao-pkg/pkg/compare/v5.16.1...v6.0.0) (2024-10-24)

### ⚠ BREAKING CHANGES

- add experimental `sea` support and drop nodejs 16 support (#110)

### Features

- add experimental `sea` support and drop nodejs 16 support ([#110](https://github.com/yao-pkg/pkg/issues/110)) ([0145a94](https://github.com/yao-pkg/pkg/commit/0145a94abd731a839764c48422712d4c79c90404))

### Bug Fixes

- **tests:** improve tests and add DEVELOPMENT.md docs ([#111](https://github.com/yao-pkg/pkg/issues/111)) ([717b963](https://github.com/yao-pkg/pkg/commit/717b9635b0f3a0a78072a9b925ed0cf2bd18103d))

### Test added

- add macos multi arch test ([#113](https://github.com/yao-pkg/pkg/issues/113)) ([cd0095e](https://github.com/yao-pkg/pkg/commit/cd0095e7f7729f44e5ae0d47ff81b9cad65cea0a)), closes [#112](https://github.com/yao-pkg/pkg/issues/112)
- allow to run tests in parallel ([#115](https://github.com/yao-pkg/pkg/issues/115)) ([f564a33](https://github.com/yao-pkg/pkg/commit/f564a3360365776dcebf56be3f494b82ace58932))
- improve tests log output ([#114](https://github.com/yao-pkg/pkg/issues/114)) ([417cf78](https://github.com/yao-pkg/pkg/commit/417cf789036fabfbd446c48858aaa4eea571c5dd))

## [5.16.1](https://github.com/yao-pkg/pkg/compare/v5.16.0...v5.16.1) (2024-10-21)

### Bug Fixes

- wrong shas in pkg-fetch ([8c783f7](https://github.com/yao-pkg/pkg/commit/8c783f75a5c439cc96a82497cb5afad9e2c31b04))

## [5.16.0](https://github.com/yao-pkg/pkg/compare/v5.15.0...v5.16.0) (2024-10-20)

### Features

- bump fetch with node 22.10.0 and 20.18.0 support ([86d5f57](https://github.com/yao-pkg/pkg/commit/86d5f5797a2d579e79a6f1f185dac20515d7ca9b))

### Code refactoring

- remove `fs-extra` ([#102](https://github.com/yao-pkg/pkg/issues/102)) ([c726221](https://github.com/yao-pkg/pkg/commit/c726221de31843f3100f455c2402f394c9e8963d))
- replace `chalk` with `picocolors` ([#105](https://github.com/yao-pkg/pkg/issues/105)) ([cba291e](https://github.com/yao-pkg/pkg/commit/cba291e246bd9bc8c990a1da5f3652ebd38e2363))
- replace `globby` with `tinyglobby` ([#103](https://github.com/yao-pkg/pkg/issues/103)) ([99a2632](https://github.com/yao-pkg/pkg/commit/99a26329cbe408fd08f2a53cd49cf4744573aaa9))
- replace `minimatch` with `picomatch` ([#104](https://github.com/yao-pkg/pkg/issues/104)) ([1838100](https://github.com/yao-pkg/pkg/commit/183810066d308366729414d4138e6f7d85ee1b71))

### Chores

- unpin dependencies ([#106](https://github.com/yao-pkg/pkg/issues/106)) ([ea94b03](https://github.com/yao-pkg/pkg/commit/ea94b03bad08254e741d028617e5581d6a34f48b))

### Documentation

- explain how to execute binary from snapshot ([db7f2c5](https://github.com/yao-pkg/pkg/commit/db7f2c5ede385db7c29b7d17cf7fa605b44e9a9e))
- explain how to use custom binaries ([18ed3cf](https://github.com/yao-pkg/pkg/commit/18ed3cfd1e79108de534d0c10e7172c9d9a89765))

## [5.15.0](https://github.com/yao-pkg/pkg/compare/v5.14.2...v5.15.0) (2024-09-20)

### Features

- bump @yao-pkg/pkg-fetch@3.5.13 with nodejs 22.9.0 ([#91](https://github.com/yao-pkg/pkg/issues/91)) ([6ed5665](https://github.com/yao-pkg/pkg/commit/6ed566564f87867812557ec453002c50a3dc6045))

## [5.14.2](https://github.com/yao-pkg/pkg/compare/v5.14.1...v5.14.2) (2024-09-17)

### Bug Fixes

- child_process commands throw when pkg app try to call itself ([#90](https://github.com/yao-pkg/pkg/issues/90)) ([e88d159](https://github.com/yao-pkg/pkg/commit/e88d15919fa16a8bba7991a165ebbf2336e13dce))

## [5.14.1](https://github.com/yao-pkg/pkg/compare/v5.14.0...v5.14.1) (2024-09-17)

### Bug Fixes

- bump pkg-fetch@3.5.12 with missing node22 macOS arm64 support ([4eea80c](https://github.com/yao-pkg/pkg/commit/4eea80c26d6eec8b7962392a7938048612f41673))

## [5.14.0](https://github.com/yao-pkg/pkg/compare/v5.13.0...v5.14.0) (2024-09-10)

### Features

- bump pkg-fetch@3.5.11 with nodejs 22 support (by [@faulpeltz](https://github.com/faulpeltz)) ([1d8df70](https://github.com/yao-pkg/pkg/commit/1d8df70e21f159d970077d178014add773361c87))

## [5.13.0](https://github.com/yao-pkg/pkg/compare/v5.12.1...v5.13.0) (2024-09-06)

### Features

- bump pkg-fetch@3.5.10 with node 20.17.0 and 18.20.4 support ([dda9032](https://github.com/yao-pkg/pkg/commit/dda90320fc05d9caf95124890915b1ff684685fb))

### Bug Fixes

- wrong placeholder replaced in windows binary ([#86](https://github.com/yao-pkg/pkg/issues/86)) ([d9b28c3](https://github.com/yao-pkg/pkg/commit/d9b28c391bc7d94df2b95074b98ee43681c67b5a))

## [5.12.1](https://github.com/yao-pkg/pkg/compare/v5.12.0...v5.12.1) (2024-08-14)

### Bug Fixes

- remove `is-core-module` dependency ([#77](https://github.com/yao-pkg/pkg/issues/77)) ([2f27414](https://github.com/yao-pkg/pkg/commit/2f27414d5dfa3e375118cac14932ab0d2ece92d7))
- run prebuild-install only if actually used by the package ([#83](https://github.com/yao-pkg/pkg/issues/83)) ([2a046e4](https://github.com/yao-pkg/pkg/commit/2a046e4be321e1c564744a161ec65b213baaa6ae))

### Chores

- drop package-lock file uploaded by error ([ba407ef](https://github.com/yao-pkg/pkg/commit/ba407efef1d2e611d4c192b93295dcaa023fea79))

## [5.12.0](https://github.com/yao-pkg/pkg/compare/v5.11.5...v5.12.0) (2024-06-10)

### Features

- add `ignore` option to ignore files from build ([#68](https://github.com/yao-pkg/pkg/issues/68)) ([54ae1ee](https://github.com/yao-pkg/pkg/commit/54ae1eea4a7f227d7a7246c5c3d43cf4b025c921))

### Bug Fixes

- use cache directory in users home instead of system-wide tmp dir ([#55](https://github.com/yao-pkg/pkg/issues/55)) ([a217727](https://github.com/yao-pkg/pkg/commit/a217727d71ba2490c0988077011595fe54d26711))

### Chores

- fix build ([276651a](https://github.com/yao-pkg/pkg/commit/276651aaa38451c4ba67ea2e46c9bdea6547ee2d))

## [5.11.5](https://github.com/yao-pkg/pkg/compare/v5.11.4...v5.11.5) (2024-03-13)

### Bug Fixes

- add dictionary for thread-stream (Used by pino) ([#36](https://github.com/yao-pkg/pkg/issues/36)) ([b01d1ad](https://github.com/yao-pkg/pkg/commit/b01d1ad44cc1dc6a1f91c2d371e63ea20e49cbc6))
- dictionary for sqlite3 ([#40](https://github.com/yao-pkg/pkg/issues/40)) ([a3b18f8](https://github.com/yao-pkg/pkg/commit/a3b18f86968670a8f9978e7270ef89c2e7dabed1))
- pass `--runtime napi` to `prebuild-install` when `binary.napi_versions` is set ([#38](https://github.com/yao-pkg/pkg/issues/38)) ([d47ee03](https://github.com/yao-pkg/pkg/commit/d47ee03f0ae58e53263e0fc8feae27748db4aab9))

### Chores

- add update dep workflow ([12d1872](https://github.com/yao-pkg/pkg/commit/12d18724461cc6d44fac792d164db26c033723bf))
- fix workflow permissions ([c279732](https://github.com/yao-pkg/pkg/commit/c2797325e2e49d0cab3bf3e20e9f6171f76fd3e6))

## [5.11.4](https://github.com/yao-pkg/pkg/compare/v5.11.3...v5.11.4) (2024-02-16)

### Features

- pkg-fetch@3.5.9 with nodejs 18.19.1 and 20.11.1 ([d6485df](https://github.com/yao-pkg/pkg/commit/d6485df9a0b065be450600785d3a5d52108fddb6))

### Bug Fixes

- tests ([#34](https://github.com/yao-pkg/pkg/issues/34)) ([7472af7](https://github.com/yao-pkg/pkg/commit/7472af714d1766f6a4f62cfdfe038d3291b5cd72))

## [5.11.3](https://github.com/yao-pkg/pkg/compare/v5.11.2...v5.11.3) (2024-02-12)

### Bug Fixes

- node18.19 broken binaries ([2e99185](https://github.com/yao-pkg/pkg/commit/2e99185317bbd6278fadeb9cca4741303c6fbfe0)), closes [#28](https://github.com/yao-pkg/pkg/issues/28)

## [5.11.2](https://github.com/yao-pkg/pkg/compare/v5.11.1...v5.11.2) (2024-02-06)

### Features

- pkg-fetch@3.5.8 with nodejs 18.19.0 and 20.11.0 support ([da8d530](https://github.com/yao-pkg/pkg/commit/da8d530b85891e18e95df5a93f87c33c2e8246a4))

## [5.11.1](https://github.com/yao-pkg/pkg/compare/v5.11.0...v5.11.1) (2024-01-03)

### Bug Fixes

- add missing arch to nativePrebuildInstall cache ([#9](https://github.com/yao-pkg/pkg/issues/9)) ([cd89e83](https://github.com/yao-pkg/pkg/commit/cd89e83586c301a2a31ff510023ee2667a1aae07))
- over extracting native modules with pnpm ([#14](https://github.com/yao-pkg/pkg/issues/14)) ([e435796](https://github.com/yao-pkg/pkg/commit/e43579620f3278fae1ac00b8db024912ca61a4c1))

## [5.11.0](https://github.com/yao-pkg/pkg/compare/v5.10.0...v5.11.0) (2023-12-05)

### Features

- bump pkg-fetch@3.5.7 with node20 support ([efb585a](https://github.com/yao-pkg/pkg/commit/efb585a6cdd4cc2595e897ca9561997e3552a40e))

### Bug Fixes

- parsing of .cjs files as .js ([#8](https://github.com/yao-pkg/pkg/issues/8)) ([ecd064c](https://github.com/yao-pkg/pkg/commit/ecd064c9ddb15e69c44f09c7a8928d54c95c22f6))

### Chores

- update vscode settings ([bf490a0](https://github.com/yao-pkg/pkg/commit/bf490a08907d0d075548d0feb06135a750c2a365))

## [5.10.0](https://github.com/yao-pkg/pkg/compare/v5.9.2...v5.10.0) (2023-10-28)

### Features

- bump fetch 3.5.6 with MacOS arm64 support ([#7](https://github.com/yao-pkg/pkg/issues/7)) ([efee79c](https://github.com/yao-pkg/pkg/commit/efee79c6a67418dcdc4874b8851acd1d5d956391))

## [5.9.2](https://github.com/yao-pkg/pkg/compare/v5.9.1...v5.9.2) (2023-10-17)

### Features

- bump pkg-fetch@3.5.5 ([#6](https://github.com/yao-pkg/pkg/issues/6)) ([99d3562](https://github.com/yao-pkg/pkg/commit/99d35621f006f06bc595672752b5b5a521b979a0))

### Documentation

- update env vars ([406c451](https://github.com/yao-pkg/pkg/commit/406c451c325df42334870c3e70db46d8db333d0d))

## [5.9.1](https://github.com/yao-pkg/pkg/compare/v5.9.0...v5.9.1) (2023-10-05)

### Bug Fixes

- tests using wrong `pkg-fetch` package ([8466f1d](https://github.com/yao-pkg/pkg/commit/8466f1d32eac15206c88f6c58d80e8179c0a68d5))

### Chores

- bump fetch to fix sha mismatch ([#4](https://github.com/yao-pkg/pkg/issues/4)) ([9d454e0](https://github.com/yao-pkg/pkg/commit/9d454e0078830b6b5e9fa3c118ba5f79f9d52e77))

## [5.9.0](https://github.com/yao-pkg/pkg/compare/v5.8.1...v5.9.0) (2023-10-04)

### Features

- add option to skip signature on macos ([#1878](https://github.com/yao-pkg/pkg/issues/1878)) ([edfdadb](https://github.com/yao-pkg/pkg/commit/edfdadbca6ddd9526dedcc81bd876d408aae825f))
- support node19 ([#1862](https://github.com/yao-pkg/pkg/issues/1862)) ([e388983](https://github.com/yao-pkg/pkg/commit/e38898355817df7af322c05a74b7d536a660bc12))

### Bug Fixes

- Add missing functions from restored fs.Stats ([#1923](https://github.com/yao-pkg/pkg/issues/1923)) ([e51efbe](https://github.com/yao-pkg/pkg/commit/e51efbe14ffd6d649420419cbd835146d1a7a612))
- diagnostic folder size and humanize size ([4f5b63c](https://github.com/yao-pkg/pkg/commit/4f5b63ca9ce9712da21348175cce54ae0322e254))
- missing entrypoint when launched from self-created child process ([#1949](https://github.com/yao-pkg/pkg/issues/1949)) ([73a03d1](https://github.com/yao-pkg/pkg/commit/73a03d1c27d879ff82a6d7b58c5f08c1da8a6a6b))
- organization name ([165e9a1](https://github.com/yao-pkg/pkg/commit/165e9a1c3e1c3cf9f26e61b8975c28cc4b919b38))

### Test added

- ignore pnpm test for node14 ([#1919](https://github.com/yao-pkg/pkg/issues/1919)) ([7255f64](https://github.com/yao-pkg/pkg/commit/7255f6470484774459e84375411e0d95b1711f4e))
- update tesseract.js test for v4 ([#1864](https://github.com/yao-pkg/pkg/issues/1864)) ([265c00e](https://github.com/yao-pkg/pkg/commit/265c00e435d139c3d6d0cc50de60209ca7b1c9f9))

### Chores

- add release script ([#2](https://github.com/yao-pkg/pkg/issues/2)) ([6dd5e11](https://github.com/yao-pkg/pkg/commit/6dd5e11a954f7e51a6cc8181b3389fa5143b448e))
- bump @yao-pkg/pkg-fetch@3.5.3 ([f43dd71](https://github.com/yao-pkg/pkg/commit/f43dd711b1791f4ef40d7734bfcf1c7a88d6ab04))
- bump deps and lint fix ([#1](https://github.com/yao-pkg/pkg/issues/1)) ([448c81a](https://github.com/yao-pkg/pkg/commit/448c81a4a2200d4cd2253046a19573e33a20b790))
- bump pkg-fetch to 3.5.2 ([#1914](https://github.com/yao-pkg/pkg/issues/1914)) ([76010f6](https://github.com/yao-pkg/pkg/commit/76010f66a4b178d0d517c9f30bd14f6bd0a4474f))
- **ci:** drop nodejs 14 ([d234904](https://github.com/yao-pkg/pkg/commit/d2349045a7324088d6efd9ee778335cb467ae5b7))
- fix npm pkg errors ([60950fa](https://github.com/yao-pkg/pkg/commit/60950facb3d6ebaa57e9ceb974f4c560b2a40958))
- fix package.json name ([3d011c1](https://github.com/yao-pkg/pkg/commit/3d011c1f037e8d5372906f08f8edb12163e0d6d5))
- make corruption test pass on macos ([#1890](https://github.com/yao-pkg/pkg/issues/1890)) ([8eef5ea](https://github.com/yao-pkg/pkg/commit/8eef5eace55a55c4095a719926156ec2d5166a53))
- remove eol nodejs in tests ([#1889](https://github.com/yao-pkg/pkg/issues/1889)) ([4fe0b4d](https://github.com/yao-pkg/pkg/commit/4fe0b4d3308624ebeed3283891ff9e4328c55a1c))
- remove node20 from ci ([15fe2dc](https://github.com/yao-pkg/pkg/commit/15fe2dcd2fa5e9eba51c44d62fcb6e0c6c482b39))
- remove unused dependencies ([#1769](https://github.com/yao-pkg/pkg/issues/1769)) ([c353cc9](https://github.com/yao-pkg/pkg/commit/c353cc9ce8afba97bb6f5c92f71384498835071b))

### Documentation

- fix install command ([3e63d90](https://github.com/yao-pkg/pkg/commit/3e63d90e453ee51134aec956524d3389506f8959))
