# 収録物の完全性一覧

READMEに記載した目的・採否を補足する。SHA-256は保存バイトのハッシュ。圧縮内も原ファイルのバイト列である。

## 格納ファイル（README自身と本一覧を除く）

| パス | bytes | SHA-256 |
|---|---:|---|
| `data/scatter-geometry.tar.xz` | 2,652,644 | `5a4a5028ee9a6f9d00504717e0a512feb3a748ffb1c07f6757192c08d5a935d2` |
| `data/scatter_candidates.json` | 5,334 | `9db9fdbf86c533d5fbe0a4e9386b2adc7bbc0f69fc64714aac98b064f056b9d2` |
| `data/vehicle-meshes.tar.xz` | 247,376 | `28788fb081a34fdec8d3397726a64908a1d0a770396fcf2717655150faa4216f` |
| `repro/validation-tools.tar.xz` | 39,900 | `69d23c801f11448d65d9bbc1abbae38be27638037a8eb177746bb3474f3d399e` |
| `repro/working-copies.tar.xz` | 1,540,180 | `60ff9d164e2f0be6e9cb8a8385743930cfffae9b5003ea2534c24efd06acc5bb` |
| `screenshots/image(20261224-105042).webp` | 11,636 | `d6ca160518584bcf80f6f9fc25a0d8688ae9b79302eb82275cb7d6c871bc545b` |
| `screenshots/image(20261224-105156).webp` | 138,498 | `f674f40317a291f8f046d8e30ff74fac43bde0a6d2d4b8811a32fa2f0ff4c072` |
| `screenshots/image(20261224-105750).webp` | 44,782 | `dc21c037e39a132d0bf50aa01f606c31aa45fe7e173aa3748facf689c3e6ed46` |
| `screenshots/image(20261224-110519).webp` | 84,886 | `04ff7c946971b3c8c21bb1aeb6182ca96cce65bd2693b969dceef711dbe8dd0c` |
| `screenshots/image(20261224-110639).webp` | 31,562 | `f1792d8111d6bd3c73652f343ba8726452ebef2e7e60e08bf4a4cb72685d3126` |
| `screenshots/image(20261224-115001).webp` | 5,692 | `2ab61f3e98328ffd0a9afe86148f0f3312284b4201486bcc088820bcb72f348b` |
| `screenshots/image(20261224-115407).webp` | 4,482 | `4ccc65f34475ddd0d219914cb952e7028ac68a8061054de391c97365295deeb5` |
| `screenshots/image(20261224-121326).webp` | 34,104 | `a0084d7bee166de06742f770edc5f31a4ffc8a8b82f45420f1028463dec45e10` |
| `screenshots/image(20261224-123403).webp` | 63,006 | `03d459adf877322760f363f3f7f484be478fcbfb90e770c96482b51d7d250188` |
| `screenshots/image(20261224-123807).webp` | 18,920 | `158b38334cde453c0f832dd9bb8d4e08fee86d20616ea387bc72f22519783b1d` |
| `screenshots/image(20261224-124125).webp` | 17,138 | `8984ff92b4b8d397299ea14d2c6f013c1ec2695225ac7aa1e76cb244a031f337` |
| `screenshots/image(20261224-124610).webp` | 28,622 | `2b7f25bdc94156629c2215d2b7a9aa315c4a496dcef7c39cddd7c4ac67353e9e` |
| `screenshots/image(20261224-125009).webp` | 63,510 | `488a3f53a9a0d88c6644de6aee9acda2cf87d27ae572a4477c4f6a8e69cb2a31` |
| `visuals/car_preview.png` | 20,509 | `a4f9567465841dcc3e0216ff416aac0329b2cf035343ad46c90fa8915522296c` |
| `visuals/car_side_preview.png` | 19,475 | `266e90acf798be158bc0f43f34505aec320e41d4f02b9d88fb5d1abb7eec3aa5` |

## data/scatter-geometry.tar.xz

