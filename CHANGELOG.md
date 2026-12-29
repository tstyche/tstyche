# Changelog

## [8.1.2] - 2026-12-29

### Fixed

- Prevent OOM by releasing the type checker after each file⁠ ([#843](https://github.com/tstyche/tstyche/pull/843))

## [8.1.1] - 2026-12-28

### Fixed

- Work around TypeScript 7.1 inferring `never` in nested callbacks ([#842](https://github.com/tstyche/tstyche/pull/842))

## [8.1.0] - 2026-12-27

### Added

- Add `CancellationReason.Shutdown` and deprecate `CancellationReason.WatchClose` ([#831](https://github.com/tstyche/tstyche/pull/831))
- Add `--checkDeclarationFiles` and `--checkSuppressedErrors` command line options ([#834](https://github.com/tstyche/tstyche/pull/834))
- Allow passing shorthand properties to the `.toAcceptProps()` matcher ([#835](https://github.com/tstyche/tstyche/pull/835))

### Fixed

- Reject labeled tuple members passed to the `.toBeInstantiableWith()` matcher ([#836](https://github.com/tstyche/tstyche/pull/836))
- Disallow testing enums with the `.toHaveProperty()` matcher ([#839](https://github.com/tstyche/tstyche/pull/839))
- Load the `WatchReporter` after custom reporters ([#841](https://github.com/tstyche/tstyche/pull/841))

## [8.0.0] - 2026-12-18

### Added

- **Breaking!** Add TypeScript 7 support ([#763](https://github.com/tstyche/tstyche/pull/763), [#812](https://github.com/tstyche/tstyche/pull/812), [#815](https://github.com/tstyche/tstyche/pull/815), [#820](https://github.com/tstyche/tstyche/pull/#820))

### Fixed

- Exclude TypeScript 7.0 from peer dependency range ([#825](https://github.com/tstyche/tstyche/pull/825))
- Apply fetch timeout and retries to response body reads ([#824](https://github.com/tstyche/tstyche/pull/824))
- Increase the default of `TSTYCHE_FETCH_TIMEOUT` from 30s to 60s ([#807](https://github.com/tstyche/tstyche/pull/807))
- Show enum member property names in `.toHaveProperty()` error messages ([#795](https://github.com/tstyche/tstyche/pull/795))

### Changed

- **Breaking!** Drop support for Node.js 22 ([#821](https://github.com/tstyche/tstyche/pull/821))
- **Breaking!** Rename `FileLocation` to `FilePosition` ([#776](https://github.com/tstyche/tstyche/pull/776))
- **Breaking!** Rename `TSTYCHE_TYPESCRIPT_MODULE` environment variable to `TSTYCHE_TYPESCRIPT_SPECIFIER` ([#770](https://github.com/tstyche/tstyche/pull/770))
- **Breaking!** Remove `TSTYCHE_TIMEOUT` environment variable in favour of `TSTYCHE_FETCH_TIMEOUT` ([#769](https://github.com/tstyche/tstyche/pull/769))

## [8.0.0-rc.0] - 2026-12-01

_Release candidate based on [8.0.0-beta.3]._

## [8.0.0-beta.3] - 2026-11-29

### Fixed

- Exclude TypeScript 7.0 from peer dependency range ([#825](https://github.com/tstyche/tstyche/pull/825))

## [8.0.0-beta.2] - 2026-11-28

### Fixed

- Apply fetch timeout and retries to response body reads ([#824](https://github.com/tstyche/tstyche/pull/824))

## [8.0.0-beta.1] - 2026-11-25

### Fixed

- Increase the default of `TSTYCHE_FETCH_TIMEOUT` from 30s to 60s ([#807](https://github.com/tstyche/tstyche/pull/807))
- Report missing binary packages ([#815](https://github.com/tstyche/tstyche/pull/815))
- Use single lock for `typescript` package and binary downloads ([#820](https://github.com/tstyche/tstyche/pull/#820))

### Changed

- Replace `JSON.parse()` workaround with `parseConfigFileTextToJson()` ([#812](https://github.com/tstyche/tstyche/pull/812))
- **Breaking!** Drop support for Node.js 22 ([#821](https://github.com/tstyche/tstyche/pull/821))

## [8.0.0-beta.0] - 2026-10-11

### Added

- **Breaking!** Add TypeScript 7 support ([#763](https://github.com/tstyche/tstyche/pull/763))

### Fixed

- Show enum member property names in `.toHaveProperty()` error messages ([#795](https://github.com/tstyche/tstyche/pull/795))

### Changed

- **Breaking!** Rename `FileLocation` to `FilePosition` ([#776](https://github.com/tstyche/tstyche/pull/776))
- **Breaking!** Rename `TSTYCHE_TYPESCRIPT_MODULE` environment variable to `TSTYCHE_TYPESCRIPT_SPECIFIER` ([#770](https://github.com/tstyche/tstyche/pull/770))
- **Breaking!** Remove `TSTYCHE_TIMEOUT` environment variable in favour of `TSTYCHE_FETCH_TIMEOUT` ([#769](https://github.com/tstyche/tstyche/pull/769))

## [7.2.5] - 2026-09-10

### Fixed

- Ignore unused type parameters when comparing type references ([#792](https://github.com/tstyche/tstyche/pull/792))

## [7.2.4] - 2026-09-05

### Fixed

- Prevent infinite recursion when comparing self-referential generic types ([#791](https://github.com/tstyche/tstyche/pull/791))

## [7.2.3] - 2026-08-22

### Fixed

- Handle reduced types when comparing type structures ([#788](https://github.com/tstyche/tstyche/pull/788))

## [7.2.2] - 2026-07-17

### Fixed

- Use TypeScript v6 when v7 is installed ([#775](https://github.com/tstyche/tstyche/pull/775))

## [7.2.1] - 2026-05-27

### Fixed

- Improve validation of arguments passed to the `.toAcceptProps()` matcher ([#759](https://github.com/tstyche/tstyche/pull/759))
- Validate jsx setup for `.toAcceptProps` matcher ([#758](https://github.com/tstyche/tstyche/pull/758))

## [7.2.0] - 2026-05-25

### Fixed

- Fix argument length detection for `.toBeInstantiableWith()` ([#754](https://github.com/tstyche/tstyche/pull/754))
- Always sort test files by name in watch mode ([#748](https://github.com/tstyche/tstyche/pull/748))

### Changed

- Reimplement `.toAcceptProps()` logic using the ability layer ([#755](https://github.com/tstyche/tstyche/pull/755))
- Add `User-Agent` header to registry requests ([#753](https://github.com/tstyche/tstyche/pull/753))
- Add `TSTYCHE_FETCH_RETRIES` and `TSTYCHE_FETCH_TIMEOUT` environment variables ([#751](https://github.com/tstyche/tstyche/pull/751))
- Add fetch retry logic ([#750](https://github.com/tstyche/tstyche/pull/750))

## [7.1.0] - 2026-04-22

### Changed

- Remove the experimental `when()` helper ([#730](https://github.com/tstyche/tstyche/pull/730))

## [7.0.0] - 2026-04-02

_If you are upgrading from a previous version, please be sure to read the [release notes](https://tstyche.org/releases/tstyche-7) page._

### Added

- Publish `schemas/config.json` enabling local reference ([#709](https://github.com/tstyche/tstyche/pull/709))
- **New!** Add the `.toBeInstantiableWith()` matcher ([#399](https://github.com/tstyche/tstyche/pull/399)), ([#721](https://github.com/tstyche/tstyche/pull/721))
- Enable checking `@ts-expect-error` directives in multi-line comments ([#696](https://github.com/tstyche/tstyche/pull/696))
- Enable passing JSON string for `tsconfig` configuration ([#688](https://github.com/tstyche/tstyche/pull/688))

### Fixed

- When checking type structure, ignore order of index signatures ([#723](https://github.com/tstyche/tstyche/pull/723))
- Do not add TypeScript 7 to the manifest ([#710](https://github.com/tstyche/tstyche/pull/710))
- Report incompatible TSConfig options ([#693](https://github.com/tstyche/tstyche/pull/693))

### Changed

- Remove `verbatimModuleSyntax` from the default compiler options ([#727](https://github.com/tstyche/tstyche/pull/727))
- **Breaking!** Disallow passing type arguments to the `.toAcceptProps()` matcher ([#711](https://github.com/tstyche/tstyche/pull/711))
- **Breaking!** Deprecate the `.toRaiseError()` matcher ([#705](https://github.com/tstyche/tstyche/pull/705))
- **Breaking!** Return exit code from `Cli#run()` ([#708](https://github.com/tstyche/tstyche/pull/708))
- **Breaking!** Rename `tstyche/tstyche` entry point to `tstyche/api` ([#697](https://github.com/tstyche/tstyche/pull/697))
- **Breaking!** Change the default configuration file location to `./tstyche.json` ([#692](https://github.com/tstyche/tstyche/pull/692))
- **Breaking!** Rename `tsconfig` configuration option `"ignore"` to `"baseline"` ([#691](https://github.com/tstyche/tstyche/pull/691)), ([#687](https://github.com/tstyche/tstyche/pull/687))
- **Breaking!** Rename `usesText()` component ([#678](https://github.com/tstyche/tstyche/pull/678))
- **Breaking!** Rename `addsText()` component ([#677](https://github.com/tstyche/tstyche/pull/677))
- **Breaking!** Remove the `rootPath` configuration option ([#673](https://github.com/tstyche/tstyche/pull/673))

## [7.0.0-rc.1] - 2026-03-30

### Fixed

- When checking type structure, ignore order of index signatures ([#723](https://github.com/tstyche/tstyche/pull/723))
- Improve validation of `.toBeInstantiableWith()` ([#721](https://github.com/tstyche/tstyche/pull/721))

## [7.0.0-rc.0] - 2026-03-27

_Release candidate based on [7.0.0-beta.5]._

## [7.0.0-beta.5] - 2026-03-26

### Changed

- **Breaking!** Disallow passing type arguments to the `.toAcceptProps()` matcher ([#711](https://github.com/tstyche/tstyche/pull/711))
- **Breaking!** Deprecate the `.toRaiseError()` matcher ([#705](https://github.com/tstyche/tstyche/pull/705))

## [7.0.0-beta.4] - 2026-03-25

### Added

- Publish `schemas/config.json` enabling local reference ([#709](https://github.com/tstyche/tstyche/pull/709))

### Fixed

- Do not add TypeScript 7 to the manifest ([#710](https://github.com/tstyche/tstyche/pull/710))

### Changed

- **Breaking!** Return exit code from `Cli#run()` ([#708](https://github.com/tstyche/tstyche/pull/708))

## [7.0.0-beta.3] - 2026-03-03

### Added

- **New!** Add the `.toBeInstantiableWith()` matcher ([#399](https://github.com/tstyche/tstyche/pull/399))

## [7.0.0-beta.2] - 2026-02-27

### Added

- Enable checking `@ts-expect-error` directives in multi-line comments ([#696](https://github.com/tstyche/tstyche/pull/696))

### Changed

- **Breaking!** Rename `tstyche/tstyche` entry point to `tstyche/api` ([#697](https://github.com/tstyche/tstyche/pull/697))

## [7.0.0-beta.1] - 2026-02-14

### Fixed

- Report incompatible TSConfig options ([#693](https://github.com/tstyche/tstyche/pull/693))

## [7.0.0-beta.0] - 2026-02-11

### Added

- Enable passing JSON string for `tsconfig` configuration ([#688](https://github.com/tstyche/tstyche/pull/688))

### Changed

- **Breaking!** Change the default configuration file location to `./tstyche.json` ([#692](https://github.com/tstyche/tstyche/pull/692))
- **Breaking!** Rename `tsconfig` configuration option `"ignore"` to `"baseline"` ([#691](https://github.com/tstyche/tstyche/pull/691)), ([#687](https://github.com/tstyche/tstyche/pull/687))
- **Breaking!** Rename `usesText()` component ([#678](https://github.com/tstyche/tstyche/pull/678))
- **Breaking!** Rename `addsText()` component ([#677](https://github.com/tstyche/tstyche/pull/677))
- **Breaking!** Remove the `rootPath` configuration option ([#673](https://github.com/tstyche/tstyche/pull/673))

## [6.2.0] - 2026-02-01

### Added

- Add the `verbose` configuration option and `--verbose` command line option ([#676](https://github.com/tstyche/tstyche/pull/676))
- Add the `dot` reporter ([#675](https://github.com/tstyche/tstyche/pull/675))

## [6.1.0] - 2026-01-29

### Added

- Add the `--root` command line option ([#668](https://github.com/tstyche/tstyche/pull/668), [#669](https://github.com/tstyche/tstyche/pull/669))
- Add the `--quiet` command line option ([#666](https://github.com/tstyche/tstyche/pull/666))
- Add the `tstyche/tag` entry point ([#665](https://github.com/tstyche/tstyche/pull/665))

## [6.0.3] - 2026-01-26

### Fixed

- When checking type structure, take into account predicate parameter position ([#661](https://github.com/tstyche/tstyche/pull/661))
- When checking type structure, ignore unused type parameters in call signatures ([#659](https://github.com/tstyche/tstyche/pull/659))

## [6.0.2] - 2026-01-11

### Fixed

- When checking type structure, deduplicate complex unions and intersections ([#654](https://github.com/tstyche/tstyche/pull/654))

## [6.0.1] - 2026-01-10

### Fixed

- When checking type structure, compare `target` type of type references ([#653](https://github.com/tstyche/tstyche/pull/653))

## [6.0.0] - 2026-01-08

_If you are upgrading from a previous version, please be sure to read the [release notes](https://tstyche.org/releases/tstyche-6) page._

### Changed

- **Breaking!** Drop support for Node.js 20 ([#646](https://github.com/tstyche/tstyche/pull/646))
- **Breaking!** Remove support for TSTyche plugins ([#645](https://github.com/tstyche/tstyche/pull/645))
- **Breaking!** Drop support for TypeScript `<=5.3` ([#644](https://github.com/tstyche/tstyche/pull/644))
- **Breaking!** Remove legacy implementation of the `.toBe()` matcher ([#643](https://github.com/tstyche/tstyche/pull/643))
- **Breaking!** Replace the `.toBe()` matcher logic with structure comparison ([#636](https://github.com/tstyche/tstyche/pull/636), [#638](https://github.com/tstyche/tstyche/pull/638), [#639](https://github.com/tstyche/tstyche/pull/639), [#640](https://github.com/tstyche/tstyche/pull/640), [#641](https://github.com/tstyche/tstyche/pull/641), [#642](https://github.com/tstyche/tstyche/pull/642), [#648](https://github.com/tstyche/tstyche/pull/648), [#649](https://github.com/tstyche/tstyche/pull/649), [#650](https://github.com/tstyche/tstyche/pull/650), [#651](https://github.com/tstyche/tstyche/pull/651), [#652](https://github.com/tstyche/tstyche/pull/652))

## [6.0.0-rc.0] - 2026-01-04

_Release candidate based on [6.0.0-beta.6]._

## [6.0.0-beta.6] - 2026-01-03

### Fixed

- When checking type structure, handle intersections with instantiable types ([#651](https://github.com/tstyche/tstyche/pull/651))

## [6.0.0-beta.5] - 2026-01-02

### Fixed

- When checking type structure, compare string mapping types ([#650](https://github.com/tstyche/tstyche/pull/650))

## [6.0.0-beta.4] - 2026-01-01

### Fixed

- When checking type structure, compare template literal types and treat `NoInfer` as substitution type ([#649](https://github.com/tstyche/tstyche/pull/649), [#648](https://github.com/tstyche/tstyche/pull/648))

## [6.0.0-beta.3] - 2025-12-29

### Changed

- **Breaking!** Drop support for Node.js 20 ([#646](https://github.com/tstyche/tstyche/pull/646))
- **Breaking!** Remove support for TSTyche plugins ([#645](https://github.com/tstyche/tstyche/pull/645))

## [6.0.0-beta.2] - 2025-12-23

### Changed

- **Breaking!** Drop support for TypeScript `<=5.3` ([#644](https://github.com/tstyche/tstyche/pull/644))
- **Breaking!** Remove legacy implementation of the `.toBe()` matcher ([#643](https://github.com/tstyche/tstyche/pull/643))

## [6.0.0-beta.1] - 2025-12-22

### Fixed

- When checking type structure, compare substitution types, index types, `const` type parameters and indexed access types as well ([#642](https://github.com/tstyche/tstyche/pull/642), [#641](https://github.com/tstyche/tstyche/pull/641), [#640](https://github.com/tstyche/tstyche/pull/640), [#639](https://github.com/tstyche/tstyche/pull/639))

## [6.0.0-beta.0] - 2025-12-18

### Changed

- **Breaking!** Replace the `.toBe()` matcher logic with structure comparison ([#636](https://github.com/tstyche/tstyche/pull/636), [#638](https://github.com/tstyche/tstyche/pull/638))

## [5.0.2] - 2025-12-08

### Fixed

- Handle broken symlinks during the lookup of test files ([#633](https://github.com/tstyche/tstyche/pull/633))

## [5.0.1] - 2025-11-11

### Fixed

- Enable `allowJs` and `checkJs` in default compiler options ([#616](https://github.com/tstyche/tstyche/pull/616))

## [5.0.0] - 2025-10-27

_If you are upgrading from a previous version, please be sure to read the [release notes](https://tstyche.org/releases/tstyche-5) page._

### Added

- **New!** Allow testing of provided types with `.toBeConstructableWith()` ([#603](https://github.com/tstyche/tstyche/pull/603))
- Print test runner version and root path ([#598](https://github.com/tstyche/tstyche/pull/598))
- **New!** Allow testing of provided types with `.toBeCallableWith()` ([#593](https://github.com/tstyche/tstyche/pull/593))
- Add `TestTreeNodeBrand.It` member ([#591](https://github.com/tstyche/tstyche/pull/591))
- **New!** Report counts of checked suppressed errors ([#584](https://github.com/tstyche/tstyche/pull/584))
- **New!** Add the `// @tstyche fixme` directive ([#574](https://github.com/tstyche/tstyche/pull/574))
- **New!** Allow suppressed error messages to be truncated with `...` ([#573](https://github.com/tstyche/tstyche/pull/573))
- **New!** Add the `checkDeclarationFiles` configuration option ([#569](https://github.com/tstyche/tstyche/pull/569))

### Fixed

- Add validation for assertion and action chains ([#590](https://github.com/tstyche/tstyche/pull/590))
- Handle leading tabs when collecting directives ([#558](https://github.com/tstyche/tstyche/pull/558))
- Map the ability diagnostics more precise ([#525](https://github.com/tstyche/tstyche/pull/525))

### Changed

- **Breaking!** Drop support for TypeScript `4.x` ([#605](https://github.com/tstyche/tstyche/pull/605))
- Implement the `.toHaveProperty()` matcher using the ability layer ([#597](https://github.com/tstyche/tstyche/pull/597))
- **Breaking!** Rename the `.toBeAssignableWith()` matcher to `.toBeAssignableFrom()` ([#588](https://github.com/tstyche/tstyche/pull/588))
- **Breaking!** Export `ResultCounts` and `ResultTiming` as types only ([#583](https://github.com/tstyche/tstyche/pull/583))
- **Breaking!** Remove getters from `ResultCounts` and `ResultTiming` ([#582](https://github.com/tstyche/tstyche/pull/582))
- **Breaking!** Remove the `*Result.diagnostics` property ([#581](https://github.com/tstyche/tstyche/pull/581))
- **Breaking!** Do not export internals ([#578](https://github.com/tstyche/tstyche/pull/578))
- **Breaking!** Remove `allowJs` and `checkJs` from default compiler options ([#571](https://github.com/tstyche/tstyche/pull/571))
- **Breaking!** Remove the `checkSourceFiles` configuration option ([#570](https://github.com/tstyche/tstyche/pull/570))
- **Breaking!** Rename `OptionBrand.True` ([#565](https://github.com/tstyche/tstyche/pull/565))
- **Breaking!** Change the `target` option to accept only a semver string value ([#562](https://github.com/tstyche/tstyche/pull/562))
- **Breaking!** Change the default `target` value to `"*"` ([#561](https://github.com/tstyche/tstyche/pull/561))
- **Breaking!** Remove the `.fail` run mode flag ([#560](https://github.com/tstyche/tstyche/pull/560))
- **Breaking!** Rename the `ExpectNode` ([#559](https://github.com/tstyche/tstyche/pull/559))
- **Breaking!** Rename the `FileLocation` class ([#554](https://github.com/tstyche/tstyche/pull/554))
- **Breaking!** Drop support for few older Node.js 20 versions ([#552](https://github.com/tstyche/tstyche/pull/552))
- **Breaking!** Enable the `checkSuppressedErrors` option by default ([#551](https://github.com/tstyche/tstyche/pull/551))
- **Breaking!** Pass `testTree` to `SuppressedService#match()` ([#550](https://github.com/tstyche/tstyche/pull/550))
- Read tarball content from the stream ([#546](https://github.com/tstyche/tstyche/pull/546))

## [5.0.0-rc.0] - 2025-10-26

_Release candidate based on [5.0.0-beta.4]._

## [5.0.0-beta.4] - 2025-10-25

### Changed

- **Breaking!** Drop support for TypeScript `4.x` ([#605](https://github.com/tstyche/tstyche/pull/605))

## [5.0.0-beta.3] - 2025-10-06

### Added

- **New!** Allow testing of provided types with `.toBeConstructableWith()` ([#603](https://github.com/tstyche/tstyche/pull/603))
- Print test runner version and root path ([#598](https://github.com/tstyche/tstyche/pull/598))

### Changed

- Implement the `.toHaveProperty()` matcher using the ability layer ([#597](https://github.com/tstyche/tstyche/pull/597))

## [5.0.0-beta.2] - 2025-09-23

### Added

- **New!** Allow testing of provided types with `.toBeCallableWith()` ([#593](https://github.com/tstyche/tstyche/pull/593))
- Add `TestTreeNodeBrand.It` member ([#591](https://github.com/tstyche/tstyche/pull/591))

### Fixed

- Add validation for assertion and action chains ([#590](https://github.com/tstyche/tstyche/pull/590))

## [5.0.0-beta.1] - 2025-09-12

### Added

- **New!** Report counts of checked suppressed errors ([#584](https://github.com/tstyche/tstyche/pull/584))

### Fixed

- Provide correct declaration file for TypeScript 4.x ([#586](https://github.com/tstyche/tstyche/pull/586))

### Changed

- Add the `Layers` class ([#589](https://github.com/tstyche/tstyche/pull/589))
- **Breaking!** Rename the `.toBeAssignableWith()` matcher to `.toBeAssignableFrom()` ([#588](https://github.com/tstyche/tstyche/pull/588))
- **Breaking!** Export `ResultCounts` and `ResultTiming` as types only ([#583](https://github.com/tstyche/tstyche/pull/583))
- **Breaking!** Remove getters from `ResultCounts` and `ResultTiming` ([#582](https://github.com/tstyche/tstyche/pull/582))
- **Breaking!** Remove the `*Result.diagnostics` property ([#581](https://github.com/tstyche/tstyche/pull/581))
- **Breaking!** Do not export internals ([#578](https://github.com/tstyche/tstyche/pull/578))

## [5.0.0-beta.0] - 2025-08-29

### Added

- **New!** Add the `// @tstyche fixme` directive ([#574](https://github.com/tstyche/tstyche/pull/574))
- **New!** Allow suppressed error messages to be truncated with `...` ([#573](https://github.com/tstyche/tstyche/pull/573))
- **New!** Add the `checkDeclarationFiles` configuration option ([#569](https://github.com/tstyche/tstyche/pull/569))

### Fixed

- Handle leading tabs when collecting directives ([#558](https://github.com/tstyche/tstyche/pull/558))
- Map the ability diagnostics more precise ([#525](https://github.com/tstyche/tstyche/pull/525))

### Changed

- **Breaking!** Remove `allowJs` and `checkJs` from default compiler options ([#571](https://github.com/tstyche/tstyche/pull/571))
- **Breaking!** Remove the `checkSourceFiles` configuration option ([#570](https://github.com/tstyche/tstyche/pull/570))
- **Breaking!** Rename `OptionBrand.True` ([#565](https://github.com/tstyche/tstyche/pull/565))
- **Breaking!** Change the `target` option to accept only a semver string value ([#562](https://github.com/tstyche/tstyche/pull/562))
- **Breaking!** Change the default `target` value to `"*"` ([#561](https://github.com/tstyche/tstyche/pull/561))
- **Breaking!** Remove the `.fail` run mode flag ([#560](https://github.com/tstyche/tstyche/pull/560))
- **Breaking!** Rename the `ExpectNode` ([#559](https://github.com/tstyche/tstyche/pull/559))
- **Breaking!** Rename the `FileLocation` class ([#554](https://github.com/tstyche/tstyche/pull/554))
- **Breaking!** Drop support for few older Node.js 20 versions ([#552](https://github.com/tstyche/tstyche/pull/552))
- **Breaking!** Enable the `checkSuppressedErrors` option by default ([#551](https://github.com/tstyche/tstyche/pull/551))
- **Breaking!** Pass `testTree` to `SuppressedService#match()` ([#550](https://github.com/tstyche/tstyche/pull/550))
- Read tarball content from the stream ([#546](https://github.com/tstyche/tstyche/pull/546))

## [4.3.0] - 2025-07-16

### Added

- **New!** Add the `fixtureFileMatch` configuration option ([#534](https://github.com/tstyche/tstyche/pull/534))

## [4.2.0] - 2025-07-15

### Added

- **New!** Add support for glob brace expansion ([#523](https://github.com/tstyche/tstyche/pull/523), [#524](https://github.com/tstyche/tstyche/pull/524))

## [4.1.0] - 2025-06-26

### Added

- **New!** Check errors hidden by `// @ts-expect-error` ([#511](https://github.com/tstyche/tstyche/pull/511), [#516](https://github.com/tstyche/tstyche/pull/516))
- Enable `noUncheckedSideEffectImports` in default compiler options ([#514](https://github.com/tstyche/tstyche/pull/514))

## [4.0.2] - 2025-06-17

### Fixed

- Always erase the `// @ts-expect-error` directives in the ability layer ([#513](https://github.com/tstyche/tstyche/pull/513))

## [4.0.1] - 2025-06-14

### Fixed

- Do not report unmatched conditional tests or assertions ([#500](https://github.com/tstyche/tstyche/pull/500))

## [4.0.0] - 2025-06-02

_If you are upgrading from a previous version, please be sure to read the [release notes](https://tstyche.org/releases/tstyche-4) page._

### Added

- **New!** Add the `// @tstyche if` directive, which makes it possible to skip tests or assertions conditionally ([#490](https://github.com/tstyche/tstyche/pull/490), [#493](https://github.com/tstyche/tstyche/pull/493))
- **New!** Add template test file support ([#468](https://github.com/tstyche/tstyche/pull/468), [#469](https://github.com/tstyche/tstyche/pull/469), [#470](https://github.com/tstyche/tstyche/pull/470))
- **New!** Add the `when()` utility and the `.isCalledWith()` action ([#460](https://github.com/tstyche/tstyche/pull/460), [#466](https://github.com/tstyche/tstyche/pull/466), [#480](https://github.com/tstyche/tstyche/pull/480))
- **New!** Add the `.toBeConstructableWith()` matcher ([#451](https://github.com/tstyche/tstyche/pull/451), [#456](https://github.com/tstyche/tstyche/pull/456), [#457](https://github.com/tstyche/tstyche/pull/457), [#479](https://github.com/tstyche/tstyche/pull/479), [#483](https://github.com/tstyche/tstyche/pull/483))
- **New!** Add the `.toBeCallableWith()` matcher ([#447](https://github.com/tstyche/tstyche/pull/447), [#448](https://github.com/tstyche/tstyche/pull/448), [#449](https://github.com/tstyche/tstyche/pull/449), [#453](https://github.com/tstyche/tstyche/pull/453), [#456](https://github.com/tstyche/tstyche/pull/456), [#457](https://github.com/tstyche/tstyche/pull/457), [#479](https://github.com/tstyche/tstyche/pull/479), [#483](https://github.com/tstyche/tstyche/pull/483))
- **New!** Add the `.toBeApplicable` matcher ([#100](https://github.com/tstyche/tstyche/pull/100))
- Add `collect:*` events ([#411](https://github.com/tstyche/tstyche/pull/411))

### Fixed

- Handle unexpected trailing tokens in JSON ([#496](https://github.com/tstyche/tstyche/pull/496))
- Allow skipping target type errors ([#495](https://github.com/tstyche/tstyche/pull/495))
- Allow adding notes to the directive comments ([#492](https://github.com/tstyche/tstyche/pull/492))
- Do not typecheck already seen test files ([#475](https://github.com/tstyche/tstyche/pull/475))
- Always use default compiler options when file is not included ([#473](https://github.com/tstyche/tstyche/pull/473))
- Do not reverse diagnostics of the ability layer ([#446](https://github.com/tstyche/tstyche/pull/446))

### Changed

- **Breaking!** Move test tree validation logic to the `Collect` class ([#471](https://github.com/tstyche/tstyche/pull/471))
- **Breaking!** Remove config details from summary and `Result` ([#459](https://github.com/tstyche/tstyche/pull/459))
- **Breaking!** Always take `compiler` as the first constructor argument ([#445](https://github.com/tstyche/tstyche/pull/445))
- **Breaking!** Remove primitive type matchers ([#442](https://github.com/tstyche/tstyche/pull/442))
- **Breaking!** Exclude whitespace when comparing diagnostic messages ([#427](https://github.com/tstyche/tstyche/pull/427))
- **Breaking!** Add the `minorVersions` property to store manifest ([#425](https://github.com/tstyche/tstyche/pull/425))
- **Breaking!** Make default compiler options strict ([#424](https://github.com/tstyche/tstyche/pull/424))
- **Breaking!** Drop support for TypeScript `<=4.6` ([#423](https://github.com/tstyche/tstyche/pull/423), [#476](https://github.com/tstyche/tstyche/pull/476))
- **Breaking!** Enable the `rejectAnyType` and `rejectNeverType` options by default ([#422](https://github.com/tstyche/tstyche/pull/422))
- **Breaking!** Enable the `checkSourceFiles` option by default ([#421](https://github.com/tstyche/tstyche/pull/421))
- **Breaking!** Require passing `resolvedConfig` to `ExpectService` constructor ([#420](https://github.com/tstyche/tstyche/pull/420))
- **Breaking!** Rename `AssertionNode` and `TestTreeNode` classes ([#419](https://github.com/tstyche/tstyche/pull/419))
- **Breaking!** Drop support for Node.js 18 ([#418](https://github.com/tstyche/tstyche/pull/418))
- **Breaking!** Rename the `--fetch` command line option ([#417](https://github.com/tstyche/tstyche/pull/417))
- **Breaking!** Remove the `.toMatch()` matcher ([#416](https://github.com/tstyche/tstyche/pull/416))
- **Breaking!** Remove `Store.getSupportedTags()` method ([#415](https://github.com/tstyche/tstyche/pull/415))
- **Breaking!** Remove `Version.isVersionTag()` method ([#414](https://github.com/tstyche/tstyche/pull/414))

## [4.0.0-rc.1] - 2025-05-25

### Added

- **New!** Add the `// @tstyche if` directive, which makes it possible to skip tests or assertions conditionally ([#490](https://github.com/tstyche/tstyche/pull/490), [#493](https://github.com/tstyche/tstyche/pull/493))

### Fixed

- Allow adding notes to the directive comments ([#492](https://github.com/tstyche/tstyche/pull/492))

## [4.0.0-rc.0] - 2025-05-15

_Release candidate based on [4.0.0-beta.10]._

## [4.0.0-beta.10] - 2025-05-14

### Fixed

- Prepend semicolon only before expression statements in the ability layer ([#483](https://github.com/tstyche/tstyche/pull/483))

## [4.0.0-beta.9] - 2025-05-08

### Added

- Bring back support for TypeScript >=4.7 ([#476](https://github.com/tstyche/tstyche/pull/476))
- Add validation for `when()` target ([#480](https://github.com/tstyche/tstyche/pull/480))

### Fixed

- Handle trailing commas in the ability layer text ([#479](https://github.com/tstyche/tstyche/pull/479))

### Changed

- **Breaking!** Move test tree validation logic to the `Collect` class ([#471](https://github.com/tstyche/tstyche/pull/471))

## [4.0.0-beta.8] - 2025-05-05

### Added

- Add validation for template test files ([#470](https://github.com/tstyche/tstyche/pull/470))

### Fixed

- Do not typecheck already seen test files ([#475](https://github.com/tstyche/tstyche/pull/475))
- Always use default compiler options when file is not included ([#473](https://github.com/tstyche/tstyche/pull/473))
- Normalize template test file specifier ([#469](https://github.com/tstyche/tstyche/pull/469))

## [4.0.0-beta.7] - 2025-05-04

### Added

- **New!** Add template test file support ([#468](https://github.com/tstyche/tstyche/pull/468))
- **New!** Add the `when()` utility and the `.isCalledWith()` action ([#460](https://github.com/tstyche/tstyche/pull/460), [#466](https://github.com/tstyche/tstyche/pull/466))

### Changed

- **Breaking!** Remove config details from summary and `Result` ([#459](https://github.com/tstyche/tstyche/pull/459))

## [4.0.0-beta.6] - 2025-04-15

### Fixed

- Allow passing property access expressions to the `.toBeCallableWith()` and `.toBeConstructableWith()` matchers ([#457](https://github.com/tstyche/tstyche/pull/457))

## [4.0.0-beta.5] - 2025-04-15

### Fixed

- Insert missing semicolons in the ability layer text ([#456](https://github.com/tstyche/tstyche/pull/456))

## [4.0.0-beta.4] - 2025-04-14

### Added

- **New!** Add the `.toBeConstructableWith()` matcher ([#451](https://github.com/tstyche/tstyche/pull/451))

### Fixed

- Improve validation of the source node passed to `.toBeCallableWith()` ([#449](https://github.com/tstyche/tstyche/pull/449), [#453](https://github.com/tstyche/tstyche/pull/453))

## [4.0.0-beta.3] - 2025-04-11

### Fixed

- Relax validation of the target of `.toBeCallableWith()` matcher ([#448](https://github.com/tstyche/tstyche/pull/448))

## [4.0.0-beta.2] - 2025-04-11

### Added

- **New!** Add the `.toBeCallableWith()` matcher ([#447](https://github.com/tstyche/tstyche/pull/447))

### Fixed

- Do not reverse diagnostics of the ability layer ([#446](https://github.com/tstyche/tstyche/pull/446))

### Changed

- Always take `compiler` as the first constructor argument ([#445](https://github.com/tstyche/tstyche/pull/445))

## [4.0.0-beta.1] - 2025-04-06

### Added

- **New!** Add the `.toBeApplicable` matcher ([#100](https://github.com/tstyche/tstyche/pull/100))

## [4.0.0-beta.0] - 2025-03-30

### Added

- Add `collect:*` events ([#411](https://github.com/tstyche/tstyche/pull/411))

### Changed

- **Breaking!** Remove primitive type matchers ([#442](https://github.com/tstyche/tstyche/pull/442))
- **Breaking!** Exclude whitespace when comparing diagnostic messages ([#427](https://github.com/tstyche/tstyche/pull/427))
- **Breaking!** Add the `minorVersions` property to store manifest ([#425](https://github.com/tstyche/tstyche/pull/425))
- **Breaking!** Make default compiler options strict ([#424](https://github.com/tstyche/tstyche/pull/424))
- **Breaking!** Drop support for TypeScript `4.x` ([#423](https://github.com/tstyche/tstyche/pull/423))
- **Breaking!** Enable the `rejectAnyType` and `rejectNeverType` options by default ([#422](https://github.com/tstyche/tstyche/pull/422))
- **Breaking!** Enable the `checkSourceFiles` option by default ([#421](https://github.com/tstyche/tstyche/pull/421))
- **Breaking!** Require passing `resolvedConfig` to `ExpectService` constructor ([#420](https://github.com/tstyche/tstyche/pull/420))
- **Breaking!** Rename `AssertionNode` and `TestTreeNode` classes ([#419](https://github.com/tstyche/tstyche/pull/419))
- **Breaking!** Drop support for Node.js 18 ([#418](https://github.com/tstyche/tstyche/pull/418))
- **Breaking!** Rename the `--fetch` command line option ([#417](https://github.com/tstyche/tstyche/pull/417))
- **Breaking!** Remove the `.toMatch()` matcher ([#416](https://github.com/tstyche/tstyche/pull/416))
- **Breaking!** Remove `Store.getSupportedTags()` method ([#415](https://github.com/tstyche/tstyche/pull/415))
- **Breaking!** Remove `Version.isVersionTag()` method ([#414](https://github.com/tstyche/tstyche/pull/414))

## [3.5.0] - 2025-01-14

### Added

- Make code frame output configurable ([#407](https://github.com/tstyche/tstyche/pull/407), [#408](https://github.com/tstyche/tstyche/pull/408))

## [3.4.0] - 2025-01-11

### Fixed

- Simplify complex unions and intersections for `.toBe()` checks ([#394](https://github.com/tstyche/tstyche/pull/394))

### Changed

- Respect non-interactive environments in watch mode ([#405](https://github.com/tstyche/tstyche/pull/405))

## [3.3.1] - 2024-12-31

### Fixed

- Treat intersections or unions of identical types as identical to its constituent type (target types) ([#393](https://github.com/tstyche/tstyche/pull/393))

## [3.3.0] - 2024-12-30

### Fixed

- Print error codes at the end of the first line of diagnostics ([#391](https://github.com/tstyche/tstyche/pull/391))

### Changed

- Treat intersections or unions of identical types as identical to its constituent type (source types) ([#392](https://github.com/tstyche/tstyche/pull/392))

## [3.2.0] - 2024-12-23

### Fixed

- Emit the `project:uses` event only once per project ([#386](https://github.com/tstyche/tstyche/pull/386))

### Added

- **New!** Add the `checkSourceFiles` option ([#388](https://github.com/tstyche/tstyche/pull/388), [#390](https://github.com/tstyche/tstyche/pull/390))
- Expose the `SelectHookContext` type ([#387](https://github.com/tstyche/tstyche/pull/387))

## [3.1.1] - 2024-12-05

### Fixed

- Allow specifying unsupported versions in `target` ranges ([#383](https://github.com/tstyche/tstyche/pull/383))

## [3.1.0] - 2024-12-03

### Changed

- Deprecate the `Version.isVersionTag()` method ([#379](https://github.com/tstyche/tstyche/pull/379))
- Deprecate the `Store.getSupportedTags()` method ([#377](https://github.com/tstyche/tstyche/pull/377))

### Added

- **New!** Support testing against TypeScript version ranges ([#377](https://github.com/tstyche/tstyche/pull/377))
- **New!** Add the `rejectAnyType` and `rejectNeverType` configuration options ([#370](https://github.com/tstyche/tstyche/pull/370), [#373](https://github.com/tstyche/tstyche/pull/373))
- Add the `--list` command line option ([#364](https://github.com/tstyche/tstyche/pull/364), [#366](https://github.com/tstyche/tstyche/pull/366))

## [3.0.0] - 2024-11-05

_If you are upgrading from a previous version, please be sure to read the [release notes](https://tstyche.org/releases/tstyche-3) page._

### Fixed

- Take into account `exactOptionalPropertyTypes` option when comparing types ([#357](https://github.com/tstyche/tstyche/pull/357))
- Always resolve test file paths ([#346](https://github.com/tstyche/tstyche/pull/346))
- Mark not existing test file as failed ([#341](https://github.com/tstyche/tstyche/pull/341))
- Fix relative path normalization logic ([#317](https://github.com/tstyche/tstyche/pull/317))
- When requested, always suppress fetch errors ([#275](https://github.com/tstyche/tstyche/pull/275))

### Changed

- **Breaking!** Rename the `TSTYCHE_TYPESCRIPT_MODULE` environment variable ([#356](https://github.com/tstyche/tstyche/pull/356))
- **Breaking!** Use `import.meta.resolve()` ([#355](https://github.com/tstyche/tstyche/pull/355))
- **Breaking!** Rename `TargetResult.target` property ([#339](https://github.com/tstyche/tstyche/pull/339))
- **Breaking!** Rename the `Options` class ([#334](https://github.com/tstyche/tstyche/pull/334))
- **Breaking!** Make the `Config` class not instantiable ([#332](https://github.com/tstyche/tstyche/pull/332))
- **Breaking!** Make the `Select` class not instantiable ([#331](https://github.com/tstyche/tstyche/pull/331))
- **Breaking!** Remove the `TSTyche` class ([#330](https://github.com/tstyche/tstyche/pull/330))
- **Breaking!** Make the `Store` class not instantiable ([#329](https://github.com/tstyche/tstyche/pull/329))
- **Breaking!** Make the `OutputService` class not instantiable ([#328](https://github.com/tstyche/tstyche/pull/328))
- **Breaking!** Rename the `ListReporter` class ([#326](https://github.com/tstyche/tstyche/pull/326))
- **Breaking!** Rename the `EventHandler.on()` method ([#323](https://github.com/tstyche/tstyche/pull/323))
- **Breaking!** Deprecate the `.toMatch()` matcher ([#315](https://github.com/tstyche/tstyche/pull/315))
- **Breaking!** Remove `ConfigService` constructor arguments ([#297](https://github.com/tstyche/tstyche/pull/297))
- **Breaking!** Rename `Task`, `TaskResult`, `Runner` classes and `task:*` events ([#296](https://github.com/tstyche/tstyche/pull/296))
- **Breaking!** Remove `InputService` constructor options ([#294](https://github.com/tstyche/tstyche/pull/294))
- **Breaking!** Remove `OutputService` constructor options ([#293](https://github.com/tstyche/tstyche/pull/293))
- **Breaking!** Rename the `project:uses` event ([#290](https://github.com/tstyche/tstyche/pull/290))
- **Breaking!** Rename the `store:adds` event ([#289](https://github.com/tstyche/tstyche/pull/289))
- **Breaking!** Remove the deprecated `.toBeAssignable()` and `.toEqual()` matchers ([#286](https://github.com/tstyche/tstyche/pull/286))
- **Breaking!** Drop support for Node.js 16 ([#285](https://github.com/tstyche/tstyche/pull/285))
- **Breaking!** Directly fetch and extract tarballs of `typescript` packages ([#269](https://github.com/tstyche/tstyche/pull/269), [#291](https://github.com/tstyche/tstyche/pull/291))

### Added

- Add index signature checks for the `.toHaveProperty()` matcher ([#362](https://github.com/tstyche/tstyche/pull/362))
- Allow `.toRaiseError()` to take regular expressions ([#358](https://github.com/tstyche/tstyche/pull/358))
- **New!** Add the `tsconfig` configuration option ([#343](https://github.com/tstyche/tstyche/pull/343))
- **New!** Add support for custom reporters ([#327](https://github.com/tstyche/tstyche/pull/327))
- **New!** Add support for plugins ([#322](https://github.com/tstyche/tstyche/pull/322), [#324](https://github.com/tstyche/tstyche/pull/324), [#337](https://github.com/tstyche/tstyche/pull/337), [#349](https://github.com/tstyche/tstyche/pull/349), [#350](https://github.com/tstyche/tstyche/pull/350), [#352](https://github.com/tstyche/tstyche/pull/352))
- **New!** Add `omit()` and `pick()` utilities ([#314](https://github.com/tstyche/tstyche/pull/314))
- Add the `JsonScanner` class ([#310](https://github.com/tstyche/tstyche/pull/310))
- Add `prune()` method to `StoreService` class ([#298](https://github.com/tstyche/tstyche/pull/298))
- Add the `LockService` class ([#281](https://github.com/tstyche/tstyche/pull/281))
- Add the `Fetcher` class ([#274](https://github.com/tstyche/tstyche/pull/274))
- **New!** Add the `TSTYCHE_NPM_REGISTRY` environment variable ([#266](https://github.com/tstyche/tstyche/pull/266), [#282](https://github.com/tstyche/tstyche/pull/282))

## [3.0.0-rc.2] - 2024-11-02

### Added

- Add index signature checks for the `.toHaveProperty()` matcher ([#362](https://github.com/tstyche/tstyche/pull/362))

## [3.0.0-rc.1] - 2024-10-31

### Fixed

- Take into account `exactOptionalPropertyTypes` option when comparing types ([#357](https://github.com/tstyche/tstyche/pull/357))

### Added

- Allow `.toRaiseError()` to take regular expressions ([#358](https://github.com/tstyche/tstyche/pull/358))

## [3.0.0-rc.0] - 2024-10-30

### Changed

- **Breaking!** Rename the `TSTYCHE_TYPESCRIPT_MODULE` environment variable ([#356](https://github.com/tstyche/tstyche/pull/356))
- **Breaking!** Use `import.meta.resolve()` ([#355](https://github.com/tstyche/tstyche/pull/355))

## [3.0.0-beta.6] - 2024-10-27

### Fixed

- Always resolve test file paths ([#346](https://github.com/tstyche/tstyche/pull/346))

### Changed

- Require plugins to have `name` property ([#349](https://github.com/tstyche/tstyche/pull/349), [#352](https://github.com/tstyche/tstyche/pull/352))

### Added

- Pass context to the `select` hook ([#350](https://github.com/tstyche/tstyche/pull/350))

## [3.0.0-beta.5] - 2024-10-23

### Fixed

- Mark not existing test file as failed ([#341](https://github.com/tstyche/tstyche/pull/341))

### Changed

- Rename `TargetResult.target` property ([#339](https://github.com/tstyche/tstyche/pull/339))

### Added

- **New!** Add the `tsconfig` configuration option ([#343](https://github.com/tstyche/tstyche/pull/343))

## [3.0.0-beta.4] - 2024-10-17

### Fixed

- Remove environment options from `ResolvedConfig` (reverts [#299](https://github.com/tstyche/tstyche/pull/299)) ([#336](https://github.com/tstyche/tstyche/pull/336))

### Changed

- **Breaking!** Rename the `Options` class ([#334](https://github.com/tstyche/tstyche/pull/334))
- **Breaking!** Make the `Config` class not instantiable ([#332](https://github.com/tstyche/tstyche/pull/332))
- **Breaking!** Make the `Select` class not instantiable ([#331](https://github.com/tstyche/tstyche/pull/331))
- **Breaking!** Remove the `TSTyche` class ([#330](https://github.com/tstyche/tstyche/pull/330))
- **Breaking!** Make the `Store` class not instantiable ([#329](https://github.com/tstyche/tstyche/pull/329))
- **Breaking!** Make the `OutputService` class not instantiable ([#328](https://github.com/tstyche/tstyche/pull/328))
- **Breaking!** Rename the `ListReporter` class ([#326](https://github.com/tstyche/tstyche/pull/326))
- **Breaking!** Rename the `EventHandler.on()` method ([#323](https://github.com/tstyche/tstyche/pull/323))

### Added

- **New!** Add support for custom reporters ([#327](https://github.com/tstyche/tstyche/pull/327))
- **New!** Add support for plugins ([#322](https://github.com/tstyche/tstyche/pull/322), [#324](https://github.com/tstyche/tstyche/pull/324), [#337](https://github.com/tstyche/tstyche/pull/337))

## [3.0.0-beta.3] - 2024-10-07

### Fixed

- Fix relative path normalization logic ([#317](https://github.com/tstyche/tstyche/pull/317))

### Changed

- **Breaking!** Deprecate the `.toMatch()` matcher ([#315](https://github.com/tstyche/tstyche/pull/315))

### Added

- **New!** Add `omit()` and `pick()` utilities ([#314](https://github.com/tstyche/tstyche/pull/314))

## [3.0.0-beta.2] - 2024-10-05

### Added

- Add the `JsonScanner` class ([#310](https://github.com/tstyche/tstyche/pull/310))

## [3.0.0-beta.1] - 2024-08-25

### Fixed

- Write `typescript` packages atomically ([#291](https://github.com/tstyche/tstyche/pull/291))

### Changed

- **Breaking!** Remove `ConfigService` constructor arguments ([#297](https://github.com/tstyche/tstyche/pull/297))
- **Breaking!** Rename `Task`, `TaskResult`, `Runner` classes and `task:*` events ([#296](https://github.com/tstyche/tstyche/pull/296))
- **Breaking!** Remove `InputService` constructor options ([#294](https://github.com/tstyche/tstyche/pull/294))
- **Breaking!** Remove `OutputService` constructor options ([#293](https://github.com/tstyche/tstyche/pull/293))
- **Breaking!** Rename the `project:uses` event ([#290](https://github.com/tstyche/tstyche/pull/290))
- **Breaking!** Rename the `store:adds` event ([#289](https://github.com/tstyche/tstyche/pull/289))

### Added

- Add environment options to `ResolvedConfig` ([#299](https://github.com/tstyche/tstyche/pull/299))
- Add `prune()` method to `StoreService` class ([#298](https://github.com/tstyche/tstyche/pull/298))

## [3.0.0-beta.0] - 2024-08-12

### Fixed

- When requested, always suppress fetch errors ([#275](https://github.com/tstyche/tstyche/pull/275))

### Changed

- **Breaking!** Remove the deprecated `.toBeAssignable()` and `.toEqual()` matchers ([#286](https://github.com/tstyche/tstyche/pull/286))
- **Breaking!** Drop support for Node.js 16 ([#285](https://github.com/tstyche/tstyche/pull/285))
- **Breaking!** Directly fetch and extract tarballs of `typescript` packages ([#269](https://github.com/tstyche/tstyche/pull/269))

### Added

- Add the `LockService` class ([#281](https://github.com/tstyche/tstyche/pull/281))
- Add the `Fetcher` class ([#274](https://github.com/tstyche/tstyche/pull/274))
- **New!** Add the `TSTYCHE_NPM_REGISTRY` environment variable ([#266](https://github.com/tstyche/tstyche/pull/266), [#282](https://github.com/tstyche/tstyche/pull/282))

## [2.1.1] - 2024-07-27

### Fixed

- Mark warning locations in yellow ([#262](https://github.com/tstyche/tstyche/pull/262))
- Support `.toAcceptProps()` on TypeScript 4.5 and below ([#261](https://github.com/tstyche/tstyche/pull/261))

## [2.1.0] - 2024-07-15

### Fixed

- Allow empty config file ([#239](https://github.com/tstyche/tstyche/pull/239))
- Handle not supported matchers ([#227](https://github.com/tstyche/tstyche/pull/227))

### Changed

- Show related diagnostics, when provided by TypeScript ([#242](https://github.com/tstyche/tstyche/pull/242))
- Mark the entire locations in diagnostic messages ([#238](https://github.com/tstyche/tstyche/pull/238), [#247](https://github.com/tstyche/tstyche/pull/247), [#251](https://github.com/tstyche/tstyche/pull/251), [#253](https://github.com/tstyche/tstyche/pull/253), [#255](https://github.com/tstyche/tstyche/pull/255))
- In watch mode, return the list of test files as an async iterable ([#233](https://github.com/tstyche/tstyche/pull/233), [#232](https://github.com/tstyche/tstyche/pull/232))

### Added

- **New!** Add the `.toAcceptProps()` matcher ([#237](https://github.com/tstyche/tstyche/pull/237))

## [2.0.0] - 2024-06-10

_If you are upgrading from a previous version, please be sure to read the [release notes](https://tstyche.org/releases/tstyche-2) page._

### Fixed

- Always allow passing `cancellationToken` as an argument ([#206](https://github.com/tstyche/tstyche/pull/206))
- **Breaking!** Always set the `configFilePath` property in the resolved config ([#203](https://github.com/tstyche/tstyche/pull/203))
- **Breaking!** Do not return the `Result` from test runner ([#188](https://github.com/tstyche/tstyche/pull/188))
- Collect and handle nested `expect()` assertions ([#156](https://github.com/tstyche/tstyche/pull/156))

### Changed

- **Breaking!** Use `fetch()` global ([#214](https://github.com/tstyche/tstyche/pull/214))
- **Breaking!** Use the `jsx-runtime` transform for output components ([#199](https://github.com/tstyche/tstyche/pull/199), [#219](https://github.com/tstyche/tstyche/pull/219))
- **Breaking!** Drop support for Node.js 14 ([#198](https://github.com/tstyche/tstyche/pull/198))
- **Breaking!** Deprecate `.toEqual()` in favour of `.toBe()` ([#151](https://github.com/tstyche/tstyche/pull/151))
- **Breaking!** Deprecate `.toBeAssignable()` in favour of `.toBeAssignableWith()` ([#142](https://github.com/tstyche/tstyche/pull/142))

### Added

- Add the `DiagnosticOrigin` class ([#216](https://github.com/tstyche/tstyche/pull/216))
- Add the `TestFile` class ([#189](https://github.com/tstyche/tstyche/pull/189))
- **New!** Add the watch mode ([#170](https://github.com/tstyche/tstyche/pull/170), [#173](https://github.com/tstyche/tstyche/pull/173), [#204](https://github.com/tstyche/tstyche/pull/204), [#208](https://github.com/tstyche/tstyche/pull/208), [#213](https://github.com/tstyche/tstyche/pull/213), [#218](https://github.com/tstyche/tstyche/pull/218))
- Add the `SelectService` class ([#165](https://github.com/tstyche/tstyche/pull/165))
- **New!** Add `.toBe()` matcher ([#151](https://github.com/tstyche/tstyche/pull/151))
- **New!** Add `.toBeAssignableTo()` and `.toBeAssignableWith()` matchers ([#141](https://github.com/tstyche/tstyche/pull/141))

## [2.0.0-rc.2] - 2024-06-08

### Added

- Exit the watch mode when `q` is pressed ([#218](https://github.com/tstyche/tstyche/pull/218))

## [2.0.0-rc.1] - 2024-06-04

### Fixed

- Show deprecation warnings for each test file ([#217](https://github.com/tstyche/tstyche/pull/217))

## [2.0.0-rc.0] - 2024-06-03

### Changed

- Add the `DiagnosticOrigin` class ([#216](https://github.com/tstyche/tstyche/pull/216))
- **Breaking!** Use `fetch()` global ([#214](https://github.com/tstyche/tstyche/pull/214))

### Fixed

- Allow `./` in the beginning of the `testFileMatch` patterns ([#215](https://github.com/tstyche/tstyche/pull/215))

## [2.0.0-beta.1] - 2024-05-27

### Changed

- **Breaking!** Always set the `configFilePath` property in the resolved config ([#203](https://github.com/tstyche/tstyche/pull/203))
- **Breaking!** Use the `jsx-runtime` transform for output components ([#199](https://github.com/tstyche/tstyche/pull/199))
- **Breaking!** Drop support for Node.js 14 ([#198](https://github.com/tstyche/tstyche/pull/198))
- **Breaking!** Do not return the `Result` from test runner ([#188](https://github.com/tstyche/tstyche/pull/188))

### Fixed

- Always allow passing `cancellationToken` as an argument ([#206](https://github.com/tstyche/tstyche/pull/206))
- Support the `failFast` option in the watch mode ([#204](https://github.com/tstyche/tstyche/pull/204))
- Make sure recursive watch is available ([#200](https://github.com/tstyche/tstyche/pull/200))

### Added

- **New!** Watch the TSTyche config file for changes ([#208](https://github.com/tstyche/tstyche/pull/208), [#213](https://github.com/tstyche/tstyche/pull/213))
- Add the `TestFile` class ([#189](https://github.com/tstyche/tstyche/pull/189))

## [2.0.0-beta.0] - 2024-03-28

### Changed

- **Breaking!** Allow selecting test files with any extensions ([#153](https://github.com/tstyche/tstyche/pull/153))
- **Breaking!** Deprecate `.toEqual()` in favour of `.toBe()` ([#151](https://github.com/tstyche/tstyche/pull/151))
- **Breaking!** Deprecate `.toBeAssignable()` in favour of `.toBeAssignableWith()` ([#142](https://github.com/tstyche/tstyche/pull/142))

### Added

- Do not allow `--watch` in CI environments ([#173](https://github.com/tstyche/tstyche/pull/173))
- **New!** Add the watch mode ([#170](https://github.com/tstyche/tstyche/pull/170))
- Add the `SelectService` class ([#165](https://github.com/tstyche/tstyche/pull/165))
- Collect and handle nested `expect()` assertions ([#156](https://github.com/tstyche/tstyche/pull/156))
- **New!** Add `.toBe()` matcher ([#151](https://github.com/tstyche/tstyche/pull/151))
- **New!** Add `.toBeAssignableTo()` and `.toBeAssignableWith()` matchers ([#141](https://github.com/tstyche/tstyche/pull/141))

## [1.1.0] - 2024-02-27

### Added

- **New!** Support for Node.js 14 ([#136](https://github.com/tstyche/tstyche/pull/136))
- Add the `CancellationToken` class ([#135](https://github.com/tstyche/tstyche/pull/135))

### Fixed

- Improve behavior of timeout errors ([#133](https://github.com/tstyche/tstyche/pull/133), [#134](https://github.com/tstyche/tstyche/pull/134))

## [1.0.0] - 2024-02-20

_Stable release based on [1.0.0-rc.2]._

## [1.0.0-rc.2] - 2024-02-14

### Fixed

- Use the `isTypeRelatedTo()` method directly, to make strict subtype checks possible ([#127](https://github.com/tstyche/tstyche/pull/127), [#126](https://github.com/tstyche/tstyche/pull/126))

## [1.0.0-rc.1] - 2024-02-10

### Changed

- **Breaking!** Remove the `disableTestFileLookup` option in favor of `testFileMatch: []` ([#121](https://github.com/tstyche/tstyche/pull/121))

### Added

- **New!** Set `module: "preserve"` in the default compiler options for inferred project that are using TypeScript 5.4 and up ([#111](https://github.com/tstyche/tstyche/pull/111))

### Fixed

- Do not select test files, if `testFileMatch` is an empty list ([#120](https://github.com/tstyche/tstyche/pull/120))

## [1.0.0-rc] - 2024-01-28

### Changed

- **Breaking!** Replace the `allowNoTestFiles` option with `disableTestFileLookup` ([#104](https://github.com/tstyche/tstyche/pull/104))

### Added

- **New!** Set default compiler options for inferred (e.g. JavaScript) projects ([#93](https://github.com/tstyche/tstyche/pull/93))
- Add the `TSTYCHE_NO_INTERACTIVE` environment variable ([#88](https://github.com/tstyche/tstyche/pull/88))
- Add the `TSTYCHE_TYPESCRIPT_PATH` environment variable ([#84](https://github.com/tstyche/tstyche/pull/84))

### Fixed

- Only select TypeScript and JavaScript files for test run ([#105](https://github.com/tstyche/tstyche/pull/105))

## [1.0.0-beta.9] - 2024-01-05

### Fixed

- Fix `"target": ["current"]` support for TypeScript 5.2 and below ([#83](https://github.com/tstyche/tstyche/pull/83))

## [1.0.0-beta.8] - 2024-01-05

### Changed

- **Breaking!** Make `"target": ["current"]` the default instead of `"target": ["latest"]` ([#81](https://github.com/tstyche/tstyche/pull/81), [#80](https://github.com/tstyche/tstyche/pull/80), [#66](https://github.com/tstyche/tstyche/pull/66))
- **New!** Load the installed TypeScript package for type testing instead of installing another copy to the store ([#71](https://github.com/tstyche/tstyche/pull/71), [#64](https://github.com/tstyche/tstyche/pull/64))

### Added

- Add the `Path` class ([#59](https://github.com/tstyche/tstyche/pull/59))

### Fixed

- Correctly handle command line options that do not take a value ([#58](https://github.com/tstyche/tstyche/pull/58))

## [1.0.0-beta.7] - 2023-12-29

### Changed

- **Breaking!** Add new `Expect` class to validate provided values and orchestrate matchers logic ([#39](https://github.com/tstyche/tstyche/pull/39))

### Added

- **New!** Load local language service plugins to support files like `.svelte` or `.vue` ([#56](https://github.com/tstyche/tstyche/pull/56))

### Fixed

- Make the source argument checks stricter for the `.toHaveProperty()` matcher ([#46](https://github.com/tstyche/tstyche/pull/46))

## [1.0.0-beta.6] - 2023-12-03

### Added

- **New!** Add `.toHaveProperty()` matcher ([#36](https://github.com/tstyche/tstyche/pull/36))

### Fixed

- Accept template literals as arguments of the `.toRaiseError()` matcher ([#38](https://github.com/tstyche/tstyche/pull/38))

## [1.0.0-beta.5] - 2023-11-27

### Changed

- **Breaking!** Move retry logic to the `Lock` class ([#31](https://github.com/tstyche/tstyche/pull/31))
- Bring back support for Node.js 16 ([#28](https://github.com/tstyche/tstyche/pull/28), [#27](https://github.com/tstyche/tstyche/pull/27))

### Added

- **New!** Add support for the `current` target tag ([#33](https://github.com/tstyche/tstyche/pull/33))

### Fixed

- Allow `.raiseError()` to take template literals as arguments ([#35](https://github.com/tstyche/tstyche/pull/35))

## [1.0.0-beta.4] - 2023-11-24

### Added

- Use Node.js Fetch API ([#23](https://github.com/tstyche/tstyche/pull/23))

### Removed

- **Breaking!** Remove the `context()` helper ([#24](https://github.com/tstyche/tstyche/pull/24))
- **Breaking!** Drop support for Node.js 16 ([#22](https://github.com/tstyche/tstyche/pull/22))
- **Breaking!** Rename methods of the `StoreService` class ([`5d74201`](https://github.com/tstyche/tstyche/commit/5d74201))

### Fixed

- Tune up behavior of `.skip` and `.only` run mode flags ([#25](https://github.com/tstyche/tstyche/pull/25))
- Clean up error messages of primitive type matchers ([#21](https://github.com/tstyche/tstyche/pull/21))
- Normalize `installationPath` path output ([#19](https://github.com/tstyche/tstyche/pull/19))

## [1.0.0-beta.3] - 2023-11-13

### Fixed

- Support 'node10' and 'node16' resolutions ([`7dd805a`](https://github.com/tstyche/tstyche/commit/7dd805a), [`9c83e79`](https://github.com/tstyche/tstyche/commit/9c83e79))

## [1.0.0-beta.2] - 2023-11-12

### Fixed

- Support 'node10' resolution ([#7](https://github.com/tstyche/tstyche/pull/7))

## [1.0.0-beta.1] - 2023-11-09

### Fixed

- Include 'cjs' files in the published package ([`90b6473`](https://github.com/tstyche/tstyche/commit/90b6473))

## [1.0.0-beta.0] - 2023-11-09

_First pre-release._

[8.1.2]: https://github.com/tstyche/tstyche/releases/tag/v8.1.2
[8.1.1]: https://github.com/tstyche/tstyche/releases/tag/v8.1.1
[8.1.0]: https://github.com/tstyche/tstyche/releases/tag/v8.1.0
[8.0.0]: https://github.com/tstyche/tstyche/releases/tag/v8.0.0
[8.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v8.0.0-rc.0
[8.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v8.0.0-beta.3
[8.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v8.0.0-beta.2
[8.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v8.0.0-beta.1
[8.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v8.0.0-beta.0
[7.2.5]: https://github.com/tstyche/tstyche/releases/tag/v7.2.5
[7.2.4]: https://github.com/tstyche/tstyche/releases/tag/v7.2.4
[7.2.3]: https://github.com/tstyche/tstyche/releases/tag/v7.2.3
[7.2.2]: https://github.com/tstyche/tstyche/releases/tag/v7.2.2
[7.2.1]: https://github.com/tstyche/tstyche/releases/tag/v7.2.1
[7.2.0]: https://github.com/tstyche/tstyche/releases/tag/v7.2.0
[7.1.0]: https://github.com/tstyche/tstyche/releases/tag/v7.1.0
[7.0.0]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0
[7.0.0-rc.1]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-rc.1
[7.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-rc.0
[7.0.0-beta.5]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-beta.5
[7.0.0-beta.4]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-beta.4
[7.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-beta.3
[7.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-beta.2
[7.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-beta.1
[7.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v7.0.0-beta.0
[6.2.0]: https://github.com/tstyche/tstyche/releases/tag/v6.2.0
[6.1.0]: https://github.com/tstyche/tstyche/releases/tag/v6.1.0
[6.0.3]: https://github.com/tstyche/tstyche/releases/tag/v6.0.3
[6.0.2]: https://github.com/tstyche/tstyche/releases/tag/v6.0.2
[6.0.1]: https://github.com/tstyche/tstyche/releases/tag/v6.0.1
[6.0.0]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0
[6.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-rc.0
[6.0.0-beta.6]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.6
[6.0.0-beta.5]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.5
[6.0.0-beta.4]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.4
[6.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.3
[6.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.2
[6.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.1
[6.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v6.0.0-beta.0
[5.0.2]: https://github.com/tstyche/tstyche/releases/tag/v5.0.2
[5.0.1]: https://github.com/tstyche/tstyche/releases/tag/v5.0.1
[5.0.0]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0
[5.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0-rc.0
[5.0.0-beta.4]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0-beta.4
[5.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0-beta.3
[5.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0-beta.2
[5.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0-beta.1
[5.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v5.0.0-beta.0
[4.3.0]: https://github.com/tstyche/tstyche/releases/tag/v4.3.0
[4.2.0]: https://github.com/tstyche/tstyche/releases/tag/v4.2.0
[4.1.0]: https://github.com/tstyche/tstyche/releases/tag/v4.1.0
[4.0.2]: https://github.com/tstyche/tstyche/releases/tag/v4.0.2
[4.0.1]: https://github.com/tstyche/tstyche/releases/tag/v4.0.1
[4.0.0]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0
[4.0.0-rc.1]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-rc.1
[4.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-rc.0
[4.0.0-beta.10]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.10
[4.0.0-beta.9]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.9
[4.0.0-beta.8]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.8
[4.0.0-beta.7]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.7
[4.0.0-beta.6]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.6
[4.0.0-beta.5]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.5
[4.0.0-beta.4]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.4
[4.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.3
[4.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.2
[4.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.1
[4.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v4.0.0-beta.0
[3.5.0]: https://github.com/tstyche/tstyche/releases/tag/v3.5.0
[3.4.0]: https://github.com/tstyche/tstyche/releases/tag/v3.4.0
[3.3.1]: https://github.com/tstyche/tstyche/releases/tag/v3.3.1
[3.3.0]: https://github.com/tstyche/tstyche/releases/tag/v3.3.0
[3.2.0]: https://github.com/tstyche/tstyche/releases/tag/v3.2.0
[3.1.1]: https://github.com/tstyche/tstyche/releases/tag/v3.1.1
[3.1.0]: https://github.com/tstyche/tstyche/releases/tag/v3.1.0
[3.0.0]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0
[3.0.0-rc.2]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-rc.2
[3.0.0-rc.1]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-rc.1
[3.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-rc.0
[3.0.0-beta.6]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.6
[3.0.0-beta.5]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.5
[3.0.0-beta.4]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.4
[3.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.3
[3.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.2
[3.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.1
[3.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v3.0.0-beta.0
[2.1.1]: https://github.com/tstyche/tstyche/releases/tag/v2.1.1
[2.1.0]: https://github.com/tstyche/tstyche/releases/tag/v2.1.0
[2.0.0]: https://github.com/tstyche/tstyche/releases/tag/v2.0.0
[2.0.0-rc.2]: https://github.com/tstyche/tstyche/releases/tag/v2.0.0-rc.2
[2.0.0-rc.1]: https://github.com/tstyche/tstyche/releases/tag/v2.0.0-rc.1
[2.0.0-rc.0]: https://github.com/tstyche/tstyche/releases/tag/v2.0.0-rc.0
[2.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v2.0.0-beta.1
[2.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v2.0.0-beta.0
[1.1.0]: https://github.com/tstyche/tstyche/releases/tag/v1.1.0
[1.0.0]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0
[1.0.0-rc.2]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-rc.2
[1.0.0-rc.1]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-rc.1
[1.0.0-rc]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-rc
[1.0.0-beta.9]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.9
[1.0.0-beta.8]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.8
[1.0.0-beta.7]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.7
[1.0.0-beta.6]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.6
[1.0.0-beta.5]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.5
[1.0.0-beta.4]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.4
[1.0.0-beta.3]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.3
[1.0.0-beta.2]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.2
[1.0.0-beta.1]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.1
[1.0.0-beta.0]: https://github.com/tstyche/tstyche/releases/tag/v1.0.0-beta.0
