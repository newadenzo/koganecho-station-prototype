# IDIOLECT — 黄金町1996／環境音響制作アーカイブ（セッション7・フェーズ6）

2026-12-26 JST。環境音響の制作過程、比較試聴、採用・不採用素材、設計資料を保全する。既存の `archive/phase-06` ブランチ内の音響専用ディレクトリ。映像フェーズの既存資料は変更しない。mainおよびgh-pagesは本作業では変更しない。

## 保存内容と権利整理

- 原寸のAI制作設計図2点（鳥瞰2528×1632、断面2528×1520）。実写写真でも当時の測量図でもない。原本PNG無変換。
- 原候補・加工候補のZIP13点（CC0、CC BY 4.0、著作者のパブリックドメイン公開、オリジナル手続き音。取得時の出典・加工・ライセンス台帳を原本ZIPおよび分離したprovenanceに保全）。HQ MP3プレビュー取得素材を含み、録音者の非公開WAV原本とは異なる。
- 試聴MP3 16点。採用・検討・不採用を含む。単独の横断歩道試聴MP3は個別の出典対応が確認できないため公開アーカイブに入れず、作者Libraryに保留（台帳に記録）。master04の試作には1849年の公開譜由来の記載がある。
- 音響マスター01〜04のZIP原本4点。音声素材、処理済み音源、実装元モジュール、出典台帳を含む。
- audio01〜18の作業版のプログラム本体＋各埋込音声のSHA-256、サイズ、マスター参照。重複音源および出典が未確認の後半素材の独立転載を避けるため、作業HTMLは音声データオブジェクトのみ除去した再現用形式。下記復元方法で、既に公開承認済みのaudio18とマスターZIPから**全18世代を元ファイルとバイト完全一致で復元できることを実測確認済み**。
- [環境音響校了原本 audio18](releases/v0.38.13-audio18.html) と [Release 1.1 audio18.1](releases/v0.38.13-audio18.1.html)。既公開の同一Git blobを参照する形で本ブランチにも固定保全。
- [列車音継続性の模擬検証](releases/rail-continuity.test.cjs)。iPhone実機結果は未検証。
- Google Maps、Street View、第三者の画像・実写写真は転載しない。Claudeシンセの原本およびセッション8の音楽試作は今回の範囲外。

素材単位の詳細・加工履歴は各ZIP内のmanifest及びprovenanceが一次台帳。下表の対応版は制作時期を含む概略であり、全候補がその版に実装された意味ではない。

## 資料一覧

