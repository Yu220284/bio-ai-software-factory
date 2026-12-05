import type { Copy } from "@/lib/copy/en";

export const ja: Copy = {
  metaTitle: "MedCode — 生物学 × AI ソフトウェア工場",
  metaDescription:
    "MedCode — 生物学 × AI ソフトウェア工場。研究室やクリニックが使うソフトウェアを組み合わせるストアです。工場が各アプリを構成します。エージェントは OpenAI のトークンで動きます。",
  skip: "本文へ進む",
  opensNew: "新しいタブで開く",
  lang: {
    group: "言語",
    en: "EN",
    ja: "日本語",
  },
  nav: [
    { href: "#store", label: "ストア" },
    { href: "#search", label: "検索" },
    { href: "#factory", label: "工場" },
    { href: "#plan", label: "計画" },
    { href: "#market", label: "市場" },
  ],
  primaryNav: "主要",
  menu: "メニュー",
  close: "閉じる",
  headerCta: "ストアを開く",
  descriptor: "生物学 × AI ソフトウェア工場",
  store: {
    splashKicker: "生物学 × AI ソフトウェア工場",
    splashLine: "研究室やクリニックが実際に動かすソフトウェアを、組み合わせる。",
    enter: "ストアを開く",
    kicker: "ストア",
    title: "実験台のアプリを、一つのストアに。",
    lede: "MedCode は棚です。必要なソフトウェアを組み合わせます。工場が、機器と手順に合わせて各アプリを構成し、データは施設内に残ります。",
    shelfLabel: "登録ソフトウェア",
    prev: "前のアプリ",
    next: "次のアプリ",
    searchTitle: "必要なことと、機器を書く。",
    searchLede:
      "エージェントが合うアプリを提案します。分析と、新しいソフトウェアの作成は、OpenAI のトークンで動きます。",
    needsLabel: "必要なこと",
    needsPlaceholder: "細胞を分け、ATP を測る。生ファイルは研究室に残す。",
    makerLabel: "顕微鏡と機器",
    makers: {
      evident: "Evident / Olympus · .oir",
      zeiss: "Zeiss · .czi",
      nikon: "Nikon · .nd2",
      leica: "Leica · .lif",
      other: "その他の機器",
    },
    search: "ソフトウェアを提案",
    resultsTitle: "提案されたアプリ",
    empty: "棚に、近いものはありません。",
    bespoke: "セミオーダーのアプリを作る",
    bespokeTitle: "セミオーダーのソフトウェア",
    bespokeLede:
      "工場が、この実験台の仕様を書きます。分析と作成は OpenAI のトークンで動きます。",
    openai:
      "OpenAI のトークンが、この依頼を分析し、ソフトウェアを作るエージェントを動かします。",
    apps: {
      cellinone: {
        name: "Cellinone",
        blurb: "一つの画面の細胞イメージング。FV4000 の .oir、Cellpose、FRET 比、ローカル解析。",
      },
      emr: {
        name: "クリニック EMR",
        blurb: "一つのクリニックの記録。受診、役割、帳票。施設内。",
      },
      fret: {
        name: "FRET 比",
        blurb: "ATP の ATeam と乳酸の Laconic。CFP/YFP。",
      },
      cellpose: {
        name: "Cellpose",
        blurb: "細胞と核のセグメンテーション。",
      },
      czi: { name: "Zeiss リーダー", blurb: ".czi 向けに構成した作業環境。" },
      nd2: { name: "Nikon リーダー", blurb: ".nd2 向けに構成した作業環境。" },
      lif: { name: "Leica リーダー", blurb: ".lif 向けに構成した作業環境。" },
    },
  },
  hero: {
    kicker: "MedCode — 生物学 × AI ソフトウェア工場",
    title: "研究室が実際に動かすソフトウェアを届ける。",
    lede: "汎用のイメージングツールも、汎用の記録も、平均的な顧客のために作られている。MedCode は、この研究室、またはこのクリニックが実際に動かすシステムを作る。エージェントがその手順を、仕様から配備まで、施設内で運ぶ。",
    primary: "ラボを構成する",
    secondary: "パイプラインを見る",
    note: "イメージングの実験台には Cellinone。クリニックの記録にも、同じ工場。",
    facts: [
      { label: "施設内", value: "生データは建物の中に残る" },
      { label: "顕微鏡ごと", value: ".oir  .czi  .nd2  .lif" },
      { label: "施設ごと", value: "一研究室、または一クリニック" },
      { label: "イメージング", value: "Cellinone" },
    ],
  },
  pipeline: {
    kicker: "工場",
    title: "8つのエージェント。一つの施設のソフトウェア。",
    lede: "各段階は専門家である。入力はその研究室、またはそのクリニック。出力は、生データを外に出さずに彼らが動かす配備である。",
    listLabel: "ソフトウェアのライフサイクルの段階",
    reads: "読む",
    emits: "出す",
    stages: [
      {
        id: "intake",
        short: "取り込み",
        agent: "要件エージェント",
        title: "すでに回している手順",
        body: "研究室は、顕微鏡と、それが書くファイルと、繰り返すアッセイから始まる。クリニックは、受診と、帳票と、役割から始まる。取り込みは、建物の中に残すものも含めて、それを記録する。",
        reads: "機器または受診の種類、形式、アッセイまたは帳票、役割、データの境界。",
        emits: "施設仕様。後の段階は、その施設に固有のまま保つ。",
      },
      {
        id: "design",
        short: "設計",
        agent: "設計エージェント",
        title: "この施設のためのシステム",
        body: "リーダー、解析または記載のグラフ、画面、データが止まる線。次の研究室は工場を共有する。構成は、その研究室自身のものを受け取る。",
        reads: "施設仕様。",
        emits: "アダプタ、パイプライン、UI、施設内の境界。",
      },
      {
        id: "build",
        short: "実装",
        agent: "コードエージェント",
        title: "差になるのはアダプタ",
        body: "コードエージェントは、アプリケーションと、仕様が名指しするモジュールを生成する。新しい顕微鏡は、新しいリーダーである。",
        reads: "設計と施設仕様。",
        emits: "その構成に結びついたビルド。",
      },
      {
        id: "test",
        short: "テスト",
        agent: "QAエージェント",
        title: "そのファイル形式のフィクスチャ",
        body: "テストは、その施設の形式を使う。セグメンテーション、FRET 比、記載の規則には、それぞれ断言を置く。ATeam で ATP を測る研究室には、比のテストを置く。",
        reads: "ビルド、形式のフィクスチャ、アッセイの期待値。",
        emits: "レビュー段階が拒否できる報告書。",
      },
      {
        id: "review",
        short: "レビュー",
        agent: "レビューとセキュリティのエージェント",
        title: "差分、そしてデータの通り道",
        body: "レビューは正しさと、生の画像または記録が通る道を見る。ログ、書き出し、アシスタントの文脈も範囲に入る。それらを第三者の API へ送る呼び出しは、不合格にする。",
        reads: "差分、依存関係、すべての通信経路。",
        emits: "合格、または不合格の一覧。配備は合格のうえで走る。",
      },
      {
        id: "deploy",
        short: "配備",
        agent: "配備エージェント",
        title: "そのネットワーク",
        body: "ローカルの解析サーバと、施設が求めるときの共有サーバを、研究室またはクリニックのネットワークの中に置く。",
        reads: "レビューを通ったビルドと、施設の境界。",
        emits: "施設内で動くサービス。",
      },
      {
        id: "operate",
        short: "運用",
        agent: "運用エージェント",
        title: "見るのはジョブとディスク。画像ではない",
        body: "リーダーの健全性、失敗したジョブ、待ち行列、ディスク。警報は施設内に残る。",
        reads: "ローカルサービスからの健全性の信号。",
        emits: "警報と、何が失敗したかの平易な記録。",
      },
      {
        id: "maintain",
        short: "保守",
        agent: "保守エージェント",
        title: "次の機器は、もう一度の実行",
        body: "コアは顕微鏡を足す。クリニックは帳票を変える。保守は、その変更を持って取り込みから入り、構成を更新する。",
        reads: "機器、アッセイ、形式、または帳票の変更。",
        emits: "同じ手順でレビューし、配備した、更新済みの構成。",
      },
    ],
  },
  demo: {
    kicker: "構成",
    title: "ラボを構成する。仕様を読む。",
    lede: "顕微鏡と、それが集めるもの、研究室が繰り返す解析を選ぶ。工場が施設仕様を書く。リーダー、パイプライン、施設内の配備。",
    presetsLabel: "プリセット",
    presets: {
      cellinone: "Cellinone",
      segment: "セグメンテーション",
      zeiss: "Zeiss FRET",
    },
    makerLegend: "顕微鏡",
    sensorLegend: "顕微鏡が集めるもの",
    analysisLegend: "研究室が繰り返す解析",
    sharing: "研究室ネットワーク上の共有サーバ",
    sharingHelp: "研究室のネットワーク上。生データは建物の中に残る。",
    specTitle: "施設仕様",
    copy: "仕様をコピー",
    copied: "コピーしました",
    copyFailed: "仕様を選択して、手でコピーしてください。",
    residency: "施設内。生データは建物の中に残る。",
    fretWarning:
      "FRET 比が選ばれ、CFP/YFP のペアがない。仕様は、不足しているチャンネルに印を付ける。",
    sensorLine: "センサ: {list}。",
    sensorNone: "センサは選ばれていない。",
    analysisLine: "解析: {list}。",
    analysisNone: "解析グラフは空。リーダーと保管のみ。",
    sharingOn: "共有サーバ: 研究室ネットワーク上。",
    sharingOff: "共有サーバ: オフ。",
    yamlComment: "MedCode の施設仕様。",
    assertionsNone: "復号と保管のみ",
    traceTitle: "各段階がこの仕様に対して行うこと",
    disclaimer: "8つの段階、一つの構成、データは施設内。",
    makers: {
      evident: {
        name: "Evident / Olympus",
        model: "FV4000",
        format: ".oir",
        hint: "共焦点リーダー",
      },
      zeiss: {
        name: "Zeiss",
        model: "LSM 980 級",
        format: ".czi",
        hint: "共焦点リーダー",
      },
      nikon: {
        name: "Nikon",
        model: "AX / AX R 級",
        format: ".nd2",
        hint: "共焦点リーダー",
      },
      leica: {
        name: "Leica",
        model: "STELLARIS 級",
        format: ".lif",
        hint: "共焦点リーダー",
      },
    },
    sensors: {
      confocal: {
        label: "共焦点の蛍光",
        hint: "レーザ走査、または同等の蛍光チャンネル",
      },
      spinning: {
        label: "スピニングディスク",
        hint: "カメラ型の共焦点",
      },
      fret: {
        label: "FRET ペア、CFP / YFP",
        hint: "ATeam と Laconic の比に使う",
      },
      brightfield: {
        label: "明視野",
        hint: "透過光",
      },
      dic: {
        label: "DIC",
        hint: "微分干渉",
      },
    },
    analyses: {
      cells: { label: "Cellpose、細胞", hint: "細胞マスク" },
      nuclei: { label: "Cellpose、核", hint: "核マスク" },
      ateam: {
        label: "FRET 比、ATeam（ATP）",
        hint: "CFP / YFP のバイオセンサ",
      },
      laconic: {
        label: "FRET 比、Laconic（乳酸）",
        hint: "CFP / YFP のバイオセンサ",
      },
      export: {
        label: "CSV と OME-TIFF の書き出し",
        hint: "研究室がツールの外へ持ち出す表と画像",
      },
    },
    trace: {
      intake:
        "取り込みは施設プロファイルを書く。{maker} {model}、形式 {format}、センサ {sensorCount}、解析 {analysisCount}。",
      design:
        "設計は {format} リーダー、ノード {nodeCount} の解析グラフ、施設内の境界を固定する。",
      designEmpty:
        "設計は {format} リーダー、空の解析グラフ、施設内の境界を固定する。",
      build:
        "実装は作業環境と {format} アダプタ、それに解析モジュール {moduleCount} を生成する。",
      test: "QA のフィクスチャは {format} ファイル。断言: {assertions}。",
      review: "レビューは差分とデータの通り道を見る。生ファイルは施設内に残る。",
      reviewBlock:
        "レビューはこの仕様を止める。FRET 比が選ばれ、CFP/YFP のペアがない。",
      deploy: "ローカル解析サーバを配備する。{sharing}",
      operate:
        "運用はリーダーの健全性、失敗したジョブ、ディスクを見る。警報は施設内に残る。",
      maintain: "コアが機器やアッセイを足したとき、保守は取り込みから入る。",
    },
  },
  account: {
    signIn: "ログイン",
    signInGoogle: "Google でログイン",
    signOut: "ログアウト",
    unavailable:
      "ログインは未設定です。Google ログインには Supabase の URL と anon key が必要です。",
    callbackError: "Google ログインは完了しませんでした。",
    save: "仕様を保存",
    saved: "アカウントに保存しました。",
    saveNeedsAuth: "この仕様を保存するには、Google でログインします。",
    saveUnavailable: "保存には Supabase が必要です。仕様はこのページに残ります。",
    saveFailed: "仕様は保存されませんでした。",
  },
  billing: {
    checkout: "Pro のテスト決済を始める",
    note: "Pro は月額 $29〜$99 です。Stripe のテストモードは下限の $29 を使います。Lab / Clinic の年額 15,000〜40,000 米ドルは説明用で、請求しません。ここには有料の顧客はいません。",
    unavailable:
      "決済は未設定です。Stripe のテスト用秘密鍵が必要です。請求は起きていません。",
    liveRefused: "決済は Stripe のテスト用秘密鍵だけを受け付けます。請求は起きていません。",
    failed: "決済は始まりませんでした。",
    successTitle: "決済画面から戻りました",
    successBody:
      "Stripe のテストモードが、ブラウザをここに戻しました。このページは支払いを記録しません。Pro は公開している月額 $29〜$99 のままです。Lab / Clinic の幅は説明用のままです。",
    cancelTitle: "決済を取り消しました",
    cancelBody:
      "請求はありません。Pro は公開している月額 $29〜$99 のままです。Lab / Clinic の幅は説明用のままです。",
    back: "MedCode に戻る",
  },
  products: {
    kicker: "製品",
    title: "Cellinone と、クリニックの記録。",
    lede: "どちらの製品線も、同じ8段階を通る。変わるのは取り込みである。",
    cellinone: {
      status: "イメージング",
      name: "Cellinone",
      summary:
        "AI を前提にした細胞イメージングの作業環境。学生と教員が、一つの画面で実験を見る。ファイル、マスク、比、書き出し。アシスタントはデータの隣にいる。",
      points: [
        "Olympus/Evident FV4000 の .oir を読む",
        "Cellpose による細胞と核のセグメンテーション",
        "FRET バイオセンサの比。ATeam（ATP、CFP/YFP）と Laconic（乳酸）を含む",
        "図と表のための書き出し",
        "開いている実験に沿ったアシスタントのサイドバー",
        "ローカル解析サーバ。生データは研究室に残り、共有はサーバ経由",
      ],
      storyTitle: "工場がこれをどう作るか",
      story: [
        {
          step: "01",
          title: "取り込み",
          body: "生物イメージングの研究室。FV4000、.oir、Cellpose、FRET バイオセンサの ATeam と Laconic。",
        },
        {
          step: "02",
          title: "設計",
          body: "ファイル、マスク、比、書き出しを一つの画面に。アシスタントはデータの隣。解析は研究室のマシンで。",
        },
        {
          step: "03",
          title: "実装とテスト",
          body: ".oir リーダー、細胞と核のセグメンテーション、CFP/YFP の比、書き出し。",
        },
        {
          step: "04",
          title: "レビューと配備",
          body: "生データが研究室に残るローカル解析サーバと、そのネットワーク上のサーバによる共有。",
        },
      ],
      tailorTitle: "顕微鏡ごとに構成する",
      tailor:
        "取り込みを機器に向けると、リーダーはその機器が書くファイルに従う。.oir、.czi、.nd2、.lif。アッセイに向けると、グラフが従う。ATeam、Laconic、またはセグメンテーションのみ。Cellinone はイメージングの作業環境。上の構成は、工場が次の研究室を設定するやり方である。",
      linkLabel: "cellinone.com",
    },
    emr: {
      status: "クリニック",
      name: "クリニック EMR",
      summary:
        "一つのクリニックの手順に合わせた電子カルテ。同じ8段階が作る。記載、オーダー、監査ログは、そのクリニックが実際に働く形に合わせる。",
      points: [
        "取り込みは、そのクリニックの受診、役割、帳票",
        "実際の仕事に合わせた記載、オーダー、監査ログ",
        "記録は施設内に残る",
        "同じ工場。顕微鏡の代わりに、クリニックの取り込み",
      ],
      note: "上の操作はイメージングの研究室を構成する。クリニックは同じ8段階を使う。受診、役割、帳票を入れ、施設内の記録を出す。",
    },
  },
  plan: {
    kicker: "事業計画",
    title: "工場を、施設単位でライセンスする。",
    lede: "研究室ごと、クリニックごと。ライセンスは、構成済みのシステムと、実験台や帳票が変わったときの更新を含む。",
    indexLabel: "計画の目次",
    sections: [
      { href: "#problem", label: "課題" },
      { href: "#solution", label: "解決" },
      { href: "#gtm", label: "市場への入り方" },
      { href: "#revenue", label: "収益" },
      { href: "#platform", label: "プラットフォーム" },
      { href: "#roadmap", label: "道筋" },
      { href: "#why-now", label: "なぜ今か" },
    ],
    problem: {
      title: "課題",
      paragraphs: [
        "イメージングのコアも、クリニックも、一つの手順では回らない。共焦点の部屋、スピニングディスクの部屋、クリニックの受付は、それぞれファイルも手順も例外も違う。",
        "すべてに売るソフトウェアは、ベンダーの平均的な顧客に合う。一つのために作るソフトウェアは、受託として見積もられる。高く、遅く、顕微鏡や帳票が変わった日に完成する。",
      ],
    },
    solution: {
      title: "解決",
      paragraphs: [
        "MedCode は施設を取り込み、仕様、設計、コード、テスト、レビュー、配備、運用、保守のエージェントに通す。研究用ソフトウェアは研究室ごと、顕微鏡ごとに仕立てる。形式、センサ、解析。クリニックの記録はクリニックごとに仕立てる。",
        "配備は施設内である。生の画像と記録は建物の中に残る。YC の現在の依頼のうち三つが、同じ制約を描いている。",
      ],
      rfsIntro: "YC Requests for Startups、Winter 2027 の一覧。",
      rfs: [
        {
          id: "airgap",
          title: "AI for the Air-Gapped Economy",
          by: "Brad Flora",
          note: "価値のあるデータは、すでに壁の内側にある。ソフトウェアはそこで動く。",
        },
        {
          id: "own",
          title: "Own Your Intelligence",
          by: "Jon Xu",
          note: "研究室は、建物の中に残るデータの上で、頼っているツールを良くする。",
        },
        {
          id: "vertical",
          title: "Vertical Foundation Models",
          by: "Diana Hu",
          note: "生物学が名指しされている。工場は、その研究室のソフトウェアを、その研究室のデータで、施設内で動かす。",
        },
      ],
    },
    gtm: {
      title: "市場と入り方",
      paragraphs: [
        "大学の生物イメージング研究室から始める。買い手は研究室またはコアファシリティ。ライセンスは研究室ごとの年額で、機器やアッセイが変わったときの工場の更新を含む。",
        "パイロットは、創業者が関係を持つシンガポールとカリフォルニアの大学と進める。",
        "クリニックは同じ工場で動く。受診、役割、帳票の取り込み一つと、施設内に残る記録。",
      ],
    },
    platform: {
      title: "プラットフォーム",
      paragraphs: [
        "MedCode は、研究室やクリニックが使うアプリを組み合わせる場所です。Pro は YAML 仕様をクラウドに置けます。顕微鏡の生画像と患者の記録は建物の中に残り、AI モデルの学習には使いません。",
        "ニーズを読み、セミオーダーのソフトウェアを作るエージェントは、OpenAI のトークンで動きます。各アプリの配備は、施設内のままです。",
      ],
    },
    revenue: {
      title: "収益モデル",
      banner:
        "Free と Pro はストアのプランです。Lab / Clinic は施設ごとの説明用の年額ライセンスです。Stripe のテスト決済は Pro だけです。",
      privacy:
        "顕微鏡の生画像と患者の記録は建物の中に残り、Free を含めて、どのプランでも AI モデルの学習には使いません。",
      tiers: [
        {
          id: "free",
          name: "Free",
          audience: "Community",
          price: "$0",
          points: [
            "広告あり",
            "公開済みの標準テンプレート",
            "実行はローカルのみ",
            "エージェント数は標準の上限",
          ],
          illustrative: "",
        },
        {
          id: "pro",
          name: "Pro",
          audience: "Builder",
          price: "$29〜$99/月",
          points: [
            "広告なし",
            "8つのエージェントからなる工場でのカスタム生成",
            "より高いエージェント上限",
            "YAML 仕様のクラウド保存",
          ],
          illustrative: "",
        },
        {
          id: "lab",
          name: "Lab / Clinic",
          audience: "Team",
          price: "15,000〜40,000 米ドル/年・施設ごと",
          points: [
            "施設内の共有サーバ",
            "行レベルセキュリティ",
            "エアギャップ",
            "監査ログ",
            "機器や帳票が変わったときの保守",
          ],
          illustrative: "説明用。このページでは、この年額を請求しません。",
        },
      ],
      rows: [
        {
          label: "大学のイメージング研究室",
          body: "研究室ごと、年ごと。構成済みの作業環境と、実験台が変わったときの更新。説明用の幅: 15,000〜40,000 米ドル。",
        },
        {
          label: "新しい機器またはアッセイ",
          body: "実験台が機器またはアッセイを足したとき、ライセンスのうえで工場を実行する。",
        },
        {
          label: "クリニック EMR",
          body: "クリニックごと、年ごと。構成済みの記録と、手順が変わったときの更新。",
        },
      ],
    },
    roadmap: {
      title: "道筋",
      items: [
        {
          when: "今",
          body: "Cellinone。FV4000 の .oir、Cellpose、FRET 比、書き出し、アシスタントのサイドバー、ローカル解析サーバ、共有サーバ。",
        },
        {
          when: "次",
          body: "同じパイプラインが、リーダーを顕微鏡に合わせて構成する。.oir、.czi、.nd2、.lif。",
        },
        {
          when: "その後",
          body: "シンガポールとカリフォルニアの大学研究室。",
        },
        {
          when: "その後",
          body: "同じ工場の上の、クリニックの記録。",
        },
        {
          when: "さらに先",
          body: "新しい施設は、創業者の手がループに入る時間を減らして、工場を通る。",
        },
      ],
    },
    why: {
      title: "なぜ今か",
      points: [
        {
          title: "エージェントがライフサイクルを保持する",
          body: "エージェントの列が仕様を書き、構築し、データの通り道をレビューし、施設内に配備し、コアが顕微鏡を買ったときにリーダーを更新する。",
        },
        {
          title: "機器群は、すでに混ざっている",
          body: "混ざり方は地域による。シンガポールのコアに合うリーダー群は、カリフォルニアのコアとは別の構成になる。件数は次の節。公開リストからの私たちの推計。",
        },
        {
          title: "データは建物の中に残る",
          body: "画像ファイルと臨床記録は施設内に属する。エアギャップの配備、施設が持つ知能、研究室の中で評価する垂直モデル。その適合がここにある。",
        },
      ],
    },
  },
  market: {
    kicker: "市場",
    title: "部屋にある顕微鏡は、細部ではない。",
    lede: "公開コアファシリティ一覧からの私たちの推計。2026年12月。294台。シンガポールは10施設で96台、カリフォルニアは16施設で198台。",
    chartNote:
      "その件数のうち、共焦点とスピニングディスクのシェア。「残り」は名指しした4社の外のシェアで、棒を100に対して読む。",
    singapore: "シンガポール",
    california: "カリフォルニア",
    instruments: "機器 {count} 台",
    facilities: "施設 {count}",
    shareLabel: "共焦点 / スピニングディスクのシェア",
    makers: {
      evident: "Evident / Olympus",
      zeiss: "Zeiss",
      nikon: "Nikon",
      leica: "Leica",
      remainder: "残り",
    },
    implicationTitle: "形式が、構成である",
    implication:
      "この推計では、シンガポールの共焦点シェアは Evident/Olympus が先行し、カリフォルニアは Zeiss が先行する。工場は、顕微鏡が書くファイルにリーダーを合わせる。.oir、.czi、.nd2、.lif。",
    formats: [
      { ext: ".oir", maker: "Evident / Olympus" },
      { ext: ".czi", maker: "Zeiss" },
      { ext: ".nd2", maker: "Nikon" },
      { ext: ".lif", maker: "Leica" },
    ],
  },
  team: {
    kicker: "チーム",
    title: "創業者",
    name: "Yu Iwase",
    role: "創業者、北里大学",
    bio: "生物イメージングの研究室にいる学生研究員。Cellinone はその仕事のための作業環境である。実験を一つの画面に置き、解析は部屋の中に残す。工場は、次の研究室とクリニックを、同じやり方で構成する。",
  },
  contact: {
    kicker: "連絡",
    title: "Yu Iwase",
    body: "創業者、北里大学。実験台のイメージングと、次の施設を構成する工場。",
    linkLabel: "github.com/Yu220284",
  },
  footer: {
    workingName:
      "一つの研究室、または一つのクリニックのためのソフトウェア。機器と手順に合わせて構成する。施設内に置く。",
    hack: "c0mpiled-15 SanFransokyo #3 · Transpose Platform × YC alumni · 2026年12月。",
    meta: "生物学 × AI ソフトウェア工場。",
  },
};