| 原ファイル | 対応版 | 目的 | 状態 | bytes | SHA-256 |
|---|---|---|---|---:|---|
| `scatter_static_positions.bin` | v0.34.0–1 | 散乱光解析用の静的頂点座標 | 検討 | 20,953,368 | `00cd02d823c33c16c0fd2d0ccee7b3510f6737f68eb7743a507227e0cc51cdff` |

## data/vehicle-meshes.tar.xz

| 原ファイル | 対応版 | 目的 | 状態 | bytes | SHA-256 |
|---|---|---|---|---:|---|
| `car_models.json` | v0.33.2–3 | 前後造形の比較メッシュ／プレビュー | 修正前後比較 | 3,920,072 | `e0ef9b12eeea3467944f0bb40c99d5228d80242250b07bdcb71a4e761f9d918d` |
| `car_side_models.json` | v0.35.2–3 | 側面造形の比較メッシュ | 修正前後比較 | 8,212,216 | `540e4a245e02124399f85e27914b232075c3531bf7a6069fe131cf9f44b4806f` |
| `preview_car.html` | v0.33.2–3 | 前後造形の比較メッシュ／プレビュー | 修正前後比較 | 3,921,945 | `53b18c67d9dba33a6d876e9f7383944ce7b4a8fda6813b6b12c0443e224c09a5` |

## repro/validation-tools.tar.xz

