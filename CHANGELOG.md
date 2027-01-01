# Changelog
All notable changes to this project will be documented in this file.

<a name="v6.1.4"></a>
## [v6.1.4](https://github.com/CyclopsMC/infobook-html/compare/v6.1.3...v6.1.4) - 2027-01-01

### Fixed
* [Authenticate hmc-specifics release lookup with GITHUB_TOKEN (#63)](https://github.com/CyclopsMC/infobook-html/commit/54ef424ec8cf19deade710ff4ddf359bdd18ef5e)

<a name="v6.1.2"></a>
## [v6.1.2](https://github.com/CyclopsMC/infobook-html/compare/v6.1.1...v6.1.2) - 2026-09-13

### Fixed
* [Fix background gradient](https://github.com/CyclopsMC/infobook-html/commit/d9c9b3571a7ab186881752e04f9f09dcf71f3f3c)

<a name="v6.1.1"></a>
## [v6.1.1](https://github.com/CyclopsMC/infobook-html/compare/v6.1.0...v6.1.1) - 2026-09-13

### Fixed
* [Shrink the search trigger on small screens](https://github.com/CyclopsMC/infobook-html/commit/c4b01821872249f03aaf56942a21f4e1d6229d62)

<a name="v6.1.0"></a>
## [v6.1.0](https://github.com/CyclopsMC/infobook-html/compare/v6.0.0...v6.1.0) - 2026-09-13

### Added
* [Add client-side search to the generated books (#56)](https://github.com/CyclopsMC/infobook-html/commit/84b530c9d22f799fa3ceda1e030751def17f95b5)

### Changed
* [Scale the book on large screens (#57)](https://github.com/CyclopsMC/infobook-html/commit/b0e3ab4b2139ae678c6a1d5cdc8956bd1c28adb4)

<a name="v6.0.0"></a>
## [v6.0.0](https://github.com/CyclopsMC/infobook-html/compare/v5.2.4...v6.0.0) - 2026-09-13

### BREAKING CHANGES
* [Restyle the generated infobooks and make them work on mobile](https://github.com/CyclopsMC/infobook-html/commit/28b8ce76b2a9b00e75fe7e1cbf9edf4c35a24685)
    This is only a visual breaking change.

<a name="v5.2.4"></a>
## [v5.2.4](https://github.com/CyclopsMC/infobook-html/compare/v5.2.3...v5.2.4) - 2026-05-30

### Fixed
* [Bump yauzl to fix halting bug in generation](https://github.com/CyclopsMC/infobook-html/commit/6dbb79840d1a34a5e78abeb67ad006c2f896497a)

<a name="v5.2.3"></a>
## [v5.2.3](https://github.com/CyclopsMC/infobook-html/compare/v5.2.2...v5.2.3) - 2026-05-30

### Changed
* [Bump headlessmc version to 2.9.0](https://github.com/CyclopsMC/infobook-html/commit/edbcc05ac7680129f8a7f692c86126e7338e35f6)

### Fixed
* [Update launch command to include neoforge version](https://github.com/CyclopsMC/infobook-html/commit/839ad6910d795bb06662b01534031eef347afa3f)

<a name="v5.2.2"></a>
## [v5.2.2](https://github.com/CyclopsMC/infobook-html/compare/v5.2.1...v5.2.2) - 2026-03-12

### Fixed
* [Fix PomConverter trailing-slash stripping and bypass broken mvn-artifact-download for classifiers (#50)](https://github.com/CyclopsMC/infobook-html/commit/370f6b495e8b6dfd0f4b81ce99713f5d796ca15e)

<a name="v5.2.1"></a>
## [v5.2.1](https://github.com/CyclopsMC/infobook-html/compare/v5.2.0...v5.2.1) - 2026-03-12

### Fixed
* [Probe multiple repos per dependency via HTTP HEAD in PomConverter (#48)](https://github.com/CyclopsMC/infobook-html/commit/ebc612ba01e821d75307e545a3243d289474ada8)

<a name="v5.2.0"></a>
## [v5.2.0](https://github.com/CyclopsMC/infobook-html/compare/v5.1.0...v5.2.0) - 2026-03-12

### Added
* [Add pom.xml to modpack.json converter](https://github.com/CyclopsMC/infobook-html/commit/5def6e7a665494a642b6eb07635b960ac8e2bb68)

### Changed
* [Download IconExporter from Modrinth (no GitHub token required) (#40)](https://github.com/CyclopsMC/infobook-html/commit/e8862d694c6f25745b997172b1a04120ec52cb32)

<a name="v5.1.0"></a>
## [v5.1.0](https://github.com/CyclopsMC/infobook-html/compare/v5.0.0...v5.1.0) - 2026-03-11

### Added
* [Add icons generator and compressor](https://github.com/CyclopsMC/infobook-html/commit/aa680fd62eebabab1aaef232fb24a8feda6c69b4)

<a name="v5.0.0"></a>
## [v5.0.0](https://github.com/CyclopsMC/infobook-html/compare/v4.0.1...v5.0.0) - 2025-10-11

### BREAKING CHANGE
* [Make file writing async](https://github.com/CyclopsMC/infobook-html/commit/fe23ad5fb8a4006e178c47cb81bc6d77e65a4040)

### Added
* [Allow languages to be excluded](https://github.com/CyclopsMC/infobook-html/commit/54bc4beefc27f34913f388300b6c1315989f7204)

### Fixed:
* [Fix crash for tags with attributes](https://github.com/CyclopsMC/infobook-html/commit/17218c454f4c1005f03af69405d52f84845a0574)
* [Fix some tags being omitted](https://github.com/CyclopsMC/infobook-html/commit/5e18a835c4ee56ca331862d431faa221353e304f)

<a name="v4.0.1"></a>
## [v4.0.1](https://github.com/CyclopsMC/infobook-html/compare/v4.0.0...v4.0.1) - 2025-09-13

### Fixed
* [Convert reset string format code, Closes #36](https://github.com/CyclopsMC/infobook-html/commit/9af942c77ffa3af16e8f40adbebcf3ceca297296)

<a name="v4.0.0"></a>
## [v4.0.0](https://github.com/CyclopsMC/infobook-html/compare/v3.0.0...v4.0.0) - 2024-07-23

### BREAKING CHANGE
* [Update to NeoForge 1.21](https://github.com/CyclopsMC/infobook-html/commit/bec55a8a0d2049a07cc3dafee2276c94ed738e73)
    The most notable change here is that "nbt" on items and fluids is replaced by "components".

<a name="v3.1.0"></a>
## [v3.1.0](https://github.com/CyclopsMC/infobook-html/compare/v3.0.0...v3.1.0) - 2024-01-31

### Added
* [Support text field appendix](https://github.com/CyclopsMC/infobook-html/commit/6f24bbbd606b6cfd1237e3bf740e73ffc23008be)
* [Allowing raw mod URLs in modpack](https://github.com/CyclopsMC/infobook-html/commit/11c9ed5adc554ae7dafa66a202ac83fcacd240fb)

<a name="v3.0.0"></a>
## [v3.0.0](https://github.com/CyclopsMC/infobook-html/compare/v2.0.0...v3.0.0) - 2022-03-10

### Changed
* [Update to MC 1.18](https://github.com/CyclopsMC/infobook-html/commit/1fb77959593a2b84cb14e56406f0df20ad450e16)

<a name="v2.0.0"></a>
## [v2.0.0](https://github.com/CyclopsMC/infobook-html/compare/v1.1.2...v2.0.0) - 2021-02-03

### Changed
* [Update to MC 1.16](https://github.com/CyclopsMC/infobook-html/commit/249b211cb524414db95e3600dcdf14d9304926db)
* [Also extract mod data](https://github.com/CyclopsMC/infobook-html/commit/c11023465f93c2018deaa10e14270102398dfb2a)
* [Update footer year](https://github.com/CyclopsMC/infobook-html/commit/c946bab5c16c293b8a6a01a1c7ee1eb9c28b0ad6)
  
### Fixed
* [Fix incorrect dumpregistries command](https://github.com/CyclopsMC/infobook-html/commit/90bf5675f8a71170e36e91d41c01d5ec94fab430)
* [Fix server start failing after install in a hacky way](https://github.com/CyclopsMC/infobook-html/commit/03319253969e45b76d98b7b918bbf493c5985693)

<a name="v1.1.2"></a>
## [v1.1.2](https://github.com/CyclopsMC/infobook-html/compare/v1.1.1...v1.1.2) - 2019-07-31

### Fixed
* [Fix some URLs ending with two slashes](https://github.com/CyclopsMC/infobook-html/commit/8bb6b5f2efaa5babdbb0365258a911e82121ec74)

<a name="v1.1.1"></a>
## [v1.1.1](https://github.com/CyclopsMC/infobook-html/compare/v1.1.0...v1.1.1) - 2019-07-31

### Added
* [Allow baseUrl to be overridden via CLI](https://github.com/CyclopsMC/infobook-html/commit/c0090fd3fedc664cb33049bef5bc7e27225cb2b8)

### Fixed
* [Fix _lang dirs not being served on GitHub pages](https://github.com/CyclopsMC/infobook-html/commit/bb0c7bda1a8081322d1192ff293bbee1bdb411b0)
* [Fix language links not resolving to baseIRI](https://github.com/CyclopsMC/infobook-html/commit/e87eb5a8cf5e5a1651350dfc49923503e3badb7e)
* [Always end directory URLs with a slash](https://github.com/CyclopsMC/infobook-html/commit/9185cefa713e2d07783ff1f9b800926e24af8a8e)

<a name="v1.1.0"></a>
## [v1.1.0](https://github.com/CyclopsMC/infobook-html/compare/v1.0.1...v1.1.0) - 2019-07-29

### Added
* [Add furnace recipe handler](https://github.com/CyclopsMC/infobook-html/commit/7b6f2728c47283ed4c2e7a29da17a59af91be8bd)
* [Add support for combined formatting codes and newlines](https://github.com/CyclopsMC/infobook-html/commit/47a857e5a42465fa27c08ad0473065118cfa6fac)
* [Add support for predefined crafting recipes](https://github.com/CyclopsMC/infobook-html/commit/ecc794b36be7cdb2e7835723d62e729e9d89a629)

### Fixed
* [Fix item icons not being selected based on nbt](https://github.com/CyclopsMC/infobook-html/commit/1fe8f2938af881cc1a8911ccce4dafeaf6a9e25f)
* [Fix too many ad blocks being added](https://github.com/CyclopsMC/infobook-html/commit/5db0b9321116c710ced4cb9a6bcbfb2de0224324)

### Changed
* [Make page controls slightly smaller](https://github.com/CyclopsMC/infobook-html/commit/c2bd0167b93eeab8e8feb343e5e3f8a0634c8379)
* [Add support for multiple crafting recipes](https://github.com/CyclopsMC/infobook-html/commit/232f4c293564c818ce73b278b665282f12a7e4d7)
* [Make templateItem field public](https://github.com/CyclopsMC/infobook-html/commit/dd22d9bbfa3ac6d2b7e9aa6c3eb2e98d91e45556)
* [Throw error when translation keys are not found](https://github.com/CyclopsMC/infobook-html/commit/904c82275a84a3027b25660c0d87581d16decd43)
* [Throw error if predefined is not found](https://github.com/CyclopsMC/infobook-html/commit/43cac0f927e5f8c5dbc05312e6008fe7ea96b345)
* [Handle tagged crafting recipes](https://github.com/CyclopsMC/infobook-html/commit/d6d2dc821a868e790bc229da035c546a5b3e8ade)
* [Exit with non-zero exit code on error](https://github.com/CyclopsMC/infobook-html/commit/33e3ef8fee72fc72d5608ddb865c53c91b24f59c)

<a name="v1.0.1"></a>
## [v1.0.1](https://github.com/CyclopsMC/infobook-html/compare/v1.0.0...v1.0.1) - 2019-07-25

### Fixed
* [Package assets](https://github.com/CyclopsMC/infobook-html/commit/1d6eda2f7618a7fb312427481f90528dd07185c9)

<a name="v1.0.0"></a>
## [v1.0.0] - 2019-06-25

Initial release