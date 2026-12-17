## [12.20.2](https://github.com/dsebastien/concept-cards/compare/12.20.1...12.20.2) (2026-12-17)

### Bug Fixes

* **ui:** keep the footer on the graph page ([54982b9](https://github.com/dsebastien/concept-cards/commit/54982b996692ccae5af78b82a9039fb06dddf434)), closes [#82](https://github.com/dsebastien/concept-cards/issues/82)
* **ui:** keep the graph page controls apart on small screens ([709ef19](https://github.com/dsebastien/concept-cards/commit/709ef19f020cbfa0b45ee910a399fb261a7ffe54)), closes [#82](https://github.com/dsebastien/concept-cards/issues/82)
* **ui:** keep the graph zoom controls in the page above the sheet and from 600 to 768px ([afc0874](https://github.com/dsebastien/concept-cards/commit/afc08746bb51c882cacf64dd14fd18c04a232719)), closes [#82](https://github.com/dsebastien/concept-cards/issues/82)
* **ui:** make the graph page exactly as high as the screen under the header ([b6a0022](https://github.com/dsebastien/concept-cards/commit/b6a0022d0ae2bd228b1ec0b76da596740353ca67)), closes [#82](https://github.com/dsebastien/concept-cards/issues/82)
## [12.20.1](https://github.com/dsebastien/concept-cards/compare/12.20.0...12.20.1) (2026-12-17)

### Bug Fixes

* **ui:** align page titles with the grid on wide screens ([babaec4](https://github.com/dsebastien/concept-cards/commit/babaec407c0a65ea44a949459a1a83f97bc0c42f))
* **ui:** bring every card text to a 4.5:1 contrast ([c5f8dbd](https://github.com/dsebastien/concept-cards/commit/c5f8dbda7b2c112defcbc231fd06814b59db17d3)), closes [#78](https://github.com/dsebastien/concept-cards/issues/78)
* **ui:** bring the remaining small texts to a 4.5:1 contrast ([91c7de0](https://github.com/dsebastien/concept-cards/commit/91c7de05fac4f5f8c03d1cc8ea3b8d08a957c5ac))
* **ui:** fit the header and the list cards on small screens ([5f68968](https://github.com/dsebastien/concept-cards/commit/5f6896867f7d68cfd72b99b180bd856e5b616873)), closes [#77](https://github.com/dsebastien/concept-cards/issues/77)
* **ui:** keep the card title underline inside its box, also on keyboard focus ([4063909](https://github.com/dsebastien/concept-cards/commit/4063909c76ed98b4438d45b2654392dacf9236b1))
* **ui:** keep the footer link columns together on wide screens ([ef2bc4a](https://github.com/dsebastien/concept-cards/commit/ef2bc4a5572e21deb911fca63c62436f2dd51c66))
* **ui:** line up the blocks under the page titles with the grid ([79afdb5](https://github.com/dsebastien/concept-cards/commit/79afdb50c94ae8a87186854500c1990b3b5907d0))
* **ui:** measure list rows so a larger root font cannot overlap them ([8cc6791](https://github.com/dsebastien/concept-cards/commit/8cc6791c8309f91389805d2dcdf281ddffad18c8))
* **ui:** round only the top-left corner of the modal header ([1e474a2](https://github.com/dsebastien/concept-cards/commit/1e474a20a60ffbedebb524847b67e23da83325c6))
* **ui:** round the modal header so the explored accent follows the corner ([8807eb7](https://github.com/dsebastien/concept-cards/commit/8807eb7f018673256b6908879a09d93c564e7f81))
* **ui:** scale the header breakpoint with the root font size ([56248b0](https://github.com/dsebastien/concept-cards/commit/56248b06e06e0f7286b834178835800456fb92d2))
* **ui:** scale the list row estimate with the root font, without measuring rows ([23c5182](https://github.com/dsebastien/concept-cards/commit/23c51823f5b9e05c09a30ceccce633105435f93f))
* **ui:** use one explored style on every page ([c33e857](https://github.com/dsebastien/concept-cards/commit/c33e85797634485e6d73abafb5a273c122776ba3))
## [12.20.0](https://github.com/dsebastien/concept-cards/compare/12.19.2...12.20.0) (2026-12-16)

### Features

* **ui:** mark explored concept cards with a left accent and a tint ([90ee640](https://github.com/dsebastien/concept-cards/commit/90ee640f809ce4d7dca13ad23dc268c6d27661b5)), closes [#72](https://github.com/dsebastien/concept-cards/issues/72)
* **ui:** use the width of large desktops ([d72c411](https://github.com/dsebastien/concept-cards/commit/d72c411b2dfcb3560559337cc5dde4a5bb255419)), closes [#59](https://github.com/dsebastien/concept-cards/issues/59)

### Bug Fixes

* **ui:** measure palette rows and keep the selected row rendered ([fdc05f0](https://github.com/dsebastien/concept-cards/commit/fdc05f01428421fe546300554f1f8b68e5bd38a9))
* **ui:** run the palette selection on Enter outside other controls ([7470915](https://github.com/dsebastien/concept-cards/commit/74709158cc363db3855a2625371273984cde7e49))
* **ui:** say the explored state to screen readers and on hover ([4a650e7](https://github.com/dsebastien/concept-cards/commit/4a650e743d22fd653610186b7c48444dd94f7790))
## [12.19.2](https://github.com/dsebastien/concept-cards/compare/12.19.1...12.19.2) (2026-12-16)

### Bug Fixes

* **build:** bundle the production build of React ([2c238de](https://github.com/dsebastien/concept-cards/commit/2c238ded10c1dcd8b5b3deb505dbbf6118471a31))
## [12.19.1](https://github.com/dsebastien/concept-cards/compare/12.19.0...12.19.1) (2026-12-16)

### Bug Fixes

* **build:** make the commit hook and the build scripts work on Windows ([4be14d0](https://github.com/dsebastien/concept-cards/commit/4be14d02f627f23375c9e8180ded16b69f6f94f6))
* **ui:** render only visible rows in the command palette ([a3ed536](https://github.com/dsebastien/concept-cards/commit/a3ed536758f698fc3fbf65ecca04c0843fb6174e)), closes [#73](https://github.com/dsebastien/concept-cards/issues/73)
## [12.19.0](https://github.com/dsebastien/concept-cards/compare/12.18.0...12.19.0) (2026-11-24)

### Features

* **concepts:** add Black Start concept ([bfcb148](https://github.com/dsebastien/concept-cards/commit/bfcb14846e530862989d8214919455879523fbb8))

### Bug Fixes

* **concepts:** bump dateModified on 6 concepts ([1409f9f](https://github.com/dsebastien/concept-cards/commit/1409f9f9a2dc6f451ab428fbbce194c2c0e6bcac))
* **concepts:** rewrite attention residue cluster in author voice ([0cb1733](https://github.com/dsebastien/concept-cards/commit/0cb1733b10fe53cdd4a6ad2133444cec5916950d))
## [12.18.0](https://github.com/dsebastien/concept-cards/compare/12.17.0...12.18.0) (2026-11-24)

### Features

* **concepts:** add 5 attention residue related concepts ([c645e63](https://github.com/dsebastien/concept-cards/commit/c645e63de65a733dc0d59ac9324c74b07de5d0c2))

### Bug Fixes

* **concepts:** bump dateModified on 18 concepts ([4e40e42](https://github.com/dsebastien/concept-cards/commit/4e40e4259e715725379b690419328f2f0646c2de))
## [12.17.0](https://github.com/dsebastien/concept-cards/compare/12.16.0...12.17.0) (2026-11-17)

### Features

* **concepts:** add 24 Robustness Principle related concepts ([7f439dc](https://github.com/dsebastien/concept-cards/commit/7f439dcfc62c6ea190cb5fe1291b7185b70601db))

### Bug Fixes

* **concepts:** bump dateModified on 135 concepts ([957712b](https://github.com/dsebastien/concept-cards/commit/957712b22d929a4096840c525d29524ce163c6ef))
* **concepts:** bump dateModified on 29 concepts ([e18de9e](https://github.com/dsebastien/concept-cards/commit/e18de9e14226d9b1baebb92d3b99fdc4e0d9c0c9))
## [12.16.0](https://github.com/dsebastien/concept-cards/compare/12.15.0...12.16.0) (2026-11-10)

### Features

* **concepts:** add Pit of Success and 39 related software design concepts ([39df954](https://github.com/dsebastien/concept-cards/commit/39df954f16558ddb2b6d12f0be799c149faecfd0))
## [12.15.0](https://github.com/dsebastien/concept-cards/compare/12.14.2...12.15.0) (2026-10-17)

### Features

* **concepts:** add Ovsiankina-related, Shape Up and flow concepts; merge duplicates ([1c7d1e2](https://github.com/dsebastien/concept-cards/commit/1c7d1e2535587bf9280804bf1c70249961a259c1))

### Bug Fixes

* **build:** exclude bun-types alongside @types/bun from the release-age gate ([a33a1e5](https://github.com/dsebastien/concept-cards/commit/a33a1e5dad912457689c586405732994095d4a7a))
* **concepts:** bump dateModified on 12 concepts ([8ea87df](https://github.com/dsebastien/concept-cards/commit/8ea87df1ae5405be89e5804cd563fdb48bd297c9))
* **concepts:** bump dateModified on 77 concepts ([008653d](https://github.com/dsebastien/concept-cards/commit/008653d8fba4f3cf91e4c9746afcb13c23e5bd34))
## [12.14.2](https://github.com/dsebastien/concept-cards/compare/12.14.1...12.14.2) (2026-08-28)

### Bug Fixes

* **concepts:** refresh stale dateModified values from git history ([ca055f1](https://github.com/dsebastien/concept-cards/commit/ca055f1889e3008acfa6c9c63a77178b06baaa1a))
## [12.14.1](https://github.com/dsebastien/concept-cards/compare/12.14.0...12.14.1) (2026-08-28)
## [12.14.0](https://github.com/dsebastien/concept-cards/compare/12.13.0...12.14.0) (2026-08-06)

### Features

* **all:** added new concepts ([7fdb8b7](https://github.com/dsebastien/concept-cards/commit/7fdb8b79956476711b97df68daed2936240258cd))
## [12.13.0](https://github.com/dsebastien/concept-cards/compare/12.12.0...12.13.0) (2026-08-06)

### Features

* **all:** added new concepts ([8fa0e5b](https://github.com/dsebastien/concept-cards/commit/8fa0e5b0d1f550f239627aa4005650f6eb73286a))
## [12.12.0](https://github.com/dsebastien/concept-cards/compare/12.11.0...12.12.0) (2026-07-13)

### Features

* **all:** added new concepts ([a60dc83](https://github.com/dsebastien/concept-cards/commit/a60dc83cc089b47f90a9b683115c241c60f3a889))
## [12.11.0](https://github.com/dsebastien/concept-cards/compare/12.10.0...12.11.0) (2026-06-09)

### Features

* **all:** added new concepts ([d1c1cfa](https://github.com/dsebastien/concept-cards/commit/d1c1cfaf27074140e2d34aca91483e7208d345c4))
## [12.10.0](https://github.com/dsebastien/concept-cards/compare/12.9.0...12.10.0) (2026-06-02)

### Features

* **all:** added new concepts ([d3d480f](https://github.com/dsebastien/concept-cards/commit/d3d480fc571246aab6cac3c9471f5c476f817c77))
## [12.9.0](https://github.com/dsebastien/concept-cards/compare/12.8.0...12.9.0) (2026-05-30)

### Features

* **all:** added concepts ([c1de2cf](https://github.com/dsebastien/concept-cards/commit/c1de2cfe02042cb25fd48692e9797356ad5b5b2e))
## [12.8.0](https://github.com/dsebastien/concept-cards/compare/12.7.0...12.8.0) (2026-05-20)

### Features

* **all:** added new concepts ([666c0f2](https://github.com/dsebastien/concept-cards/commit/666c0f219cbc0a37f9e9d57231f6d2daa11960b9))
## [12.7.0](https://github.com/dsebastien/concept-cards/compare/12.6.0...12.7.0) (2026-05-19)

### Features

* **all:** added new concepts ([aad3a80](https://github.com/dsebastien/concept-cards/commit/aad3a800d7beb11029c94d4611de9a1dce33a3e7))
## [12.6.0](https://github.com/dsebastien/concept-cards/compare/12.5.0...12.6.0) (2026-05-18)

### Features

* **all:** added concepts ([973786a](https://github.com/dsebastien/concept-cards/commit/973786a88453d75170887457faf47f0bdb072b5c))
## [12.5.0](https://github.com/dsebastien/concept-cards/compare/12.4.0...12.5.0) (2026-05-17)

### Features

* **all:** added new concepts ([9d8a41e](https://github.com/dsebastien/concept-cards/commit/9d8a41e364acd800ec29adc8e7b1531d6c03024f))
## [12.4.0](https://github.com/dsebastien/concept-cards/compare/12.3.0...12.4.0) (2026-05-14)

### Features

* **all:** added new concepts ([7e75259](https://github.com/dsebastien/concept-cards/commit/7e75259af2627dd70cc5aa4105e9cb20a7e8e80e))
## [12.3.0](https://github.com/dsebastien/concept-cards/compare/12.2.0...12.3.0) (2026-05-12)

### Features

* **all:** added new concepts ([79be4f2](https://github.com/dsebastien/concept-cards/commit/79be4f2f2ad79835ca973e40ccc61a8a43d1c35a))
* **all:** updated ([8f06cd6](https://github.com/dsebastien/concept-cards/commit/8f06cd6b993e1de1c2d7a094b18d3c5dc727889c))
## [12.2.0](https://github.com/dsebastien/concept-cards/compare/12.1.0...12.2.0) (2026-05-04)

### Features

* **all:** updated ([5972a01](https://github.com/dsebastien/concept-cards/commit/5972a019712ec4c93c24784d31ba91fe3a67c154))
## [12.1.0](https://github.com/dsebastien/concept-cards/compare/12.0.0...12.1.0) (2026-05-02)

### Features

* **all:** added new concepts ([943dd5d](https://github.com/dsebastien/concept-cards/commit/943dd5ddd2ab83c497da501657c569d062084a71))
* **all:** updated ([af23fa2](https://github.com/dsebastien/concept-cards/commit/af23fa2d7f4131ec76f42057ee4ac5bc11956c92))
* **all:** updated ([b916d37](https://github.com/dsebastien/concept-cards/commit/b916d37d29577922929dfb004de9673ad3948131))
## [12.0.0](https://github.com/dsebastien/concept-cards/compare/11.51.0...12.0.0) (2026-04-29)

### Features

* **all:** adopt zod schema as concept source of truth ([e4c55f0](https://github.com/dsebastien/concept-cards/commit/e4c55f0839905e2e6893d7b668b27b6858362a27))
## [11.51.0](https://github.com/dsebastien/concept-cards/compare/11.50.0...11.51.0) (2026-04-22)

### Features

* **all:** added new concepts ([5d224d5](https://github.com/dsebastien/concept-cards/commit/5d224d5b19fefbac205fcced0bc5282cb878c81c))
* **all:** added new concepts ([c7ad54b](https://github.com/dsebastien/concept-cards/commit/c7ad54bd92f0131b818c9fb3175a712fa7117093))
## [11.50.0](https://github.com/dsebastien/concept-cards/compare/11.49.0...11.50.0) (2026-04-14)

### Features

* **all:** added new concepts ([abae2c0](https://github.com/dsebastien/concept-cards/commit/abae2c0d3870ffc490a89909524593e0905c7355))
## [11.49.0](https://github.com/dsebastien/concept-cards/compare/11.48.0...11.49.0) (2026-04-14)

### Features

* **all:** added new concepts ([34dbe25](https://github.com/dsebastien/concept-cards/commit/34dbe2582b1b231068c8d4154373a24f744f886e))
## [11.48.0](https://github.com/dsebastien/concept-cards/compare/11.47.0...11.48.0) (2026-04-08)

### Features

* **all:** added new concepts ([5d8e18a](https://github.com/dsebastien/concept-cards/commit/5d8e18ad6725c24aa0c7633fb4f434109c3ff676))
## [11.47.0](https://github.com/dsebastien/concept-cards/compare/11.46.0...11.47.0) (2026-04-07)

### Features

* **all:** updated ([7458c8d](https://github.com/dsebastien/concept-cards/commit/7458c8d3bf061524a7cfdeacaea64e8ff95ea71c))
## [11.46.0](https://github.com/dsebastien/concept-cards/compare/11.45.0...11.46.0) (2026-04-03)

### Features

* **all:** added new concepts ([826863c](https://github.com/dsebastien/concept-cards/commit/826863c29461c81b1c11430cb1ddc7b7e36c032b))
## [11.45.0](https://github.com/dsebastien/concept-cards/compare/11.44.0...11.45.0) (2026-03-31)

### Features

* **all:** added new concepts ([5ff0a59](https://github.com/dsebastien/concept-cards/commit/5ff0a598e110e652fa84fbe8f982b5abdafee2b9))
* **all:** added new concepts ([4dc0a6f](https://github.com/dsebastien/concept-cards/commit/4dc0a6f17feb5edd46c459a1f5c06d96a4619351))
## [11.44.0](https://github.com/dsebastien/concept-cards/compare/11.43.0...11.44.0) (2026-03-27)

### Features

* **all:** added new concepts ([2da12ae](https://github.com/dsebastien/concept-cards/commit/2da12ae328a89461c612f9fa4401050b1eee9269))
## [11.43.0](https://github.com/dsebastien/concept-cards/compare/11.42.0...11.43.0) (2026-03-27)

### Features

* **all:** added new concepts ([730fd03](https://github.com/dsebastien/concept-cards/commit/730fd03667c7efb20295a2a30fb68bf70bece437))
* **all:** added new concepts ([f0e83c9](https://github.com/dsebastien/concept-cards/commit/f0e83c97ace18e06b211406b01d59e30b381886f))
## [11.42.0](https://github.com/dsebastien/concept-cards/compare/11.41.0...11.42.0) (2026-03-27)

### Features

* **all:** added new concepts ([62c02bd](https://github.com/dsebastien/concept-cards/commit/62c02bdff824298cd7454e66db9936f33db9255e))
## [11.41.0](https://github.com/dsebastien/concept-cards/compare/11.40.0...11.41.0) (2026-03-27)

### Features

* **all:** added new concepts ([b2aab46](https://github.com/dsebastien/concept-cards/commit/b2aab46ea16ef034c2cd449ac951b70b51c7aef1))
## [11.40.0](https://github.com/dsebastien/concept-cards/compare/11.39.0...11.40.0) (2026-03-27)

### Features

* **all:** updated ([6cd72d4](https://github.com/dsebastien/concept-cards/commit/6cd72d439ccc311f748b5b566afa5394cc89515e))
* **all:** updated ([bf411b2](https://github.com/dsebastien/concept-cards/commit/bf411b201af1889d88b7e304a307373c886eb9ff))
## [11.39.0](https://github.com/dsebastien/concept-cards/compare/11.38.0...11.39.0) (2026-03-26)

### Features

* **all:** added concepts ([15542ed](https://github.com/dsebastien/concept-cards/commit/15542ed4db95df9b093bfde4d1045a5a066b6768))
## [11.38.0](https://github.com/dsebastien/concept-cards/compare/11.37.0...11.38.0) (2026-03-25)

### Features

* **all:** added new concepts ([4e276f4](https://github.com/dsebastien/concept-cards/commit/4e276f47b04450a5228543bd819e91ae6fa4dea8))
## [11.37.0](https://github.com/dsebastien/concept-cards/compare/11.36.0...11.37.0) (2026-03-24)

### Features

* **all:** added concepts ([dba2227](https://github.com/dsebastien/concept-cards/commit/dba2227277a364dd4464cbd1e51761168c1ef9ff))
## [11.36.0](https://github.com/dsebastien/concept-cards/compare/11.35.0...11.36.0) (2026-03-24)

### Features

* **all:** added concepts ([0630ec4](https://github.com/dsebastien/concept-cards/commit/0630ec46f865107338725729f67e2e643c754acf))
* **all:** updated ([bc3ac78](https://github.com/dsebastien/concept-cards/commit/bc3ac78d565a6cdb509ddebd1dfe4cf8dfe9ecaf))
* **all:** updated ([52f8d7f](https://github.com/dsebastien/concept-cards/commit/52f8d7fee7bd7a1d7a6413884a82603980fe5dfb))
* **all:** updated ([ea2b66e](https://github.com/dsebastien/concept-cards/commit/ea2b66e3c15804a6e8c8148ab1c1cf895306da59))
## [11.35.0](https://github.com/dsebastien/concept-cards/compare/11.34.0...11.35.0) (2026-03-22)

### Features

* **all:** added concepts ([44552be](https://github.com/dsebastien/concept-cards/commit/44552be8a2e639ef56e452d5dc2051fe94ae58b5))
## [11.34.0](https://github.com/dsebastien/concept-cards/compare/11.33.0...11.34.0) (2026-03-22)

### Features

* **all:** added new concepts ([d8e6ee2](https://github.com/dsebastien/concept-cards/commit/d8e6ee2f04d76872321ee71f82c6ee4468ff28db))
* **all:** updated ([d637c52](https://github.com/dsebastien/concept-cards/commit/d637c52c4e6c6b065be2af8199811742d82b5a12))
## [11.33.0](https://github.com/dsebastien/concept-cards/compare/11.32.0...11.33.0) (2026-03-20)

### Features

* **all:** added new concepts ([498bee6](https://github.com/dsebastien/concept-cards/commit/498bee62d407f781eec4894e5697d6411e184938))
## [11.32.0](https://github.com/dsebastien/concept-cards/compare/11.31.0...11.32.0) (2026-03-20)

### Features

* **all:** added concepts ([f07e4b8](https://github.com/dsebastien/concept-cards/commit/f07e4b8b12d7a129939e6def95f8ef2317018886))
## [11.31.0](https://github.com/dsebastien/concept-cards/compare/11.30.0...11.31.0) (2026-03-20)

### Features

* **all:** added new concepts ([1892311](https://github.com/dsebastien/concept-cards/commit/1892311a2561c7425ac5be19a2445dff9c8b031d))
## [11.30.0](https://github.com/dsebastien/concept-cards/compare/11.29.0...11.30.0) (2026-03-18)

### Features

* **all:** added new concepts ([f13e445](https://github.com/dsebastien/concept-cards/commit/f13e44519900c69a14546b49c6db7395f7902093))
## [11.29.0](https://github.com/dsebastien/concept-cards/compare/11.28.0...11.29.0) (2026-03-17)

### Features

* **all:** added new concepts ([24f86f3](https://github.com/dsebastien/concept-cards/commit/24f86f342d775f0d6cb6a453e71ee532caa85530))
* **all:** added new concepts ([86c3e1f](https://github.com/dsebastien/concept-cards/commit/86c3e1f1441ec3e2a52c50da8d73884756a2395b))
* **all:** updated ([bc8e9bc](https://github.com/dsebastien/concept-cards/commit/bc8e9bcc80c9d1e062e026e0c67c2bfc1a35b505))
## [11.28.0](https://github.com/dsebastien/concept-cards/compare/11.27.0...11.28.0) (2026-03-16)

### Features

* **all:** added new concepts ([a35ee67](https://github.com/dsebastien/concept-cards/commit/a35ee67b6a3b78b3ad8e47410b6ad44219faa06e))
## [11.27.0](https://github.com/dsebastien/concept-cards/compare/11.26.0...11.27.0) (2026-03-15)

### Features

* **all:** added ne concepts ([893b25b](https://github.com/dsebastien/concept-cards/commit/893b25b1147dd117f675eaf5268fafa39a3e3184))
## [11.26.0](https://github.com/dsebastien/concept-cards/compare/11.25.0...11.26.0) (2026-03-12)

### Features

* **all:** added new concepts ([6b65c4c](https://github.com/dsebastien/concept-cards/commit/6b65c4c81dbb19d0f74aca81ee1055d318377e6b))
## [11.25.0](https://github.com/dsebastien/concept-cards/compare/11.24.0...11.25.0) (2026-03-12)

### Features

* **all:** added concepts ([280ba2e](https://github.com/dsebastien/concept-cards/commit/280ba2e1fb5802ef11244b82f223556f2773de0e))
## [11.24.0](https://github.com/dsebastien/concept-cards/compare/11.23.0...11.24.0) (2026-03-12)

### Features

* **all:** added new concepts ([8f75d7b](https://github.com/dsebastien/concept-cards/commit/8f75d7b81a6c18c03574457972669ab3f78ec2b2))
## [11.23.0](https://github.com/dsebastien/concept-cards/compare/11.22.0...11.23.0) (2026-03-11)

### Features

* **all:** added new concepts ([cf41f6c](https://github.com/dsebastien/concept-cards/commit/cf41f6cb2f3fe3fc85f31b0b730cedf1e4dc4a2b))
## [11.22.0](https://github.com/dsebastien/concept-cards/compare/11.21.0...11.22.0) (2026-03-11)

### Features

* **all:** added new concepts ([6eae13c](https://github.com/dsebastien/concept-cards/commit/6eae13c80ef1b227c1cf6cab76bb5b3a964b261b))
## [11.21.0](https://github.com/dsebastien/concept-cards/compare/11.20.0...11.21.0) (2026-03-11)

### Features

* **all:** added concepts ([24af4cb](https://github.com/dsebastien/concept-cards/commit/24af4cb09a9a5a98d33d655e4194cce545311a3e))
## [11.20.0](https://github.com/dsebastien/concept-cards/compare/11.19.0...11.20.0) (2026-03-11)

### Features

* **all:** added new concepts ([31617c4](https://github.com/dsebastien/concept-cards/commit/31617c4fc79ca0554aba6ca96d065d52a792a2d1))
## [11.19.0](https://github.com/dsebastien/concept-cards/compare/11.18.0...11.19.0) (2026-03-11)

### Features

* **all:** added new concepts ([ad923ea](https://github.com/dsebastien/concept-cards/commit/ad923ea24084c830ef7c31684f8e32ef9dd259bb))
## [11.18.0](https://github.com/dsebastien/concept-cards/compare/11.17.0...11.18.0) (2026-03-10)

### Features

* **all:** add new concepts ([e327889](https://github.com/dsebastien/concept-cards/commit/e327889e55ec091bbc04984d3df290d35eff3ee2))
* **all:** added concepts ([292fd48](https://github.com/dsebastien/concept-cards/commit/292fd48719bdea90478031b22f22a86f496a210c))
* **all:** added new concepts ([e20d715](https://github.com/dsebastien/concept-cards/commit/e20d715d88193a28b59af16543197af3aaf611d3))
## [11.17.0](https://github.com/dsebastien/concept-cards/compare/11.16.0...11.17.0) (2026-03-10)

### Features

* **all:** added concepts ([0b67138](https://github.com/dsebastien/concept-cards/commit/0b6713826544049e3d70c6bf8c13649b1aa07dfa))
* **all:** added new concepts ([5b2b742](https://github.com/dsebastien/concept-cards/commit/5b2b742b0f66b55343733fa15cfe2dca09698aa0))
* **all:** added new concepts ([b2d811a](https://github.com/dsebastien/concept-cards/commit/b2d811a0993b573c677a29d139a2c09c8aac8e29))
* **all:** added new concepts ([ea6a8ed](https://github.com/dsebastien/concept-cards/commit/ea6a8eda5df449f06aae6093b762af1313117ae3))
## [11.16.0](https://github.com/dsebastien/concept-cards/compare/11.15.0...11.16.0) (2026-03-10)

### Features

* **all:** added new concepts ([4c7a046](https://github.com/dsebastien/concept-cards/commit/4c7a046196db2f7c23e2cdb19db1c5b4fbd18dbd))
## [11.15.0](https://github.com/dsebastien/concept-cards/compare/11.14.0...11.15.0) (2026-03-09)

### Features

* **all:** added new concepts ([5898b96](https://github.com/dsebastien/concept-cards/commit/5898b9643e733d90d7e84d0963a39836c714ddd5))
## [11.14.0](https://github.com/dsebastien/concept-cards/compare/11.13.0...11.14.0) (2026-03-08)

### Features

* **all:** added ne concepts ([6c43923](https://github.com/dsebastien/concept-cards/commit/6c43923ca2f6a712170cc2ff28c827114aaf3c73))
* **all:** added new concepts ([769ea89](https://github.com/dsebastien/concept-cards/commit/769ea895937dff257f3c3136f92774a0456dd541))
* **all:** added new concepts ([4b47d97](https://github.com/dsebastien/concept-cards/commit/4b47d974c3b4bf16f20ae66db747d9aa032f1421))
* **all:** improved search ([5d45718](https://github.com/dsebastien/concept-cards/commit/5d4571823f870b17e9376c427b2c0fa94b38195d))
## [11.13.0](https://github.com/dsebastien/concept-cards/compare/11.12.0...11.13.0) (2026-03-08)

### Features

* **all:** added concepts ([80e843c](https://github.com/dsebastien/concept-cards/commit/80e843ca3dbc0d51759310042f846df74052a562))
* **all:** updated ([4148582](https://github.com/dsebastien/concept-cards/commit/41485825287d13f654502f0bcb6842557f620499))
## [11.12.0](https://github.com/dsebastien/concept-cards/compare/11.11.0...11.12.0) (2026-03-08)

### Features

* **all:** added concepts ([090f6b8](https://github.com/dsebastien/concept-cards/commit/090f6b8355e2c91402add88820970b18b491794a))
## [11.11.0](https://github.com/dsebastien/concept-cards/compare/11.10.0...11.11.0) (2026-03-08)

### Features

* **all:** added concepts ([3bd6b30](https://github.com/dsebastien/concept-cards/commit/3bd6b305db46a1092839d5e9a9b6c4cf595872e2))
* **all:** added fuzzy search ([8f917f6](https://github.com/dsebastien/concept-cards/commit/8f917f68c3ac78d013f3a0633089250a7492c653))
## [11.10.0](https://github.com/dsebastien/concept-cards/compare/11.9.0...11.10.0) (2026-03-07)

### Features

* **all:** added concepts ([4124def](https://github.com/dsebastien/concept-cards/commit/4124defd6cea08fea9f5a166ff3ba308d8a61fae))
* **all:** added concepts ([485b3f9](https://github.com/dsebastien/concept-cards/commit/485b3f9c7cb6737dce330d04167dcf9980b75f14))
* **all:** added concepts ([fdab6e0](https://github.com/dsebastien/concept-cards/commit/fdab6e0253b1992c1b426f3886aa5b922f62f1c7))
* **all:** added new concepts ([033ce52](https://github.com/dsebastien/concept-cards/commit/033ce52e1acf150ce3ea7c4cd30e1ce88d75caba))
## [11.9.0](https://github.com/dsebastien/concept-cards/compare/11.8.0...11.9.0) (2026-02-28)

### Features

* **all:** added concepts ([f50b1bd](https://github.com/dsebastien/concept-cards/commit/f50b1bd7b3077d33db7ca200d2ecb6745e4032ce))
## [11.8.0](https://github.com/dsebastien/concept-cards/compare/11.7.0...11.8.0) (2026-02-27)

### Features

* **all:** added concepts ([41edf45](https://github.com/dsebastien/concept-cards/commit/41edf45a3190cf9638327c5f621d6e4ae4cd29b1))
## [11.7.0](https://github.com/dsebastien/concept-cards/compare/11.6.0...11.7.0) (2026-02-25)

### Features

* **all:** added concepts ([e85359a](https://github.com/dsebastien/concept-cards/commit/e85359ae4db3cdb83c763a365a235be37bce4602))
## [11.6.0](https://github.com/dsebastien/concept-cards/compare/11.5.0...11.6.0) (2026-02-23)

### Features

* **all:** improved behavior of clicks on nodes in sub graphs ([8cdb666](https://github.com/dsebastien/concept-cards/commit/8cdb6665b19be8efd3db17136be7853ffd2b9b7d))
* **all:** updated ([d9b0d97](https://github.com/dsebastien/concept-cards/commit/d9b0d97789563a440fa3dbdc8265be5c96cb75de))
## [11.5.0](https://github.com/dsebastien/concept-cards/compare/11.4.0...11.5.0) (2026-02-22)

### Features

* **all:** added pkm concepts ([578143f](https://github.com/dsebastien/concept-cards/commit/578143fb31f452ac9ec2770805d48c1e33150eb2))
## [11.4.0](https://github.com/dsebastien/concept-cards/compare/11.3.0...11.4.0) (2026-02-22)

### Features

* **all:** added new concetps ([3982ee9](https://github.com/dsebastien/concept-cards/commit/3982ee903003d68b32c3a2ac3ae47cf898b3e558))
## [11.3.0](https://github.com/dsebastien/concept-cards/compare/11.2.0...11.3.0) (2026-02-22)

### Features

* **all:** added ring around explored concepts in the graph view ([87fa288](https://github.com/dsebastien/concept-cards/commit/87fa2885e4e255ad2d7e43d9636cc7e3ca3ee46d))
## [11.2.0](https://github.com/dsebastien/concept-cards/compare/11.1.0...11.2.0) (2026-02-22)

### Features

* **all:** added new concepts ([f878edb](https://github.com/dsebastien/concept-cards/commit/f878edbf04e09e8e33f15ad45aba35583233d078))
* **all:** updated ([c781b40](https://github.com/dsebastien/concept-cards/commit/c781b40eff71daa75712c68dc7bed9f21dc75fc8))
* **all:** updated ([4873107](https://github.com/dsebastien/concept-cards/commit/4873107831de3ae7c4790470f89421841d4c8e30))
## [11.1.0](https://github.com/dsebastien/concept-cards/compare/11.0.0...11.1.0) (2026-02-21)

### Features

* **all:** added sw dev concepts ([d1340d4](https://github.com/dsebastien/concept-cards/commit/d1340d4a451b134dd6ab75924c095f7e452a6997))
* **all:** fixed og meta for explore page ([90587c3](https://github.com/dsebastien/concept-cards/commit/90587c362931b76ef3bf856ba5f37a71b0fb287f))
* **all:** graph view page always visible link ([f2542f6](https://github.com/dsebastien/concept-cards/commit/f2542f6562927f841bcf031c4c5d23bcb8789aa1))
* **all:** improved graph view ([7cc4b48](https://github.com/dsebastien/concept-cards/commit/7cc4b4821ea87b2b96b4a709788551352e5a09a7))
## [11.0.0](https://github.com/dsebastien/concept-cards/compare/10.46.0...11.0.0) (2026-02-21)

### Features

* **all:** improved graph controls on mobile ([2560fe8](https://github.com/dsebastien/concept-cards/commit/2560fe8c7d934dd0342fb85812311c0d75e8f97a))
## [10.46.0](https://github.com/dsebastien/concept-cards/compare/10.45.0...10.46.0) (2026-02-21)

### Features

* **all:** added social image for the explore page ([f3983c1](https://github.com/dsebastien/concept-cards/commit/f3983c1d05dc6be12198553a66f2e08f7c1d84fe))
* **all:** improved copy to image ([fa7d0b2](https://github.com/dsebastien/concept-cards/commit/fa7d0b25ef3639234b396005a008ee3b1ed6aa12))
* **all:** improved copy ux and copy to image (markdown table support) ([f9e335f](https://github.com/dsebastien/concept-cards/commit/f9e335fb988a68404a4a1f1ad3e0536e12179954))
* **all:** improved table rendering ([a27dc11](https://github.com/dsebastien/concept-cards/commit/a27dc114caa580ddc11ff2165a9737c112078adc))
## [10.45.0](https://github.com/dsebastien/concept-cards/compare/10.44.0...10.45.0) (2026-02-21)

### Features

* **all:** added more filters ([149e497](https://github.com/dsebastien/concept-cards/commit/149e497ac0643560849679f672b5bb23669cd264))
* **all:** centered graph controls on the right ([a7b0d4d](https://github.com/dsebastien/concept-cards/commit/a7b0d4d57b4b6728dbb57e2f6325f4cd71f981c6))
## [10.44.0](https://github.com/dsebastien/concept-cards/compare/10.43.0...10.44.0) (2026-02-21)

### Features

* **all:** adapt the url when changing the grah view ([4beda32](https://github.com/dsebastien/concept-cards/commit/4beda323c2d75239cc4866a505168446bd837068))
* **all:** adapt url when changing categories or search query ([f7f973d](https://github.com/dsebastien/concept-cards/commit/f7f973de6d4ca3ec2dfa7f15b0afda72fe9cbc96))
* **all:** added graph page to sitemap and llms.txt ([c825aa2](https://github.com/dsebastien/concept-cards/commit/c825aa2bc22a4a07c639127667070b1be5fdbff7))
* **all:** added panning support on mobile ([4fd8e12](https://github.com/dsebastien/concept-cards/commit/4fd8e123061a3ab71c72d2ff235c8f1874935e94))
* **all:** improved graph view on mobile ([4a9cff2](https://github.com/dsebastien/concept-cards/commit/4a9cff28ab96731a683f8e137ad8b4aed3917f3f))
* **all:** scroll concept card to top when focusing on another concept ([01ce564](https://github.com/dsebastien/concept-cards/commit/01ce5642b4eb4a61edd69752400036bf86a6f836))
* **all:** updated colors ([b748bf5](https://github.com/dsebastien/concept-cards/commit/b748bf5dc0aabde3587db92e834a76670269e83b))
## [10.43.0](https://github.com/dsebastien/concept-cards/compare/10.42.0...10.43.0) (2026-02-20)

### Features

* **all:** updated graph view ([42b807a](https://github.com/dsebastien/concept-cards/commit/42b807a16bd29a431d8fb0b41d0e76e7fbd2247b))
## [10.42.0](https://github.com/dsebastien/concept-cards/compare/10.41.0...10.42.0) (2026-02-20)

### Features

* **all:** added concepts ([c46c01a](https://github.com/dsebastien/concept-cards/commit/c46c01a894025b246bd8970ce94359686696109c))
## [10.41.0](https://github.com/dsebastien/concept-cards/compare/10.40.0...10.41.0) (2026-02-20)

### Features

* **all:** added concepts ([2f35c1e](https://github.com/dsebastien/concept-cards/commit/2f35c1e0518c91d60ac1d3b70148b974f532a92c))
## [10.40.0](https://github.com/dsebastien/concept-cards/compare/10.39.0...10.40.0) (2026-02-20)

### Features

* **all:** added concepts ([7499b61](https://github.com/dsebastien/concept-cards/commit/7499b616f105b50423a1eccb12a4642d8f4199ea))
## [10.39.0](https://github.com/dsebastien/concept-cards/compare/10.38.0...10.39.0) (2026-02-20)

### Features

* **all:** added concepts ([e5298ed](https://github.com/dsebastien/concept-cards/commit/e5298edb610f70f6fdfdf8093f7fe61a11f952b2))
## [10.38.0](https://github.com/dsebastien/concept-cards/compare/10.37.0...10.38.0) (2026-02-20)

### Features

* **all:** added concepts ([e37240e](https://github.com/dsebastien/concept-cards/commit/e37240e91db174ded190e6cb905d4d31ec7ff6bd))
* **all:** added concepts ([c5a59fb](https://github.com/dsebastien/concept-cards/commit/c5a59fb43789d5a5ed0ac1bd53d9e526affef8bf))
## [10.37.0](https://github.com/dsebastien/concept-cards/compare/10.36.0...10.37.0) (2026-02-20)

### Features

* **all:** added concepts ([112885a](https://github.com/dsebastien/concept-cards/commit/112885a958fbe6cb4ce270afd4aa59766196084a))
* **all:** added new concepts ([f41496e](https://github.com/dsebastien/concept-cards/commit/f41496ea92b1e5d20fb566cac4aaa40dad95464f))
## [10.36.0](https://github.com/dsebastien/concept-cards/compare/10.35.0...10.36.0) (2026-02-19)

### Features

* **all:** added new concepts ([a0ed654](https://github.com/dsebastien/concept-cards/commit/a0ed654b138d28568c6d188729c972d559d113df))
## [10.35.0](https://github.com/dsebastien/concept-cards/compare/10.34.0...10.35.0) (2026-02-13)

### Features

* **all:** added new concepts ([0c31400](https://github.com/dsebastien/concept-cards/commit/0c314007b0310736930ef0ff7e35dc3257893759))
## [10.34.0](https://github.com/dsebastien/concept-cards/compare/10.33.0...10.34.0) (2026-02-13)

### Features

* **all:** added new concepts ([43e21c9](https://github.com/dsebastien/concept-cards/commit/43e21c990c0e0e913a633c2cf9ff3e90b44302fe))
## [10.33.0](https://github.com/dsebastien/concept-cards/compare/10.32.0...10.33.0) (2026-02-11)

### Features

* **all:** added new concepts ([f690ed5](https://github.com/dsebastien/concept-cards/commit/f690ed5db0fbeae7d87c734dc5d6c504c2645345))
## [10.32.0](https://github.com/dsebastien/concept-cards/compare/10.31.0...10.32.0) (2026-02-11)

### Features

* **all:** added concepts ([02c2c7d](https://github.com/dsebastien/concept-cards/commit/02c2c7dea3732f66c1c9fca9b1bd1445d0f33151))
* **all:** added new concepts ([74af6cb](https://github.com/dsebastien/concept-cards/commit/74af6cb584e32a9b72342b869edd72e50d12c48c))
* **all:** unexplored page treats featured concepts like any other ([47fe23a](https://github.com/dsebastien/concept-cards/commit/47fe23ad25c267d260377dcda88925523b40d843))
## [10.31.0](https://github.com/dsebastien/concept-cards/compare/10.30.0...10.31.0) (2026-02-11)

### Features

* **all:** added concepts ([963844b](https://github.com/dsebastien/concept-cards/commit/963844b83c83b7ea3c343b73e48915ab66b7056d))
## [10.30.0](https://github.com/dsebastien/concept-cards/compare/10.29.0...10.30.0) (2026-02-09)

### Features

* **all:** added new concepts ([dfe85eb](https://github.com/dsebastien/concept-cards/commit/dfe85ebf94bb5935a818ada087c217f355cd66fc))
* **all:** updated scripts ([5b7308d](https://github.com/dsebastien/concept-cards/commit/5b7308d7ad1de6d62bb605961ef3254b8d2ba4d4))
## [10.29.0](https://github.com/dsebastien/concept-cards/compare/10.28.0...10.29.0) (2026-02-08)

### Features

* **all:** added more ([cf0fc04](https://github.com/dsebastien/concept-cards/commit/cf0fc04ba84d4ac31ea2bea80ebe0fb706856d22))
* **all:** added new concepts ([7d393c3](https://github.com/dsebastien/concept-cards/commit/7d393c37369715c6a15c27b17659a62fa7a2f6d1))
* **all:** updated ([b5aa379](https://github.com/dsebastien/concept-cards/commit/b5aa3790c0e267ca086710019839be62fd7dd554))
## [10.28.0](https://github.com/dsebastien/concept-cards/compare/10.27.0...10.28.0) (2026-02-04)

### Features

* **all:** added concepts ([3ab7bc6](https://github.com/dsebastien/concept-cards/commit/3ab7bc6d10fcbb058bfae4031586cbfba636d8b0))
* **all:** updated ([5138855](https://github.com/dsebastien/concept-cards/commit/5138855c9635d39c5772c3ce678d89dc134274c6))
## [10.27.0](https://github.com/dsebastien/concept-cards/compare/10.26.0...10.27.0) (2026-02-04)

### Features

* **all:** updated ([431675d](https://github.com/dsebastien/concept-cards/commit/431675d6400d1fd14baeb3d2d0fcedc885b02cd5))
## [10.26.0](https://github.com/dsebastien/concept-cards/compare/10.25.0...10.26.0) (2026-02-04)

### Features

* **all:** added concepts ([c3acf14](https://github.com/dsebastien/concept-cards/commit/c3acf146a6854910879b09041699a7dd16968eb6))
## [10.25.0](https://github.com/dsebastien/concept-cards/compare/10.24.0...10.25.0) (2026-02-03)

### Features

* **all:** updated ([8004ecc](https://github.com/dsebastien/concept-cards/commit/8004ecc9df0b127bd036cef99f5cfd647d8d5e3a))
## [10.24.0](https://github.com/dsebastien/concept-cards/compare/10.23.0...10.24.0) (2026-02-03)

### Features

* **all:** added new concepts ([9a2202f](https://github.com/dsebastien/concept-cards/commit/9a2202f531f3415b7f3dd921014089f60effe541))
* **all:** updated ([e8aa04c](https://github.com/dsebastien/concept-cards/commit/e8aa04c3abe91cc9165a655cfeb9caaa6d1a1b75))
## [10.23.0](https://github.com/dsebastien/concept-cards/compare/10.22.0...10.23.0) (2026-02-03)

### Features

* **all:** added concepts ([c132196](https://github.com/dsebastien/concept-cards/commit/c1321967b36683fa13a8a49c3f2cde5ebdad91d0))
* **all:** updated ([01db004](https://github.com/dsebastien/concept-cards/commit/01db004520a2f547f606e26beabd3031198c6a09))
## [10.22.0](https://github.com/dsebastien/concept-cards/compare/10.21.0...10.22.0) (2026-02-03)

### Features

* **all:** updated ([d1cefd5](https://github.com/dsebastien/concept-cards/commit/d1cefd5926ef5726300ab393f3a0f973c12d6f5f))
## [10.21.0](https://github.com/dsebastien/concept-cards/compare/10.20.0...10.21.0) (2026-02-03)

### Features

* **all:** formatted ([45435b7](https://github.com/dsebastien/concept-cards/commit/45435b7b7c17fd7ae3679cee1e53488185e940cc))
* **all:** improved ([574f06b](https://github.com/dsebastien/concept-cards/commit/574f06bf25728f80b9372ccc1fc57f35895f0c61))
* **all:** updated ([541becb](https://github.com/dsebastien/concept-cards/commit/541becbed32c8856090719f29a571451a07ca9c3))

### Bug Fixes

* improve WCAG contrast for explored status colors ([0078989](https://github.com/dsebastien/concept-cards/commit/00789892622e24374e132c7e437ea90a85401de5))
## [10.20.0](https://github.com/dsebastien/concept-cards/compare/10.19.0...10.20.0) (2026-02-03)

### Features

* **all:** added concepts ([0e35181](https://github.com/dsebastien/concept-cards/commit/0e35181d1fd8968ff5a8723da0b3af861703fcc3))
* **all:** updated dates ([30ca234](https://github.com/dsebastien/concept-cards/commit/30ca234ad23e483bf8c0ce7ba80126792d298f6a))
## [10.19.0](https://github.com/dsebastien/concept-cards/compare/10.18.0...10.19.0) (2026-02-03)

### Features

* **all:** added concepts ([1ec9bce](https://github.com/dsebastien/concept-cards/commit/1ec9bce4c422b738404b7143d5a758fe11e7aff7))
## [10.18.0](https://github.com/dsebastien/concept-cards/compare/10.17.0...10.18.0) (2026-02-01)

### Features

* add show more pagination for concepts list ([656d068](https://github.com/dsebastien/concept-cards/commit/656d0686fccd23a220e72b02b6bfd6f5b49aae40))
## [10.17.0](https://github.com/dsebastien/concept-cards/compare/10.16.0...10.17.0) (2026-02-01)

### Features

* add light theme and theme switcher with localStorage persistence ([01eb696](https://github.com/dsebastien/concept-cards/commit/01eb696446e12e112576c5c7fe7f0f88f1e05b61))

### Bug Fixes

* **all:** fixed issues ([bdba91b](https://github.com/dsebastien/concept-cards/commit/bdba91bdf133e1c4b4f1248e92703f2965f8cce0))
* standardize header icon button sizes ([ea3a8c1](https://github.com/dsebastien/concept-cards/commit/ea3a8c1133a0535283fb4b4bfebba3daa979d699))
* theme listener sync issue and CSS performance ([8dd7186](https://github.com/dsebastien/concept-cards/commit/8dd7186b22904c4f5baf26fba5c8bd5b52ef0496))

### Performance Improvements

* prevent FOUC and optimize theme handling ([e2eda77](https://github.com/dsebastien/concept-cards/commit/e2eda77228c9ae5c7acb3a47a5f28322891aea7c))
## [10.16.0](https://github.com/dsebastien/concept-cards/compare/10.15.0...10.16.0) (2026-02-01)

### Features

* **all:** added new concepts ([06b8a48](https://github.com/dsebastien/concept-cards/commit/06b8a4867c9112175c3783a1ef15e5dc49d00b36))
* **all:** updated ([5c1d798](https://github.com/dsebastien/concept-cards/commit/5c1d79807c103363deb6894d4dbbf1c86d9ae71c))
* **all:** updated ([6d3f10a](https://github.com/dsebastien/concept-cards/commit/6d3f10acd738a97f510da2eb72e0f2558a24d7cd))
## [10.15.0](https://github.com/dsebastien/concept-cards/compare/10.14.0...10.15.0) (2026-01-30)

### Features

* **all:** added avg concepts per day on history page ([d4ba20d](https://github.com/dsebastien/concept-cards/commit/d4ba20dc50921e6466f08ddb00d08a2354823ce0))
* **all:** added concepts ([c393a7e](https://github.com/dsebastien/concept-cards/commit/c393a7e5810ab1212f29c6b43ac86fd98afefc14))
* **all:** hand cursor ([647f4cd](https://github.com/dsebastien/concept-cards/commit/647f4cdab838238833487dae4c4958a182b878e8))
* **all:** reduced hamburger cards sizes ([eb5385b](https://github.com/dsebastien/concept-cards/commit/eb5385b1bd5ad245d25c2484c0fef3c9303dc6a4))
## [10.14.0](https://github.com/dsebastien/concept-cards/compare/10.13.0...10.14.0) (2026-01-30)

### Features

* **all:** added new concepts ([c8012fe](https://github.com/dsebastien/concept-cards/commit/c8012fe6914fa5a1d13e84ba299e21a3b8d5eaf2))
## [10.13.0](https://github.com/dsebastien/concept-cards/compare/10.12.0...10.13.0) (2026-01-30)

### Features

* **all:** added RSS feed ([b5eae84](https://github.com/dsebastien/concept-cards/commit/b5eae8497cbfd0a425fcacaba36a5723bab92a03))
## [10.12.0](https://github.com/dsebastien/concept-cards/compare/10.11.0...10.12.0) (2026-01-30)

### Features

* **all:** added concepts ([42cae87](https://github.com/dsebastien/concept-cards/commit/42cae874b97a0e3355c644082b083ce889fd6a04))
## [10.11.0](https://github.com/dsebastien/concept-cards/compare/10.10.0...10.11.0) (2026-01-30)

### Features

* **all:** added concepts ([ed4d81b](https://github.com/dsebastien/concept-cards/commit/ed4d81ba85e6deba4b2376a2bf5e4ee589367eac))
## [10.10.0](https://github.com/dsebastien/concept-cards/compare/10.9.0...10.10.0) (2026-01-30)

### Features

* **all:** updated ([3e6d807](https://github.com/dsebastien/concept-cards/commit/3e6d80735709fa64de5c828fa330c1372ae02733))
* **all:** updated release ([cf62e1c](https://github.com/dsebastien/concept-cards/commit/cf62e1cdb8c3694b668fdeb15d730c399935dbca))
## [10.9.0](https://github.com/dsebastien/concept-cards/compare/10.8.2...10.9.0) (2026-01-30)

### Features

* **all:** added version inference ([03dd882](https://github.com/dsebastien/concept-cards/commit/03dd88277af049712c81614d349dc9ce1bbc1b92))
## [10.8.2](https://github.com/dsebastien/concept-cards/compare/10.8.1...10.8.2) (2026-01-30)

### Features

* **all:** improved ([7f3602a](https://github.com/dsebastien/concept-cards/commit/7f3602acf21d7b9df1c008d69ac9a416bc98a78a))
## [10.8.1](https://github.com/dsebastien/concept-cards/compare/10.8.0...10.8.1) (2026-01-30)

### Features

* **all:** updated ([32ac973](https://github.com/dsebastien/concept-cards/commit/32ac973a435d24357d0b72f4479076761ed2a8af))
## [10.8.0](https://github.com/dsebastien/concept-cards/compare/10.7.7...10.8.0) (2026-01-29)

### Features

* **all:** improved and cleaned up ([d10d4e2](https://github.com/dsebastien/concept-cards/commit/d10d4e24039a7b04c7fe75a4664d7361dc6b990d))
## [10.7.7](https://github.com/dsebastien/concept-cards/compare/10.7.6...10.7.7) (2026-01-29)

### Features

* **all:** updated ([79ce919](https://github.com/dsebastien/concept-cards/commit/79ce919b372ffb2e9ea627a8bee2b7c6e679925a))
## [10.7.6](https://github.com/dsebastien/concept-cards/compare/10.7.5...10.7.6) (2026-01-29)

### Features

* **all:** updated ([466131c](https://github.com/dsebastien/concept-cards/commit/466131c5aebd2e0da6f4d0055244cf5d04eed658))
## [10.7.5](https://github.com/dsebastien/concept-cards/compare/10.7.4...10.7.5) (2026-01-29)

### Features

* **all:** added concepts ([541cfa9](https://github.com/dsebastien/concept-cards/commit/541cfa9da3748ff071178129ff7da481f95332f8))
* **all:** added concepts ([2e78d35](https://github.com/dsebastien/concept-cards/commit/2e78d35eac7a80723033af9434e180cd24fa67f1))
* **all:** added skills to discover skills on autopilot using my notes ([a613f35](https://github.com/dsebastien/concept-cards/commit/a613f3538e0bcea4285463e183cdb01ae3f4cd5b))
## [10.7.4](https://github.com/dsebastien/concept-cards/compare/10.7.3...10.7.4) (2026-01-28)

### Features

* **all:** added concepts ([c4c42d4](https://github.com/dsebastien/concept-cards/commit/c4c42d42264f7de9cea5ac429e35d6bbda53d1e0))
* **all:** updated ([ce0ef29](https://github.com/dsebastien/concept-cards/commit/ce0ef29ece6bf79567c1ae49f9854aecd3208408))
## [10.7.3](https://github.com/dsebastien/concept-cards/compare/10.7.2...10.7.3) (2026-01-28)

### Features

* **all:** added new concepts ([a27ad39](https://github.com/dsebastien/concept-cards/commit/a27ad3911d1bdfd8d22ce6fd873d448a5064aeb1))
## [10.7.2](https://github.com/dsebastien/concept-cards/compare/10.7.1...10.7.2) (2026-01-25)

### Features

* **all:** added concepts ([01a726a](https://github.com/dsebastien/concept-cards/commit/01a726aa3fbec2a013dd6b9fc1c17f3780b7e94c))
## [10.7.1](https://github.com/dsebastien/concept-cards/compare/10.7.0...10.7.1) (2026-01-25)

### Features

* **all:** added concepts ([449658c](https://github.com/dsebastien/concept-cards/commit/449658c868c997a196e78a15edd463743aa5e109))
## [10.7.0](https://github.com/dsebastien/concept-cards/compare/10.6.9...10.7.0) (2026-01-25)

### Features

* **all:** added concepts ([9228fb9](https://github.com/dsebastien/concept-cards/commit/9228fb9c504868b77f52ab5055214815b973a33c))
* **all:** added life tracking concepts ([3334058](https://github.com/dsebastien/concept-cards/commit/3334058f7697c4744d7d03a9c2c0fb44c7d3a36a))
* **all:** added more ([906f038](https://github.com/dsebastien/concept-cards/commit/906f03882eec7764fdc4f32728257d62e4e5ed72))
## [10.6.9](https://github.com/dsebastien/concept-cards/compare/10.6.8...10.6.9) (2026-01-20)

### Features

* **all:** added concepts ([31dd47d](https://github.com/dsebastien/concept-cards/commit/31dd47d86b6255612fc8d6e7803e5839b9843d99))
## [10.6.8](https://github.com/dsebastien/concept-cards/compare/10.6.7...10.6.8) (2026-01-20)

### Features

* **all:** added concepts ([4030fb6](https://github.com/dsebastien/concept-cards/commit/4030fb6fda229ba8fec5f99940336b9a212fd740))
## [10.6.7](https://github.com/dsebastien/concept-cards/compare/10.6.6...10.6.7) (2026-01-20)

### Features

* **all:** added concepts ([c8ce8e3](https://github.com/dsebastien/concept-cards/commit/c8ce8e319723c8f1960a20c12016f11cf41636e2))
## [10.6.6](https://github.com/dsebastien/concept-cards/compare/10.6.5...10.6.6) (2026-01-20)

### Features

* **all:** updated ([f886c67](https://github.com/dsebastien/concept-cards/commit/f886c67666b500f1682ec2987dfa58c7d4979dfb))
## [10.6.5](https://github.com/dsebastien/concept-cards/compare/10.6.4...10.6.5) (2026-01-19)

### Features

* **all:** push before triggering the release ([3617ea8](https://github.com/dsebastien/concept-cards/commit/3617ea8ad87a9cca7ac4e70e0544cab41be44bec))
* **all:** split concepts at build time ([d18e47d](https://github.com/dsebastien/concept-cards/commit/d18e47d1ce9aa214c1c8c6e5bf29a563b8506cfe))
## [10.6.4](https://github.com/dsebastien/concept-cards/compare/10.6.3...10.6.4) (2026-01-19)

### Features

* **all:** deploy after release ([3497180](https://github.com/dsebastien/concept-cards/commit/349718095d204c4042f8f8792bcd69b6769535bc))
* **all:** updated workflows ([5b137ce](https://github.com/dsebastien/concept-cards/commit/5b137ce241a5dc68051a3037291ba9e7ffef725a))

### Reverts

* Revert "fix(all): adapted bun ev" ([88231aa](https://github.com/dsebastien/concept-cards/commit/88231aa085cc1c613573d233b0e5e31c760d1771))
## [10.6.3](https://github.com/dsebastien/concept-cards/compare/10.6.2...10.6.3) (2026-01-19)

### Bug Fixes

* **all:** adapted bun ev ([f9aefca](https://github.com/dsebastien/concept-cards/commit/f9aefcae3cb3e149f953bd6985c58ce56e641d88))
## [10.6.2](https://github.com/dsebastien/concept-cards/compare/10.6.1...10.6.2) (2026-01-19)

### Features

* **all:** added new concepts ([3cfbfb6](https://github.com/dsebastien/concept-cards/commit/3cfbfb62277276613b574ce6d98e709d873a37b4))
## [10.6.1](https://github.com/dsebastien/concept-cards/compare/10.6.0...10.6.1) (2026-01-18)

### Features

* **all:** added concepts ([a5d3596](https://github.com/dsebastien/concept-cards/commit/a5d359689bb5f89f9973ff407524268cddf2f071))
* **all:** added concepts and fixed soial image gen script ([1fe67fb](https://github.com/dsebastien/concept-cards/commit/1fe67fb70936e814e647a5236ba2fc08c5347d76))
* **all:** updated ([22ae85b](https://github.com/dsebastien/concept-cards/commit/22ae85b0ea96a6f9ccc5648b171477489183407c))
* **all:** updated concepts ([7bb0166](https://github.com/dsebastien/concept-cards/commit/7bb01669d19a2204c332d466a6cafc82a722b2cb))
## [10.6.0](https://github.com/dsebastien/concept-cards/compare/10.5.9...10.6.0) (2026-01-17)

### Features

* **all:** added scripts ([f1d16ce](https://github.com/dsebastien/concept-cards/commit/f1d16ceadf4d3bd350c4f6a5d68cab112665034f))
* **all:** fixed issue with release ([62d21a9](https://github.com/dsebastien/concept-cards/commit/62d21a93a9f3b06bfc9c81d7d3f9b53dd3c6b129))
* **all:** improved release workflow and script ([e97ad05](https://github.com/dsebastien/concept-cards/commit/e97ad05c3fb36f36c2af95e7fce10eb0ffd4c510))
* **all:** improved workflows ([69254a4](https://github.com/dsebastien/concept-cards/commit/69254a49e9e75907126c8047112cba0dfe39617c))
## [10.5.9](https://github.com/dsebastien/concept-cards/compare/10.5.8...10.5.9) (2026-01-17)

### Features

* **all:** added concepts ([9669c5b](https://github.com/dsebastien/concept-cards/commit/9669c5b32e701243e3cc8e38f205e0bbc151a19e))
* **all:** added concepts ([4391e43](https://github.com/dsebastien/concept-cards/commit/4391e43b50eecd42c01e43ef7355f3e2b2b2cd29))
* **all:** added/updated concepts and added refs ([32c0ae6](https://github.com/dsebastien/concept-cards/commit/32c0ae699e63a511333787330e9069f77b30c644))
* **all:** removed init db script ([419b046](https://github.com/dsebastien/concept-cards/commit/419b046d072bb1013c26ea1f839f61e8b0daa51e))
* **all:** updated ([7122661](https://github.com/dsebastien/concept-cards/commit/71226619decc592ae870d46a4731ceececfb2ffe))
* **all:** updated concepts ([7c090b5](https://github.com/dsebastien/concept-cards/commit/7c090b5c143011347cf00a27a832883bd045dd26))
* **all:** updated concepts db ([7932fcd](https://github.com/dsebastien/concept-cards/commit/7932fcdde5115e430329cf50dca6e9b612533e43))
* **all:** updated refs ([e1bf861](https://github.com/dsebastien/concept-cards/commit/e1bf861255ef9474d25075bc2fbfa0ee50f81ec4))
* **all:** updated scripts ([61edee6](https://github.com/dsebastien/concept-cards/commit/61edee63154ae8cd02d7f637b5df33b98118baf8))
* **all:** updated scripts ([67f81ca](https://github.com/dsebastien/concept-cards/commit/67f81cab1b7e079a31c85afb2cc56bbbfe0546c5))
* **all:** updated scripts ([ae68d86](https://github.com/dsebastien/concept-cards/commit/ae68d86289fa14325e6a997df6363a6e956751c2))
## [10.5.8](https://github.com/dsebastien/concept-cards/compare/10.5.7...10.5.8) (2026-01-16)

### Features

* **all:** added more concepts ([43e9f6c](https://github.com/dsebastien/concept-cards/commit/43e9f6c03aad29c9cb2ad5c58cdc4164dcb145d5))
## [10.5.7](https://github.com/dsebastien/concept-cards/compare/10.5.6...10.5.7) (2026-01-16)

### Features

* **all:** added concepts ([19ccc1a](https://github.com/dsebastien/concept-cards/commit/19ccc1a3868fcf8bbc0b99007a42f8b15dbbf3b4))
## [10.5.6](https://github.com/dsebastien/concept-cards/compare/10.5.5...10.5.6) (2026-01-16)

### Features

* **all:** added PRD and related concepts ([220e30e](https://github.com/dsebastien/concept-cards/commit/220e30e20af3346922bd357b8e5ddeeace433977))
## [10.5.5](https://github.com/dsebastien/concept-cards/compare/10.5.4...10.5.5) (2026-01-15)

### Features

* **all:** added concepts ([5bc9307](https://github.com/dsebastien/concept-cards/commit/5bc9307ec396458b117f6ab778043af452da51eb))
## [10.5.4](https://github.com/dsebastien/concept-cards/compare/10.5.3...10.5.4) (2026-01-15)

### Features

* **all:** added concepts ([430b636](https://github.com/dsebastien/concept-cards/commit/430b6360302de02b08e7033d19f7624a5b642c88))
* **all:** added concepts and refined Agents config ([99042b0](https://github.com/dsebastien/concept-cards/commit/99042b00a93aeb1a1b9e46fe673f5f1c6dfa8241))
## [10.5.3](https://github.com/dsebastien/concept-cards/compare/10.5.2...10.5.3) (2026-01-14)

### Features

* **all:** added no free lunch and related concepts ([a1542f5](https://github.com/dsebastien/concept-cards/commit/a1542f517e262dc4a08cb7a160d719c08523e34a))
* **all:** improved newsletter handling ([839652f](https://github.com/dsebastien/concept-cards/commit/839652fce66521fcaa96280a7a09eb9b1244463e))
## [10.5.2](https://github.com/dsebastien/concept-cards/compare/10.5.1...10.5.2) (2026-01-14)

### Features

* **all:** added concepts ([d9d3f10](https://github.com/dsebastien/concept-cards/commit/d9d3f103593b80ff7b233251d97fd2310af0c4ae))
* **all:** added concepts ([d5f0e5c](https://github.com/dsebastien/concept-cards/commit/d5f0e5c32fb033f648b0fcacd3cb466b897bd124))
* **all:** added concepts ([b2cc20b](https://github.com/dsebastien/concept-cards/commit/b2cc20bf3e50bfb862c9dd723953e424f98d8ce4))
* **all:** also copy the concept url when copying concepts ([0f30d09](https://github.com/dsebastien/concept-cards/commit/0f30d0923f6a18ba2a421840610fee4b5793312f))
## [10.5.1](https://github.com/dsebastien/concept-cards/compare/10.5.0...10.5.1) (2026-01-13)

### Features

* **all:** added concepts ([d5c12c6](https://github.com/dsebastien/concept-cards/commit/d5c12c6ef730baf2accd5502119a0cadcb4a9916))
* **all:** added concepts ([bb9d199](https://github.com/dsebastien/concept-cards/commit/bb9d199ef33c6f3f32d0bf1d0aaa0cfce7509c36))
## [10.5.0](https://github.com/dsebastien/concept-cards/compare/10.4.0...10.5.0) (2026-01-13)

### Features

* **all:** improved newsletter signup ([bdd03de](https://github.com/dsebastien/concept-cards/commit/bdd03de4dcf864e4b38a4bceefbdcfeb0246e4ec))
## [10.4.0](https://github.com/dsebastien/concept-cards/compare/10.3.0...10.4.0) (2026-01-13)

### Features

* **all:** added newsletter subscription form ([711deea](https://github.com/dsebastien/concept-cards/commit/711deeaf8352249674a19f5c42b7a67aa3b8ac91))
* **all:** improved close button ([06c0485](https://github.com/dsebastien/concept-cards/commit/06c04859650bf7048cd6128a68873594624c8429))
## [10.3.0](https://github.com/dsebastien/concept-cards/compare/10.2.0...10.3.0) (2026-01-07)

### Features

* **all:** added a copy button to concept cards ([26c0742](https://github.com/dsebastien/concept-cards/commit/26c07425d56138966ba62f164f8812f383c7d641))
## [10.2.0](https://github.com/dsebastien/concept-cards/compare/10.1.1...10.2.0) (2026-01-06)

### Bug Fixes

* **all:** fixed marking concepts as explored ([84306e5](https://github.com/dsebastien/concept-cards/commit/84306e562c28ea1b9f278de5b42364ba5def7b35))
* **all:** stop losing scroll position on next/previous modal clicks ([70ed0ff](https://github.com/dsebastien/concept-cards/commit/70ed0ff97e6b90b3591b38d72020ec17d47a9e81))
## [10.1.1](https://github.com/dsebastien/concept-cards/compare/10.1.0...10.1.1) (2026-01-06)

### Features

* **all:** added concepts ([8752b24](https://github.com/dsebastien/concept-cards/commit/8752b24576ce4b430faafd29ec24ac35d6cd3aee))
* **all:** added new concepts ([3d49411](https://github.com/dsebastien/concept-cards/commit/3d49411572368f41d52a0a1ef884db96b471f687))
## [10.1.0](https://github.com/dsebastien/concept-cards/compare/10.0.1...10.1.0) (2026-01-06)

### Features

* **all:** better use horizontal space on large screens ([10d9094](https://github.com/dsebastien/concept-cards/commit/10d9094896b22e44ac0a40fb62798b64644bcfd8))
## [10.0.1](https://github.com/dsebastien/concept-cards/compare/10.0.0...10.0.1) (2026-01-06)

### Features

* **all:** added visual consistency idea ([bed06f1](https://github.com/dsebastien/concept-cards/commit/bed06f164383d335fbec70ee30ad13207102266c))
## [10.0.0](https://github.com/dsebastien/concept-cards/compare/8.0.1...10.0.0) (2026-01-06)

### Features

* **all:** improved grid and list rendering ([81f1ec9](https://github.com/dsebastien/concept-cards/commit/81f1ec99a7e28a354255047d3438bbab70caa530))
## [8.0.1](https://github.com/dsebastien/concept-cards/compare/9.9.0...8.0.1) (2026-01-05)

### Features

* **all:** added new concepts ([07bb438](https://github.com/dsebastien/concept-cards/commit/07bb4386a91357cf85bc45138fda6a13a033482d))
## [9.9.0](https://github.com/dsebastien/concept-cards/compare/9.8.0...9.9.0) (2026-01-05)

### Features

* **all:** added concept ([6dd00c1](https://github.com/dsebastien/concept-cards/commit/6dd00c1c46665b60b2b5cd73595f57897053bbaa))
## [9.8.0](https://github.com/dsebastien/concept-cards/compare/9.7.0...9.8.0) (2026-01-05)

### Features

* **all:** improved ui on large screens ([3837e2e](https://github.com/dsebastien/concept-cards/commit/3837e2e319da5b857d03deb07d51aeb3e5e40a83))
## [9.7.0](https://github.com/dsebastien/concept-cards/compare/9.6.0...9.7.0) (2026-01-03)

### Features

* **all:** added creativity and content creation concepts ([ccd049e](https://github.com/dsebastien/concept-cards/commit/ccd049eead7b598738be113c05938b25b52b339b))
## [9.6.0](https://github.com/dsebastien/concept-cards/compare/9.5.0...9.6.0) (2026-01-03)

### Features

* **all:** added dev concepts (scm, git, ...) ([251ce2f](https://github.com/dsebastien/concept-cards/commit/251ce2fd9ab4d8443d4355188d6a675ea48c1559))
## [9.5.0](https://github.com/dsebastien/concept-cards/compare/9.4.0...9.5.0) (2026-01-03)

### Features

* **all:** added content creation concepts ([48af49c](https://github.com/dsebastien/concept-cards/commit/48af49c95db3f0250dd0d04359cd65904be663e6))
## [9.4.0](https://github.com/dsebastien/concept-cards/compare/9.3.0...9.4.0) (2026-01-02)

### Bug Fixes

* **all:** fix scroll position being lost on modal open/close ([2de5c3f](https://github.com/dsebastien/concept-cards/commit/2de5c3fa88f926f1bc5bfa3637a3fbac525f6bbf))
## [9.3.0](https://github.com/dsebastien/concept-cards/compare/9.2.0...9.3.0) (2025-12-30)

### Bug Fixes

* **all:** fixed again... ([584e24e](https://github.com/dsebastien/concept-cards/commit/584e24ed546e80d7a4f6d67f0e4b9b3f6a48beb4))
* **all:** fixed osk link again ([2f29082](https://github.com/dsebastien/concept-cards/commit/2f29082353b4071f7d527f256696ae79c4447faa))
## [9.2.0](https://github.com/dsebastien/concept-cards/compare/9.1.0...9.2.0) (2025-12-30)

### Bug Fixes

* **all:** fixed osk link ([3688a8c](https://github.com/dsebastien/concept-cards/commit/3688a8cee9b832aaacc57019ff9f6135b3a8363d))
## [9.1.0](https://github.com/dsebastien/concept-cards/compare/9.0.0...9.1.0) (2025-12-30)

### Bug Fixes

* **all:** fix kmb link ([7782455](https://github.com/dsebastien/concept-cards/commit/77824559cc85d2ec71b2161032668a4050f34d14))
## [9.0.0](https://github.com/dsebastien/concept-cards/compare/8.4.0...9.0.0) (2025-12-30)

### Features

* **all:** added new concepts ([2a7fff7](https://github.com/dsebastien/concept-cards/commit/2a7fff727921c7aca6367251f12b3d9a548f0948))
* **all:** added social cards ([4db386a](https://github.com/dsebastien/concept-cards/commit/4db386a13e59053083cf7d88ac3b07889e3a2de9))
* **all:** added/updated and added concepts db ([ad4d55b](https://github.com/dsebastien/concept-cards/commit/ad4d55b5fdc683efc7f3862d1ee6d339837b89a7))
## [8.4.0](https://github.com/dsebastien/concept-cards/compare/8.3.0...8.4.0) (2025-12-30)

### Features

* **all:** added/updated concepts ([cec35b8](https://github.com/dsebastien/concept-cards/commit/cec35b8a6e3a358d92c446d89ae1691e96db7e1d))
## [8.3.0](https://github.com/dsebastien/concept-cards/compare/8.2.0...8.3.0) (2025-12-30)

### Features

* **all:** added and reorganized categories and concepts ([44233be](https://github.com/dsebastien/concept-cards/commit/44233bef9cdd9bed9aae38d3b9bf7b5bc926bfbd))
* **all:** reduced vertical space below filters ([e27671e](https://github.com/dsebastien/concept-cards/commit/e27671eb548027319462ed8fa58762b28ddcdaca))
## [8.2.0](https://github.com/dsebastien/concept-cards/compare/8.1.0...8.2.0) (2025-12-30)

### Features

* **all:** added database and rules to help avoid adding duplicates. Updated concepts ([50f6fbc](https://github.com/dsebastien/concept-cards/commit/50f6fbce6cf0aedaff938dcfb68346ebfae71054))
* **all:** hid categories within the filters to lighten the UI ([79667ff](https://github.com/dsebastien/concept-cards/commit/79667ff9047e0be1feccddedb8da8b0dcc32e6fe))
* **all:** updated/merged concepts ([619fb95](https://github.com/dsebastien/concept-cards/commit/619fb95f759b70d63de7be920012e283a4fe9a92))
## [8.1.0](https://github.com/dsebastien/concept-cards/compare/8.0.0...8.1.0) (2025-12-30)

### Features

* **all:** added concepts ([e82f248](https://github.com/dsebastien/concept-cards/commit/e82f248bfa4d7ecb13ed9fe9d69bd848675296e0))
* **all:** added new concepts ([975cc19](https://github.com/dsebastien/concept-cards/commit/975cc19a96f47f1c55c330bd4670c7d39a39104b))
* **all:** added reactance concept ([85f7ee6](https://github.com/dsebastien/concept-cards/commit/85f7ee607e1426e36a94de6a0e280a62dd1b0275))
* **all:** added/updated concepts ([903c9ce](https://github.com/dsebastien/concept-cards/commit/903c9cee2671ee4bca4d143fbc47414e1a331bcf))
## [8.0.0](https://github.com/dsebastien/concept-cards/compare/7.9.0...8.0.0) (2025-12-30)

### Features

* **all:** added concepts ([3ad5329](https://github.com/dsebastien/concept-cards/commit/3ad5329c9720456d3b1a19d6e8bde1c5ebf983e3))
* **all:** added prospect theory ([6bfff59](https://github.com/dsebastien/concept-cards/commit/6bfff594a3610b66f4419ea68a6539ad1efb9603))
* **all:** added/updated concepts ([508bd0c](https://github.com/dsebastien/concept-cards/commit/508bd0c3c1fb30d8808e9d5979d2c23f1977f629))
* **all:** improved behavior of the modal on unexplored concepts page ([8845a2f](https://github.com/dsebastien/concept-cards/commit/8845a2fb97a9a04895c14a52d0974d579ba32bfb))
## [7.9.0](https://github.com/dsebastien/concept-cards/compare/7.8.0...7.9.0) (2025-12-29)

### Features

* **all:** added plan for gamification ([b1111a3](https://github.com/dsebastien/concept-cards/commit/b1111a3f44e92a03aaf5d5a0cf6fe617d0a3d36a))
* **all:** updated ([4381ffa](https://github.com/dsebastien/concept-cards/commit/4381ffab9e28124accae20f4360a2b5101fc8be7))
* **all:** updated ([65c2bde](https://github.com/dsebastien/concept-cards/commit/65c2bde1f1e0c644fadd9022d916e2f833f781ab))
## [7.8.0](https://github.com/dsebastien/concept-cards/compare/7.7.0...7.8.0) (2025-12-29)

### Bug Fixes

* **all:** fixed release scripts ([b40b627](https://github.com/dsebastien/concept-cards/commit/b40b6279e40e32634ee6fa51da06d0ee007b26c7))
## [7.7.0](https://github.com/dsebastien/concept-cards/compare/7.6.0...7.7.0) (2025-12-29)
## [7.6.0](https://github.com/dsebastien/concept-cards/compare/7.5.0...7.6.0) (2025-12-29)
## [7.5.0](https://github.com/dsebastien/concept-cards/compare/7.4.0...7.5.0) (2025-12-29)

### Features

* **all:** updated concepts with more wikipedia links ([3a0e7f5](https://github.com/dsebastien/concept-cards/commit/3a0e7f5be06b04d0c38bda5bc67928f344f82954))
## [7.4.0](https://github.com/dsebastien/concept-cards/compare/7.3.0...7.4.0) (2025-12-29)

### Features

* **all:** added changelog page ([b6605ef](https://github.com/dsebastien/concept-cards/commit/b6605ef4dceab2e2a4371152370473c1cef83d16))
* **all:** added contributing page and OSS mention ([ea7fa65](https://github.com/dsebastien/concept-cards/commit/ea7fa6582db8e419fb4de7d577fb5999c4764868))
* **all:** added more marketing and sales concepts ([8c57cc7](https://github.com/dsebastien/concept-cards/commit/8c57cc7e5fcd9952c81b8c65b084debaea74c4ca))
* **all:** added new concepts, prompting techniques, etc ([5f12c34](https://github.com/dsebastien/concept-cards/commit/5f12c34d5a04cbe0b5944c99cfab0109910f4e9f))
* **all:** added/updated concepts (wikipedia links and marketing/sales ([234ead6](https://github.com/dsebastien/concept-cards/commit/234ead6439c3888e08d6736c6e0002a969f82972))
* **all:** improved release process with changelog ([e34ec01](https://github.com/dsebastien/concept-cards/commit/e34ec01a7404e8b036c544a8d093029f8ef5ae59))
## [7.3.0](https://github.com/dsebastien/concept-cards/compare/7.2.0...7.3.0) (2025-12-28)

### Features

* **all:** add support for up/down arrows in modals ([f181268](https://github.com/dsebastien/concept-cards/commit/f181268667416095f7323f4d42b28c130c2ceb09))
* **all:** added a tags page ([37075bc](https://github.com/dsebastien/concept-cards/commit/37075bc43c0f8eb8e83294c105709933ae162b11))
* **all:** added wikipedia links ([f8e429c](https://github.com/dsebastien/concept-cards/commit/f8e429ced43336a52f23403800c3a83a4873891f))
* **all:** show explored concepts as such on the history page ([4497d45](https://github.com/dsebastien/concept-cards/commit/4497d459193c18e4ec0c9fe16c0a29ae35029f36))
## [7.2.0](https://github.com/dsebastien/concept-cards/compare/7.1.0...7.2.0) (2025-12-28)

### Features

* **all:** added history page ([7416df6](https://github.com/dsebastien/concept-cards/commit/7416df699aeda7e2b58af3a69e8b3df42919c035))
## [7.1.0](https://github.com/dsebastien/concept-cards/compare/6.6.0...7.1.0) (2025-12-28)

### Features

* **all:** added books articles etc pages ([fa1aa08](https://github.com/dsebastien/concept-cards/commit/fa1aa08bbde90f6e68ceed03e4b157511aa1e90d))
* **all:** added concepts ([19d76e6](https://github.com/dsebastien/concept-cards/commit/19d76e6b0f162a20e18b698988113f06101a8c8d))
* **all:** added creation/modification dates to concepts ([36b142a](https://github.com/dsebastien/concept-cards/commit/36b142afa42d35562ae1cc08f06f331940950be6))
* **all:** added updated concepts ([859999f](https://github.com/dsebastien/concept-cards/commit/859999fb04f2c09c52c2928dd084ede3519ce33b))
* **all:** added wikipedia links ([d1b77d8](https://github.com/dsebastien/concept-cards/commit/d1b77d87799ffa1e9738104eccb6a21ac80698e4))
* **all:** added wikipedia skill ([21d6bb0](https://github.com/dsebastien/concept-cards/commit/21d6bb08b4beeca612dfcea9902e687b224a572c))
* **all:** hide scroll to top when a modal is displayed ([cd360e2](https://github.com/dsebastien/concept-cards/commit/cd360e23214660c1731afd7c71be744c99e43037))
* **all:** improved footer further ([8eb5a1f](https://github.com/dsebastien/concept-cards/commit/8eb5a1fad62f24dae2ed7f51c6d9ece2e34ecd08))
* **all:** improved footer on desktop ([5b3ddc0](https://github.com/dsebastien/concept-cards/commit/5b3ddc0a5a140da29874c6ff7e2bab60b5f60bf6))
* **all:** improved hamburger menu ([bada097](https://github.com/dsebastien/concept-cards/commit/bada097a0dd5f6cb6b811c31f01dfc0d91047d9c))
* **all:** updated product links ([89e122a](https://github.com/dsebastien/concept-cards/commit/89e122a79cb29f947516526ac9e5ea28af14fbff))
## [6.6.0](https://github.com/dsebastien/concept-cards/compare/6.5.0...6.6.0) (2025-12-28)

### Features

* **all:** add relatedLinks to article entries (SEO) ([68d4d68](https://github.com/dsebastien/concept-cards/commit/68d4d680d0be9d715a0423ca0663c192f7715ce7))
* **all:** added confetti animation on completion ([b4e3afa](https://github.com/dsebastien/concept-cards/commit/b4e3afa93ae9184b80ddbd2da91d5d3f57bc53a6))
* **all:** improved behavior of the overlay next/previous buttons ([523e5e9](https://github.com/dsebastien/concept-cards/commit/523e5e954585cc0e0993dca4ef7a933c5e3efe53))
* **all:** updated list of featured entries ([ddefec8](https://github.com/dsebastien/concept-cards/commit/ddefec85d251acbf32c8fd2d8bdb3ca378f50cf8))
## [6.5.0](https://github.com/dsebastien/concept-cards/compare/6.4.0...6.5.0) (2025-12-28)

### Features

* **all:** added markdown support ([f22b8ef](https://github.com/dsebastien/concept-cards/commit/f22b8ef64555bfda5c240a7a47e474ea7fc4eeee))
## [6.4.0](https://github.com/dsebastien/concept-cards/compare/6.3.0...6.4.0) (2025-12-28)

### Features

* **all:** improved statistics page ([987e78b](https://github.com/dsebastien/concept-cards/commit/987e78b2612e2752071eb7bc8fb72e24cbed4a28))
* **all:** updated disclaimer ([10a2b5e](https://github.com/dsebastien/concept-cards/commit/10a2b5eb0d56628425b442bd0b8d1cde84acaa65))
## [6.3.0](https://github.com/dsebastien/concept-cards/compare/6.2.0...6.3.0) (2025-12-28)

### Features

* **all:** added book links ([36f6587](https://github.com/dsebastien/concept-cards/commit/36f6587de1cc5cf64b3dfda20a21138568ac97c6))
* **all:** added dislaimer page and fixed relations ([bfeac9b](https://github.com/dsebastien/concept-cards/commit/bfeac9b898be680313ce7b140bea996680f80f38))
* **all:** added fix refs script ([d865c3b](https://github.com/dsebastien/concept-cards/commit/d865c3b1cd2e52c5b9c42e23e6e60dd6c0e8a8a8))
* **all:** added more concepts ([d3b2fc0](https://github.com/dsebastien/concept-cards/commit/d3b2fc0461a0a4e153fc253b53a3af97e0996bb7))
* **all:** added push script ([10595ac](https://github.com/dsebastien/concept-cards/commit/10595ac1113aa9060c120b121d261f43bc09ae9b))
* **all:** added rule about pluralization ([b1117b7](https://github.com/dsebastien/concept-cards/commit/b1117b7ae44e9a79a4acb29ba5cfec5323fc31ae))
* **all:** added validation script for relations ([7dceead](https://github.com/dsebastien/concept-cards/commit/7dceead509febf77fba5c8f450c30a331a18f48b))
* **all:** cleanup ([7caaf13](https://github.com/dsebastien/concept-cards/commit/7caaf135cb4bf04e82bacd38489425f22fa285ef))
* **all:** improved behavior of the random concept page ([ce9d4c1](https://github.com/dsebastien/concept-cards/commit/ce9d4c1c69683763704133cbef56d63287665b3a))
* **all:** isolated books ([4954476](https://github.com/dsebastien/concept-cards/commit/49544765eb68ad3c3121b82d166287b19fbb9c02))
* **all:** pluralized all tags ([08e6600](https://github.com/dsebastien/concept-cards/commit/08e6600ce0ca8082de839d869fc79461dabdb198))
## [6.2.0](https://github.com/dsebastien/concept-cards/compare/6.1.0...6.2.0) (2025-12-28)

### Features

* **all:** add more concepts ([1831784](https://github.com/dsebastien/concept-cards/commit/183178452f5f30f7158916cfa9b91f4028270f58))
* **all:** added AI concepts ([62c32e0](https://github.com/dsebastien/concept-cards/commit/62c32e0a07378a7795ccb57177b58bb1275f1901))
* **all:** added concepts ([592e06b](https://github.com/dsebastien/concept-cards/commit/592e06bca88315284d72b2aff8e0d50c6bf0601d))
* **all:** added deep thinking concepts ([2f57ea5](https://github.com/dsebastien/concept-cards/commit/2f57ea50ad82fd8fc849905c8ea4a2737752a407))
* **all:** added new concepts ([45574d3](https://github.com/dsebastien/concept-cards/commit/45574d3329d5ee3b0c614ede94338db258c91d1b))
* **all:** added new concepts ([dcf4281](https://github.com/dsebastien/concept-cards/commit/dcf42811d515571c448786ed06362deae3b16325))
* **all:** added security related concepts ([0cc779b](https://github.com/dsebastien/concept-cards/commit/0cc779b34dcc57b5ab5fc9b2bb59c545dcb612fb))
* **all:** added writing concepts ([2a665ff](https://github.com/dsebastien/concept-cards/commit/2a665ffd887d611e47eed9840a26d73fb1f0c5dd))
* **all:** improved virtual scrolling ([d79e0d2](https://github.com/dsebastien/concept-cards/commit/d79e0d29208db377fc35acc3a624115793e430b8))
* **all:** improved virtual scrolling ([35ad680](https://github.com/dsebastien/concept-cards/commit/35ad680ac701907ff89bfc5af35f4d38bbc2ad3d))
* **all:** improved virtual scrolling list ([faec3cd](https://github.com/dsebastien/concept-cards/commit/faec3cdebd823e906bce4f6dc3fb9b6c283c9239))
## [6.1.0](https://github.com/dsebastien/concept-cards/compare/6.0.0...6.1.0) (2025-12-28)

### Features

* **all:** added concepts ([6f3b6a1](https://github.com/dsebastien/concept-cards/commit/6f3b6a16587c3927df03753a49f70a7ec139016b))
* **all:** added hamburger menu and new concepts ([049eb12](https://github.com/dsebastien/concept-cards/commit/049eb12d1e4ace8b9c52a94cdf56316a13a01787))
* **all:** improved header and hamburger menu ([97738a4](https://github.com/dsebastien/concept-cards/commit/97738a4b5fef864f60dcab7cd27f3b89feb5f207))
## [6.0.0](https://github.com/dsebastien/concept-cards/compare/5.1.0...6.0.0) (2025-12-28)

### Features

* **all:** added a categories page ([01cfa43](https://github.com/dsebastien/concept-cards/commit/01cfa43ec13f12e0fc00eb6b0034b602af7cadab))
* **all:** added a featured page ([5e556c4](https://github.com/dsebastien/concept-cards/commit/5e556c44c3ed8fc2573dfc750acac188903835d4))
* **all:** added concepts ([24542d6](https://github.com/dsebastien/concept-cards/commit/24542d6ce2b609a44241e7300530d970bcdae7bb))
* **all:** added innovation concepts ([10bc50f](https://github.com/dsebastien/concept-cards/commit/10bc50f8b687eaa4a1c7b65786cb820b51f9f27b))
* **all:** added more concepts ([e1701e5](https://github.com/dsebastien/concept-cards/commit/e1701e558c3fea20936796157f20533d364b5d98))
* **all:** added more concepts ([7c78df0](https://github.com/dsebastien/concept-cards/commit/7c78df0cc962ee8f0b2b7b7eb431a482f3857e1b))
* **all:** added more concepts ([99f0e58](https://github.com/dsebastien/concept-cards/commit/99f0e58824b9e5f94b6492aaf59c075763ff6563))
* **all:** added more concepts ([305c0c8](https://github.com/dsebastien/concept-cards/commit/305c0c832e3739a4ac714a6ced4e7b8357bf1fbf))
* **all:** added new concepts and improved modal handling ([e9ca945](https://github.com/dsebastien/concept-cards/commit/e9ca945acf8151b4c659994f092f051c6c3329eb))
* **all:** added script to cleanup duplicates in concepts (tags, aliases, relatedConcepts, relatedNotes, etc) ([6f6a243](https://github.com/dsebastien/concept-cards/commit/6f6a243ef605caefbb9353dcab39fde8e9032448))
* **all:** better handled concept modal on tag and category pages ([9f02fce](https://github.com/dsebastien/concept-cards/commit/9f02fce974a194b29319c62049f8a2a7a495d2fe))
* **all:** improved grid and list views ([0b4133a](https://github.com/dsebastien/concept-cards/commit/0b4133a7aa3e9fd566cd909a1e3efb4ed9a116e3))
* **all:** reordered footer links ([f1a7a59](https://github.com/dsebastien/concept-cards/commit/f1a7a599c9cec9e3ec9ebfbcea817b0ca5592223))
## [5.1.0](https://github.com/dsebastien/concept-cards/compare/5.0.0...5.1.0) (2025-12-28)

### Features

* **all:** added concepts ([53f8f71](https://github.com/dsebastien/concept-cards/commit/53f8f71fd3521a04768f7f0252b4521f580a57c9))
* **all:** added pages for categories ([c0dc511](https://github.com/dsebastien/concept-cards/commit/c0dc511538dbd81367b6d56ef7861fcaf0f9a229))
## [5.0.0](https://github.com/dsebastien/concept-cards/compare/4.2.0...5.0.0) (2025-12-27)

### Features

* **all:** added animations ([bd8028f](https://github.com/dsebastien/concept-cards/commit/bd8028f304e6931ba57aa67e84ed1ab0c18b9212))
* **all:** added virtual scrolling to improve performances ([c0b35b0](https://github.com/dsebastien/concept-cards/commit/c0b35b0cfd2ec4597d0659bd6037bfc30e673657))
* **all:** improved product mentions ([f8788c5](https://github.com/dsebastien/concept-cards/commit/f8788c5eea1c4ff5b65ab6324ddb67ca762bf95b))
## [4.2.0](https://github.com/dsebastien/concept-cards/compare/4.1.0...4.2.0) (2025-12-27)

### Features

* **all:** removed wasted vertical space on unexplored page ([3b1601e](https://github.com/dsebastien/concept-cards/commit/3b1601e9069792bf0da804c7760c63d05bd65d50))
## [4.1.0](https://github.com/dsebastien/concept-cards/compare/4.0.0...4.1.0) (2025-12-27)

### Features

* **all:** added next/previous buttons on the concept modal ([ff7c64b](https://github.com/dsebastien/concept-cards/commit/ff7c64bf75d3482fb6d87efeacc0008c5f94fa0a))
## [4.0.0](https://github.com/dsebastien/concept-cards/compare/3.6.0...4.0.0) (2025-12-27)

### Features

* **all:** added concepts ([67f6e4d](https://github.com/dsebastien/concept-cards/commit/67f6e4dbf48bb58e957cc886b8060fb866b9bfbe))
* **all:** added unexplored page ([0d25f2d](https://github.com/dsebastien/concept-cards/commit/0d25f2d2a54fc3b17547eb1c491e59e6d64f9c0f))
## [3.6.0](https://github.com/dsebastien/concept-cards/compare/3.5.0...3.6.0) (2025-12-27)

### Features

* **all:** added/updated work related concepts ([35f04ba](https://github.com/dsebastien/concept-cards/commit/35f04ba901752e79a695714e0cae9a42a8c712d1))
* **all:** mark concepts as explored in the command palette. Also added statistics page ([709135a](https://github.com/dsebastien/concept-cards/commit/709135a39875f3d1f18cb46e64fe4bfbc347cb94))
* **all:** replaced social card ([c5d21f9](https://github.com/dsebastien/concept-cards/commit/c5d21f94674f57c1bdaecf3f753a38df5f367ba7))
## [3.5.0](https://github.com/dsebastien/concept-cards/compare/3.4.0...3.5.0) (2025-12-27)

### Features

* **all:** added and updated concepts around KM ([0f8562c](https://github.com/dsebastien/concept-cards/commit/0f8562c785a095d409359d5bffd30ff57e3c6d26))
* **all:** added FAQPage JSON-LD entries to generated concept pages ([fd12b0b](https://github.com/dsebastien/concept-cards/commit/fd12b0b7e174c0be5cfb462161832c578180250b))
* **all:** added new concepts ([9feabd6](https://github.com/dsebastien/concept-cards/commit/9feabd686883f0dbb62bbee4837832d9b16989c1))
* **all:** added random concept page and button/link ([f3959fa](https://github.com/dsebastien/concept-cards/commit/f3959facbf0c8c400a313b4fa7945a18952bd5ea))
* **all:** added/updated concepts ([74c2419](https://github.com/dsebastien/concept-cards/commit/74c2419d00a16805943b521db6c413f38841cc50))
* **all:** enabled tracking explored concepts ([30c6e1c](https://github.com/dsebastien/concept-cards/commit/30c6e1ce9d2c6b781281ad40c4125a90cd55658e))
* **all:** improved JSON-LD schemas ([3390b4b](https://github.com/dsebastien/concept-cards/commit/3390b4be60baf61b0ee60d315c5238d4cd0da0da))
## [3.4.0](https://github.com/dsebastien/concept-cards/compare/3.3.0...3.4.0) (2025-12-27)

### Features

* **all:** add actual content in noscript blocks ([7f4c154](https://github.com/dsebastien/concept-cards/commit/7f4c154df47a0849181b44a5b8a62dbe48892768))
* **all:** added decision-making concepts ([caa5f7a](https://github.com/dsebastien/concept-cards/commit/caa5f7aba42950bcbeea6debb6c31766a1fbd57c))
* **all:** added llms.txt generation ([6fdcd20](https://github.com/dsebastien/concept-cards/commit/6fdcd20315e6ffd01555722af95d0b02210c0a15))
* **all:** added more biases ([041d8eb](https://github.com/dsebastien/concept-cards/commit/041d8ebe103621a36402842e59574ad6e234dcbc))
* **all:** added sameAs Links ([5139ddd](https://github.com/dsebastien/concept-cards/commit/5139ddd39a03259ddb0a26601fefc5420e473268))
* **all:** allowed AI search engines ([0523b3b](https://github.com/dsebastien/concept-cards/commit/0523b3b3764baf94f7595e3306a59c88526f4a9f))
* **all:** updated ([33a1afe](https://github.com/dsebastien/concept-cards/commit/33a1afecc704c18d9f44b58057e2fb1a638549b2))
## [3.3.0](https://github.com/dsebastien/concept-cards/compare/3.2.0...3.3.0) (2025-12-27)

### Features

* **all:** added more concepts around productivity and time management ([2bd5fcc](https://github.com/dsebastien/concept-cards/commit/2bd5fcc66f7ce08c8a1b95e541955e624bd783a4))
* **all:** improved SEO ([f8beabf](https://github.com/dsebastien/concept-cards/commit/f8beabf907583dd96435379fb2a747bb3af147e8))
## [3.2.0](https://github.com/dsebastien/concept-cards/compare/3.1.0...3.2.0) (2025-12-27)

### Features

* **all:** add product links ([27c4ef3](https://github.com/dsebastien/concept-cards/commit/27c4ef3a1e3ac3f2d6d4b8f306179bd1def4969b))
* **all:** improved SEO ([6729953](https://github.com/dsebastien/concept-cards/commit/6729953411073d7c495b0e68ef952ce0388c353e))
## [3.1.0](https://github.com/dsebastien/concept-cards/compare/3.0.0...3.1.0) (2025-12-27)

### Features

* **all:** adapt head tags for each static tag page ([72c4537](https://github.com/dsebastien/concept-cards/commit/72c4537c990c26f5636c239b32227de9003f4be8))
## [3.0.0](https://github.com/dsebastien/concept-cards/compare/2.6.0...3.0.0) (2025-12-27)

### Features

* **all:** added new concepts ([093862c](https://github.com/dsebastien/concept-cards/commit/093862c32514f3c823a3779e1ec12f4921406fc3))
* **all:** added one page per tag ([e96132f](https://github.com/dsebastien/concept-cards/commit/e96132f0cb5d459e9f6110f1e99b99507babbd68))
* **all:** generate one static page per tag ([507855c](https://github.com/dsebastien/concept-cards/commit/507855cf035725662110f56cd9bf7599bc5ed9fd))
## [2.6.0](https://github.com/dsebastien/concept-cards/compare/2.5.0...2.6.0) (2025-12-27)

### Features

* **all:** added support for clicking on tags ([b172e0b](https://github.com/dsebastien/concept-cards/commit/b172e0b1b911e66abd8e604d00fe86faef79ca11))
## [2.5.0](https://github.com/dsebastien/concept-cards/compare/2.4.0...2.5.0) (2025-12-27)

### Features

* **all:** added more ([64c3b8a](https://github.com/dsebastien/concept-cards/commit/64c3b8a1c7304d098a367f43d8275e42e054435b))
## [2.4.0](https://github.com/dsebastien/concept-cards/compare/2.3.0...2.4.0) (2025-12-27)

### Features

* **all:** added new ones ([30c7680](https://github.com/dsebastien/concept-cards/commit/30c76802486f249ddaf7cc2664e7c1f19a26d6e1))
* **all:** use correct domain for plausible analytics ([e7fa4f8](https://github.com/dsebastien/concept-cards/commit/e7fa4f8161b32dcc5b72b51c3fd1158f20b89862))
## [2.3.0](https://github.com/dsebastien/concept-cards/compare/2.2.0...2.3.0) (2025-12-26)

### Features

* **all:** added more ([5c0d213](https://github.com/dsebastien/concept-cards/commit/5c0d21394db7f7f1ecb8ed115f9886c7ecc2739c))
* **all:** added more ([939ea1c](https://github.com/dsebastien/concept-cards/commit/939ea1c3ccdd98653eb30ae98b9aaaf981521c1d))
## [2.2.0](https://github.com/dsebastien/concept-cards/compare/2.1.0...2.2.0) (2025-12-26)

### Features

* **all:** added more ([c8b96a8](https://github.com/dsebastien/concept-cards/commit/c8b96a8d5d5e9be3956f59fbf99d50623d814f7b))
* **all:** added new ones ([86acde1](https://github.com/dsebastien/concept-cards/commit/86acde14f6e6b2b562f1dc3c2890cab78108643a))
* **all:** added rules about skills ([83c1311](https://github.com/dsebastien/concept-cards/commit/83c131168d2f6e297a88be912a2a1b204dea2377))
* **all:** added skill to extract content from my public notes ([7c1191d](https://github.com/dsebastien/concept-cards/commit/7c1191d0b4e7ae3d0ca22c70e21b03374ecfcf0f))
## [2.1.0](https://github.com/dsebastien/concept-cards/compare/2.0.0...2.1.0) (2025-12-26)

### Features

* **all:** added more ([834a4aa](https://github.com/dsebastien/concept-cards/commit/834a4aa1072f15ea13ab571669b6da660af44215))
* **all:** added more ([024cab5](https://github.com/dsebastien/concept-cards/commit/024cab5b3df157fc091f4f2d5ab1cc48cc920ceb))
* **all:** added more ([45a71bb](https://github.com/dsebastien/concept-cards/commit/45a71bbd790787fc5ceb2f910fc5a26eb33831b2))
## [2.0.0](https://github.com/dsebastien/concept-cards/compare/1.9.0...2.0.0) (2025-12-26)

### Features

* **all:** added more ([8ce8f70](https://github.com/dsebastien/concept-cards/commit/8ce8f70c875ae119526dde447a78adfa99cb9aaa))
## [1.9.0](https://github.com/dsebastien/concept-cards/compare/1.8.0...1.9.0) (2025-12-26)

### Features

* **all:** added more ([ed63900](https://github.com/dsebastien/concept-cards/commit/ed6390041f4a5af21b13fb2e952604b4d756908d))
* **all:** added more ([792d9c4](https://github.com/dsebastien/concept-cards/commit/792d9c43baaa3ccc92dc0f4ac626a7744d8e7a25))
* **all:** added new concepts ([25718cd](https://github.com/dsebastien/concept-cards/commit/25718cda331665957d348bfd0dba1fa637eb4bd3))
* **all:** changed featured ones ([a472b7f](https://github.com/dsebastien/concept-cards/commit/a472b7f86294360df85f2ddf826a8996587bdbdb))
## [1.8.0](https://github.com/dsebastien/concept-cards/compare/1.7.0...1.8.0) (2025-12-26)

### Features

* **all:** added diminishing returns ([658e00c](https://github.com/dsebastien/concept-cards/commit/658e00c7733509c967b037b5286b458f78387b68))
* **all:** added new ones ([da9a156](https://github.com/dsebastien/concept-cards/commit/da9a15634ff9077ea2c78dae3f59d605807112f9))
## [1.7.0](https://github.com/dsebastien/concept-cards/compare/1.6.0...1.7.0) (2025-12-26)

### Features

* **all:** added new concepts ([6618d49](https://github.com/dsebastien/concept-cards/commit/6618d491b800ad6b0ff2b1835e839497a046fecb))
## [1.6.0](https://github.com/dsebastien/concept-cards/compare/1.5.0...1.6.0) (2025-12-26)

### Features

* **all:** added more ([2751ba2](https://github.com/dsebastien/concept-cards/commit/2751ba2a98dd26110351f403638826144b239c88))
* **all:** updated links ([8035737](https://github.com/dsebastien/concept-cards/commit/803573713089720f15bd0dacd772e091374bdcbd))
## [1.5.0](https://github.com/dsebastien/concept-cards/compare/1.4.0...1.5.0) (2025-12-26)

### Features

* **all:** updated links ([299cdc7](https://github.com/dsebastien/concept-cards/commit/299cdc79bd9c116b28f23b4b0692513414cbc0cf))
## [1.4.0](https://github.com/dsebastien/concept-cards/compare/1.3.0...1.4.0) (2025-12-26)

### Features

* **all:** added concepts ([5f485a1](https://github.com/dsebastien/concept-cards/commit/5f485a1e44fa9958cbd7cdb4ef89574e899afe0d))
* **all:** updated rules ([358bff9](https://github.com/dsebastien/concept-cards/commit/358bff9d85cfeb007774e319b878aacfefdf3b1c))
## [1.3.0](https://github.com/dsebastien/concept-cards/compare/1.2.0...1.3.0) (2025-12-26)

### Features

* **all:** added concepts ([42ca005](https://github.com/dsebastien/concept-cards/commit/42ca005430297ed904f002920edf0a1cae8aeabe))
* **all:** added more concepts ([a5d1d50](https://github.com/dsebastien/concept-cards/commit/a5d1d5063c2ae3df098a9eadbc7ac383b8b17177))
* **all:** improved the about section ([90e3e18](https://github.com/dsebastien/concept-cards/commit/90e3e18f06895e4236c7f15ce2ba7dd44658591f))
## [1.2.0](https://github.com/dsebastien/concept-cards/compare/1.1.0...1.2.0) (2025-12-26)

### Features

* **all:** renamed to Concepts ([7d79536](https://github.com/dsebastien/concept-cards/commit/7d79536806acf18ffa027ce94ea2c9de5939f193))
## [1.1.0](https://github.com/dsebastien/concept-cards/compare/1.0.0...1.1.0) (2025-12-26)

### Features

* **all:** refactored to single file per concept ([77b17b1](https://github.com/dsebastien/concept-cards/commit/77b17b11058c0abe3418934f095083d9f1cb0189))

### Bug Fixes

* **all:** fixed more urls ([3d91564](https://github.com/dsebastien/concept-cards/commit/3d9156486487f43c1a8a7836a69d69eff9773b29))
* **all:** fixed URLs of my articles ([01a5709](https://github.com/dsebastien/concept-cards/commit/01a570927d565b0056270c01ded4ebdb57632871))
* **all:** fixed URLs of my articles ([d8b0621](https://github.com/dsebastien/concept-cards/commit/d8b0621124ec57e2a25df1d6db2cc7753bbf7750))
## [1.0.0](https://github.com/dsebastien/concept-cards/compare/07b2ebdc96f6d15f74ef4c1b9102574293f3a97c...1.0.0) (2025-12-25)

### Features

* **all:** added concepts ([55ec9b5](https://github.com/dsebastien/concept-cards/commit/55ec9b5663b59b1a0a09ece28921b66782e967d0))
* **all:** added cursor pointer for related concepts and scroll to top on switch ([af43487](https://github.com/dsebastien/concept-cards/commit/af43487007fc340b137f7dbc49242f99b4f6e375))
* **all:** added possibility to link concepts ([5ff5a8e](https://github.com/dsebastien/concept-cards/commit/5ff5a8e3a760f4f1ce24243384afd9d4acbab445))
* **all:** added various concepts ([50f402f](https://github.com/dsebastien/concept-cards/commit/50f402fa05f9761ef48e07d8fec0242cc09e920f))
* **all:** cleanup ([5acd626](https://github.com/dsebastien/concept-cards/commit/5acd62691b8aa31763708d2dbfe79ad196084352))
* **all:** initial version ([07b2ebd](https://github.com/dsebastien/concept-cards/commit/07b2ebdc96f6d15f74ef4c1b9102574293f3a97c))

### Bug Fixes

* **all:** fixed bug ([52cff11](https://github.com/dsebastien/concept-cards/commit/52cff11f062525dbac31cf34551f93d312d2eb76))
