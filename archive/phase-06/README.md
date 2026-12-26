# IDIOLECT — 黄金町1996／制作副産物アーカイブ（セッション6）

2026-12-26 JST 保存。制作フェーズ5（無限循環・空間の自己変容）および映像校了後の景観追補。既存のセッション5資料が archive/phase-05 にあるため、本セッションは archive/phase-06 を使用する。main / gh-pages は変更しない。

## 資料の性質
**visuals の全画像は本制作で生成したAIコンセプト画像であり、1996年の実写写真ではない。** 実際の地理・史実をそのまま復元するものではなく、作者の記憶を再構成した架空の場面を含む。生成画像はラフの原寸PNGで再圧縮・変換していない。画像そのものをテクスチャとして取り込んだものではない。

screenshots は作品の検討用レンダリングで、外部写真・Google Maps・Street View・個人情報を含む資料は保存しない。公開権限に関する確認が通らなかった検証画像1点も未収録。保存可能な手元原本に限定しており、すべての会話中の画像が揃っているとは限らない。

## 資料一覧
| ファイル | 状態 | 対応版・時期（近似を含む） | 目的 |
|---|---|---|---|
| [visuals/arch-initial-four.png](visuals/arch-initial-four.png) | 検討・差替 | v0.37.3〜v0.37.4の検討期 | 最初のアーチ4案。差異が小さいとの作者指摘で再提案へ。 |
| [visuals/arch-revised-four.png](visuals/arch-revised-four.png) | 採用方向 | v0.37.4以降 | 時計付き金属・照明付き・木造・縦看板など差異の大きい入口4案。形状の設計参照、画像自体は未使用。 |
| [visuals/traffic-sign-four.png](visuals/traffic-sign-four.png) | 採用方向 | v0.37.4〜v0.37.7 | 交通標識4種の比較。通学路、駐禁、消火栓、方向標識の色・形状を検討。最終モデルの正確な対応はコードを参照。 |
| [visuals/corner-building-four.png](visuals/corner-building-four.png) | 採用方向 | v0.37.8〜v0.38.0 | 入口左の角ビル4案。コンクリート、木造、集合住宅、曲面ビルの異なる外観。 |
| [visuals/under-viaduct-shopfront.png](visuals/under-viaduct-shopfront.png) | 採用方向 | v0.38.1〜v0.38.3 | アーチ下の二階建て店舗を手前に寄せるラフ。連結長屋と旧低層店舗の混在へ。 |
| [visuals/theater-sightline-initial.png](visuals/theater-sightline-initial.png) | 検討 | v0.38.3〜v0.38.4 | 高架の開口から黄金劇場を見せる構図の初案。実在の位置の復元ではない。 |
| [visuals/theater-sightline-revised.png](visuals/theater-sightline-revised.png) | 採用方向 | v0.38.4〜v0.38.10 | 黄金劇場の看板・三色階段の見え方を強調する再案。作者校了はv0.38.10以降。 |
| [screenshots/image(20261224-140006).webp](screenshots/image(20261224-140006).webp) | 修正対象 | v0.36系 | 継ぎ目の仰角不具合を示す作品の描画。 |
| [screenshots/image(20261224-145213).webp](screenshots/image(20261224-145213).webp) | 修正対象 | v0.36系 | ガード下の浮遊張り紙。 |
| [screenshots/image(20261225-062239).webp](screenshots/image(20261225-062239).webp) | 検討 | v0.38.0-gpu2前後 | 高架下の旧低層店舗・奥行き。二階建て・長屋化前の描画。 |
| [screenshots/image(20261225-072559).webp](screenshots/image(20261225-072559).webp) | 検討 | v0.38.2前後 | 抜け道の向こう側に店舗が必要であることを示す。 |
| [screenshots/image(20261225-073743).webp](screenshots/image(20261225-073743).webp) | 検討 | v0.38.3〜v0.38.4 | 劇場の縮尺・セットバックの検討に用いた描画。 |
| [screenshots/image(20261225-075259).webp](screenshots/image(20261225-075259).webp) | 修正対象 | v0.38.5〜v0.38.7前後 | 駅前の平坦な中層ビル。庇・バルコニー追加前。 |
| [screenshots/image(20261225-080006).webp](screenshots/image(20261225-080006).webp) | 修正対象 | v0.38.9前後 | 黄金劇場の鏡像。階段の向きを修正。 |
| [screenshots/image(20261225-090431).webp](screenshots/image(20261225-090431).webp) | 修正対象 | v0.38.11 | 白線の遮蔽が減りすぎた段階。 |
| [repro/working-copies.tar.xz](repro/working-copies.tar.xz) | 採用／検討／差替混在 | v0.36.2〜v0.38.13 | 現存のHTML作業版32点。実装内蔵テクスチャ、手続き生成素材・モデル・検証用設定を含む。tar.xz可逆圧縮、原本バイト不変。 |

## 生成データの原本
`repro/working-copies.tar.xz` に現存する32 HTMLを可逆圧縮で格納。各ファイルの内容は変更していない。テクスチャはHTML内の埋込画像またはプログラムによる手続き生成、建物・車両・看板・植栽はソースから生成されるジオメトリであり、この原本に素材データと生成手順を含む。独立した3Dモデルファイル、音響素材はこのセッションでは生成していない。音響は別のセッションで制作中。

展開: `tar -xJf repro/working-copies.tar.xz`

- 最新作者校了：v0.38.13、1,288,463 bytes。SHA-256: 58f22e6df788ddb20acf8f25ac3827487584907512d78bf222e26a1a6c2bfc40。
- main制作校了コミット: 2f94437cf7f39d47cd01d2739f0a895ce564a612。公開: ee992fe8de32c498a9cfaeae306aa864e34e9a6d。
- v0.37.2公開版、v0.38.0初回フェーズ5校了、v0.38.0-gpu2描画補修基準、v0.38.13空間正式校了。それ以外は制作・比較・修正経緯の原本（すべて校了版とはみなさない）。
- GPU-default / GPU-high / GPU1 は比較・検討版。gpu2を採用。

個別の原本名・寸法・ファイルサイズ・SHA-256・Git blob は [MANIFEST.md](MANIFEST.md) を参照。

## 次セッションへ
本資料を作品展示および制作過程検証の記録に利用する。現行版は別のmain・gh-pagesに維持し、本資料をデプロイしない。音響セッションでは同様に制作された設計・音源を専用ブランチに保存し、許諾不明な第三者素材は除外する。


## セッション7／環境音響の追補

[音響制作アーカイブ](audio/README.md) に設計図・候補音源・試聴・音響マスター・再現用作業版・校了原本を収録。既存の映像アーカイブはそのまま。
