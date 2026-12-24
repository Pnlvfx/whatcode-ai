## [2.12.0](compare/%40whatcode-ai%2Fsdk%402.11.0...%40whatcode-ai%2Fsdk%402.12.0) "@whatcode-ai/sdk" (2026-12-24)

### Bug Fixes

* stop printing 304 as error f11d8d5

## [2.11.0](compare/%40whatcode-ai%2Fsdk%402.10.0...%40whatcode-ai%2Fsdk%402.11.0) "@whatcode-ai/sdk" (2026-12-23)

## [2.10.0](compare/%40whatcode-ai%2Fsdk%402.9.0...%40whatcode-ai%2Fsdk%402.10.0) "@whatcode-ai/sdk" (2026-12-17)

## [2.9.0](compare/%40whatcode-ai%2Fsdk%402.8.3...%40whatcode-ai%2Fsdk%402.9.0) "@whatcode-ai/sdk" (2026-12-09)

### ⚠ BREAKING CHANGES

* requires Node.js 22.12 or newer and hono ^5.0.0

### Features

* migrate to hono 5 caf9de4

## [2.8.3](compare/%40whatcode-ai%2Fsdk%402.8.2...%40whatcode-ai%2Fsdk%402.8.3) "@whatcode-ai/sdk" (2026-11-19)

### Features

* add configurable tailscale https port 47c5eec
* use new tailscale client b8cfdf9

## [2.8.2](compare/%40whatcode-ai%2Fsdk%402.8.1...%40whatcode-ai%2Fsdk%402.8.2) "@whatcode-ai/sdk" (2026-11-15)

### Features

* auth check now run on all routes d798a8c

### Bug Fixes

* do not print pair instructions if already paired once 2231eea
* windows workaround part 3 b8ded2a

## [2.8.1](compare/%40whatcode-ai%2Fsdk%402.8.0...%40whatcode-ai%2Fsdk%402.8.1) "@whatcode-ai/sdk" (2026-11-13)

### Bug Fixes

* better windows workaround 9fb8380

## [2.8.0](compare/%40whatcode-ai%2Fsdk%402.8.0-canary.0...%40whatcode-ai%2Fsdk%402.8.0) "@whatcode-ai/sdk" (2026-11-13)

### Features

* migrate relay client to hc f0f0b5d

### Bug Fixes

* **sdk:** fall back to the bundled opencode binary when the default lookup fails f065aa7
* vendor on windows a6ee210

## [2.8.0-canary.0](compare/%40whatcode-ai%2Fsdk%402.7.0...%40whatcode-ai%2Fsdk%402.8.0-canary.0) "@whatcode-ai/sdk" (2026-11-10)

### Features

* **experimental:** allow scheduling a prompt c40eef4

### Bug Fixes

* desplop f08243b

## [2.7.0](compare/%40whatcode-ai%2Fsdk%402.6.0...%40whatcode-ai%2Fsdk%402.7.0) "@whatcode-ai/sdk" (2026-11-02)

### Features

* add opencode tunnel support and global configs fe65ff2

## [2.6.0](compare/%40whatcode-ai%2Fsdk%402.5.0...%40whatcode-ai%2Fsdk%402.6.0) "@whatcode-ai/sdk" (2026-11-01)

### ⚠ BREAKING CHANGES

* rename apn events, add question event notifications, do not forward on viewed sessions

### Features

* **experimental:** add pty and git capabilities b1c7005
* rename apn events, add question event notifications, do not forward on viewed sessions d9f49bd

## [2.5.0](compare/%40whatcode-ai%2Fsdk%402.4.0...%40whatcode-ai%2Fsdk%402.5.0) "@whatcode-ai/sdk" (2026-10-21)

### ⚠ BREAKING CHANGES

* password is now required, start no longer prints the QR code, use whatcode pair

### Features

* require a password and add the pair command 2bbc1cd
* **sdk:** add bun support adef585

### Bug Fixes

* wrong status code on pair f5a3490

## [2.4.0](compare/%40whatcode-ai%2Fsdk%402.3.0...%40whatcode-ai%2Fsdk%402.4.0) "@whatcode-ai/sdk" (2026-10-19)

### Bug Fixes

* store initializer 6bd53e5

## [2.3.0](compare/%40whatcode-ai%2Fsdk%402.2.0...%40whatcode-ai%2Fsdk%402.3.0) "@whatcode-ai/sdk" (2026-10-17)