| 原ファイル | 対応版 | 目的 | 状態 | bytes | SHA-256 |
|---|---|---|---|---:|---|
| `capture_scatter_scene.cjs` | v0.34.0–1 | 頂点・視点抽出 | 検討・検証記録（旧版・失敗を含む） | 3,921 | `7b3839bedcb1cbea0fb91187863a3007c58651d8c9032f920f971bdd131832e7` |
| `mock.cjs` | v0.31.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,958 | `018e5946ce37ed68f53bf1026cbabfdab1bf6be223646d9eba643af19f6316d7` |
| `mock_acfix.cjs` | v0.34.2 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 5,061 | `375c5bff569cfdbd1778449958f6446d8700fab814fe0ea45d0bca54eca863b5` |
| `mock_bloom.cjs` | v0.32.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 3,830 | `081592852f1c46aeed38921cf5ce0ce5284f05dcad40a76c8264f91778f44718` |
| `mock_east.cjs` | v0.32.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 4,870 | `9f763f13f4a8f3a7fb55590716f7cce274b550f6d36ce366ca032ffe290b243b` |
| `mock_east_final.cjs` | v0.32.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 5,292 | `152d84553aa0888a6147122b110719af1f1a4375e877c16df75803e7a4708227` |
| `mock_equal.cjs` | v0.31.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 3,008 | `c1a7f91dcadc322982e4270c65aa61a71647c281af7f656e59a0f57493d22f13` |
| `mock_finalopt.cjs` | v0.35.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 5,394 | `896976c2e57ad09ec0d4cc10c678d4d541151be542d0665e305bb89d49310a99` |
| `mock_halo.cjs` | v0.33.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 4,475 | `de1cb19316354b786d0610d142a3cdc2f27f868699aebd436a5afffa97096691` |
| `mock_human_scale.cjs` | v0.35.4–5 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 3,579 | `c915cf7de4018722153cc641095751289984d48644f566553a8c156a9eba17ee` |
| `mock_night.cjs` | v0.33.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 5,230 | `83742270fd63fa37f885a7f87f0aeb3bd4259d8d3dfc84a23d5f6c35c615c422` |
| `mock_public_hud.cjs` | v0.35.6 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 4,066 | `f219555b536fb1f94762d98748a783527db750661f927258c793a97b77699ee4` |
| `mock_reverse_backdrop.cjs` | v0.35.3–4 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 4,080 | `3c939a00bca7ab103a3532f8f96e1464cc6f7d13f292d8d0e676abc6e9f3286e` |
| `mock_scatter.cjs` | v0.34.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 4,532 | `47e848907e02869f4b4f0f5fe996cf5684ecab08c0f2edd3387a3910844d684a` |
| `mock_scatter_boost.cjs` | v0.34.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 5,069 | `555dea5a605bbf4d2e80b0f476df545e797b9a6ce417975e28a331f16cb011a5` |
| `mock_station_spawn.cjs` | v0.35.2 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 3,542 | `4296340d203d370f776b2130a6cc79653af0379f640677a14f823e3feed3b167` |
| `mock_streetlight.cjs` | v0.35.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 5,778 | `0447ecb5f730e74948633050cb20b6522aa5a40f9f6db192b80148264df65cc0` |
| `mock_vehicle_side.cjs` | v0.35.2–3 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 3,679 | `80d7ecac740886c60449810aa68c18fca212c881cd38d082f5d81ec5f7d3f336` |
| `preview_car.cjs` | v0.33.2–3 | 比較レンダー生成 | 検討・検証記録（旧版・失敗を含む） | 3,294 | `291a0c856448389553aadd1a190be4329defe375a72b2dba0139628a1f462230` |
| `preview_car_side.cjs` | v0.35.2–3 | 比較レンダー生成 | 検討・検証記録（旧版・失敗を含む） | 1,466 | `1131dc6229f20cf929ba7ae6841f703d96edd3cb1e779b31aa3aa47526b69bab` |
| `test_cap.cjs` | v0.33.2 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,845 | `8819fb02e5c817f64ddfd68914e059af7e81f5e0476e1a863afc0a655ba10944` |
| `car_render.py` | v0.33.2–3 | 比較レンダー生成 | 検討・検証記録（旧版・失敗を含む） | 2,904 | `4ae8af8b925489589d48ba21a7c80882339fce5172d9747f0eeb9d22b50240b9` |
| `car_side_render.py` | v0.35.2–3 | 比較レンダー生成 | 検討・検証記録（旧版・失敗を含む） | 2,914 | `0eec209f29851e14d1ec14e8c628ea6d04e7daffa5a8ee5dd8ca7f856ede8799` |
| `patch_bloom.py` | v0.32.0 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 13,026 | `5e0a754498bcaee6666755755a8a3a512c2638b5e464c15f5a4ce472fbfd7cd4` |
| `patch_car_doors.py` | v0.35.3 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 6,485 | `adfd7cfe70f117414a322e5e848becc6f346016fbbecf0a7a770c1617c3ef664` |
| `patch_carstyle.py` | v0.33.2–3 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 6,520 | `39ef1110596d362268f826113faba4118627195f4380e383af7e83a69c7b0093` |
| `patch_east.py` | v0.32.0–1 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 6,760 | `27a8d13229501e380a343b74b243e9266e656c3a03ef28df735ca44439f96958` |
| `patch_halo.py` | v0.33.0 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 8,602 | `c484ad467837a3c6377e3856370b38084c755c930b983a5e71c4e8fdb80b84b2` |
| `patch_night.py` | v0.33.1 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 6,392 | `95881351d50e5d4dd5009cde0dc00b5de184bf6abf1a7cb194ce1de93a4b671c` |
| `patch_scatter.py` | v0.34.0–1 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 8,961 | `54e87ad9e12b51fa38f3d22dd6fc370b506adad3a9a77ad0096b4d03f9d5838e` |
| `patch_scatter_boost.py` | v0.34.1 | パッチ実装 | 検討・検証記録（旧版・失敗を含む） | 4,044 | `86c1e8b063bcaf84a42e704962320885e5aa31e8a6a4a1d84b8f11719c055d0a` |
| `verify_bloom_gl.py` | v0.32.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,847 | `9507c8e2ff66f20c92afac3a33c38658bb452a57d0ed951da31919d1251952e0` |
| `verify_bloom_pixels.py` | v0.32.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 6,278 | `1ccf6e71ee49565b9fe6bf8e5da26a4a4b4f6894d157a6ab1b73b4c20a2778b4` |
| `verify_car_side_gl.py` | v0.35.2–3 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,888 | `8ee223ed1766efd1373892b15c20be28bdb4a645c63a8dc30a72668bb50da5df` |
| `verify_finalopt_gl.py` | v0.35.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,884 | `fe646df4ffc41e56333fc87d4284c82d62371a7ff0785b6130d0feb749987612` |
| `verify_gl.py` | v0.31.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,644 | `7b2de76f16de13a7ea251ec6b6d08567efedf5146072845d31ba9b4e4c1fc4e5` |
| `verify_halo_pixels.py` | v0.33.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 7,115 | `ca2c6f05c556ddf56c344bbadcaf25eacd0c629c75861914a0e6612a811dd780` |
| `verify_night_gl.py` | v0.33.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,847 | `2ac56fbff5a02dd44f3017415e37bda9385e23056119bd6e3f15fc196384a51c` |
| `verify_scatter_boost_gl.py` | v0.34.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,889 | `410c12f1ab133637f45be53efc2d71b8ba8a5faf2b694a438ae3c071a5048ce4` |
| `verify_scatter_boost_pixels.py` | v0.34.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,571 | `dfe30314da1bbf4f46823d7a470dc032bf768d5f7196f66badfd5554e1983c5e` |
| `verify_scatter_gl.py` | v0.34.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,883 | `d657588ed5ca7ff86b31fed082a9e8eba728becbef2131c59f3b1c038ef79aaf` |
| `verify_scatter_pixels.py` | v0.34.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,412 | `4147fc2a45d88505a617927dd33f831b27adf41a3c3b59d924ab328ed801bb95` |
| `verify_streetlight_gl.py` | v0.35.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 2,887 | `e9e97fb67153e33c1e243cdbb68fd057cfd971a9dead9ecbec113c5ec7ed16c2` |
| `verify_streetlight_pixels.py` | v0.35.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,114 | `4709a3b16da7581aa7fce5c3a47e3ad41a237a05bfc800a15fb036556397ebe0` |
| `verify_wheel_rotation.py` | v0.35.3 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,410 | `4e1d254a831506ba8fb2d19ca9bccc0482fe55a0475824148fe8c63592bcb20f` |
| `east.log` | v0.32.0–1 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 1,058 | `75b35eb7ae4efb8c092d38dac0247fa80ad5276e45494b65918e2498a6b7ff80` |
| `east_final.log` | v0.32.0–1 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 1,342 | `f82a9e7bf2dfdd22bded4a1a98e9a8cedcbfb06864cad5e38ec5ab4b203bc0ac` |
| `east_final2.log` | v0.32.0–1 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 1,342 | `5a34dd4af059a9e592a328a8ad33b22082ae5f856ecdbfe9a39208bbff6118e1` |
| `human_scale.log` | v0.35.4–5 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 479 | `ad6859ac5b209ecccbf48931b97dffd08dc2562956ffe37ee5a99953c6611e7a` |
| `mock.log` | v0.31.0 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 900 | `b7bbcbb62e5493ba76b1e92a03c483aa2840b859a5b1b976d2f153cb9d44f650` |
| `mock_halo.log` | v0.33.0 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 521 | `080254810a69feefa8ca80e992e765a120bec8c6f1379cc0a9230be963435969` |
| `old_east.log` | v0.32.0–1 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 211 | `7625e5eb13b38e7fb7920770cb176ba69d8dccad052cd5073c5884e5ad3df1ad` |
| `public_hud.log` | v0.35.6 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 122 | `2c70328e0df9208ee3071a35dca52142f3b88d5dcab3ad2e0b59a8628bce646c` |
| `reverse_backdrop.log` | v0.35.3–4 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 611 | `de8531526bd439ad11c3d3601b2ef7b364c997c98ec4d0aad35a7b98ce605deb` |
| `reverse_backdrop_final.log` | v0.35.3–4 | 模擬・GLES等の検証ログ | 検討・検証記録（旧版・失敗を含む） | 1,410 | `4bf5906e194020f650882649dc0428682a7f974a348c4bb0d607883baf12d437` |
| `delta_354.json` | v0.35.4 | 修正差分 | 検討・検証記録（旧版・失敗を含む） | 7,392 | `36103883fcc0d7338a3cd3bd1380b4213d1ec2277ed9e77ea67d4a5d66326d65` |
| `delta_355.json` | v0.35.5 | 修正差分 | 検討・検証記録（旧版・失敗を含む） | 6,561 | `ce2ba4d53ebef83f3a09cf959c1c20c7bac6e37ce99c1c1b87da57415e3e1fc9` |
| `delta_356.json` | v0.35.6 | 修正差分 | 検討・検証記録（旧版・失敗を含む） | 12,317 | `0d6bf3448c293cc8e4956a3cf62c4c7b7f2276eed0b84d665b883e7a64e35cfe` |

