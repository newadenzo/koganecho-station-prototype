# 黄金町1996 — Phase 01 制作素材アーカイブ

対象: 初期空間構築〜 v0.12.0。2026-12-24制作、2026-12-26整理。
基準コミット: [v0.12.0](https://github.com/newadenzo/koganecho-station-prototype/commit/6cfef4e1309d90ff4e7c1665aea8e8b2799ea92c)。
このブランチは初期版の保存用。本番 main/Pages の変更ではない。
すべてAIによる生成素材であり、1996年当時の実写資料ではない。Google Maps/Street Viewその他の外部写真や利用者提供スクリーンショットは収録しない。
生成原画は同じ画素寸法のWebP品質90で再符号化した鑑賞用保存版（PNG原本とバイト同一ではない）。ランタイム素材は該当版HTMLから抽出したバイト同一データ。

## 生成ラフ・原画

|資料|使用・検討内容|対応版|
|---|---|---|
|[four-view-concept.webp](concept/four-view-concept.webp)|初期の4視点コンセプト。駅・鉄橋、路地アーチ、駅舎・パチ屋、交差点。参考・方向性決定用（歴史写真ではない）。|初期〜v0.12.0|
|[atlas-neutral-01.webp](textures/source/atlas-neutral-01.webp)|アスファルト、コンクリート、外壁タイル、緑色鋼材。生成原画の原寸WebP保存。|v0.11.0|
|[atlas-neutral-02.webp](textures/source/atlas-neutral-02.webp)|歩道、駅レンガ、シャッター、モルタル。生成原画の原寸WebP保存。|v0.11.0|
|[atlas-weathered-01.webp](textures/source/atlas-weathered-01.webp)|汚れを強めた路面、コンクリート、タイル、緑色鋼材。生成原画の原寸WebP保存。|v0.10.0、v0.12.0|
|[atlas-weathered-02.webp](textures/source/atlas-weathered-02.webp)|汚れを強めた歩道、レンガ、シャッター、モルタル。生成原画の原寸WebP保存。|v0.10.0、v0.12.0|

## 実際に埋め込んだ素材

|資料|対応版|用途|
|---|---|---|
|[atlas-neutral-01.webp](textures/runtime/atlas-neutral-01.webp)|v0.11.0|HTML内WebPアトラスのバイト同一抽出|
|[atlas-neutral-02.webp](textures/runtime/atlas-neutral-02.webp)|v0.11.0|HTML内WebPアトラスのバイト同一抽出|
|[atlas-weathered-01.webp](textures/runtime/atlas-weathered-01.webp)|v0.10.0、v0.12.0 (同じ画像バイト)|HTML内WebPアトラスのバイト同一抽出|
|[atlas-weathered-02.webp](textures/runtime/atlas-weathered-02.webp)|v0.10.0、v0.12.0 (同じ画像バイト)|HTML内WebPアトラスのバイト同一抽出|

## 原画PNGの照合用SHA-256

- concept/four-view-concept.webp: `a7a54e308b439da971b31eeb05d6a19ad748a10dc50eee0f5af15594a06f56cc`
- textures/source/atlas-neutral-01.webp: `5f8104ccb08fc3f1ed622e7bad7cbc0cd6ebf06477d3171c74a04b9c15d85df1`
- textures/source/atlas-neutral-02.webp: `6c8ef46064effb1fa12cae1d70fcf29a39c8a09e306b276ffc5ba315af7ffc6c`
- textures/source/atlas-weathered-01.webp: `bd1599f0999671ba269eb3e34cd84f03fef82131d5e54fcab19a3caf2f950d5a`
- textures/source/atlas-weathered-02.webp: `e09144a3ef9076629c44f2052b431bfba78edfc2321089fdb9f42617147d4653`

## 保存物SHA-256

- concept/four-view-concept.webp: `0552d67adbfc62eb35224c502ff39c0990a5608338c3130bf746c8fc3a383f7e`
- textures/runtime/atlas-neutral-01.webp: `3d69a659ccf6d3ad9b3975b75d0020e3455237e5dfb733dbccc53907cc9876fb`
- textures/runtime/atlas-neutral-02.webp: `5b585ccc8370f4b0b37442e426b1e7072731b5e80078d8cffd6ea6b02ab274a9`
- textures/runtime/atlas-weathered-01.webp: `0782524fe79c333b6d044635ed5aa08206b17e2961d96f0c3ef17c646aca5f23`
- textures/runtime/atlas-weathered-02.webp: `37662499a0b76d6122e6517b1638ce97c5f14047834fe95fb99c31e7536c694e`
- textures/source/atlas-neutral-01.webp: `55801f50113c6e984315f98e14d67b97baf564e73cd167371a9c7898cef73f9b`
- textures/source/atlas-neutral-02.webp: `6ef554352a57aa1d56a19da98257020eb90bd0c51e94d95142c934aa89be7020`
- textures/source/atlas-weathered-01.webp: `31b03b888d8e22984cf2b17581966ae79a241f5324d12eb170d2eb87ba001ef9`
- textures/source/atlas-weathered-02.webp: `e90540dce70e39189b25bfa38b020df87972fcaffc741b4eb17841c1f0b389fe`

## 後続フェーズでの運用

生成した図・ラフ・コンセプトアート・テクスチャを保存し、採用/検討/不採用、対応版、由来、形式と加工の有無を記録する。公開権限がない外部資料は公開リポジトリに入れない。既存の公開版を上書きせず、各フェーズの専用アーカイブブランチに追加する。