| 原本名 | 採否・状態 | 対応版・時期 | 用途 | 格納先 |
|---|---|---|---|---|
| Koganecho1996_audio_master_01.zip | 採用素材集・暫定ミックス | audio01 | 作者の初期試聴採用カット・均質化。 | masters |
| Koganecho1996_audio_master_02.zip | 採用素材集・改訂 | audio02 | 雨の長尺クロスフェード、街音ステレオ補強。 | masters |
| Koganecho1996_audio_master_03.zip | 採用素材集・改訂 | audio06 | 列車走行ループ、実車状態・高さ連動。 | masters |
| Koganecho1996_audio_master_04.zip | 採用素材集＋信号試作 | audio09 | 歴史的パブリックドメイン譜に基づく試作信号、汎用発車ベル。実機資料による確認未完了。 | masters |
| Koganecho1996_audio_plan.png | 設計・採用方向 | audio16〜17 | 店舗・街路・音源の配置と聴取範囲。 | [原寸PNG](diagrams/Koganecho1996_audio_plan.png) |
| Koganecho1996_audio_section.png | 設計・採用方向 | audio16〜17 | 耳の高さと発音高さの断面関係。 | [原寸PNG](diagrams/Koganecho1996_audio_section.png) |
| Koganecho1996_audio_source_pack_01.zip | 原候補・採否混在 | audio01以前 | 初期環境音探索、足音、雨、街、交通、生活音。 | source-packs |
| Koganecho1996_car_departure_audition_03.mp3 | 採用方向 | audio01以前 | 乗用車発進離脱の修正版。 | auditions |
| Koganecho1996_city_bed_audition_01.mp3 | 採用方向 | audio01〜02 | 街床音の昼夜・質感比較。 | auditions |
| Koganecho1996_crossing_audition_01.mp3 | 検討・非収録 | audio09〜12 | 単独試聴版の個別出典を確認できずLibraryに保留。採用済み試作はmaster04等に記録。 | 非収録 |
| Koganecho1996_dishes_audition_04.mp3 | 比較・一部採用 | audio13前段 | 食器洗いの候補、作者の聴感評価。 | auditions |
| Koganecho1996_dishes_sources_04.zip | 比較・一部採用 | audio13前段 | 食器洗いの候補、作者の聴感評価。 | source-packs |
| Koganecho1996_footsteps_audition_01.mp3 | 比較・一部採用 | audio01以前 | 路面別足音。 | auditions |
| Koganecho1996_life_audition_01.mp3 | 比較・差替混在 | audio13前段 | 街の会話・生活音初稿。 | auditions |
| Koganecho1996_life_audition_02.mp3 | 比較・一部採用 | audio13前段 | ガラス引き戸・非明瞭会話、女性声。 | auditions |
| Koganecho1996_life_audition_03.mp3 | 比較・一部採用 | audio13前段 | 室内女性笑い声等の改訂。 | auditions |
| Koganecho1996_life_sources_01.zip | 比較・差替混在 | audio13前段 | 街の会話・生活音初稿。 | source-packs |
| Koganecho1996_life_sources_revision02.zip | 比較・一部採用 | audio13前段 | ガラス引き戸・非明瞭会話、女性声。 | source-packs |
| Koganecho1996_life_sources_revision03.zip | 比較・一部採用 | audio13前段 | 室内女性笑い声等の改訂。 | source-packs |
| Koganecho1996_machines_audition_01.mp3 | 比較・差替混在 | audio14前段 | テレビ・ラジオ・掃除機等の初期候補。 | auditions |
| Koganecho1996_machines_audition_02.mp3 | 比較・一部採用 | audio14前段 | 二槽式洗濯機、蛍光灯、電話等の改訂。 | auditions |
| Koganecho1996_machines_audition_03.mp3 | 採用方向 | audio14前段 | 連続砂嵐と高音携帯電話の改訂。 | auditions |
| Koganecho1996_machines_sources_01.zip | 比較・差替混在 | audio14前段 | テレビ・ラジオ・掃除機等の初期候補。 | source-packs |
| Koganecho1996_machines_sources_revision02.zip | 比較・一部採用 | audio14前段 | 二槽式洗濯機、蛍光灯、電話等の改訂。 | source-packs |
| Koganecho1996_machines_sources_revision03.zip | 採用方向 | audio14前段 | 連続砂嵐と高音携帯電話の改訂。 | source-packs |
| Koganecho1996_rain_city_sources_addendum.zip | 原候補・採否混在 | audio01〜02 | 雨と街床音の追加素材。 | source-packs |
| Koganecho1996_rain_zones_audition_01.mp3 | 採用方向 | audio01〜02 | 屋外・軒先・高架下の雨の比較。 | auditions |
| Koganecho1996_traffic_audition_01.mp3 | 比較・採否混在 | audio01以前 | 乗用車・バス・通過音の候補。Mini等の不採用を含む。 | auditions |
| Koganecho1996_traffic_audition_02.mp3 | 比較・採否混在 | audio01以前 | 乗用車・バス・通過音の候補。Mini等の不採用を含む。 | auditions |
| Koganecho1996_traffic_sources_addendum.zip | 比較・採否混在 | audio01以前 | 乗用車・バス・通過音の候補。Mini等の不採用を含む。 | source-packs |
| Koganecho1996_traffic_sources_revision02.zip | 比較・採否混在 | audio01以前 | 乗用車・バス・通過音の候補。Mini等の不採用を含む。 | source-packs |
| Koganecho1996_train_audition_01.mp3 | 比較・一部差替 | audio01以前 | 京急VVVF参照・通過音。アナウンス入り原音は最終採用しない。 | auditions |
| Koganecho1996_train_audition_02.mp3 | 比較・一部採用 | audio06〜08 | 合成駆動音・近接列車音の再検討。 | auditions |
| Koganecho1996_train_sources_01.zip | 比較・一部差替 | audio01以前 | 京急VVVF参照・通過音。アナウンス入り原音は最終採用しない。 | source-packs |
| Koganecho1996_train_sources_revision02.zip | 比較・一部採用 | audio06〜08 | 合成駆動音・近接列車音の再検討。 | source-packs |
| Koganecho1996_wet_footsteps_audition_02.mp3 | 比較・改訂 | audio01以前 | 濡れ路面の足音、候補を試聴。 | auditions |

## 作業版・検証

| 世代 | 状態・主要工程 |
|---|---|
| audio01 | 環境音響の初期統合 |
| audio02 | 雨ループ・街音ステレオ改善 |
| audio03〜05 | 交通音・車両の同期、調整 |
| audio06〜08 | 列車、雨・足音、インバーター定位 |
| audio09〜11 | 信号・発車ベル試作、列車・車両調整 |
| audio12 | 横断歩道点滅音試作、後工程へ |
| audio13 | 店舗生活音 |
| audio14 | 時間帯別の店内音・機械音 |
| audio15〜16 | 劇場夜景、鳥、生活環境の校正 |
| audio17 | 設計図レビュー、定位・帯域・足音等の調整 |
| audio18 | 作者が環境音響を正式校了 |
| audio18.1 | 公開1.1：列車音の論理再生位相・発音管理改善 |

## 可逆圧縮・取得・復元

各部品はGitHubからダウンロードするか、archive/phase-06をcloneする。以下は音響ディレクトリ内で実行する。分割ファイルは順番通り結合し、元のtar.xzを展開すると原本ZIP/MP3がそのまま得られる。変換・再エンコードなし。

```sh
cat packages/source-packs.tar.xz.part-* > source-packs.tar.xz
cat packages/auditions.tar.xz.part-* > auditions.tar.xz
tar -xJf source-packs.tar.xz
tar -xJf auditions.tar.xz
tar -xJf packages/masters.tar.xz
tar -xJf packages/work-and-provenance.tar.xz
python3 restore_working_copies.py . releases/v0.38.13-audio18.html restored
```

復元コードは原本のSHA-256とバイト数を検証してから書き出す。原本台帳は [MANIFEST.md](MANIFEST.md)。音源候補の再利用時は個別ライセンスと表示条件を確認すること。CC BY 4.0 録音者 sniffin_fer_sounds #845412 の加工音は同梱資料に帰属・変更を記載。

次工程：フェーズ7、Claude「ヌード黄金 試作6号b」のリアルタイム生成シンセ統合。音響校了版の質感は変更しない。別ブランチ `archive/phase-07` を使用し、公開承認前はデプロイしない。