## repro/working-copies.tar.xz

| 原ファイル | 対応版 | 目的 | 状態 | bytes | SHA-256 |
|---|---|---|---|---:|---|
| `koganecho_v0.31.0.html` | v0.31.0 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,125,080 | `f884bac701345b3cfc48a5eba343958c422ab943c84ddb3189807de56bb204e1` |
| `koganecho_v0.32.0.html` | v0.32.0 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,133,510 | `755d6c7c89d8f53659aced94f929170da0e1c3734117c922d08418fa734a68d7` |
| `koganecho_v0.32.1.html` | v0.32.1 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,138,375 | `883ab93402d9ddf19683a029c18663bc85eb66f5dede6a8c6c80d77981c23ff4` |
| `koganecho_v0.33.0.html` | v0.33.0 | 実装作業コピー（内蔵素材を含む） | 部分採用・夜間再調整 | 1,140,978 | `396b6f4cf38367dbedc0ef84c780d6917e2b7930331f4122ec85cda66653552e` |
| `koganecho_v0.33.1.html` | v0.33.1 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,144,700 | `28325f8203641572307793af41adaf015723bcdf46de22ef18c7aef12487e217` |
| `koganecho_v0.33.2.html` | v0.33.2 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,144,936 | `77d0bdba9a3ecad72c155ba15d6598cbf3a75be9f6bd887d2fdffc9724a64f2c` |
| `koganecho_v0.33.3.html` | v0.33.3 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,147,847 | `876eb013a281162480a7abb896cafe8260d15a14792363bd37355c3dc61827b6` |
| `koganecho_v0.34.0.html` | v0.34.0 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,155,364 | `75b35f0f3080caa185efff238baf56ae7f0fb4aa9be7193d31c0a41522ee9965` |
| `koganecho_v0.34.1.html` | v0.34.1 | 実装作業コピー（内蔵素材を含む） | 比較強度案・既定不採用 | 1,156,374 | `461eb81cc44a97add200a11e84a588bed7ed5f67be4cbc595d75887ed2646512` |
| `koganecho_v0.34.2.html` | v0.34.2 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,156,849 | `07511e8f01833892bf3b7856df746ea747540e14ab14cd5daed6171a057ebf8c` |
| `koganecho_v0.35.0.html` | v0.35.0 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,158,100 | `1bc4244c13a5be248f388151d5f8544bd25fc41dfed923381a4832f03ca47903` |
| `koganecho_v0.35.1.html` | v0.35.1 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,158,559 | `bf3b9916bebb23e04302851e148f767b3c59a056f05c02ca6744a55a8cba485b` |
| `koganecho_v0.35.2.html` | v0.35.2 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,158,812 | `4779211582161f899927fcd855e38a0f8d7dcf1d118a341fb11f27ca32369e55` |
| `koganecho_v0.35.3.html` | v0.35.3 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,161,570 | `c87e6bcbfaa0efde4a0fa5fb0194133b71bc2382e60261f31e1b2e31db1c7b03` |
| `koganecho_v0.35.4.html` | v0.35.4 | 実装作業コピー（内蔵素材を含む） | 背景採用／1.98m案撤回 | 1,163,145 | `16dc157673da87e9fa5800e4eba4d8638855b2ee9d0efcfd0b618eb4dbd38d47` |
| `koganecho_v0.35.5.html` | v0.35.5 | 実装作業コピー（内蔵素材を含む） | 作者校了 | 1,163,236 | `6128e2884f9eceeb3d374f8c84d515536d195f62b6e87e838aa6761e45eeda92` |
| `koganecho_v0.35.6.html` | v0.35.6 | 実装作業コピー（内蔵素材を含む） | 採用過程 | 1,164,875 | `cf1b8bb21c7f1c0d13f865b5f643d31002752204d8620ca730a2c95b527ace8e` |
| `koganecho_v0.35.7.html` | v0.35.7 | 実装作業コピー（内蔵素材を含む） | 公開採用 | 1,164,717 | `7a4aac25572b5610f769cf5409e81a666a9e558e91dde78e37695c12b7bbc194` |
| `test_acfix.js` | v0.34.2 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,148,429 | `301813b630e0e1b854f8a5dec393eefef2121daa9f7f89d097652ada97904b7b` |
| `test_bloom.js` | v0.32.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,126,088 | `8e565c5f6554afc0dcb71a455308823aeb5021a60e256c8bc5d255ac5ba855de` |
| `test_carfix.js` | v0.33.2 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,136,909 | `aa24abdd07f74ddf2335f9f36b68be19c62dd242af0f5cab185361f185174d18` |
| `test_carstyle.js` | v0.33.2–3 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,139,820 | `1a63282103eef4af9e54e403d230cdf0ea97d09699dad078bef59dd6bd34384c` |
| `test_east.js` | v0.32.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,130,698 | `08c6f97105e0368d42e0cd3487b405b6494b1194f720e8d269712bd7b825ab3f` |
| `test_east_final.js` | v0.32.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,130,808 | `0ed8ba0c9264c983a894f292492a39679266929f2e91a381f77b7b04e15129b5` |
| `test_east_final2.js` | v0.32.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,130,862 | `1199233ede688b6f61bbefef5ec3de1a793f76bf10029d6103ff0d63f00602b1` |
| `test_finalopt.js` | v0.35.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,149,381 | `eca66f3fc23f4e0d063883147eacc1682d251d383bfaea0cac09c8c107a27186` |
| `test_halo.js` | v0.33.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,133,201 | `4e7e433e12a7b1f67de70dc61c418fb3182c84ee8b74b0266ed7ee3bab9c1006` |
| `test_human_scale.js` | v0.35.4–5 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,154,517 | `7920e72b251d443d8290b43aa2e3a4769205b133d20096a72f4495f6d424d2b3` |
| `test_night.js` | v0.33.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,136,673 | `29b2a8114fcc922905a4ad50a8e5c11fb19c9e21aad2edfaf8bd4c9fb362f18a` |
| `test_no_reticle.js` | v0.35.7 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,155,043 | `dcc56f2c13eb1fa2b726468a70be2856cc9d8c63e36f0b8469cb5a21ab2c8261` |
| `test_public_hud.js` | v0.35.6 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,155,057 | `c589f8a5d912c8622aaf6bfafb0e8a64d96627bdd1cc52ee016ab82b63df8d91` |
| `test_reverse_backdrop.js` | v0.35.3–4 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,154,426 | `bb7aa21e1766383f22a1c8fae25682a2ab65cac67a9529150e5ec7af31a1bc0c` |
| `test_scatter.js` | v0.34.0–1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,147,180 | `68994b330d1f6d5640c120ca20290f241443dfd0e22723ddb5e158f37c2eb28f` |
| `test_scatter_boost.js` | v0.34.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,147,954 | `bdd24c7e5019edb1bc3fabd3b3c884caee73154e2a7848e58eb87ecd2d6fabf9` |
| `test_script.js` | v0.31.0 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,117,816 | `4ce520a0192cee0aa487b615f4bebb2e271e8b4e1eb691655da97a1835a4eebd` |
| `test_station_spawn.js` | v0.35.2 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,150,093 | `0ca7537b8ba33f57fedc06a74cdc6048beb91f6de443002caec6fe9a594ba8aa` |
| `test_streetlight.js` | v0.35.1 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,149,840 | `55169cdefbefc58bb70d4f6a14f2a118310ee408252fb36772b9947d532ef332` |
| `test_vehicle_side.js` | v0.35.2–3 | 検証用スクリプト | 検討・検証記録（旧版・失敗を含む） | 1,152,851 | `725e71dcff03a1e32d5f0b7900e803aecdf0960a38cddc762039c30f50306809` |
