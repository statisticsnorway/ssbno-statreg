# Changelog

## [0.5.1](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.5.0...v0.5.1) (2026-12-18)


### Build System and dependencies

* bump react-router from 8.4.0 to 8.5.1 ([#747](https://github.com/statisticsnorway/ssbno-statreg/issues/747)) ([af9239a](https://github.com/statisticsnorway/ssbno-statreg/commit/af9239a7036be335a70b7ce3e0a5ec533c4325e3))
* Bump security patches 18-12-26 ([#746](https://github.com/statisticsnorway/ssbno-statreg/issues/746)) ([7c6edfc](https://github.com/statisticsnorway/ssbno-statreg/commit/7c6edfc8c6fed15bb09433550bf07634ef056a34))
* bump vite from 8.3.3 to 8.3.7 ([#745](https://github.com/statisticsnorway/ssbno-statreg/issues/745)) ([d931156](https://github.com/statisticsnorway/ssbno-statreg/commit/d9311564660caf5c8f9a61409e275383ae465bb4))
* Setup slack alerts on failed deploys ([#744](https://github.com/statisticsnorway/ssbno-statreg/issues/744)) ([15c127b](https://github.com/statisticsnorway/ssbno-statreg/commit/15c127b25e86868c41ee22160c32c0e35e605e9d))

## [0.5.0](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.4.0...v0.5.0) (2026-12-17)


### Features

* Mim 3208 serve openapi spec ([#738](https://github.com/statisticsnorway/ssbno-statreg/issues/738)) ([b601a43](https://github.com/statisticsnorway/ssbno-statreg/commit/b601a439721205cc16f03457322b21fa807e0ba4))


### Bug Fixes

* Bug fixes for visual adjustments [MIM-3319] ([#735](https://github.com/statisticsnorway/ssbno-statreg/issues/735)) ([b0bc612](https://github.com/statisticsnorway/ssbno-statreg/commit/b0bc612936753b6edaf6ed9823b8dd6215600522))
* Text changes ([#737](https://github.com/statisticsnorway/ssbno-statreg/issues/737)) ([3400b05](https://github.com/statisticsnorway/ssbno-statreg/commit/3400b0585331ead020d46eac9820a02082c7826d))


### Build System and dependencies

* Adjust retry and wait times for prod deploy workflow ([#736](https://github.com/statisticsnorway/ssbno-statreg/issues/736)) ([6c47ff2](https://github.com/statisticsnorway/ssbno-statreg/commit/6c47ff245dcd891ddb3e23931edfce35bfadce99))

## [0.4.0](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.3.0...v0.4.0) (2026-12-16)


### Features

* Add focus on ErrorAlert component ([#726](https://github.com/statisticsnorway/ssbno-statreg/issues/726)) ([c24de64](https://github.com/statisticsnorway/ssbno-statreg/commit/c24de64af19d77a9a592cc85113388939dabed69))
* Display blocked comment for ListReleases view [MIM-3302] ([#722](https://github.com/statisticsnorway/ssbno-statreg/issues/722)) ([6792e66](https://github.com/statisticsnorway/ssbno-statreg/commit/6792e66f05170b5167fc138057271522b9b987db))
* Enables user to search for statistics by full name when merging with other stat ([#730](https://github.com/statisticsnorway/ssbno-statreg/issues/730)) ([37dd9e8](https://github.com/statisticsnorway/ssbno-statreg/commit/37dd9e8a94c51f037b8f9283b0cb970d9ead6687))
* Visual tweaks [MIM-3305] ([#725](https://github.com/statisticsnorway/ssbno-statreg/issues/725)) ([7da9462](https://github.com/statisticsnorway/ssbno-statreg/commit/7da9462ecfe8beda2ce5ab2a4a9c3645ee9a9ac3))


### Bug Fixes

* Bugfix for measuring period title where school year/hunting year was default ([#731](https://github.com/statisticsnorway/ssbno-statreg/issues/731)) ([12ccbe2](https://github.com/statisticsnorway/ssbno-statreg/commit/12ccbe259ec1745cce85e0c33cc048222d70d450))


### Tests

* Add performance tests to project ([#714](https://github.com/statisticsnorway/ssbno-statreg/issues/714)) ([5abf58f](https://github.com/statisticsnorway/ssbno-statreg/commit/5abf58ff31288be77d1217e4a525a1b2f18716af))


### Build System and dependencies

* Add retries and timeout for resolve image step during prod deploy ([#732](https://github.com/statisticsnorway/ssbno-statreg/issues/732)) ([b60679a](https://github.com/statisticsnorway/ssbno-statreg/commit/b60679a2d5134f50cfca3794b2961742954c5fd6))

## [0.3.0](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.2.3...v0.3.0) (2026-12-08)


### Features

* Add filter on statistics name functionality for GET statistics endpoint and ListStatistic view [MIM-3309] ([#721](https://github.com/statisticsnorway/ssbno-statreg/issues/721)) ([bbeb8cc](https://github.com/statisticsnorway/ssbno-statreg/commit/bbeb8cc261cdc7918c2442a4ade53bc733e64736))
* Add simple ping page [MIM-3291] ([#703](https://github.com/statisticsnorway/ssbno-statreg/issues/703)) ([41c4527](https://github.com/statisticsnorway/ssbno-statreg/commit/41c452752854b93a2edde0c5767aadf907b46d49))
* Add sort statistics by name feature [MIM-3301] ([#720](https://github.com/statisticsnorway/ssbno-statreg/issues/720)) ([99b747a](https://github.com/statisticsnorway/ssbno-statreg/commit/99b747a7cb5b442d417c6186d952ef69eb16a8b5))
* inital code ([#696](https://github.com/statisticsnorway/ssbno-statreg/issues/696)) ([17bf34f](https://github.com/statisticsnorway/ssbno-statreg/commit/17bf34f8b9cbd5af4f23b0fe31fe2a5cf2ac8f93))
* Mim 3247 statreg dashboard statistikk legacy endpoint ([#692](https://github.com/statisticsnorway/ssbno-statreg/issues/692)) ([693b19e](https://github.com/statisticsnorway/ssbno-statreg/commit/693b19e088e5239aa2900117ad3a499a0a44f9bb))
* Nytt endepunkt for publiseringsarkivet ([#712](https://github.com/statisticsnorway/ssbno-statreg/issues/712)) ([a6eab5c](https://github.com/statisticsnorway/ssbno-statreg/commit/a6eab5c314c887bc1b7071c64f5ddb3baec28acd))


### Bug Fixes

* Adjust entrypoint file ([#682](https://github.com/statisticsnorway/ssbno-statreg/issues/682)) ([e6bf6ca](https://github.com/statisticsnorway/ssbno-statreg/commit/e6bf6ca16e8bdd673acdc0664f70fff350727708))
* Fix ssl setup for Prisma [MIM-3136] ([#685](https://github.com/statisticsnorway/ssbno-statreg/issues/685)) ([f23032c](https://github.com/statisticsnorway/ssbno-statreg/commit/f23032c77bfd19d5a3df7b0f7b5dffff8447473e))
* gotta indent that yamml ([#681](https://github.com/statisticsnorway/ssbno-statreg/issues/681)) ([7a9c73c](https://github.com/statisticsnorway/ssbno-statreg/commit/7a9c73cfb44eefc9060bc6f3ccd14a2cf4da8122))
* Hidden fields + margin decrease for release edit page ([#723](https://github.com/statisticsnorway/ssbno-statreg/issues/723)) ([6274e44](https://github.com/statisticsnorway/ssbno-statreg/commit/6274e4495b50d528bb0efc3aaeacac31c50b97f9))
* Legacy endpoint fixes  ([#708](https://github.com/statisticsnorway/ssbno-statreg/issues/708)) ([c811ce2](https://github.com/statisticsnorway/ssbno-statreg/commit/c811ce2fe73e4157b1ea9793983a461bbec770b0))
* Remove filter for enabled accounts ([#707](https://github.com/statisticsnorway/ssbno-statreg/issues/707)) ([ce9c573](https://github.com/statisticsnorway/ssbno-statreg/commit/ce9c5732fea6030c445203ce1704dd7228e47b8a))
* Temp revert script changes ([#680](https://github.com/statisticsnorway/ssbno-statreg/issues/680)) ([7db0684](https://github.com/statisticsnorway/ssbno-statreg/commit/7db0684cd4efd4c8e9aebbaed75dac025fabbfde))
* Update batch writing for import data to postgres migration script [MIM-3269] ([#711](https://github.com/statisticsnorway/ssbno-statreg/issues/711)) ([5a2fbcc](https://github.com/statisticsnorway/ssbno-statreg/commit/5a2fbcca4ecfe4cf624a12d471805af7169fbdb3))


### Documentation

* add database backup and migration to docs ([#706](https://github.com/statisticsnorway/ssbno-statreg/issues/706)) ([2b0bfa9](https://github.com/statisticsnorway/ssbno-statreg/commit/2b0bfa9c70268fefa0708bf04ae59e78e193f3c4))


### Build System and dependencies

* Add db migrate nais job workflow [MIM-3243] ([#715](https://github.com/statisticsnorway/ssbno-statreg/issues/715)) ([cd1254b](https://github.com/statisticsnorway/ssbno-statreg/commit/cd1254bef6bb84cf0ed9d5aefa2007695eca0b64))
* add shebang to entrypoint ([#677](https://github.com/statisticsnorway/ssbno-statreg/issues/677)) ([e905081](https://github.com/statisticsnorway/ssbno-statreg/commit/e9050816dfd98b3075517f8fe6b087cdff5ca886))
* Add temporary direct prod deployment workflow ([#684](https://github.com/statisticsnorway/ssbno-statreg/issues/684)) ([1b52dc2](https://github.com/statisticsnorway/ssbno-statreg/commit/1b52dc2dc786d8119a0d5b1f5c0045128ecbf24d))
* Apply preparation for database migration ([#686](https://github.com/statisticsnorway/ssbno-statreg/issues/686)) ([8fbd82e](https://github.com/statisticsnorway/ssbno-statreg/commit/8fbd82ed695238c38ee10d3c9a396400903db384))
* Create statreg-api-db in test ([#678](https://github.com/statisticsnorway/ssbno-statreg/issues/678)) ([38cfc02](https://github.com/statisticsnorway/ssbno-statreg/commit/38cfc02536e07015c3b99d6f5c7b0f05c1722f11))
* exec permissions fix ([#675](https://github.com/statisticsnorway/ssbno-statreg/issues/675)) ([a75ccec](https://github.com/statisticsnorway/ssbno-statreg/commit/a75ccecc9c742eabd9bc7121ec15c0342b6dc0db))
* Include nais setup in deploy nais test workflow ([#679](https://github.com/statisticsnorway/ssbno-statreg/issues/679)) ([9d1e8b9](https://github.com/statisticsnorway/ssbno-statreg/commit/9d1e8b9d3474ac50c3260699602a8278b7b4d8c9))
* MIM 3136 create entrypoint and ssl key ([#673](https://github.com/statisticsnorway/ssbno-statreg/issues/673)) ([288af26](https://github.com/statisticsnorway/ssbno-statreg/commit/288af26150af3fa4fab7b99a1d7748ef2098f6a7))
* Prepare database migration for Test ([#697](https://github.com/statisticsnorway/ssbno-statreg/issues/697)) ([b514623](https://github.com/statisticsnorway/ssbno-statreg/commit/b514623d1d9733a13106dad9d8117312712c4ab3))
* Revert migrate database prep ([#688](https://github.com/statisticsnorway/ssbno-statreg/issues/688)) ([25ad09b](https://github.com/statisticsnorway/ssbno-statreg/commit/25ad09bef02788d7d8dec396864f66c39c30cc9c))
* Revert migration prep for Test database ([#698](https://github.com/statisticsnorway/ssbno-statreg/issues/698)) ([def3e1c](https://github.com/statisticsnorway/ssbno-statreg/commit/def3e1c2580ed96a48a117b9a9d60e4c71797f14))
* try more lenient connection string ([#683](https://github.com/statisticsnorway/ssbno-statreg/issues/683)) ([aed835d](https://github.com/statisticsnorway/ssbno-statreg/commit/aed835d29a5f4909c4590eec325545b4fd4b26cb))

## [0.2.3](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.2.2...v0.2.3) (2026-10-30)


### Build System and dependencies

* attempt to create ssl setup ([#671](https://github.com/statisticsnorway/ssbno-statreg/issues/671)) ([74226ea](https://github.com/statisticsnorway/ssbno-statreg/commit/74226ea92209fed638d807728a48fad6a59710c5))

## [0.2.2](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.2.1...v0.2.2) (2026-10-30)


### Bug Fixes

* Fix connectString for Prod ([#669](https://github.com/statisticsnorway/ssbno-statreg/issues/669)) ([9f1f198](https://github.com/statisticsnorway/ssbno-statreg/commit/9f1f19848d285bb8b50dc9bdc71aa5ddecb9b8be))

## [0.2.1](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.2.0...v0.2.1) (2026-10-30)


### Build System and dependencies

* Remove db-deploy script from container startup ([846f150](https://github.com/statisticsnorway/ssbno-statreg/commit/846f150bc55c063d2486efa033070787ac5670b9))

## [0.2.0](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.1.2...v0.2.0) (2026-10-30)


### Features

* Update PGURL for prod [MIM-3136] ([#665](https://github.com/statisticsnorway/ssbno-statreg/issues/665)) ([4145cff](https://github.com/statisticsnorway/ssbno-statreg/commit/4145cff514e709feb47bebf158c634dd050df903))

## [0.1.2](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.1.1...v0.1.2) (2026-10-30)


### Bug Fixes

* Add link to releases for PendngTasks table [MIM-3211] ([#654](https://github.com/statisticsnorway/ssbno-statreg/issues/654)) ([c4c33f3](https://github.com/statisticsnorway/ssbno-statreg/commit/c4c33f3f1b5de84165ef3ea4dccffc02d3016fa5))
* Auto desk approval status when admin ([#649](https://github.com/statisticsnorway/ssbno-statreg/issues/649)) ([9508d1c](https://github.com/statisticsnorway/ssbno-statreg/commit/9508d1cca496a547d59416bbcc9bc71b26f4b200))
* Error messages in blocked-date form is now read by screen reader ([#652](https://github.com/statisticsnorway/ssbno-statreg/issues/652)) ([fd8b602](https://github.com/statisticsnorway/ssbno-statreg/commit/fd8b602ee1ec97afa2f9892227a24d65183f84d2))
* Paging number click open stat in safari ([#651](https://github.com/statisticsnorway/ssbno-statreg/issues/651)) ([e0e2f9b](https://github.com/statisticsnorway/ssbno-statreg/commit/e0e2f9baf36adfa07bb99897fa1883d8a81ce17b))
* Remove closedby any for Modal components ([#653](https://github.com/statisticsnorway/ssbno-statreg/issues/653)) ([ab7d95a](https://github.com/statisticsnorway/ssbno-statreg/commit/ab7d95a37ff0e9192581cee9d0c8f25c87ef7402))
* Set openInNewTab prop for PaginatedReleasesTable in Tasks view ([#658](https://github.com/statisticsnorway/ssbno-statreg/issues/658)) ([a69ff39](https://github.com/statisticsnorway/ssbno-statreg/commit/a69ff3939844d8c6c53f47533c4b9925774abdad))


### Build System and dependencies

* bump nais/docker-build-push ([#648](https://github.com/statisticsnorway/ssbno-statreg/issues/648)) ([d8de662](https://github.com/statisticsnorway/ssbno-statreg/commit/d8de66299fce98084600dc05a4fcbf3070a6ee99))
* bump the dependencies-patch-updates group across 1 directory with 6 updates ([#640](https://github.com/statisticsnorway/ssbno-statreg/issues/640)) ([16dbbae](https://github.com/statisticsnorway/ssbno-statreg/commit/16dbbaee1f024548fc7a8c24a8835d204c32e61d))
* Create postgres db for prod ([#659](https://github.com/statisticsnorway/ssbno-statreg/issues/659)) ([6ab4f75](https://github.com/statisticsnorway/ssbno-statreg/commit/6ab4f75bb0da28fd95ba6a839213aa4acf235566))

## [0.1.1](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.1.0...v0.1.1) (2026-10-15)


### Bug Fixes

* corrected first release - [#644](https://github.com/statisticsnorway/ssbno-statreg/issues/644) ([48dd73d](https://github.com/statisticsnorway/ssbno-statreg/commit/48dd73dee3cde0a56bbd61df58f1e9647c393473))

## [0.1.0](https://github.com/statisticsnorway/ssbno-statreg/compare/v0.0.2...v0.1.0) (2026-10-14)


### Features

* "viderefører" og "videreført av" on statistic detail page  ([#560](https://github.com/statisticsnorway/ssbno-statreg/issues/560)) [MIM-3037] ([f0cc62d](https://github.com/statisticsnorway/ssbno-statreg/commit/f0cc62da67866dbb1405ae04ff7c2e344d977fa0))
* add approval status filter to GET /releases [MIM-2870] ([#408](https://github.com/statisticsnorway/ssbno-statreg/issues/408)) ([ed0b032](https://github.com/statisticsnorway/ssbno-statreg/commit/ed0b0327855e697c46ead54430112c670556e783))
* Add AuthContext for auth session storing [MIM-2783] ([#341](https://github.com/statisticsnorway/ssbno-statreg/issues/341)) ([6a5aa62](https://github.com/statisticsnorway/ssbno-statreg/commit/6a5aa621387c00b2320c84bef3969b249e8a17d1))
* Add calendars to List Releases view [MIM-2657] ([#263](https://github.com/statisticsnorway/ssbno-statreg/issues/263)) ([ec06474](https://github.com/statisticsnorway/ssbno-statreg/commit/ec064749598b46dc140543ac4448ef53648060be))
* Add color coding explanation to DatePicker component [MIM-2656] ([#254](https://github.com/statisticsnorway/ssbno-statreg/issues/254)) ([db3c204](https://github.com/statisticsnorway/ssbno-statreg/commit/db3c2047468e1853cf6e50d77f2713b407d1f31b))
* add contacts when creating statistic [MIM-2919] ([#442](https://github.com/statisticsnorway/ssbno-statreg/issues/442)) ([157c1bb](https://github.com/statisticsnorway/ssbno-statreg/commit/157c1bb5b76af7e0502acc32e890ffc42c0c1ac9))
* Add DatePicker component for Calendar date [MIM-2656] ([#241](https://github.com/statisticsnorway/ssbno-statreg/issues/241)) ([d62c90d](https://github.com/statisticsnorway/ssbno-statreg/commit/d62c90d0d5b434202dea61be1e1a08c63795c3b8))
* Add edit option to Variant Modal [MIM-2623] ([#468](https://github.com/statisticsnorway/ssbno-statreg/issues/468)) ([72c0137](https://github.com/statisticsnorway/ssbno-statreg/commit/72c01374b381c31fab8510cd53829b81edc623af))
* Add english translations to measuring period title [MIM-3066][MIM-3067] ([#571](https://github.com/statisticsnorway/ssbno-statreg/issues/571)) ([0c91cb0](https://github.com/statisticsnorway/ssbno-statreg/commit/0c91cb0b3ef7b1ffdd3a38a5382bbc1c9a2b2de5))
* Add feature to set variant as cancelled on edit [MIM-3062] ([#561](https://github.com/statisticsnorway/ssbno-statreg/issues/561)) ([19ed610](https://github.com/statisticsnorway/ssbno-statreg/commit/19ed610f0f7056896337d530ace5967430f0bae9))
* Add filter to URL params for ListReleases [MIM-2807] ([#402](https://github.com/statisticsnorway/ssbno-statreg/issues/402)) ([21b60d7](https://github.com/statisticsnorway/ssbno-statreg/commit/21b60d779e48151f36b7ed13159aaff12edccb0c))
* add filterbox in frontend ([#302](https://github.com/statisticsnorway/ssbno-statreg/issues/302)) ([e9173c3](https://github.com/statisticsnorway/ssbno-statreg/commit/e9173c32556b8cda0111ca8d1ccf062bb29e9fca))
* Add GET endpoint for frequencies [MIM-2980] ([#461](https://github.com/statisticsnorway/ssbno-statreg/issues/461)) ([ad26981](https://github.com/statisticsnorway/ssbno-statreg/commit/ad26981bb57c504f19635f1d9a0e0debbe40d0d9))
* add input validation ([#181](https://github.com/statisticsnorway/ssbno-statreg/issues/181)) [MIM-2596] ([2e8cca3](https://github.com/statisticsnorway/ssbno-statreg/commit/2e8cca3dafb3bc613a9a162b461f536d7f24245d))
* Add modal for create shortname [MIM-2671] ([#415](https://github.com/statisticsnorway/ssbno-statreg/issues/415)) ([0e17e2b](https://github.com/statisticsnorway/ssbno-statreg/commit/0e17e2b461a2a0fe962e67abba603cb8cc1b7870))
* Add modal for create variant [MIM-2622] ([#457](https://github.com/statisticsnorway/ssbno-statreg/issues/457)) ([a61938d](https://github.com/statisticsnorway/ssbno-statreg/commit/a61938d9501011d49d5fbb65f3071cd514201753))
* add name to contact info for contacts and list statistics response ([#367](https://github.com/statisticsnorway/ssbno-statreg/issues/367)) ([f9e0eee](https://github.com/statisticsnorway/ssbno-statreg/commit/f9e0eeebae28cc2e0366dd129bc710465d2b1c21))
* Add navigation for calendars for List Releases [MIM-2657] ([#264](https://github.com/statisticsnorway/ssbno-statreg/issues/264)) ([7373c03](https://github.com/statisticsnorway/ssbno-statreg/commit/7373c035d19e8d80bdad96a5d89346cd62889b50))
* Add pagination to List Release table [MIM-2660] ([#244](https://github.com/statisticsnorway/ssbno-statreg/issues/244)) ([0c9a156](https://github.com/statisticsnorway/ssbno-statreg/commit/0c9a156a2881a1577eab795f99737e0f63d50006))
* add pagination to variant releases in create release view [MIM-2707] ([#277](https://github.com/statisticsnorway/ssbno-statreg/issues/277)) ([72340f2](https://github.com/statisticsnorway/ssbno-statreg/commit/72340f282bd08c04b8e3639795dc1b3030bc3d63))
* Add pending releases table for Tasks view [MIM-2873] ([#410](https://github.com/statisticsnorway/ssbno-statreg/issues/410)) ([e15d79d](https://github.com/statisticsnorway/ssbno-statreg/commit/e15d79dadf559cde6524fef590a3f3d0422e7f1d))
* Add post for Create Releases [MIM-2665] ([#274](https://github.com/statisticsnorway/ssbno-statreg/issues/274)) ([2bec7d5](https://github.com/statisticsnorway/ssbno-statreg/commit/2bec7d5da7c64975568a92b247715e0fb416d444))
* add releases list to statistic view ([#318](https://github.com/statisticsnorway/ssbno-statreg/issues/318)) ([a535032](https://github.com/statisticsnorway/ssbno-statreg/commit/a535032c9b8c8204c7dc3a02057d2c1202faa68f))
* Add required active statistic fields for create statistic [MIM-2948] ([#478](https://github.com/statisticsnorway/ssbno-statreg/issues/478)) ([1be3600](https://github.com/statisticsnorway/ssbno-statreg/commit/1be3600c0e1db3d169282113409362ed081a7c90))
* add simple contacts endpoint [MIM-2790] ([#357](https://github.com/statisticsnorway/ssbno-statreg/issues/357)) ([8b25470](https://github.com/statisticsnorway/ssbno-statreg/commit/8b25470f1a4844139f16de847722b3684cae1ec0))
* add static blocked days [MIM-2629, MIM-2628, MIM-2632] ([#199](https://github.com/statisticsnorway/ssbno-statreg/issues/199)) ([d5b3c1c](https://github.com/statisticsnorway/ssbno-statreg/commit/d5b3c1cea419634e33921fa33e59db5370d78ea5))
* Add statistic id to GET releases endpoint [MIM-3042] ([#584](https://github.com/statisticsnorway/ssbno-statreg/issues/584)) ([bc8c1e9](https://github.com/statisticsnorway/ssbno-statreg/commit/bc8c1e9002d81f73a96373eba61399198ef5ee99))
* Add symbols for DatePicker [MIM-2805] ([#368](https://github.com/statisticsnorway/ssbno-statreg/issues/368)) ([3c23b4d](https://github.com/statisticsnorway/ssbno-statreg/commit/3c23b4d37f57fa51b7566eaf3b6e1b4ffe7b83cd))
* Add Tasks view [MIM-2869] ([#407](https://github.com/statisticsnorway/ssbno-statreg/issues/407)) ([d448315](https://github.com/statisticsnorway/ssbno-statreg/commit/d44831530838c609fa6d2dfc2f8e299c76d294f3))
* Add validation components for Create Release Form [MIM-2665] ([#266](https://github.com/statisticsnorway/ssbno-statreg/issues/266)) ([9313b93](https://github.com/statisticsnorway/ssbno-statreg/commit/9313b93bc7453e3174458b383f95170f61126dd9))
* added error alert component ([#383](https://github.com/statisticsnorway/ssbno-statreg/issues/383)) ([c50708d](https://github.com/statisticsnorway/ssbno-statreg/commit/c50708da4a72246d767de20d6f0b86936b983fb1))
* added functions for human readable measuring period ([#392](https://github.com/statisticsnorway/ssbno-statreg/issues/392)) ([12418c7](https://github.com/statisticsnorway/ssbno-statreg/commit/12418c7eac7a9d23d44f50debdc39bf03abb0a12))
* added get shortnames endpoint ([#290](https://github.com/statisticsnorway/ssbno-statreg/issues/290)) ([970468c](https://github.com/statisticsnorway/ssbno-statreg/commit/970468c38ec6627ebcd8f4f7dbf4185ff675c5d1))
* added put statistics endpoint ([#160](https://github.com/statisticsnorway/ssbno-statreg/issues/160)) ([602d942](https://github.com/statisticsnorway/ssbno-statreg/commit/602d94276cfd63d45642a07316b18c6743fe9ff6))
* Added scripts to add data to new columns in database ([#114](https://github.com/statisticsnorway/ssbno-statreg/issues/114)) ([012ebf8](https://github.com/statisticsnorway/ssbno-statreg/commit/012ebf826fe1c672c3e596078206d14e5fd2e398))
* Adding variant to statistic edit page final   ([#551](https://github.com/statisticsnorway/ssbno-statreg/issues/551)) ([7e50a99](https://github.com/statisticsnorway/ssbno-statreg/commit/7e50a99c99088ea2231972c87d5877dc0a737559))
* **api:** add statistics filter/sort [MIM-2792] ([#337](https://github.com/statisticsnorway/ssbno-statreg/issues/337)) ([f0585b0](https://github.com/statisticsnorway/ssbno-statreg/commit/f0585b087d46017244fd347723f2638cd260329f))
* **backend:** archive release [MIM-2682] ([#532](https://github.com/statisticsnorway/ssbno-statreg/issues/532)) ([ce4ce0d](https://github.com/statisticsnorway/ssbno-statreg/commit/ce4ce0df934807c30726e6af7cae036a21a1f363))
* **backend:** better handling of comments in old auditlog entries ([#482](https://github.com/statisticsnorway/ssbno-statreg/issues/482)) ([fa1a410](https://github.com/statisticsnorway/ssbno-statreg/commit/fa1a4107e3c836ee2ed0197c00e4ad7cc3de0994))
* **backend:** delete manually blocked date [MIM-3026] ([#557](https://github.com/statisticsnorway/ssbno-statreg/issues/557)) ([49f8680](https://github.com/statisticsnorway/ssbno-statreg/commit/49f86800270708317aba47b4ffb84f26c8e80321))
* **backend:** full/blocked date validation for user [MIM-2893] ([#448](https://github.com/statisticsnorway/ssbno-statreg/issues/448)) ([4bb4382](https://github.com/statisticsnorway/ssbno-statreg/commit/4bb4382f5a93b092ed08ca7297d55f5fcc6b3103))
* **backend:** GET statistics versions [MIM-2972] ([#466](https://github.com/statisticsnorway/ssbno-statreg/issues/466)) ([af0c4ad](https://github.com/statisticsnorway/ssbno-statreg/commit/af0c4ad67654a744b17d1d60eeeceaaa71df685a))
* **backend:** include variants in statistics audit log ([#527](https://github.com/statisticsnorway/ssbno-statreg/issues/527)) ([bd6e6c8](https://github.com/statisticsnorway/ssbno-statreg/commit/bd6e6c8b385c4475fce22b84282b76bc47cfc6d2))
* **backend:** support contacts change in GET statistics versions [MIM-3038] ([#520](https://github.com/statisticsnorway/ssbno-statreg/issues/520)) ([371382d](https://github.com/statisticsnorway/ssbno-statreg/commit/371382d27cca3d49f4726ca6741c78eb7516a4e3))
* better error handling in bulk approval [MIM-2872] ([#413](https://github.com/statisticsnorway/ssbno-statreg/issues/413)) ([4eb5f60](https://github.com/statisticsnorway/ssbno-statreg/commit/4eb5f607a91605e2b7405a23fa9e1f26952d41dd))
* blocked days view and open-api adjustment [MIM-2722, MIM-2723] ([#331](https://github.com/statisticsnorway/ssbno-statreg/issues/331)) ([c3eb409](https://github.com/statisticsnorway/ssbno-statreg/commit/c3eb409bac4715a791a096c51411f67913efe3c6))
* calculate movable holidays [MIM-2630] ([#195](https://github.com/statisticsnorway/ssbno-statreg/issues/195)) ([61d8b63](https://github.com/statisticsnorway/ssbno-statreg/commit/61d8b634f2c69b52957489bf79f1002fc6306239))
* change contacts on statistics page [MIM-2879] ([#428](https://github.com/statisticsnorway/ssbno-statreg/issues/428)) ([07401cc](https://github.com/statisticsnorway/ssbno-statreg/commit/07401cc5daa01fbda604c1747d6abf35bf5fced9))
* create component to show versions and view for statistic versions ([#474](https://github.com/statisticsnorway/ssbno-statreg/issues/474)) ([82fb921](https://github.com/statisticsnorway/ssbno-statreg/commit/82fb921616bddfbbe365aca9c36c1a2075a2b921))
* create logic to suggest publish date and period dates [MIM-2960, MIM-2962] ([#502](https://github.com/statisticsnorway/ssbno-statreg/issues/502)) ([30b68d7](https://github.com/statisticsnorway/ssbno-statreg/commit/30b68d7e006897b51c95601ed81444d71ba088c7))
* Create Release modal [MIM-2705] ([#279](https://github.com/statisticsnorway/ssbno-statreg/issues/279)) ([7dbd5f4](https://github.com/statisticsnorway/ssbno-statreg/commit/7dbd5f44d4e618c027d7fa280c0d2e9546427b07))
* **db:** add archived field to release schema ([#530](https://github.com/statisticsnorway/ssbno-statreg/issues/530)) ([bf0d833](https://github.com/statisticsnorway/ssbno-statreg/commit/bf0d8336ab88e7023bafb82387779d2b6593e9cb))
* ensure all backend datetimes are in UTC [MIM-2697] ([#260](https://github.com/statisticsnorway/ssbno-statreg/issues/260)) ([0c64886](https://github.com/statisticsnorway/ssbno-statreg/commit/0c6488636385482722eb0c636f9339b308c62988))
* Fetch all entra users on startup [MIM-2776] ([#378](https://github.com/statisticsnorway/ssbno-statreg/issues/378)) ([0ae2f6c](https://github.com/statisticsnorway/ssbno-statreg/commit/0ae2f6c0c17b46dbf151c8a78ce8bb7f0a484152))
* fetch releases from backend [MIM-2636] ([#211](https://github.com/statisticsnorway/ssbno-statreg/issues/211)) ([fb3962f](https://github.com/statisticsnorway/ssbno-statreg/commit/fb3962f34d94d4693f06a60e866bf4e96699884a))
* filter by contact in statistic table [MIM-2790] ([#362](https://github.com/statisticsnorway/ssbno-statreg/issues/362)) ([d8c8b05](https://github.com/statisticsnorway/ssbno-statreg/commit/d8c8b050a162b70245e92bd7f70334ab77e68206))
* filter releases by publish date backend ([#308](https://github.com/statisticsnorway/ssbno-statreg/issues/308)) ([da920d8](https://github.com/statisticsnorway/ssbno-statreg/commit/da920d8cebcd29ba32134bfea81192465f06ef21))
* Filter releases by shortname(s) [MIM-2710] ([#288](https://github.com/statisticsnorway/ssbno-statreg/issues/288)) ([0d1aa21](https://github.com/statisticsnorway/ssbno-statreg/commit/0d1aa2124b87fa3e331228879a9e97932b36076c))
* filter statistics list by shortname [MIM-2790] ([#355](https://github.com/statisticsnorway/ssbno-statreg/issues/355)) ([2cdb7c0](https://github.com/statisticsnorway/ssbno-statreg/commit/2cdb7c0fdcd71f46c51fc71fbfdc519b1e4f27a9))
* first part of PUT for releases [MIM-2575] ([#152](https://github.com/statisticsnorway/ssbno-statreg/issues/152)) ([8e40fb0](https://github.com/statisticsnorway/ssbno-statreg/commit/8e40fb083e20dad29cd97910876e4f6c109c2d67))
* Fix view and routing for specific statistic and release [MIM-2633] ([#231](https://github.com/statisticsnorway/ssbno-statreg/issues/231)) ([4ff2098](https://github.com/statisticsnorway/ssbno-statreg/commit/4ff209842f0329d168fcfe154ca6d71c45e51e08))
* **frontend:** delete blocked date [MIM-3024] ([#558](https://github.com/statisticsnorway/ssbno-statreg/issues/558)) ([87153e4](https://github.com/statisticsnorway/ssbno-statreg/commit/87153e44afbb3773f7389f654f139dca7afb6eed))
* **frontend:** delete release from release page ([#535](https://github.com/statisticsnorway/ssbno-statreg/issues/535)) ([82b56ed](https://github.com/statisticsnorway/ssbno-statreg/commit/82b56edf4cd40483cb30a1e88cf41617452c72f0))
* **frontend:** edit contacts in edit statistic form [MIM-2842] ([#549](https://github.com/statisticsnorway/ssbno-statreg/issues/549)) ([b14370f](https://github.com/statisticsnorway/ssbno-statreg/commit/b14370f67bcffb6fad87000cf1a443b77ce9d28d))
* **frontend:** error/warnings for full/blocked date (MIM-2894, MIM-2895) ([#449](https://github.com/statisticsnorway/ssbno-statreg/issues/449)) ([cdd301f](https://github.com/statisticsnorway/ssbno-statreg/commit/cdd301fb314f1fc997d621b7d61ba92462d98e59))
* GET /statistics filter and sort implementation [MIM-2791] ([#340](https://github.com/statisticsnorway/ssbno-statreg/issues/340)) ([63e47dc](https://github.com/statisticsnorway/ssbno-statreg/commit/63e47dc67b2ca6bff598509a2b297cbc0d636f97))
* GET blocked days [MIM-2724] ([#332](https://github.com/statisticsnorway/ssbno-statreg/issues/332)) ([622d8b0](https://github.com/statisticsnorway/ssbno-statreg/commit/622d8b080ec31816219f98d13372d3ab4b68087b))
* GET endpoints for get all statistics and releases ([#94](https://github.com/statisticsnorway/ssbno-statreg/issues/94)) ([0ed554d](https://github.com/statisticsnorway/ssbno-statreg/commit/0ed554da48c19522d46f59f70b56aef70ca02182))
* Implement day status tags for create release table view [MIM-2663] ([#258](https://github.com/statisticsnorway/ssbno-statreg/issues/258)) ([44e9e59](https://github.com/statisticsnorway/ssbno-statreg/commit/44e9e59a1c049770385d8c8c2eef75d86f40781f))
* Implement edit statistic view [MIM-3032] ([#518](https://github.com/statisticsnorway/ssbno-statreg/issues/518)) ([e17d978](https://github.com/statisticsnorway/ssbno-statreg/commit/e17d97858851f35088c17195ee4f5464a722ce42))
* implement POST /releases/bulk-approve [MIM-2871] ([#411](https://github.com/statisticsnorway/ssbno-statreg/issues/411)) ([bdfc63b](https://github.com/statisticsnorway/ssbno-statreg/commit/bdfc63b348d0fa0108b6610f89742f7b50a19cee))
* Implement post endpoint to blocked release days ([#77](https://github.com/statisticsnorway/ssbno-statreg/issues/77)) ([ca8245b](https://github.com/statisticsnorway/ssbno-statreg/commit/ca8245b33dde92c52d1b8e25a1317285a3b39c97))
* implement put release [MIM-2575] ([#175](https://github.com/statisticsnorway/ssbno-statreg/issues/175)) ([be95a60](https://github.com/statisticsnorway/ssbno-statreg/commit/be95a607ef303e54b8fac2acf9bda57e327d0fd3))
* Implement show x rows feature for List Release table [MIM-2659] ([#238](https://github.com/statisticsnorway/ssbno-statreg/issues/238)) ([1a23859](https://github.com/statisticsnorway/ssbno-statreg/commit/1a23859f5ed08fb1171bc87331bb34a8e55db982))
* Implement sort by publish time for frontend [MIM-2711] ([#303](https://github.com/statisticsnorway/ssbno-statreg/issues/303)) ([435df4c](https://github.com/statisticsnorway/ssbno-statreg/commit/435df4c41ba526042722f441db75d51efed35b72))
* Implement sort by publish_time for backend [MIM-2711] ([#300](https://github.com/statisticsnorway/ssbno-statreg/issues/300)) ([a94ac69](https://github.com/statisticsnorway/ssbno-statreg/commit/a94ac69151eb7a45e79bc41d6eac40c5f7ff471b))
* Install and setup designsystemet for frontend application [MIM-2608] ([#209](https://github.com/statisticsnorway/ssbno-statreg/issues/209)) ([369ac68](https://github.com/statisticsnorway/ssbno-statreg/commit/369ac68cd361093b4bcd809dea928f385737c905))
* integration test for releases [MIM-2613] ([#198](https://github.com/statisticsnorway/ssbno-statreg/issues/198)) ([63c06aa](https://github.com/statisticsnorway/ssbno-statreg/commit/63c06aa76a05d86d8fd39273852264ad0464a07a))
* list releases for variant in create release view ([#278](https://github.com/statisticsnorway/ssbno-statreg/issues/278)) ([3b27415](https://github.com/statisticsnorway/ssbno-statreg/commit/3b27415746b07483096dd64d382b3ad2237b1866))
* Migrate from Digdir component library to SSB's own implementation ([#517](https://github.com/statisticsnorway/ssbno-statreg/issues/517)) ([d16fa08](https://github.com/statisticsnorway/ssbno-statreg/commit/d16fa083d3e6ac0364dbb2af1a323ad7ae741b91))
* **openapi:** endpoint for bulk approval of releases [MIM-2874] ([#409](https://github.com/statisticsnorway/ssbno-statreg/issues/409)) ([32a5eba](https://github.com/statisticsnorway/ssbno-statreg/commit/32a5ebaffd90a6e930b44c4eeac5f33caddb8a3e))
* **openapi:** version history endpoints for statistic and release ([#463](https://github.com/statisticsnorway/ssbno-statreg/issues/463)) ([eb75590](https://github.com/statisticsnorway/ssbno-statreg/commit/eb75590f80c82a38756b5034e399c1edaae2b652))
* POST /shortnames [MIM-2672] ([#412](https://github.com/statisticsnorway/ssbno-statreg/issues/412)) ([566b93b](https://github.com/statisticsnorway/ssbno-statreg/commit/566b93b1e96685f803bf0aafe1e692ffeaf93ef8))
* POST statistic contacts ([#420](https://github.com/statisticsnorway/ssbno-statreg/issues/420)) ([df0cefd](https://github.com/statisticsnorway/ssbno-statreg/commit/df0cefd4b7cb2b4273471abafbbde9b5fbada5f6))
* refactor admin authorization and adding auth to put statistics ([#165](https://github.com/statisticsnorway/ssbno-statreg/issues/165)) ([08f8106](https://github.com/statisticsnorway/ssbno-statreg/commit/08f8106a0366d21411b4b64bf116246e9c2295b6))
* release form component [MIM-2665] ([#261](https://github.com/statisticsnorway/ssbno-statreg/issues/261)) ([1123c9c](https://github.com/statisticsnorway/ssbno-statreg/commit/1123c9cf406e71b0d3d8f405394fa42c05dcf63e))
* remove translations in open api spesification ([#170](https://github.com/statisticsnorway/ssbno-statreg/issues/170)) ([f3fd986](https://github.com/statisticsnorway/ssbno-statreg/commit/f3fd98640b716633e410a2dd7a32f3e5da7955c4))
* Samslått status krever relasjons ID  ([#563](https://github.com/statisticsnorway/ssbno-statreg/issues/563)) ([e8ce8bf](https://github.com/statisticsnorway/ssbno-statreg/commit/e8ce8bfc2bf95bff556598945d1a7bc99494b497))
* shortname query parameter in list releases ([#321](https://github.com/statisticsnorway/ssbno-statreg/issues/321)) ([cf514f0](https://github.com/statisticsnorway/ssbno-statreg/commit/cf514f0c6bb4743023928fcb9da4e0797bb28916))
* show versions for releases ([#484](https://github.com/statisticsnorway/ssbno-statreg/issues/484)) ([e12ce42](https://github.com/statisticsnorway/ssbno-statreg/commit/e12ce42f9fa0899451cd9d7a56f99adde7d4761d))
* sort in query params for statistic list [MIM-2650] ([#377](https://github.com/statisticsnorway/ssbno-statreg/issues/377)) ([b034287](https://github.com/statisticsnorway/ssbno-statreg/commit/b034287fa20798c090616ba102b5bfc2aa3db88a))
* start implementing isBlockedDay [MIM-2626] ([#191](https://github.com/statisticsnorway/ssbno-statreg/issues/191)) ([8c910d6](https://github.com/statisticsnorway/ssbno-statreg/commit/8c910d6e66dfb78090131138babc9721aba18d41))
* Start on Create Statistic form [MIM-2675] ([#422](https://github.com/statisticsnorway/ssbno-statreg/issues/422)) ([6f8be6f](https://github.com/statisticsnorway/ssbno-statreg/commit/6f8be6f76076c051b1b68b619acd6139a4751276))
* Start on CreateRelease Tables view [MIM-2663] ([#253](https://github.com/statisticsnorway/ssbno-statreg/issues/253)) ([d3cbd3e](https://github.com/statisticsnorway/ssbno-statreg/commit/d3cbd3e58029548ae4bd43832110a00ba62450dc))
* statistic details [MIM-2639] ([#226](https://github.com/statisticsnorway/ssbno-statreg/issues/226)) ([c70da69](https://github.com/statisticsnorway/ssbno-statreg/commit/c70da6904673c68f6f7c529281653fc264a0b657))
* Update openapi spec for list releases endpoints [MIM-2716] ([#284](https://github.com/statisticsnorway/ssbno-statreg/issues/284)) ([0ad8359](https://github.com/statisticsnorway/ssbno-statreg/commit/0ad83592b73160f5f7b69445e70186e53a274f7a))
* Update openapi spec for measuring period title [MIM-3065] ([#570](https://github.com/statisticsnorway/ssbno-statreg/issues/570)) ([6fd0dbb](https://github.com/statisticsnorway/ssbno-statreg/commit/6fd0dbb0cf40fe6a1c1482bbf02e5aab6c8ef7b6))
* Update POST statistic with variant [MIM-2620][MIM-2950] ([#465](https://github.com/statisticsnorway/ssbno-statreg/issues/465)) ([1f91054](https://github.com/statisticsnorway/ssbno-statreg/commit/1f9105490b2e7cee4b1bb80f9bac67b1f8d61d3d))
* Update releases controller for POST of new releases [MIM-2574] ([#146](https://github.com/statisticsnorway/ssbno-statreg/issues/146)) ([eb2c64c](https://github.com/statisticsnorway/ssbno-statreg/commit/eb2c64c97cf45f6b56f60d8e85bc2bcf240da99c))
* use design components in release details [MIM-2637] ([#218](https://github.com/statisticsnorway/ssbno-statreg/issues/218)) ([a4789c7](https://github.com/statisticsnorway/ssbno-statreg/commit/a4789c79811464afaefeb32725732246f106ef46))
* use slim base image ([#115](https://github.com/statisticsnorway/ssbno-statreg/issues/115)) ([679d7e4](https://github.com/statisticsnorway/ssbno-statreg/commit/679d7e461e52aafdd81d7b144f83c6fa83dc1833))
* validate at least one contact for active statistic [MIM-2880] ([#431](https://github.com/statisticsnorway/ssbno-statreg/issues/431)) ([a3199fe](https://github.com/statisticsnorway/ssbno-statreg/commit/a3199feefe274fe6e8c3369ab55ed927b1eeb3ca))
* validate correct dates for measuring period ([#399](https://github.com/statisticsnorway/ssbno-statreg/issues/399)) ([455bdb9](https://github.com/statisticsnorway/ssbno-statreg/commit/455bdb9b85a3bdb29addb4eec2945a6f018b0053))
* Validate obligatory fields for active statistic backend [MIM-2947] ([#473](https://github.com/statisticsnorway/ssbno-statreg/issues/473)) ([608c7e8](https://github.com/statisticsnorway/ssbno-statreg/commit/608c7e85d111b7975fcac016a512e96415a62a92))


### Bug Fixes

* Add and edit role specific buttons [MIM-2787][MIM-2786] ([#342](https://github.com/statisticsnorway/ssbno-statreg/issues/342)) ([5ae3c5c](https://github.com/statisticsnorway/ssbno-statreg/commit/5ae3c5cb53e8b2b930986c8641acb4ac1173522f))
* Add asserts for shortname and variant validation for create release [MIM-2574] ([#169](https://github.com/statisticsnorway/ssbno-statreg/issues/169)) ([7ca8e00](https://github.com/statisticsnorway/ssbno-statreg/commit/7ca8e007f99c17d15fd958e7bfb4c369460f6dc0))
* Add link to cancel button to ReleaseForm [MIM-2708] ([#281](https://github.com/statisticsnorway/ssbno-statreg/issues/281)) ([56a79c6](https://github.com/statisticsnorway/ssbno-statreg/commit/56a79c65af387f76ef77ce9f6452d0c22f90ff1b))
* Add measuring period title to get releases [MIM-2815] ([#395](https://github.com/statisticsnorway/ssbno-statreg/issues/395)) ([42aa0df](https://github.com/statisticsnorway/ssbno-statreg/commit/42aa0dfa59b60455a24e47fa9f06e3bb61066cfb))
* Add missing desk_appoval_status for Releases to migration script ([#249](https://github.com/statisticsnorway/ssbno-statreg/issues/249)) ([8b76959](https://github.com/statisticsnorway/ssbno-statreg/commit/8b76959063d1a569bc32e9a7172ff5f00274fd30))
* Add missing pages [MIM-2819] ([#344](https://github.com/statisticsnorway/ssbno-statreg/issues/344)) ([bd8636e](https://github.com/statisticsnorway/ssbno-statreg/commit/bd8636e90f906720859f09bee8158b37b191ab16))
* Add seed data for frequency ([#472](https://github.com/statisticsnorway/ssbno-statreg/issues/472)) ([29b4b79](https://github.com/statisticsnorway/ssbno-statreg/commit/29b4b79c50c1bf58204c35f5531e6c553c3e75c4))
* Add statistics and releases detailed links to List Releases table ([#250](https://github.com/statisticsnorway/ssbno-statreg/issues/250)) ([712af69](https://github.com/statisticsnorway/ssbno-statreg/commit/712af69536523263775bc6b27b0759c96f97f235))
* Add table to List Release page [MIM-2658] ([#234](https://github.com/statisticsnorway/ssbno-statreg/issues/234)) ([953e5a0](https://github.com/statisticsnorway/ssbno-statreg/commit/953e5a0af466f78e48450ee97567136ffe47ef5f))
* Add update statistic validation [MIM-2593] ([#183](https://github.com/statisticsnorway/ssbno-statreg/issues/183)) ([be671d8](https://github.com/statisticsnorway/ssbno-statreg/commit/be671d897c1a33067e3b086f90ea59c6cc79376a))
* adding aria-label status to badges and tags to improve voiceover ([81ccbda](https://github.com/statisticsnorway/ssbno-statreg/commit/81ccbdad428a4384b6a812ad130fb8fe48c6d9d7))
* adding day status to aria label in calendar ([#492](https://github.com/statisticsnorway/ssbno-statreg/issues/492)) ([5c13e91](https://github.com/statisticsnorway/ssbno-statreg/commit/5c13e915d4270d9e91e139e4f275c31695431d14))
* adding validation and correct output to POST blocked-calendar-day ([#82](https://github.com/statisticsnorway/ssbno-statreg/issues/82)) ([0515df5](https://github.com/statisticsnorway/ssbno-statreg/commit/0515df545042ba50ef0a3ba3bf822aeaaaea7a73))
* Adjust calendar colors [MIM-2801] ([#356](https://github.com/statisticsnorway/ssbno-statreg/issues/356)) ([53ad962](https://github.com/statisticsnorway/ssbno-statreg/commit/53ad962b7046d76039c9249fc8e503904a23031a))
* Adjust Create Statistic fields [MIM-3056] ([#537](https://github.com/statisticsnorway/ssbno-statreg/issues/537)) ([52b23b9](https://github.com/statisticsnorway/ssbno-statreg/commit/52b23b9c2de84877488ef2b60d067c113130a96a))
* Adjust formatting for measuring period title [MIM-3096] ([#574](https://github.com/statisticsnorway/ssbno-statreg/issues/574)) ([737bf65](https://github.com/statisticsnorway/ssbno-statreg/commit/737bf65400b7f908fe7277b94da1974b742a0cdc))
* Adjust frontend validation errors for Release Form [MIM-2706] ([#282](https://github.com/statisticsnorway/ssbno-statreg/issues/282)) ([a709923](https://github.com/statisticsnorway/ssbno-statreg/commit/a709923c4f92073a7958852b7008d1e527fff64d))
* allow underscore when sanitizing ([#382](https://github.com/statisticsnorway/ssbno-statreg/issues/382)) ([d15bb1f](https://github.com/statisticsnorway/ssbno-statreg/commit/d15bb1f8b38caeea5947d183695dbc934867ef02))
* Always show approved releases alert [MIM-3094] ([#573](https://github.com/statisticsnorway/ssbno-statreg/issues/573)) ([a7ea60a](https://github.com/statisticsnorway/ssbno-statreg/commit/a7ea60a813d38059fd0ce2efe306b7ee3fa21979))
* avoid rerender after selecting date in calendar ([#499](https://github.com/statisticsnorway/ssbno-statreg/issues/499)) ([40f495c](https://github.com/statisticsnorway/ssbno-statreg/commit/40f495cab245e74179d87c656be11a3bcaa16d9f))
* **backend:** validate measuring period and release date order [MIM-2987] ([#506](https://github.com/statisticsnorway/ssbno-statreg/issues/506)) ([d30045b](https://github.com/statisticsnorway/ssbno-statreg/commit/d30045b7bdda865a129fe8729b18376e7da7d95c))
* Bugfix for active date for DatePicker [MIM-2806] ([#365](https://github.com/statisticsnorway/ssbno-statreg/issues/365)) ([3816869](https://github.com/statisticsnorway/ssbno-statreg/commit/3816869e2e9cf1bd4ebe6c57efa2fa1c972fd8a0))
* Bugfixes for ReleaseForm component ([#325](https://github.com/statisticsnorway/ssbno-statreg/issues/325)) ([75b133a](https://github.com/statisticsnorway/ssbno-statreg/commit/75b133a5055618d8eff5c1e0ca75fcc742b66d32))
* correct focus and tab order in dialog boxes [MIM-3048] ([#540](https://github.com/statisticsnorway/ssbno-statreg/issues/540)) ([efa2bff](https://github.com/statisticsnorway/ssbno-statreg/commit/efa2bff18d624004f3e338a6f80e9c0651cb7f5e))
* correct one error in openapi.yaml ([#127](https://github.com/statisticsnorway/ssbno-statreg/issues/127)) ([91eacaf](https://github.com/statisticsnorway/ssbno-statreg/commit/91eacaf36cceff001c5d44725292fdfa675e812b))
* Create Statistic form validation [MIM-2676] ([#426](https://github.com/statisticsnorway/ssbno-statreg/issues/426)) ([74a4e2a](https://github.com/statisticsnorway/ssbno-statreg/commit/74a4e2a3960f4369d7eba1a918fe7b46eac8abdc))
* DatePicker color legend and navigation buttons adjustments [MIM-2803][MIM-2802] ([#351](https://github.com/statisticsnorway/ssbno-statreg/issues/351)) ([5714303](https://github.com/statisticsnorway/ssbno-statreg/commit/57143031b20b8258c7ff256ce7bf572c452a08f7))
* DatePicker component styling tweaks [MIM-2656] ([#257](https://github.com/statisticsnorway/ssbno-statreg/issues/257)) ([dce8318](https://github.com/statisticsnorway/ssbno-statreg/commit/dce8318e10995ac9866838928e2acc1e9d7761dd))
* daystatus in calendar voiceover handle async loading ([#497](https://github.com/statisticsnorway/ssbno-statreg/issues/497)) ([c01fed8](https://github.com/statisticsnorway/ssbno-statreg/commit/c01fed82281c3fb79d521b601aaa358487ddd97d))
* Disable status options for EditStatistic [MIM-3032] ([#552](https://github.com/statisticsnorway/ssbno-statreg/issues/552)) ([2b63234](https://github.com/statisticsnorway/ssbno-statreg/commit/2b6323441ec5a0edb830ccd65f010af2f8e0e1e8))
* endpoints with skipAuth should not require authentication ([#381](https://github.com/statisticsnorway/ssbno-statreg/issues/381)) ([595da74](https://github.com/statisticsnorway/ssbno-statreg/commit/595da7406e72d2dcd5ab955340f4be2a12f3c9f0))
* error format in auth middleware ([#452](https://github.com/statisticsnorway/ssbno-statreg/issues/452)) ([e1f8af6](https://github.com/statisticsnorway/ssbno-statreg/commit/e1f8af65a3fb05606a557ea2bf6e9c740d062f40))
* error handling after refactor ([#427](https://github.com/statisticsnorway/ssbno-statreg/issues/427)) ([628c8b0](https://github.com/statisticsnorway/ssbno-statreg/commit/628c8b041cdebe18049a7893d3b25eb27f3e6f44))
* Fetch users from cache for contacts endpoint [MIM-2777] ([#394](https://github.com/statisticsnorway/ssbno-statreg/issues/394)) ([ac24a41](https://github.com/statisticsnorway/ssbno-statreg/commit/ac24a411128e924ba2c0334cd9c676f35b96241b))
* Fix accessibility errors for CreateShortnameModal [MIM-3090] ([#569](https://github.com/statisticsnorway/ssbno-statreg/issues/569)) ([eba5995](https://github.com/statisticsnorway/ssbno-statreg/commit/eba599506aa17a12ca70e6eb707f44c4e5fe3918))
* Fix autoFocus for ContactSelection and ErrorSummary link for ShowStatistic ContactSelection ([#500](https://github.com/statisticsnorway/ssbno-statreg/issues/500)) ([a8f7e55](https://github.com/statisticsnorway/ssbno-statreg/commit/a8f7e5582972990e92c9e4d62dafb67347a66c4f))
* Fix default sort direction for Release Table ([#326](https://github.com/statisticsnorway/ssbno-statreg/issues/326)) ([acb92ca](https://github.com/statisticsnorway/ssbno-statreg/commit/acb92ca3cc68ad3e871617c3d2a1fea5e9a90600))
* Fix edit button text based on role for Release Form [MIM-2788] ([#343](https://github.com/statisticsnorway/ssbno-statreg/issues/343)) ([66e0af9](https://github.com/statisticsnorway/ssbno-statreg/commit/66e0af91c09dff1c5f8b34b0d5d2e0f2bc914233))
* Fix onClose focus for VariantModal [MIM-3055] ([#541](https://github.com/statisticsnorway/ssbno-statreg/issues/541)) ([2ec4bbb](https://github.com/statisticsnorway/ssbno-statreg/commit/2ec4bbb849bd97639c77153a2cba1c70acb8144d))
* Fix path for release creation and fetch variant release information [MIM-2665] ([#272](https://github.com/statisticsnorway/ssbno-statreg/issues/272)) ([62bede7](https://github.com/statisticsnorway/ssbno-statreg/commit/62bede79562ad7aa4cfabb66e5ca6d0655557c50))
* Fix period_from and period_to types for Releases ([#276](https://github.com/statisticsnorway/ssbno-statreg/issues/276)) ([8ea33f9](https://github.com/statisticsnorway/ssbno-statreg/commit/8ea33f9e6955eb5e1ea75cb772fc69e366553e32))
* Fix prefilled comment for edit statistic [MIM-3112] ([#587](https://github.com/statisticsnorway/ssbno-statreg/issues/587)) ([88c0f35](https://github.com/statisticsnorway/ssbno-statreg/commit/88c0f3589d64e82845a4a337893e79f17654d7d7))
* Fix publish_time filter for Release Form table [MIM-2742] ([#320](https://github.com/statisticsnorway/ssbno-statreg/issues/320)) ([3851d7f](https://github.com/statisticsnorway/ssbno-statreg/commit/3851d7f6e592736b41ea0344bad2bef5611abcd8))
* Fix relation_id -&gt; relasjon_id in import data to postgres script ([#123](https://github.com/statisticsnorway/ssbno-statreg/issues/123)) ([e381247](https://github.com/statisticsnorway/ssbno-statreg/commit/e3812471af5015b1649347412995cc1799d5f126))
* Fix revision name for variant cards [MIM-2717] ([#307](https://github.com/statisticsnorway/ssbno-statreg/issues/307)) ([d6bfab3](https://github.com/statisticsnorway/ssbno-statreg/commit/d6bfab3b23ec98e1ad630210040e4f0d9a00da57))
* fix selectable-row click area to be contained by row ([#493](https://github.com/statisticsnorway/ssbno-statreg/issues/493)) ([9aa04d6](https://github.com/statisticsnorway/ssbno-statreg/commit/9aa04d6547687bdaded3efffd566de7b0dbffb8e))
* Fix styling for DatePicker selection ([#269](https://github.com/statisticsnorway/ssbno-statreg/issues/269)) ([e7ef2ff](https://github.com/statisticsnorway/ssbno-statreg/commit/e7ef2ffd73988d8ce6954be9bf280a23f223a819))
* Fix validation for shortname modal input [MIM-3029] ([#550](https://github.com/statisticsnorway/ssbno-statreg/issues/550)) ([f56869f](https://github.com/statisticsnorway/ssbno-statreg/commit/f56869f80bb94dd5e188000c23370fc2117bef17))
* fixed date only and added autidLog changes to correct migration ([#480](https://github.com/statisticsnorway/ssbno-statreg/issues/480)) ([059ebbe](https://github.com/statisticsnorway/ssbno-statreg/commit/059ebbe8f4c1e74290d3620b8430f0c219a3cf61))
* generate api-types as .ts-file ([#255](https://github.com/statisticsnorway/ssbno-statreg/issues/255)) ([f36946d](https://github.com/statisticsnorway/ssbno-statreg/commit/f36946d418fb0dcde47a5377f72f1a8556102cdb))
* GET /statistics/{shortname} mapping [MIM-2547] ([#122](https://github.com/statisticsnorway/ssbno-statreg/issues/122)) ([cc02c6e](https://github.com/statisticsnorway/ssbno-statreg/commit/cc02c6ee0526d8e3caca393d1c266808e3e4ee20))
* getBearerToken handles headers and bearer scheme disregaring case ([#100](https://github.com/statisticsnorway/ssbno-statreg/issues/100)) ([9fead64](https://github.com/statisticsnorway/ssbno-statreg/commit/9fead6482ab5076b1fa2d51f1f34a4a4ce6095f8))
* Implement POST new release logic to release service [MIM-2574] ([#157](https://github.com/statisticsnorway/ssbno-statreg/issues/157)) ([c789c4b](https://github.com/statisticsnorway/ssbno-statreg/commit/c789c4bf3900e7a604bb5da2abe8652374b43207))
* improve focus when in edit contacts as user flow ([#491](https://github.com/statisticsnorway/ssbno-statreg/issues/491)) ([6c299bb](https://github.com/statisticsnorway/ssbno-statreg/commit/6c299bbc60028d6b3a3b9fd20f784849a35d84de))
* Lazy fetch filter list only after clicking ([#556](https://github.com/statisticsnorway/ssbno-statreg/issues/556)) ([720cf64](https://github.com/statisticsnorway/ssbno-statreg/commit/720cf640d793603b3a1ed10df56cf8a4b72df903))
* List calender dates for DatePicker component [MIM-2657] ([#259](https://github.com/statisticsnorway/ssbno-statreg/issues/259)) ([d7470ed](https://github.com/statisticsnorway/ssbno-statreg/commit/d7470edefdb68ce50f002d2f65aeb80d0479a2f3))
* Make adjusments to page layout [MIM-2635] ([#220](https://github.com/statisticsnorway/ssbno-statreg/issues/220)) ([662e949](https://github.com/statisticsnorway/ssbno-statreg/commit/662e949ee3d7dd1c03187a91d60a5dd5ff982829))
* No trailing slashes for base path [MIM-3039] ([#559](https://github.com/statisticsnorway/ssbno-statreg/issues/559)) ([1dbef04](https://github.com/statisticsnorway/ssbno-statreg/commit/1dbef0410778a3fe0e3afafda20482c3ef8778f4))
* Remove /statistikkregisteret/api from excludePaths [MIM-3080] ([#575](https://github.com/statisticsnorway/ssbno-statreg/issues/575)) ([8927a26](https://github.com/statisticsnorway/ssbno-statreg/commit/8927a260b8b1f133d4aee2d3a8ebbe57700648d2))
* Remove requireAdmin for POST and PUT for releases [MIM-2734] ([#305](https://github.com/statisticsnorway/ssbno-statreg/issues/305)) ([acb40a0](https://github.com/statisticsnorway/ssbno-statreg/commit/acb40a061af8b1c9d36a7985b5addd3677cea296))
* Rename configmap for ssbno-statreg application manifest ([#194](https://github.com/statisticsnorway/ssbno-statreg/issues/194)) ([ec87b60](https://github.com/statisticsnorway/ssbno-statreg/commit/ec87b6037230c89fd6396eb0afdcdb1c3cdb7ecb))
* Rename secret envs for nais application manifest ([e41e042](https://github.com/statisticsnorway/ssbno-statreg/commit/e41e042d7c9fb523e0daaeac58e637a69de626b0))
* Rename secret envs for nais application manifest [MIM-2606] ([4d48830](https://github.com/statisticsnorway/ssbno-statreg/commit/4d48830194cae284a9d4cb5aab704bf5596b94d5))
* Rename ssbno-statreg-api application to ssbno-statreg ([#192](https://github.com/statisticsnorway/ssbno-statreg/issues/192)) ([9be7fa7](https://github.com/statisticsnorway/ssbno-statreg/commit/9be7fa716a62b58b137ae0b6260b63f6725bdfe6))
* rename statistic-statistic relation ([#124](https://github.com/statisticsnorway/ssbno-statreg/issues/124)) ([d32b147](https://github.com/statisticsnorway/ssbno-statreg/commit/d32b147a73352d3c2675709694de0439b7100168))
* Require auth for POST and PUT releases [MIM-2734] ([#315](https://github.com/statisticsnorway/ssbno-statreg/issues/315)) ([82909a3](https://github.com/statisticsnorway/ssbno-statreg/commit/82909a3ea97d0eed0d44e7632299067bf5257ee7))
* resolve bug with date format if not admin ([#455](https://github.com/statisticsnorway/ssbno-statreg/issues/455)) ([14f9de9](https://github.com/statisticsnorway/ssbno-statreg/commit/14f9de9c73e23459d9a346e9aa97b26277703039))
* Responsive Calendar for ListReleases [MIM-2804] ([#361](https://github.com/statisticsnorway/ssbno-statreg/issues/361)) ([d7c9184](https://github.com/statisticsnorway/ssbno-statreg/commit/d7c9184edcc1066776f459f751e4f93fc26dc09e))
* Revert refactor on shared index.ts ([#424](https://github.com/statisticsnorway/ssbno-statreg/issues/424)) ([978befd](https://github.com/statisticsnorway/ssbno-statreg/commit/978befd355d7ad5a46fabc223f6c1848ed97007b))
* screenreader reads warnings ([#545](https://github.com/statisticsnorway/ssbno-statreg/issues/545)) ([c7042db](https://github.com/statisticsnorway/ssbno-statreg/commit/c7042dbf3dff8ae85a3825afa33f810af7c27722))
* set correct focus after button click in tasks view [MIM-3051] ([#555](https://github.com/statisticsnorway/ssbno-statreg/issues/555)) ([ff36b37](https://github.com/statisticsnorway/ssbno-statreg/commit/ff36b377a8cc6c2ef418a19fd29a03d8a94b4245))
* set deps for useEffect ([#265](https://github.com/statisticsnorway/ssbno-statreg/issues/265)) ([9bfb3ec](https://github.com/statisticsnorway/ssbno-statreg/commit/9bfb3ecb93256a45db86e6f071dfa3302a36427a))
* set region level correct in update statistic [MIM-2595] ([#174](https://github.com/statisticsnorway/ssbno-statreg/issues/174)) ([89fa21e](https://github.com/statisticsnorway/ssbno-statreg/commit/89fa21e646b5874e065a0b09d3839abdfe3cbdf7))
* setting "Dag" as default dateType in releaseForm ([#511](https://github.com/statisticsnorway/ssbno-statreg/issues/511)) ([39599d7](https://github.com/statisticsnorway/ssbno-statreg/commit/39599d780d86e0d2afb22641a71614da31db080e))
* setting correct path to dockerfile ([#215](https://github.com/statisticsnorway/ssbno-statreg/issues/215)) ([7adc9ea](https://github.com/statisticsnorway/ssbno-statreg/commit/7adc9ea8c6fef69ca37ae90309d52ac3c13a4d70))
* Shortname in url for create statistic and updated cancel button flow [MIM-2996][MIM-2997] ([#475](https://github.com/statisticsnorway/ssbno-statreg/issues/475)) ([a22fc6f](https://github.com/statisticsnorway/ssbno-statreg/commit/a22fc6f510f99232c2bac4453257996ac8c502d8))
* show contacts in statistics table [MIM-2793] ([bc1acef](https://github.com/statisticsnorway/ssbno-statreg/commit/bc1acef09c0dd7775b7921b3a16270adae783471))
* show statistics badge in list instead of tag ([d0df9e3](https://github.com/statisticsnorway/ssbno-statreg/commit/d0df9e3fcda942855cd94183b057e503f46847a8))
* show statistics badge in list instead of tag ([01a9dde](https://github.com/statisticsnorway/ssbno-statreg/commit/01a9dde4c334186b501b467d43b9667c364da7c7))
* showing correct status in statistics list [MIM-3028] ([#507](https://github.com/statisticsnorway/ssbno-statreg/issues/507)) ([979c7ee](https://github.com/statisticsnorway/ssbno-statreg/commit/979c7eed95eb7dfeea0eb221104c84b0229dc68e))
* small visual adjustments to version component ([#481](https://github.com/statisticsnorway/ssbno-statreg/issues/481)) ([cd32ba8](https://github.com/statisticsnorway/ssbno-statreg/commit/cd32ba85a887e9e68be72eec211208434121aafb))
* Start on an application layout [MIM-2635] ([#216](https://github.com/statisticsnorway/ssbno-statreg/issues/216)) ([ab960b2](https://github.com/statisticsnorway/ssbno-statreg/commit/ab960b21ef468a298b24be42d6bd2869b32f96c8))
* Update frequencies list create variant modal [MIM-2619] ([#464](https://github.com/statisticsnorway/ssbno-statreg/issues/464)) ([9991e9e](https://github.com/statisticsnorway/ssbno-statreg/commit/9991e9e1d4e6073f16f91256728c031cd871f347))
* Update get all releases openapi spec and service [MIM-2475] ([#102](https://github.com/statisticsnorway/ssbno-statreg/issues/102)) ([c978b00](https://github.com/statisticsnorway/ssbno-statreg/commit/c978b0039761cb5cca57b6dde9b10018fc962a87))
* Update get all statistics openapi spec and response data [MIM-2475] ([#105](https://github.com/statisticsnorway/ssbno-statreg/issues/105)) ([48e8504](https://github.com/statisticsnorway/ssbno-statreg/commit/48e85046870a616fc6b56e991c2611061b715233))
* Update openapi spec for Statistic Detailed [MIM-2547] ([#112](https://github.com/statisticsnorway/ssbno-statreg/issues/112)) ([f3b8579](https://github.com/statisticsnorway/ssbno-statreg/commit/f3b857950100863b3628aa492136fc073e92fe8f))
* Update openapi specification for POST releases [MIM-2574] ([#145](https://github.com/statisticsnorway/ssbno-statreg/issues/145)) ([5d25fbc](https://github.com/statisticsnorway/ssbno-statreg/commit/5d25fbce8ca772047e0c0c02b79d5832dc140cbe))
* Update PUT /statistics/shortname validation [MIM-3031] ([142199e](https://github.com/statisticsnorway/ssbno-statreg/commit/142199eb906ae8b4623c72b0b14cf2729bc315db))
* Update Release period_to and period_from openapi spec types ([#271](https://github.com/statisticsnorway/ssbno-statreg/issues/271)) ([4640cce](https://github.com/statisticsnorway/ssbno-statreg/commit/4640cce71081c7a9a883e598299f90da923b5310))
* Update seed with statistic_region_level data [MIM-2547] ([#119](https://github.com/statisticsnorway/ssbno-statreg/issues/119)) ([fb37ae9](https://github.com/statisticsnorway/ssbno-statreg/commit/fb37ae9acd32e169168e1aa752eef49375afdb72))
* use error component for api errors ([#385](https://github.com/statisticsnorway/ssbno-statreg/issues/385)) ([bb53f86](https://github.com/statisticsnorway/ssbno-statreg/commit/bb53f86b919b5de2eb4b912b83c6abd807119790))
* Use principalName for statisticsService [MIM-2778] ([#391](https://github.com/statisticsnorway/ssbno-statreg/issues/391)) ([b27c1dc](https://github.com/statisticsnorway/ssbno-statreg/commit/b27c1dcdf4785320c7e9869dacb7a3d90d42bd16))
* Validate form onSubmit for CreateStatistic [MIM-3036] ([#539](https://github.com/statisticsnorway/ssbno-statreg/issues/539)) ([2c01024](https://github.com/statisticsnorway/ssbno-statreg/commit/2c010245ea505486de91564c66e4c5c07ceb087e))
* validate publish date after period to in frontend [MIM-2968] ([#508](https://github.com/statisticsnorway/ssbno-statreg/issues/508)) ([669c6e7](https://github.com/statisticsnorway/ssbno-statreg/commit/669c6e7d89f48ee3fa9f2d54ee963540207490d5))
* Validate update statistic input on delete attemption for variant [MIM-2576] ([#542](https://github.com/statisticsnorway/ssbno-statreg/issues/542)) ([91e42ec](https://github.com/statisticsnorway/ssbno-statreg/commit/91e42ece5737d4237bb958c78892600061a121b5))
* voiceover reads label "status" before status badges and tags ([dcbcf79](https://github.com/statisticsnorway/ssbno-statreg/commit/dcbcf795fc63712767d93c764e41b0ff7f2d13af))


### Documentation

* Add an .env.example file [MIM-2515] ([#95](https://github.com/statisticsnorway/ssbno-statreg/issues/95)) ([56158c0](https://github.com/statisticsnorway/ssbno-statreg/commit/56158c058daa066a6f5bc7e63fd4470aa552c59b))
* add filter to date from date for releases to openapi spec ([#304](https://github.com/statisticsnorway/ssbno-statreg/issues/304)) ([a6fffe3](https://github.com/statisticsnorway/ssbno-statreg/commit/a6fffe384f7964b7103a785b614c6617e0a3bdfa))
* Added auth to openapi spec ([#153](https://github.com/statisticsnorway/ssbno-statreg/issues/153)) ([7794f93](https://github.com/statisticsnorway/ssbno-statreg/commit/7794f93e3b74843c44825bb72aeb6902bef72747))
* added database migration plan ([#99](https://github.com/statisticsnorway/ssbno-statreg/issues/99)) ([cf34f7b](https://github.com/statisticsnorway/ssbno-statreg/commit/cf34f7b34883f7ab69911b35246da3ef31f120da))
* Added scripts for validating downloaded data and adjustments to migration plan  ([#103](https://github.com/statisticsnorway/ssbno-statreg/issues/103)) ([295cb31](https://github.com/statisticsnorway/ssbno-statreg/commit/295cb31dcd0cea55d2666e648727149584a382a5))
* added shortnames endpoint to openApi spec ([#289](https://github.com/statisticsnorway/ssbno-statreg/issues/289)) ([b4b3858](https://github.com/statisticsnorway/ssbno-statreg/commit/b4b3858149fe3400d16a0caea186872c0e81d4ac))
* adjust openapi spec for calendar days ([#236](https://github.com/statisticsnorway/ssbno-statreg/issues/236)) ([6402bd0](https://github.com/statisticsnorway/ssbno-statreg/commit/6402bd00a95def194213ee5178b8120e67c13b32))
* adjustments to migration plan ([#143](https://github.com/statisticsnorway/ssbno-statreg/issues/143)) ([4a623fc](https://github.com/statisticsnorway/ssbno-statreg/commit/4a623fc4916973b2875b28b5728227ff7eed95fd))
* improve migration guide ([#495](https://github.com/statisticsnorway/ssbno-statreg/issues/495)) ([5a3d4a4](https://github.com/statisticsnorway/ssbno-statreg/commit/5a3d4a485a102b5702b0a39e6f7440aa8288bc47))
* move docs to separate files under /docs ([#116](https://github.com/statisticsnorway/ssbno-statreg/issues/116)) ([6dc9e76](https://github.com/statisticsnorway/ssbno-statreg/commit/6dc9e760fe3c5ad242a1f3448bc675cf8ac1b402))
* Update commands for setup in README ([#139](https://github.com/statisticsnorway/ssbno-statreg/issues/139)) ([4f9fbc1](https://github.com/statisticsnorway/ssbno-statreg/commit/4f9fbc1f70367ccfa9d0e8e824afe2e476ee61ab))
* Update comments and fix README formatting ([2a0d977](https://github.com/statisticsnorway/ssbno-statreg/commit/2a0d97719b1bad4ed0c5718fc9e68688c42c3894))
* update database migration docs ([#398](https://github.com/statisticsnorway/ssbno-statreg/issues/398)) ([8cbc17d](https://github.com/statisticsnorway/ssbno-statreg/commit/8cbc17db54f1a718f417a72c664b0ff18e50c15a))
* update openApi docs for statistic types ([#154](https://github.com/statisticsnorway/ssbno-statreg/issues/154)) ([cd5935c](https://github.com/statisticsnorway/ssbno-statreg/commit/cd5935c75301983d1da84da2b49d4b4413947249))
* update openApi-spec for release_details ([#137](https://github.com/statisticsnorway/ssbno-statreg/issues/137)) ([d94ec9d](https://github.com/statisticsnorway/ssbno-statreg/commit/d94ec9ddd4a11fc76d705f06c330069486cf8c96))
* update testing.md ([#214](https://github.com/statisticsnorway/ssbno-statreg/issues/214)) ([661d53b](https://github.com/statisticsnorway/ssbno-statreg/commit/661d53bb23b68a8313925061ad929c6304778516))
* updated auth documentation ([#151](https://github.com/statisticsnorway/ssbno-statreg/issues/151)) ([55ccb3d](https://github.com/statisticsnorway/ssbno-statreg/commit/55ccb3d10f40ff7455544600d9cd6f7e8c1f3e9d))


### Code Refactoring

* Add type for prisma result for statistics detailed ([#163](https://github.com/statisticsnorway/ssbno-statreg/issues/163)) ([191b56c](https://github.com/statisticsnorway/ssbno-statreg/commit/191b56c3b5f3607144cb269d320110054e6b4031))
* Add util for required fields check ([#167](https://github.com/statisticsnorway/ssbno-statreg/issues/167)) ([cb19fdc](https://github.com/statisticsnorway/ssbno-statreg/commit/cb19fdc22d45f1c052441f08fdff179200412f96))
* added eslint-react npm and enforced lint rules on react files ([#268](https://github.com/statisticsnorway/ssbno-statreg/issues/268)) ([55f6e89](https://github.com/statisticsnorway/ssbno-statreg/commit/55f6e89d20130085041704796c1991ba7f1036cd))
* Create util functions for id validation and req params to string ([#162](https://github.com/statisticsnorway/ssbno-statreg/issues/162)) ([7437d41](https://github.com/statisticsnorway/ssbno-statreg/commit/7437d413860f00f5a37d1c37edc8c09ab0017615))
* Fix relation_id format for update statistics ([#536](https://github.com/statisticsnorway/ssbno-statreg/issues/536)) ([8797679](https://github.com/statisticsnorway/ssbno-statreg/commit/8797679d883f4a295ddc6876d2680d520d5f50a5))
* Fix validation, some refactoring and tests for calendarDatesService ([#246](https://github.com/statisticsnorway/ssbno-statreg/issues/246)) ([d8fe7af](https://github.com/statisticsnorway/ssbno-statreg/commit/d8fe7af9207f2383127848340626eac8ab1381df))
* Move date validation function to utils [MIM-2574] ([#150](https://github.com/statisticsnorway/ssbno-statreg/issues/150)) ([1588495](https://github.com/statisticsnorway/ssbno-statreg/commit/1588495863865377d8b28c9038c52fb0304ffc3f))
* move enums to shared ([#230](https://github.com/statisticsnorway/ssbno-statreg/issues/230)) ([14ebc1c](https://github.com/statisticsnorway/ssbno-statreg/commit/14ebc1c0bf1abdca6480a1c68d1c1e51b988bbd9))
* Move function to view since its only used there ([5f83ed8](https://github.com/statisticsnorway/ssbno-statreg/commit/5f83ed8ab9b59f9717dfe8d52f3876f701fd63bd))
* Move sort logic to a utils function [MIM-2711] ([#316](https://github.com/statisticsnorway/ssbno-statreg/issues/316)) ([35e1775](https://github.com/statisticsnorway/ssbno-statreg/commit/35e17751cf367c192ab01eec61eaeb66e9806dad))
* moved releases table fetch logic to parent ([#294](https://github.com/statisticsnorway/ssbno-statreg/issues/294)) ([83f450f](https://github.com/statisticsnorway/ssbno-statreg/commit/83f450fadddcaff55b693cc7110fd222271424ae))
* Properly extend javascript Error for StatregErrors to fix s… ([#467](https://github.com/statisticsnorway/ssbno-statreg/issues/467)) ([9d4d4be](https://github.com/statisticsnorway/ssbno-statreg/commit/9d4d4bebe8f069d8e8890a5366c9efa12e70409b))
* Re-order functions in views ([#416](https://github.com/statisticsnorway/ssbno-statreg/issues/416)) ([d062bd4](https://github.com/statisticsnorway/ssbno-statreg/commit/d062bd4a6adb1f8c47194e5f4c5c52b7199184e4))
* Refactor fetchUsers function for cached entra users [MIM-2778] ([b63c0f2](https://github.com/statisticsnorway/ssbno-statreg/commit/b63c0f26505c4b9597dc40286bff2ce7916d2551))
* Refactor fetchUsers function for cached entra users [MIM-2778][MIM-2780]  ([#386](https://github.com/statisticsnorway/ssbno-statreg/issues/386)) ([b63c0f2](https://github.com/statisticsnorway/ssbno-statreg/commit/b63c0f26505c4b9597dc40286bff2ce7916d2551))
* Refactored tests and code to improve readability ([#262](https://github.com/statisticsnorway/ssbno-statreg/issues/262)) ([f8d998f](https://github.com/statisticsnorway/ssbno-statreg/commit/f8d998fd898f41dea67d818ec1e1d430b1a05921))
* refactoring entra client to meet service use case ([#130](https://github.com/statisticsnorway/ssbno-statreg/issues/130)) ([8b2ce80](https://github.com/statisticsnorway/ssbno-statreg/commit/8b2ce80829fad21881880da602ad6192b9a105bb))
* refactoring sanitazion, validation and parsing ([#196](https://github.com/statisticsnorway/ssbno-statreg/issues/196)) ([0486ed5](https://github.com/statisticsnorway/ssbno-statreg/commit/0486ed560524ccebf8a66055642ef8ee47db16d8))
* Remove duplicate statistics and releases service tests [MIM-2601] [MIM-2602] ([#182](https://github.com/statisticsnorway/ssbno-statreg/issues/182)) ([36ba27b](https://github.com/statisticsnorway/ssbno-statreg/commit/36ba27b2ab8865cbd7eb4c66df39bce47a7e5fe0))
* Remove POST and PUT endpoints for variants in openapi spec ([#462](https://github.com/statisticsnorway/ssbno-statreg/issues/462)) ([0eed047](https://github.com/statisticsnorway/ssbno-statreg/commit/0eed047b0022b0ea4db822635c130ed427b6c66e))
* Remove unecessary helper functions ([53a29d5](https://github.com/statisticsnorway/ssbno-statreg/commit/53a29d5b296ed0e07b3d41a1b3e608bb1ca120f4))
* Rename ensureVariantIdNumber util function to a more generic function ([#173](https://github.com/statisticsnorway/ssbno-statreg/issues/173)) ([af1b478](https://github.com/statisticsnorway/ssbno-statreg/commit/af1b4783d50d2657169ae433c8bb6cc1e95951ee))
* Set required properties based on status for create statistics [MIM-2673] ([#421](https://github.com/statisticsnorway/ssbno-statreg/issues/421)) ([98b22c2](https://github.com/statisticsnorway/ssbno-statreg/commit/98b22c26c20f609edc1136135d15ef83cd327694))
* simplify error handling in api calls ([#414](https://github.com/statisticsnorway/ssbno-statreg/issues/414)) ([d14cc71](https://github.com/statisticsnorway/ssbno-statreg/commit/d14cc71cf204229a19941ae3f1e4a8495e398cbf))
* Split getReleases backend releaseService function [MIM-2710] ([#293](https://github.com/statisticsnorway/ssbno-statreg/issues/293)) ([9e1822a](https://github.com/statisticsnorway/ssbno-statreg/commit/9e1822af0079363cc27c8c066b75c0e26ff74e85))
* Split validate and parse date util function [MIM-2574] ([#161](https://github.com/statisticsnorway/ssbno-statreg/issues/161)) ([7ffa98e](https://github.com/statisticsnorway/ssbno-statreg/commit/7ffa98ec15ee1cbc6d7bcae75b24ceaa9d5ea103))
* Update statistics form types ([bb32ed5](https://github.com/statisticsnorway/ssbno-statreg/commit/bb32ed57c89e40e815e57263f4e8c04e6fe7d54c))
* use inheritance in open-API spec for releases [MIM-2575] ([#144](https://github.com/statisticsnorway/ssbno-statreg/issues/144)) ([1a02876](https://github.com/statisticsnorway/ssbno-statreg/commit/1a0287610c6ff53544a0986fb1c22ad6449b1586))
* Use map release function and select object for get release by id [MIM-2574] ([#159](https://github.com/statisticsnorway/ssbno-statreg/issues/159)) ([c887cd5](https://github.com/statisticsnorway/ssbno-statreg/commit/c887cd5129bb9b4f16fd637937040b3b794b57df))


### Tests

* add integration test for contact filter [MIM-2796] ([#375](https://github.com/statisticsnorway/ssbno-statreg/issues/375)) ([1984d2c](https://github.com/statisticsnorway/ssbno-statreg/commit/1984d2cf6cab3977c61361afa273f401f9820771))
* add missing unit tests for calendarService ([#273](https://github.com/statisticsnorway/ssbno-statreg/issues/273)) ([c194849](https://github.com/statisticsnorway/ssbno-statreg/commit/c194849bac66d6b7ebb514e0701e619eaabba08d))
* Add unit test for GET /shortnames/shortname endpoint [MIM-2949] ([#501](https://github.com/statisticsnorway/ssbno-statreg/issues/501)) ([1b83fcb](https://github.com/statisticsnorway/ssbno-statreg/commit/1b83fcb394518183079b70cc6427d16926c6360b))
* Add unit tests for /frontend/utils functions getDateOnlyAsString and parsePublishDateWithTime [MIM-2704] ([#280](https://github.com/statisticsnorway/ssbno-statreg/issues/280)) ([d10e1da](https://github.com/statisticsnorway/ssbno-statreg/commit/d10e1dadc71c1ee8cd95b5adde09a2cfaa88599f))
* Add unit tests for fetching of all AD users [MIM-2779] ([#380](https://github.com/statisticsnorway/ssbno-statreg/issues/380)) ([c1db790](https://github.com/statisticsnorway/ssbno-statreg/commit/c1db7908164d31aa9e5656f5fa2907d1926c114b))
* Add unit tests for indexUsersByPrincipalName ([#393](https://github.com/statisticsnorway/ssbno-statreg/issues/393)) ([acfa54f](https://github.com/statisticsnorway/ssbno-statreg/commit/acfa54f5e2e6b6b0475407230f5ca0621582bce7))
* Add unit tests for parseCreateStatisticStatus [MIM-2674] ([#425](https://github.com/statisticsnorway/ssbno-statreg/issues/425)) ([903f577](https://github.com/statisticsnorway/ssbno-statreg/commit/903f577966c792269b0dc5c4ec24b11b81eb4728))
* Add unit tests for statistics and releases service and update tests for klass service [MIM-2475] ([#110](https://github.com/statisticsnorway/ssbno-statreg/issues/110)) ([69673b8](https://github.com/statisticsnorway/ssbno-statreg/commit/69673b83645b48c5c57bc075895e6a37f799f2a2))
* Add unit tests for update statistics in Statistics service [MIM-2592] ([#166](https://github.com/statisticsnorway/ssbno-statreg/issues/166)) ([e97c76e](https://github.com/statisticsnorway/ssbno-statreg/commit/e97c76e87be4abca494ebf8cffd3b8b71b21168b))
* added missing unit tests for blocked dates ([#201](https://github.com/statisticsnorway/ssbno-statreg/issues/201)) ([a5dde0c](https://github.com/statisticsnorway/ssbno-statreg/commit/a5dde0c62c19b58cb4e53e08661e43eb3c6b5d02))
* Added tests for post statistic ([#171](https://github.com/statisticsnorway/ssbno-statreg/issues/171)) ([4550fa2](https://github.com/statisticsnorway/ssbno-statreg/commit/4550fa2d5a649f85f4bc65c38d12549812e0a9cc))
* **backend:** improve integration tests and docs ([#498](https://github.com/statisticsnorway/ssbno-statreg/issues/498)) ([6c02663](https://github.com/statisticsnorway/ssbno-statreg/commit/6c02663bc8e97cee0443f2ef8adf9ef6f703df0e))
* **backend:** version service/controller test [MIM-2976] ([#494](https://github.com/statisticsnorway/ssbno-statreg/issues/494)) ([4cdd648](https://github.com/statisticsnorway/ssbno-statreg/commit/4cdd64847cfc3eaf47adbce70ed830fdfa1cbf1d))
* fixed integration tests for calendar controller ([#275](https://github.com/statisticsnorway/ssbno-statreg/issues/275)) ([f28e72c](https://github.com/statisticsnorway/ssbno-statreg/commit/f28e72c1865b8b71745cf4550f09bc5ed75fea54))
* **frontend:** unit tests for suggestion logic (MIM-2961) ([#505](https://github.com/statisticsnorway/ssbno-statreg/issues/505)) ([a6888b4](https://github.com/statisticsnorway/ssbno-statreg/commit/a6888b44e7fecd29514587c5d90cec48cb945019))
* mapStatisticDetails and mapReleaseDetails [MIM-2601] [MIM-2602] ([#180](https://github.com/statisticsnorway/ssbno-statreg/issues/180)) ([2305fe7](https://github.com/statisticsnorway/ssbno-statreg/commit/2305fe7de46d1814907f5252cb4168e23a0e71a7))
* run integration tests in same process as app (to simplify mocking) ([#334](https://github.com/statisticsnorway/ssbno-statreg/issues/334)) ([198c842](https://github.com/statisticsnorway/ssbno-statreg/commit/198c8421e89df046b2492da7bccbfa1160553390))
* shortname asserts ([fd0f158](https://github.com/statisticsnorway/ssbno-statreg/commit/fd0f1582bae8a1a7788712b57747a057ba5f3dc8))
* temp fix failing integration tests ([#296](https://github.com/statisticsnorway/ssbno-statreg/issues/296)) ([9030e0b](https://github.com/statisticsnorway/ssbno-statreg/commit/9030e0b944efc822c6e3467d4c06d6037ae5bc57))
* Update unit tests for PUT statistics [MIM-2886] ([#543](https://github.com/statisticsnorway/ssbno-statreg/issues/543)) ([2a87fef](https://github.com/statisticsnorway/ssbno-statreg/commit/2a87fef020b14c28d0a1e7a735b08bb24042b15d))


### Build System and dependencies

* bump @types/supertest in the dependencies-patch-updates group ([#435](https://github.com/statisticsnorway/ssbno-statreg/issues/435)) ([897600c](https://github.com/statisticsnorway/ssbno-statreg/commit/897600c2eb41b89f63e77d69d374c03334621c90))
* bump actions/checkout from 5 to 6 ([#31](https://github.com/statisticsnorway/ssbno-statreg/issues/31)) ([bedf07a](https://github.com/statisticsnorway/ssbno-statreg/commit/bedf07a6119194435af9ecda5593a33bd1c3f69e))
* bump actions/checkout from 6 to 7 ([#371](https://github.com/statisticsnorway/ssbno-statreg/issues/371)) ([509474a](https://github.com/statisticsnorway/ssbno-statreg/commit/509474acee7992ca94550bff6a14a660fa8b5708))
* bump actions/checkout from 7.0.0 to 7.0.1 ([#445](https://github.com/statisticsnorway/ssbno-statreg/issues/445)) ([6b7841e](https://github.com/statisticsnorway/ssbno-statreg/commit/6b7841e2f5f2e08c304690a94613acb9ab096005))
* bump aquasecurity/trivy-action from 0.35.0 to 0.36.0 ([#297](https://github.com/statisticsnorway/ssbno-statreg/issues/297)) ([ac29eef](https://github.com/statisticsnorway/ssbno-statreg/commit/ac29eef57b529251a95889f9be05b96a936d0632))
* bump dotenv from 16.6.1 to 17.4.2 ([#225](https://github.com/statisticsnorway/ssbno-statreg/issues/225)) ([c709e60](https://github.com/statisticsnorway/ssbno-statreg/commit/c709e601c353b37ce0f30697d5f7253402bbee7c))
* bump fast-uri from 3.1.0 to 3.1.2 ([#310](https://github.com/statisticsnorway/ssbno-statreg/issues/310)) ([78224cb](https://github.com/statisticsnorway/ssbno-statreg/commit/78224cb4460825c9e898ef7d9cd6a37522732b75))
* bump fast-uri from 3.1.2 to 3.1.4 ([#450](https://github.com/statisticsnorway/ssbno-statreg/issues/450)) ([78e1165](https://github.com/statisticsnorway/ssbno-statreg/commit/78e1165debca160745d79acf65c6444d765ece6a))
* Bump fast-uri to 3.1.5 ([#528](https://github.com/statisticsnorway/ssbno-statreg/issues/528)) ([1ed79ef](https://github.com/statisticsnorway/ssbno-statreg/commit/1ed79ef15a4287f2d51ae725ea6c980534e76b0f))
* bump globals from 16.0.0 to 17.11.0 ([#516](https://github.com/statisticsnorway/ssbno-statreg/issues/516)) ([d81387b](https://github.com/statisticsnorway/ssbno-statreg/commit/d81387bc8bd150453df208938e376fae0836090a))
* Bump hono to 4.12.9 ([#172](https://github.com/statisticsnorway/ssbno-statreg/issues/172)) ([6063844](https://github.com/statisticsnorway/ssbno-statreg/commit/60638441a96e47c1fe43826ce6152b0b3c9fb1b2))
* bump nais/deploy/actions/deploy ([#490](https://github.com/statisticsnorway/ssbno-statreg/issues/490)) ([2a63aaa](https://github.com/statisticsnorway/ssbno-statreg/commit/2a63aaafcd05f4a9d1c93a06973f941f82a8b282))
* bump nais/docker-build-push ([#513](https://github.com/statisticsnorway/ssbno-statreg/issues/513)) ([54875fb](https://github.com/statisticsnorway/ssbno-statreg/commit/54875fb8060fbd4c3570c1cda1663413081abea0))
* bump nais/docker-build-push ([#580](https://github.com/statisticsnorway/ssbno-statreg/issues/580)) ([bbe1c9f](https://github.com/statisticsnorway/ssbno-statreg/commit/bbe1c9f1d6a045fa63c1b2de52f025691584c452))
* bump node from `cd7bcd2` to `a2f09f3` ([#73](https://github.com/statisticsnorway/ssbno-statreg/issues/73)) ([a1437bf](https://github.com/statisticsnorway/ssbno-statreg/commit/a1437bf24e735a6345c4c95af0a267b8ae8a7914))
* bump node from `e07427b` to `f0dfc48` ([#155](https://github.com/statisticsnorway/ssbno-statreg/issues/155)) ([e7bb668](https://github.com/statisticsnorway/ssbno-statreg/commit/e7bb6682dc9d999db3e4739654162ce24f6e53b4))
* Bump packages with vulnerabilities ([#86](https://github.com/statisticsnorway/ssbno-statreg/issues/86)) ([708cb69](https://github.com/statisticsnorway/ssbno-statreg/commit/708cb69b2ba27505107fc139fc4873b6a776a6b1))
* bump pkgroll in the dependencies-minor-updates group ([#98](https://github.com/statisticsnorway/ssbno-statreg/issues/98)) ([1ba6bce](https://github.com/statisticsnorway/ssbno-statreg/commit/1ba6bce16af06f51f114722ee43ea3e694c12f19))
* bump pnpm/setup from 2.0.0 to 2.0.2 ([#512](https://github.com/statisticsnorway/ssbno-statreg/issues/512)) ([e17128a](https://github.com/statisticsnorway/ssbno-statreg/commit/e17128a30beced2130c5fae14109ab9f4c6deb81))
* bump the dependencies-minor-updates group across 1 directory with 12 updates ([#586](https://github.com/statisticsnorway/ssbno-statreg/issues/586)) ([c8fe9e2](https://github.com/statisticsnorway/ssbno-statreg/commit/c8fe9e24764f9430aceaf2a6602da54bb6d2b8ff))
* bump the dependencies-minor-updates group across 1 directory with 14 updates ([#349](https://github.com/statisticsnorway/ssbno-statreg/issues/349)) ([51a1705](https://github.com/statisticsnorway/ssbno-statreg/commit/51a17053f83870c4a1dbf3d37f0cbaaf070b1fce))
* bump the dependencies-minor-updates group across 1 directory with 18 updates ([#432](https://github.com/statisticsnorway/ssbno-statreg/issues/432)) ([4551377](https://github.com/statisticsnorway/ssbno-statreg/commit/4551377980ef83375231d412b89587328b5d78ce))
* bump the dependencies-minor-updates group across 1 directory with 5 updates ([#553](https://github.com/statisticsnorway/ssbno-statreg/issues/553)) ([d9eac32](https://github.com/statisticsnorway/ssbno-statreg/commit/d9eac32d183ae432903eac22d62c3df23d3babee))
* bump the dependencies-minor-updates group across 1 directory with 5 updates ([#84](https://github.com/statisticsnorway/ssbno-statreg/issues/84)) ([337bfb1](https://github.com/statisticsnorway/ssbno-statreg/commit/337bfb1cae496a4a01c6b5ea86ccb60847b83afc))
* bump the dependencies-minor-updates group across 1 directory with 7 updates ([#132](https://github.com/statisticsnorway/ssbno-statreg/issues/132)) ([46de642](https://github.com/statisticsnorway/ssbno-statreg/commit/46de642714998b598d66e6d033727988aa2da4b8))
* bump the dependencies-minor-updates group across 1 directory with 9 updates ([#301](https://github.com/statisticsnorway/ssbno-statreg/issues/301)) ([f48af1f](https://github.com/statisticsnorway/ssbno-statreg/commit/f48af1fb4678c332b64c448f5111e5249bb7c59b))
* bump the dependencies-minor-updates group across 1 directory with 9 updates ([#470](https://github.com/statisticsnorway/ssbno-statreg/issues/470)) ([944ae93](https://github.com/statisticsnorway/ssbno-statreg/commit/944ae938f2b954de13f11f026c85802039d01ee8))
* bump the dependencies-minor-updates group with 4 updates ([#314](https://github.com/statisticsnorway/ssbno-statreg/issues/314)) ([497c6ca](https://github.com/statisticsnorway/ssbno-statreg/commit/497c6cab905e7099a635f89f8d95e88657249375))
* bump the dependencies-patch-updates group across 1 directory with 10 updates ([#270](https://github.com/statisticsnorway/ssbno-statreg/issues/270)) ([1e3210b](https://github.com/statisticsnorway/ssbno-statreg/commit/1e3210bae5aca77154ee1056a0fe376da37fd95f))
* bump the dependencies-patch-updates group across 1 directory with 10 updates ([#514](https://github.com/statisticsnorway/ssbno-statreg/issues/514)) ([6284183](https://github.com/statisticsnorway/ssbno-statreg/commit/6284183d184c7a772750630717fe263616e8d2fd))
* bump the dependencies-patch-updates group across 1 directory with 11 updates ([#339](https://github.com/statisticsnorway/ssbno-statreg/issues/339)) ([86c7724](https://github.com/statisticsnorway/ssbno-statreg/commit/86c77245b4f8483eea8ffcffe5ed128a1d75a5ea))
* bump the dependencies-patch-updates group across 1 directory with 13 updates ([#299](https://github.com/statisticsnorway/ssbno-statreg/issues/299)) ([678340e](https://github.com/statisticsnorway/ssbno-statreg/commit/678340ea854ff3fae962cf646e12c11018d823ab))
* bump the dependencies-patch-updates group across 1 directory with 14 updates ([#585](https://github.com/statisticsnorway/ssbno-statreg/issues/585)) ([af83d6a](https://github.com/statisticsnorway/ssbno-statreg/commit/af83d6a31d20dfd0d7e93fda198f85cfd1f00b45))
* bump the dependencies-patch-updates group across 1 directory with 2 updates ([#156](https://github.com/statisticsnorway/ssbno-statreg/issues/156)) ([92f6bc5](https://github.com/statisticsnorway/ssbno-statreg/commit/92f6bc557c7d047ffdd3360bb31d53265a9c8a9e))
* bump the dependencies-patch-updates group across 1 directory with 4 updates ([#363](https://github.com/statisticsnorway/ssbno-statreg/issues/363)) ([5a65491](https://github.com/statisticsnorway/ssbno-statreg/commit/5a654917d16551c6d43f322ee27a2cf96cdb2f0d))
* bump the dependencies-patch-updates group across 1 directory with 4 updates ([#418](https://github.com/statisticsnorway/ssbno-statreg/issues/418)) ([36a59d3](https://github.com/statisticsnorway/ssbno-statreg/commit/36a59d367111959bafbe7acc3d8cd08390c9199f))
* bump the dependencies-patch-updates group with 2 updates ([#74](https://github.com/statisticsnorway/ssbno-statreg/issues/74)) ([d998af0](https://github.com/statisticsnorway/ssbno-statreg/commit/d998af07f05cfa4fcfcbdea2fbc4f078735555f8))
* bump the dependencies-patch-updates group with 3 updates ([#372](https://github.com/statisticsnorway/ssbno-statreg/issues/372)) ([916a4d8](https://github.com/statisticsnorway/ssbno-statreg/commit/916a4d8d80921d83b91f2d36d96ee64ecc91629b))
* bump the dependencies-patch-updates group with 5 updates ([#313](https://github.com/statisticsnorway/ssbno-statreg/issues/313)) ([04e0a76](https://github.com/statisticsnorway/ssbno-statreg/commit/04e0a76eed750d8e092e9146207105c05792c85d))
* bump the dependencies-patch-updates group with 7 updates ([#446](https://github.com/statisticsnorway/ssbno-statreg/issues/446)) ([d8ed9c9](https://github.com/statisticsnorway/ssbno-statreg/commit/d8ed9c9a31face0c1cb852031c3f9161ba47bcc8))
* Clean up dependencies on package.json ([#232](https://github.com/statisticsnorway/ssbno-statreg/issues/232)) ([a33a0c0](https://github.com/statisticsnorway/ssbno-statreg/commit/a33a0c0e44aa4a01ab6ff6008edae1706638a493))
* Delete Cloud SQL db from NAIS [MIM-2455] ([#104](https://github.com/statisticsnorway/ssbno-statreg/issues/104)) ([7badd17](https://github.com/statisticsnorway/ssbno-statreg/commit/7badd17a0d07fcd3dd84bd4e2df4638f5bbc2d13))
* **deps:** updated prisma to remove vulnerability ([#469](https://github.com/statisticsnorway/ssbno-statreg/issues/469)) ([d1325fc](https://github.com/statisticsnorway/ssbno-statreg/commit/d1325fca705935b78d5820badeb94307d2b16f74))
* pin image version with sha and update readme ([#533](https://github.com/statisticsnorway/ssbno-statreg/issues/533)) ([1cb857a](https://github.com/statisticsnorway/ssbno-statreg/commit/1cb857a2afee21d82947c67ad814f88759b299fe))
* upgrade lodash to fix security issue ([#525](https://github.com/statisticsnorway/ssbno-statreg/issues/525)) ([43ccda4](https://github.com/statisticsnorway/ssbno-statreg/commit/43ccda4bf5d83b859b79775a9ef555421eba0177))
