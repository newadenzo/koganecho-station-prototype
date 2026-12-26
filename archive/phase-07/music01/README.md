# Phase 7.1 / v0.38.13-music01 — 作者レビュー候補

2026-12-26 JST。未校了、未デプロイ。

- 制作基準 main 10fcb804fb4be605bf6c4c7b2c1936a0938b3c3e / audio18.1。
- base.html は同コミットの index.html（または archive/v0.38.13-audio18.1/index.html）をそのままコピー。
- SHA-256 base: 42e8d8326ebe7c60074c9ac9e3b40943ccb9f01611e13c2c9ffe41b31b71112c
- synth-original.html は作者提供の試作6号b原本、SHA-256 085af7789bd87b6ca60d3c8c8f6445fa300ea11776de5679eabe7c006f976921。
- 同じディレクトリで python patch.py の後 node --check check.js、node test.js。生成物 koganecho_v0.38.13-music01.html 8,997,697 bytes / SHA-256 8b2f6d46aa44add55ad72033de79286bae6a83e8139799db9f3033cfd32d9d18。原本2点と差分から再生成できる。
- 球面・時刻・天候・環境音グラフは維持。既存の音OFF時の共有コンテキスト休止条件のみ変更。音楽専用出力、初期ゲイン0.45、独立ON/OFF。
- 現行walkRegionの原座標z=-0.45〜14.98を駅前無音ゾーンに利用。符号付きtileの両側を同じ小路区間として結合し、ワープでシードを変えない。小路の中で原本のlayersAt()/setPosition()を駆動。駅前を挟む次区間でnextSeed()、逆走で以前の区間の種を再現。確認視点のinspectionOnlyは無音。
- 50ms間隔の先読み予約・AudioContext.currentTime基準。長期停止時も演奏を維持。原本の時間基準の特殊イベント（ノイズ、ハレーション等）は初期版で変更せず、同一小路に240秒以上留まったときは一部予定が終わる。後工程で検討。
- 合格：原本Engine抽出の完全一致、パッチ逆適用による既存HTML完全一致、構文、350秒停止、正逆走、継ぎ目、駅前無音、次区間の種、予約途切れ復帰、ON/OFFの模擬音声ノード試験。実ブラウザ試験はローカルChromium実行本体不在で未完了。実音、FPS、iPhoneは作者確認待ち。
- main・gh-pagesは変更しない。試作版HTMLは作者のPrivate Libraryにレビュー用として保存。こちらは原本と再現可能な差分を保管する。
