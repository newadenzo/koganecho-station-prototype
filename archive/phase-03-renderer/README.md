# IDIOLECT／黄金町1996 — フェーズ3 レンダリング軽量化・セッション4制作資料

対象: 2026-12-24、v0.29.0〜v0.30.0。後日、2026-12-26に整理。
基準: 画質固定版 v0.29.0、校了 v0.30.0。既存の archive/phase-03（セッション2・駅舎／街路資料）と区別するため archive/phase-03-renderer に保存。
本番 main へはマージしない。作品そのものの最新版ではない。

**画像はすべて制作された3D空間の実機レンダリング記録であり、1996年の実写写真ではない。**
受領したWebPのバイト列を無変換で保存。撮影時からWebPであったとは断定しない。
外部参照画像・地図・Street View・会話ログ・認証情報は収録しない。

## 版と制作目的（各実装は既存のGit履歴に保存）

| 版 | 判定 | 内容 |
|---|---|---|
| [v0.29.0](https://github.com/newadenzo/koganecho-station-prototype/commit/4223d21b6b0f8d66e20aa44a5d43d115867118ad) | 画質基準 | SSAO導入済み。空間・色・時刻・天候・交通の維持 |
| [v0.29.1](https://github.com/newadenzo/koganecho-station-prototype/commit/005964d9fca64e0f4b4169e17bbc273f2deabfe4) | 採用 | 性能診断パネル、計測JSON出力、GPUクエリ対応端末のみ |
| [v0.29.2](https://github.com/newadenzo/koganecho-station-prototype/commit/fc7928e189cc03e34532ed2d73cc79e6a5aa1f21) | 採用 | 32m空間分割、カメラ／AO／影の独立カリング |
| [v0.29.3](https://github.com/newadenzo/koganecho-station-prototype/commit/33ed500d158408441a288f4fb9aa069dae5b2e53) | 採用 | 動体カリング、ゼロ寄与シェーダー処理の省略 |
| [v0.29.4](https://github.com/newadenzo/koganecho-station-prototype/commit/d8216ad23853b0c154107d27ab66423b20df8d03) | 採用・選択式 | 解像度100/85/75/60%、FPS上限なし/60/30 |
| [v0.29.5](https://github.com/newadenzo/koganecho-station-prototype/commit/d704a5f8d52e5e631afef2d2b7e187133d5bbee0) | 採用 | 影／AO専用バッチ16m、32m案は不採用 |
| [v0.29.6](https://github.com/newadenzo/koganecho-station-prototype/commit/a27ae0325740d4967e726c59984212d6dbfbd536) | 採用・比較可 | 不透明材質の手前優先描画、8m奥行帯 |
| [v0.30.0](https://github.com/newadenzo/koganecho-station-prototype/commit/625cd75482596902dbccae115fd9d8634369383e) | 作者承認・校了 | v0.29.6の実装を維持して版番号のみ変更 |
| [申し送り](https://github.com/newadenzo/koganecho-station-prototype/commit/93f45e9168888fa61ff1e5b31fd202bb40fa7eb0) | 記録 | 校了・次工程 |

## 実機確認記録（13枚・作者提供）

全件、晴天昼14:30、フィルム。ファイルは review/ 内。数値は画像からの転記で、原計測JSONではない。
各寸法、サイズ、SHA-256およびGit blob SHAは MANIFEST.json を参照。

| 画像 | 対応版 | 実験・判定 | FPS |
|---|---|---|---:|
| [095209](review/image%2820261224-095209%29.webp) | v0.29.1 | 診断基準・要改善 | 29.5 |
| [095729](review/image%2820261224-095729%29.webp) | v0.29.2 | カリング採用、大画面検討 | 28.6 |
| [095928](review/image%2820261224-095928%29.webp) | v0.29.2 | AOなし・診断限定 | 51.4 |
| [100002](review/image%2820261224-100002%29.webp) | v0.29.2 | AO・影なし・診断限定 | 53.3 |
| [100058](review/image%2820261224-100058%29.webp) | v0.29.2 | AO・影復帰（採用設定） | 48.7 |
| [100716](review/image%2820261224-100716%29.webp) | v0.29.3 | 動体省略採用、ファン作動報告 | 29.6 |
| [101155](review/image%2820261224-101155%29.webp) | v0.29.4 | 75%採用候補、ファン音消失報告 | 42.1 |
| [102047](review/image%2820261224-102047%29.webp) | v0.29.5 | 16m影/AO専用バッチ採用 | 44.4 |
| [102610](review/image%2820261224-102610%29.webp) | v0.29.6 | 手前優先ON・75%大画面 | 51.1 |
| [102727](review/image%2820261224-102727%29.webp) | v0.29.6 | 75%・手前優先ON | 60.0 |
| [102748](review/image%2820261224-102748%29.webp) | v0.29.6 | 75%・手前優先OFF比較 | 60.0 |
| [102835](review/image%2820261224-102835%29.webp) | v0.29.6 | 100%・手前優先ON | 52.9 |
| [102900](review/image%2820261224-102900%29.webp) | v0.29.6 | 100%・手前優先OFF比較 | 50.0 |

[measurements.csv](measurements.csv) は上記スクリーンショットから後日転記した実機測定表（GPUタイマーは全件 N/A、設定の空欄は未提供／未実装）。draw・三角形数はパネル表示の提出統計であり、実描画ピクセル数ではない。
視点、動体数、画面サイズが全版で統一されていないため、厳密な速度向上率は算出しない。100%のGL803×991で v0.29.1 29.5 FPS、v0.29.6 52.9 FPSを観測。75%・602×743で60FPSを観測した。ファンの報告は定量的な温度・電力測定ではない。

## 実験コード・シェーダー（当時の作業ファイルそのまま）

- experiments/patch.cjs, patch292.cjs〜patch296.cjs: 各版を作成したパッチ。対応版はファイル名の末尾番号（patch.cjs は v0.29.1）。採用実装の制作履歴。
- experiments/mock291.cjs〜mock296.cjs: 各版の模擬WebGL・描画統計・ON/OFF比較等。検証用、作品への実装対象ではない。実GPUのFPS測定ではない。
- experiments/check.cjs: 初期ブラウザ検証試行。環境にブラウザ実行機能が不足し、実機性能測定には不採用。
- shaders/*.glsl（10本）: v0.29.6 終盤の抽出シェーダー。通常描画、空、影、AOの頂点／フラグメント。採用実装の検証用原データ。独立した新規作品素材ではない。
- mock の testNNN.js は該当バージョンのHTML内のscriptを抽出したものなので、GitコミットのHTMLから再取得できる。元のスクリプトの依存パッケージ（@napi-rs/canvas 等）、当時の相対・絶対パスが含まれる。アーカイブ化のために書き換えていない。

## 不採用・留保事項

- 影/AO専用32mバッチ案は提出三角形が増えたため撤回、16mを採用。模擬の小路晴天・影更新フレームでは従来649 draw／587,167三角形→32m案316 draw／671,479三角形→16m案396 draw／581,248三角形。32m試作コードは上書きされ、独立原ファイルなし。数値は当時の記録から転記。
- 16mバッチは追加22.8MiBのGPUジオメトリを消費（従来83.4MiB）。速度とメモリの交換条件。
- AO・投影影の無効化は切り分け実験であり、標準画質としては不採用。
- 75%描画は画質との交換条件を明示した任意設定。100%を維持する。LOD・インスタンシング再設計は作者の校了判断で見送り。
- GPUパス時間、VR性能、音響並行稼働、長時間の熱・電力、全視点の厳密な画質比較は未検証。
- 新しい建築・看板・車両・音響素材、コンセプト原画は本工程では作成せず、既存素材を維持した。生成済みの既存素材は版管理済みHTML内にあるため重複収録しない。回収不能な原画・音声を捏造して補わない。