### Bug Fixes

* handle sse capture errors greacefully 04fe5f7

## [2.2.0](compare/%40whatcode-ai%2Fsdk%402.0.0-canary.27d6dc2...%40whatcode-ai%2Fsdk%402.2.0) "@whatcode-ai/sdk" (2026-10-13)

### Features

* jo eb48125

## [2.0.0-canary.27d6dc2](compare/%40whatcode-ai%2Fsdk%402.0.0-canary.5abd559...%40whatcode-ai%2Fsdk%402.0.0-canary.27d6dc2) "@whatcode-ai/sdk" (2026-10-12)

### Bug Fixes

* oc 2.0.27 27d6dc2

## [2.0.0-canary.5abd559](compare/%40whatcode-ai%2Fsdk%402.0.0-canary.e25fb30...%40whatcode-ai%2Fsdk%402.0.0-canary.5abd559) "@whatcode-ai/sdk" (2026-10-08)

### Features

* return opencode endpoint 5abd559

### Bug Fixes

* auth 90c2bfb

## [2.0.0-canary.e25fb30](compare/%40whatcode-ai%2Fsdk%401.30.0...%40whatcode-ai%2Fsdk%402.0.0-canary.e25fb30) "@whatcode-ai/sdk" (2026-10-08)

### Features

* **breking:** opencode 2 support db446a2
* **experimental:** move apn_token on server 21c08d4
* move project override on his own route f7d2f74
* remove deprecated notification tracker and replace it with built in methods 85134c2
* **server:** override projects sort 931ca62

### Bug Fixes

* account delete 3ae3714
* add api prefix on session route 0435e0b
* auth bd38478
* auth c43ea38
* do not send notification if another client mark the session as viewed e25fb30
* exclude tailscale private ip range fcdc587
* improve backoff logic on event subscriptiion 416474e
* project router endpoint 341527b
* simplify apn notification da5ffe2
* vendored deps mismatch 8593837

## [1.30.0](compare/%40whatcode-ai%2Fsdk%401.29.0...%40whatcode-ai%2Fsdk%401.30.0) "@whatcode-ai/sdk" (2026-09-24)

### Bug Fixes

* missing wrapper on notification tracker 704fba4
* tailscale logger 1e6c4cd
* throw if server is already running 6a9f17f

## [1.29.0](compare/%40whatcode-ai%2Fsdk%401.28.0...%40whatcode-ai%2Fsdk%401.29.0) "@whatcode-ai/sdk" (2026-09-16)

### Bug Fixes

* remove unused endpoint and improve notifications 3c1e478
* **security:** enforce WHATCODE_PASSWORD on all routes by using global scope for onBeforeHandle 0203864

## [1.28.0](compare/%40whatcode-ai%2Fsdk%401.27.0...%40whatcode-ai%2Fsdk%401.28.0) "@whatcode-ai/sdk" (2026-08-30)

### Bug Fixes

* copy eb7568f
* elysia bug db99967
* release token 16082bc

### Performance Improvements

* improve 9c26c81

## [1.27.0](compare/%40whatcode-ai%2Fsdk%401.26.0...%40whatcode-ai%2Fsdk%401.27.0) "@whatcode-ai/sdk" (2026-08-23)

### Bug Fixes

* version check silently skipped e9d1685

## [1.26.0](compare/%40whatcode-ai%2Fsdk%401.25.0...%40whatcode-ai%2Fsdk%401.26.0) "@whatcode-ai/sdk" (2026-08-22)

## [1.25.0](compare/%40whatcode-ai%2Fsdk%401.24.0...%40whatcode-ai%2Fsdk%401.25.0) "@whatcode-ai/sdk" (2026-08-22)

### Bug Fixes

* docs command and improve perf 7d732c1
* double notification on error 16fbde4
* race on env loading 10955fd

## [1.24.0](compare/%40whatcode-ai%2Fsdk%401.23.0...%40whatcode-ai%2Fsdk%401.24.0) "@whatcode-ai/sdk" (2026-08-13)

### Features

* reduce complexity and align cli and sdk bbbd6e1

## [1.23.0](compare/%40whatcode-ai%2Fsdk%401.22.0...%40whatcode-ai%2Fsdk%401.23.0) "@whatcode-ai/sdk" (2026-08-05)

