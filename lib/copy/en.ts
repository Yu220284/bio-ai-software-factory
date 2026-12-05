export const en = {
  metaTitle: "MedCode — Biology × AI Software Factory",
  metaDescription:
    "MedCode — Biology × AI Software Factory. A lab or a clinic combines the software it runs. The factory configures each app. The agent uses OpenAI tokens.",
  skip: "Skip to content",
  opensNew: "opens in a new tab",
  lang: {
    group: "Language",
    en: "EN",
    ja: "日本語",
  },
  nav: [
    { href: "#store", label: "Store" },
    { href: "#search", label: "Search" },
    { href: "#factory", label: "Factory" },
    { href: "#plan", label: "Plan" },
    { href: "#market", label: "Market" },
  ],
  primaryNav: "Primary",
  menu: "Menu",
  close: "Close",
  headerCta: "Open the store",
  descriptor: "Biology × AI Software Factory",
  store: {
    splashKicker: "Biology × AI Software Factory",
    splashLine: "Combine the software a lab or a clinic actually runs.",
    enter: "Open the store",
    kicker: "Store",
    title: "The apps on your bench, in one store.",
    lede: "MedCode is the shelf. You combine the software you need. The factory configures each app for the instrument and the workflow, and the data stays on premises.",
    shelfLabel: "Registered software",
    prev: "Previous apps",
    next: "Next apps",
    searchTitle: "Name the need and the equipment.",
    searchLede:
      "The agent suggests the apps that fit. Analysis and the creation of new software run on OpenAI tokens.",
    needsLabel: "What you need",
    needsPlaceholder: "Segment cells and measure ATP. Keep the raw files in the lab.",
    makerLabel: "Microscope and equipment",
    makers: {
      evident: "Evident / Olympus · .oir",
      zeiss: "Zeiss · .czi",
      nikon: "Nikon · .nd2",
      leica: "Leica · .lif",
      other: "Other equipment",
    },
    search: "Suggest software",
    resultsTitle: "Suggested apps",
    empty: "The shelf does not have a close match.",
    bespoke: "Create a semi-bespoke app",
    bespokeTitle: "Semi-bespoke software",
    bespokeLede:
      "The factory writes the spec for this bench. OpenAI tokens run the analysis and the creation.",
    openai:
      "OpenAI tokens run the agent that analyses this request and creates the software.",
    apps: {
      cellinone: {
        name: "Cellinone",
        blurb: "Cell imaging on one screen. FV4000 .oir, Cellpose, FRET ratios, local analysis.",
      },
      emr: {
        name: "Clinic EMR",
        blurb: "The record for one clinic: visits, roles, forms, on premises.",
      },
      fret: {
        name: "FRET ratios",
        blurb: "ATeam for ATP and Laconic for lactate, on CFP/YFP.",
      },
      cellpose: {
        name: "Cellpose",
        blurb: "Cell and nucleus segmentation.",
      },
      czi: { name: "Zeiss reader", blurb: "The workspace configured for .czi." },
      nd2: { name: "Nikon reader", blurb: "The workspace configured for .nd2." },
      lif: { name: "Leica reader", blurb: "The workspace configured for .lif." },
    },
  },
  hero: {
    kicker: "MedCode — Biology × AI Software Factory",
    title: "Ship the software one lab actually runs.",
    lede: "Generic imaging tools and generic records are built for an average customer. MedCode builds the system this lab, or this clinic, actually runs. Agents carry that workflow from spec through deployment, on premises.",
    primary: "Configure a lab",
    secondary: "See the pipeline",
    note: "Cellinone on the imaging bench. The same factory for the clinic record.",
    facts: [
      { label: "On premises", value: "Raw data stays in the building" },
      { label: "Per microscope", value: ".oir  .czi  .nd2  .lif" },
      { label: "Per site", value: "One lab, or one clinic" },
      { label: "Imaging", value: "Cellinone" },
    ],
  },
  pipeline: {
    kicker: "The factory",
    title: "Eight agents. One site’s software.",
    lede: "Each stage is a specialist. The input is that lab or that clinic. The output is a deployment they run without sending raw data out.",
    listLabel: "Software lifecycle stages",
    reads: "Reads",
    emits: "Emits",
    stages: [
      {
        id: "intake",
        short: "Intake",
        agent: "Requirements agent",
        title: "The workflow they already run",
        body: "A lab starts from the microscope, the files it writes, and the assay they repeat. A clinic starts from the visit, the form, and the role. Intake records that, including what stays in the building.",
        reads:
          "Instruments or visit types, formats, assays or forms, roles, and the data boundary.",
        emits: "A site spec. Later stages keep it specific to that site.",
      },
      {
        id: "design",
        short: "Design",
        agent: "Design agent",
        title: "A system for this site",
        body: "Readers, the analysis or charting graph, the screens, and the line where data stops. The next lab shares the factory. It gets its own configuration.",
        reads: "The site spec.",
        emits: "Adapters, pipeline, UI, and the on-prem boundary.",
      },
      {
        id: "build",
        short: "Build",
        agent: "Code agent",
        title: "The adapter is the product difference",
        body: "Code agents generate the application and the modules the spec names. A new microscope is a new reader.",
        reads: "The design and the site spec.",
        emits: "A build tied to that configuration.",
      },
      {
        id: "test",
        short: "Test",
        agent: "QA agent",
        title: "Fixtures in their file format",
        body: "Tests use the site’s format. Segmentation, a FRET ratio, or a charting rule gets an assertion. A lab that measures ATP with ATeam gets a ratio test.",
        reads: "The build, format fixtures, and the assay expectations.",
        emits: "A report the review stage can refuse on.",
      },
      {
        id: "review",
        short: "Review",
        agent: "Review and security agent",
        title: "The diff, then the data path",
        body: "Review covers correctness and the path raw images or records take. Logs, exports, and the assistant’s context are in scope. A call that sends them to a third-party API is a block.",
        reads: "The diff, dependencies, and every network path.",
        emits: "A pass, or a block list. Deploy runs on a pass.",
      },
      {
        id: "deploy",
        short: "Deploy",
        agent: "Deploy agent",
        title: "Their network",
        body: "A local analysis server, and a sharing server when the site wants one, inside the lab or clinic network.",
        reads: "A reviewed build and the site’s boundary.",
        emits: "A service running on premises.",
      },
      {
        id: "operate",
        short: "Operate",
        agent: "Operations agent",
        title: "Jobs and disk, not the images",
        body: "Reader health, failed jobs, queue depth, disk. Alerts stay on site.",
        reads: "Health signals from the local service.",
        emits: "Alerts, and a plain record of what failed.",
      },
      {
        id: "maintain",
        short: "Maintain",
        agent: "Maintenance agent",
        title: "The next instrument is another run",
        body: "Cores add microscopes. Clinics change forms. Maintenance re-enters at intake with that change and updates the configuration.",
        reads: "A change in instrument, assay, format, or form.",
        emits: "An updated configuration, reviewed and deployed the same way.",
      },
    ],
  },
  demo: {
    kicker: "Configure",
    title: "Configure a lab. Read the spec.",
    lede: "Choose the microscope, what it collects, and the analysis the lab repeats. The factory writes the site spec: the reader, the pipeline, and an on-prem deployment.",
    presetsLabel: "Presets",
    presets: {
      cellinone: "Cellinone",
      segment: "Segmentation",
      zeiss: "Zeiss FRET",
    },
    makerLegend: "Microscope",
    sensorLegend: "What the scope collects",
    analysisLegend: "Analysis the lab repeats",
    sharing: "Sharing server on the lab network",
    sharingHelp: "On the lab network. Raw data stays inside the building.",
    specTitle: "Site spec",
    copy: "Copy spec",
    copied: "Copied",
    copyFailed: "Select the spec and copy it manually.",
    residency: "On premises. Raw data stays in the building.",
    fretWarning:
      "A FRET ratio is selected without a CFP/YFP pair. The spec flags the missing channels.",
    sensorLine: "Sensors: {list}.",
    sensorNone: "No sensors selected.",
    analysisLine: "Analysis: {list}.",
    analysisNone: "Analysis graph empty. Reader and archive only.",
    sharingOn: "Sharing server: on the lab network.",
    sharingOff: "Sharing server: off.",
    yamlComment: "MedCode site spec.",
    assertionsNone: "decode and archive only",
    traceTitle: "What each stage does with this spec",
    disclaimer: "Eight stages, one configuration, data on premises.",
    makers: {
      evident: {
        name: "Evident / Olympus",
        model: "FV4000",
        format: ".oir",
        hint: "Confocal reader",
      },
      zeiss: {
        name: "Zeiss",
        model: "LSM 980 class",
        format: ".czi",
        hint: "Confocal reader",
      },
      nikon: {
        name: "Nikon",
        model: "AX / AX R class",
        format: ".nd2",
        hint: "Confocal reader",
      },
      leica: {
        name: "Leica",
        model: "STELLARIS class",
        format: ".lif",
        hint: "Confocal reader",
      },
    },
    sensors: {
      confocal: {
        label: "Confocal fluorescence",
        hint: "Laser-scanning or equivalent fluorescence channels",
      },
      spinning: {
        label: "Spinning disk",
        hint: "Camera-based confocal",
      },
      fret: {
        label: "FRET pair, CFP / YFP",
        hint: "Used for ATeam and Laconic ratios",
      },
      brightfield: {
        label: "Brightfield",
        hint: "Transmitted light",
      },
      dic: {
        label: "DIC",
        hint: "Differential interference contrast",
      },
    },
    analyses: {
      cells: { label: "Cellpose, cells", hint: "Cell masks" },
      nuclei: { label: "Cellpose, nuclei", hint: "Nucleus masks" },
      ateam: {
        label: "FRET ratio, ATeam (ATP)",
        hint: "CFP / YFP biosensor",
      },
      laconic: {
        label: "FRET ratio, Laconic (lactate)",
        hint: "CFP / YFP biosensor",
      },
      export: {
        label: "Export CSV and OME-TIFF",
        hint: "Tables and images the lab takes out of the tool",
      },
    },
    trace: {
      intake:
        "Intake writes the site profile: {maker} {model}, format {format}, {sensorCount} sensors, {analysisCount} analyses.",
      design:
        "Design locks a {format} reader, an analysis graph of {nodeCount} nodes, and an on-prem boundary.",
      designEmpty:
        "Design locks a {format} reader, an empty analysis graph, and an on-prem boundary.",
      build:
        "Build generates the workspace and the {format} adapter, plus {moduleCount} analysis modules.",
      test: "QA fixtures are {format} files. Assertions: {assertions}.",
      review:
        "Review checks the diff and the data path. Raw files stay on-prem.",
      reviewBlock:
        "Review blocks this spec: a FRET ratio is selected without a CFP/YFP pair.",
      deploy: "Deploy a local analysis server. {sharing}",
      operate:
        "Operate watches reader health, failed jobs, and disk. Alerts stay on site.",
      maintain:
        "Maintain re-enters at intake when the core adds an instrument or an assay.",
    },
  },
  account: {
    signIn: "Sign in",
    signInGoogle: "Sign in with Google",
    signOut: "Sign out",
    unavailable:
      "Sign-in is not configured. Google sign-in needs the Supabase URL and anon key.",
    callbackError: "Google sign-in did not complete.",
    save: "Save spec",
    saved: "Saved to your account.",
    saveNeedsAuth: "Sign in with Google to save this spec.",
    saveUnavailable: "Saving needs Supabase. The spec stays on this page.",
    saveFailed: "The spec did not save.",
  },
  billing: {
    checkout: "Start Pro test checkout",
    note: "Pro is $29–$99 per month. Stripe test mode charges the $29 floor. The Lab / Clinic band, USD 15,000–40,000 per year, stays illustrative and is not charged. Nothing here is a paid customer.",
    unavailable:
      "Checkout is not configured. It needs a Stripe test secret key. Nothing was charged.",
    liveRefused: "Checkout accepts a Stripe test secret key only. Nothing was charged.",
    failed: "Checkout did not start.",
    successTitle: "Checkout returned",
    successBody:
      "Stripe test mode sent the browser back here. This page does not record a payment. Pro stays in the published $29–$99 per month band. The Lab / Clinic band stays illustrative.",
    cancelTitle: "Checkout canceled",
    cancelBody:
      "No charge. Pro stays in the published $29–$99 per month band. The Lab / Clinic band stays illustrative.",
    back: "Back to MedCode",
  },
  products: {
    kicker: "Products",
    title: "Cellinone, and the clinic record.",
    lede: "Both lines run through the same eight stages. Intake is what changes.",
    cellinone: {
      status: "Imaging",
      name: "Cellinone",
      summary:
        "An AI-native cell-imaging workspace. Students and professors see the experiment on one screen: files, masks, ratios, and exports, with an assistant beside the data.",
      points: [
        "Reads Olympus/Evident FV4000 .oir files",
        "Cellpose segmentation for cells and for nuclei",
        "FRET biosensor ratios, including ATeam (ATP, CFP/YFP) and Laconic (lactate)",
        "Exports for the figures and the tables",
        "An assistant sidebar on the open experiment",
        "A local analysis server, so raw data stays in the lab, and sharing through a server",
      ],
      storyTitle: "How the factory builds it",
      story: [
        {
          step: "01",
          title: "Intake",
          body: "A bio-imaging lab: FV4000, .oir, Cellpose, and the FRET biosensors ATeam and Laconic.",
        },
        {
          step: "02",
          title: "Design",
          body: "One screen for files, masks, ratios, and exports. An assistant beside the data. Analysis on a machine in the lab.",
        },
        {
          step: "03",
          title: "Build and test",
          body: "The .oir reader, cell and nucleus segmentation, CFP/YFP ratios, and exports.",
        },
        {
          step: "04",
          title: "Review and deploy",
          body: "A local analysis server, so raw data stays in the lab, and sharing through a server on that network.",
        },
      ],
      tailorTitle: "Configured per microscope",
      tailor:
        "Point intake at the instrument and the reader follows the file it writes: .oir, .czi, .nd2, or .lif. Point it at the assay and the graph follows: ATeam, Laconic, or segmentation alone. Cellinone is the imaging workspace. The configuration above is how the factory sets the next lab.",
      linkLabel: "cellinone.com",
    },
    emr: {
      status: "Clinics",
      name: "Clinic EMR",
      summary:
        "An electronic medical record shaped to one clinic’s workflow, produced by the same eight stages. Charting, orders, and an audit log as that clinic actually works.",
      points: [
        "Intake is that clinic’s visits, roles, and forms",
        "Charting, orders, and an audit log matched to how they work",
        "Records stay on premises",
        "The same factory, with a clinic intake instead of a microscope",
      ],
      note: "The control above configures an imaging lab. A clinic uses the same eight stages: visits, roles, and forms in, an on-prem record out.",
    },
  },
  plan: {
    kicker: "Business plan",
    title: "A factory, licensed per site.",
    lede: "Per laboratory, and per clinic. The license covers the configured system and the updates when the bench or the form changes.",
    indexLabel: "On this plan",
    sections: [
      { href: "#problem", label: "Problem" },
      { href: "#solution", label: "Solution" },
      { href: "#gtm", label: "Go to market" },
      { href: "#revenue", label: "Revenue" },
      { href: "#platform", label: "Platform" },
      { href: "#roadmap", label: "Roadmap" },
      { href: "#why-now", label: "Why now" },
    ],
    problem: {
      title: "Problem",
      paragraphs: [
        "Imaging cores and clinics do not share one workflow. The confocal room, the spinning-disk room, and a clinic front desk each have their own files, steps, and exceptions.",
        "Software sold to all of them fits the vendor’s average customer. Software built for one of them is scoped as a services project: expensive, slow, and finished on the day the microscope or the form changes.",
      ],
    },
    solution: {
      title: "Solution",
      paragraphs: [
        "MedCode intakes the site and runs it through agents for spec, design, code, test, review, deployment, operations, and maintenance. Research software is tailored per laboratory and per microscope: formats, sensors, analysis. The clinic record is tailored per clinic.",
        "Deployment is on premises. Raw images and records stay in the building. Three current YC requests describe that same constraint.",
      ],
      rfsIntro: "YC Requests for Startups, Winter 2027 list.",
      rfs: [
        {
          id: "airgap",
          title: "AI for the Air-Gapped Economy",
          by: "Brad Flora",
          note: "The useful data is already behind the wall. The software runs there.",
        },
        {
          id: "own",
          title: "Own Your Intelligence",
          by: "Jon Xu",
          note: "The lab improves the tools it relies on, on data that stays in the building.",
        },
        {
          id: "vertical",
          title: "Vertical Foundation Models",
          by: "Diana Hu",
          note: "Biology is named. The factory runs that lab’s software on that lab’s data, on premises.",
        },
      ],
    },
    gtm: {
      title: "Market and go-to-market",
      paragraphs: [
        "University bio-imaging labs come first. The buyer is the lab or the core facility. The license is annual, per lab, and includes factory updates when an instrument or an assay changes.",
        "Pilots are with universities in Singapore and California, where the founder has relationships.",
        "Clinics run on the same factory: one intake for the visit, the role, and the form, and a record that stays on premises.",
      ],
    },
    platform: {
      title: "Platform",
      paragraphs: [
        "MedCode is where a lab or a clinic combines the apps it runs. Pro can store YAML specs in the cloud. Raw microscopy images and patient records stay in the building and are never used to train AI models.",
        "The agent that reads the need and creates semi-bespoke software runs on OpenAI tokens. Each app still deploys on premises.",
      ],
    },
    revenue: {
      title: "Revenue model",
      banner:
        "Free and Pro are the store plans. Lab / Clinic is an illustrative annual license, per site. Stripe test checkout is Pro only.",
      privacy:
        "Raw microscopy images and patient records stay in the building and are never used to train AI models, including on Free.",
      tiers: [
        {
          id: "free",
          name: "Free",
          audience: "Community",
          price: "$0",
          points: [
            "Ad-supported",
            "Published and standard templates",
            "Local execution only",
            "Standard agent cap",
          ],
          illustrative: "",
        },
        {
          id: "pro",
          name: "Pro",
          audience: "Builder",
          price: "$29–$99/month",
          points: [
            "Ad-free",
            "Custom generation through the 8-agent factory",
            "Higher agent limits",
            "Cloud storage for YAML specs",
          ],
          illustrative: "",
        },
        {
          id: "lab",
          name: "Lab / Clinic",
          audience: "Team",
          price: "USD 15,000–$40,000/year per site",
          points: [
            "On-prem shared server",
            "Row-level security",
            "Air-gap",
            "Audit logs",
            "Maintenance when instruments or forms change",
          ],
          illustrative: "Illustrative. This page does not charge this band.",
        },
      ],
      rows: [
        {
          label: "University imaging lab",
          body: "Per lab, per year, for the configured workspace and for updates when the bench changes. Illustrative band: USD 15,000–40,000.",
        },
        {
          label: "New instrument or assay",
          body: "A factory run on the license when the bench adds an instrument or an assay.",
        },
        {
          label: "Clinic EMR",
          body: "Per clinic, per year, for the configured record and for updates when the workflow changes.",
        },
      ],
    },
    roadmap: {
      title: "Roadmap",
      items: [
        {
          when: "Now",
          body: "Cellinone. FV4000 .oir, Cellpose, FRET ratios, exports, an assistant sidebar, a local analysis server, and a sharing server.",
        },
        {
          when: "Next",
          body: "The same pipeline configures the reader to the microscope: .oir, .czi, .nd2, and .lif.",
        },
        {
          when: "Then",
          body: "University labs in Singapore and California.",
        },
        {
          when: "Then",
          body: "Clinic records on the same factory.",
        },
        {
          when: "Later",
          body: "A new site goes through the factory with less of the founder’s time in the loop.",
        },
      ],
    },
    why: {
      title: "Why now",
      points: [
        {
          title: "Agents hold a lifecycle",
          body: "A pipeline of agents specs, builds, reviews the data path, deploys on premises, and updates the reader when the core buys a microscope.",
        },
        {
          title: "The fleets are already mixed",
          body: "The mix is regional. A reader set that matches a Singapore core is a different configuration from a California core. The count is in the next section: our estimate from public lists.",
        },
        {
          title: "The data stays in the building",
          body: "Imaging files and clinical records belong on premises. That is the fit with air-gapped deployment, intelligence the site owns, and vertical models evaluated in the lab.",
        },
      ],
    },
  },
  market: {
    kicker: "Market",
    title: "The microscope in the room is not a detail.",
    lede: "Our estimate from public core facility lists, December 2026. 294 instruments: 96 in Singapore across 10 facilities, 198 in California across 16.",
    chartNote:
      "Confocal and spinning-disk share within that count. Remainder is the share outside the four named makers, so the bars read against 100.",
    singapore: "Singapore",
    california: "California",
    instruments: "{count} instruments",
    facilities: "{count} facilities",
    shareLabel: "Confocal / spinning-disk share",
    makers: {
      evident: "Evident / Olympus",
      zeiss: "Zeiss",
      nikon: "Nikon",
      leica: "Leica",
      remainder: "Remainder",
    },
    implicationTitle: "The format is the configuration",
    implication:
      "In this estimate, Evident/Olympus leads the Singapore confocal share and Zeiss leads California. The factory sets the reader to the file the microscope writes: .oir, .czi, .nd2, or .lif.",
    formats: [
      { ext: ".oir", maker: "Evident / Olympus" },
      { ext: ".czi", maker: "Zeiss" },
      { ext: ".nd2", maker: "Nikon" },
      { ext: ".lif", maker: "Leica" },
    ],
  },
  team: {
    kicker: "Team",
    title: "Founder",
    name: "Yu Iwase",
    role: "Founder, Kitasato University",
    bio: "Student researcher in a bio-imaging lab. Cellinone is the workspace for that work: the experiment on one screen, and analysis that stays in the room. The factory configures the next lab, and the clinic, the same way.",
  },
  contact: {
    kicker: "Contact",
    title: "Yu Iwase",
    body: "Founder, Kitasato University. Imaging on the bench, and the factory that configures the next site.",
    linkLabel: "github.com/Yu220284",
  },
  footer: {
    workingName:
      "Software for one laboratory, or one clinic. Configured to the instrument and the workflow. Kept on premises.",
    hack: "c0mpiled-15 SanFransokyo #3 · Transpose Platform × YC alumni · December 2026.",
    meta: "Biology × AI Software Factory.",
  },
};

export type Copy = typeof en;