## [1.22.0](compare/%40whatcode-ai%2Fsdk%401.21.1-canary.9ca4a38...%40whatcode-ai%2Fsdk%401.22.0) "@whatcode-ai/sdk" (2026-08-05)

## [1.21.1-canary.9ca4a38](compare/%40whatcode-ai%2Fsdk%401.21.0...%40whatcode-ai%2Fsdk%401.21.1-canary.9ca4a38) "@whatcode-ai/sdk" (2026-08-02)

### Bug Fixes

* better error handling c85f398
* **breaking:** issues while writing and reading on store, better error handling and trusted results 253d901
* double notification fire on error (again) 943e81c
* improve notification tracker 8c2a964

## [1.21.0](compare/%40whatcode-ai%2Fsdk%401.20.0...%40whatcode-ai%2Fsdk%401.21.0) "@whatcode-ai/sdk" (2026-07-23)

### Features

* enable notification tracker under a feature flag 77ded2e
* enable notification tracker under feature flag 1117eed
* improve error handling 4f74633

### Bug Fixes

* bad imports 81e3d0c
* lock notification earlier to prevent race 2c808a7

## [1.20.0](compare/%40whatcode-ai%2Fsdk%401.19.0...%40whatcode-ai%2Fsdk%401.20.0) "@whatcode-ai/sdk" (2026-07-16)

### Features

* add --version command and improve notification tracker fe5513b
* add experimental event tracker 878afd5

### Bug Fixes

* add notfication-store on reset db23a70
* update notifier log 66f2c7f

## [1.19.0](///compare/@whatcode-ai/sdk@1.17.0-canary.87a78fe-canary.8a2618b-canary.30d09ee-canary.f852dcf...@whatcode-ai/sdk@1.19.0) "@whatcode-ai/sdk" (2026-06-27)

## [1.17.0-canary.87a78fe-canary.8a2618b-canary.30d09ee-canary.f852dcf](///compare/@whatcode-ai/sdk@1.17.0-canary.87a78fe-canary.8a2618b-canary.30d09ee...@whatcode-ai/sdk@1.17.0-canary.87a78fe-canary.8a2618b-canary.30d09ee-canary.f852dcf) "@whatcode-ai/sdk" (2026-06-27)

### Bug Fixes

* forward cleanup b93f446
* notifications loop e89e490
* properly clean up expired apn tokens dcbf5d1

## [1.17.0-canary.87a78fe-canary.8a2618b-canary.30d09ee](///compare/@whatcode-ai/sdk@1.17.0-canary.87a78fe-canary.8a2618b...@whatcode-ai/sdk@1.17.0-canary.87a78fe-canary.8a2618b-canary.30d09ee) "@whatcode-ai/sdk" (2026-06-21)

## [1.17.0-canary.87a78fe-canary.8a2618b](///compare/@whatcode-ai/sdk@1.17.0-canary.87a78fe...@whatcode-ai/sdk@1.17.0-canary.87a78fe-canary.8a2618b) "@whatcode-ai/sdk" (2026-06-20)

### Bug Fixes

* apn not working on new store cbc6017
* apn not working on new store 52d8ca1

## [1.17.0-canary.87a78fe](///compare/@whatcode-ai/sdk@1.17.0...@whatcode-ai/sdk@1.17.0-canary.87a78fe) "@whatcode-ai/sdk" (2026-06-19)

### Features

* add hostname support a6200a2
* add opencode version check and warn 55370e6
* add token f2d1c57
* add user auth d4a1c37
* cleaning up and end elysia migration d894f67
* enhance account pairing, improve security and stability 99e59a3
* **eslint:** disallow v1 imports 484a08a
* experimental test acd70ee
* migrate to elysia c28f7b8
* scope opencode client, and  use opencode client to check health 8cb58cf
* use undici for proxying 42a614a

### Bug Fixes

* auth mw ad570f0
* close opencode on exit 261e27c
* do not use hostname as ip 87a78fe
* prevent double notification on error c7fef89
* some tweaks on the user 5513c1f
* tweak some routes 7b3b205

## [1.17.0](///compare/@whatcode-ai/sdk@1.16.0...@whatcode-ai/sdk@1.17.0) "@whatcode-ai/sdk" (2026-06-10)

### Features

* migrate to zod mini 89c2416

### Bug Fixes

* lints 8b0c9cd

