/**
 * Portfolio configuration.
 *
 * Edit this file to customize the site without modifying index.html or app.js.
 * Works over HTTP (GitHub Pages, preview.py) or by opening index.html directly.
 *
 * Optional fields:
 * - Omit brand.monogram to derive initials from firstName and lastName.
 * - Leave work.projects, expertise.items, credentials.items, or about empty
 *   to hide that section and renumber the navigation automatically.
 * - Add links to projects, credentials, or closing.links using https://,
 *   http://, mailto:, or visible #section anchors.
 */
window.PORTFOLIO_CONFIG = {
  meta: {
    title: "Alex Rivera · Systems & Security Portfolio",
    description:
      "Portfolio of Alex Rivera, a systems and security engineer working on cloud infrastructure, log pipelines, and incident runbooks.",
  },

  brand: {
    monogram: "ar",
    firstName: "Alex",
    lastName: "Rivera",
    roleCaption: "SYSTEMS & SECURITY",
    headerCtaLabel: "Explore the work",
    footerRole: "SYSTEMS & SECURITY ENGINEER",
    footerTagline: "BUILT WITH CODE. KEPT SIMPLE.",
  },

  hero: {
    eyebrow: "CLOUD INFRASTRUCTURE & SECURITY ENGINEERING",
    edition: "PORTFOLIO / 2026",
    intro: "Hello, I’m",
    roleLines: ["A curious mind.", "A systems-first approach."],
    description:
      "I work on private cloud backends, log pipelines, and small diagnostic tools that turn noisy alerts into clear decisions.",
    ctaLabel: "Take a closer look",
    disciplines: [
      "CLOUD & INFRASTRUCTURE",
      "DETECTION & LOGGING",
      "INCIDENT RESPONSE",
    ],
    scrollLabel: "Scroll to explore",
  },

  orbital: {
    ariaLabel: "Interactive systems workflow illustration",
    heading: "A DIFFERENT WAY TO SEE SYSTEMS",
    footnote: "ILLUSTRATIVE CODE-DRAWN MESH, NOT LIVE TELEMETRY",
    modes: [
      {
        id: "observe",
        code: "01",
        label: "Observe",
        orbitTitle: "OBSERVE",
        orbitSubtitle: "logs & signals",
        description:
          "Pull the useful signal out of host logs and system events.",
      },
      {
        id: "harden",
        code: "02",
        label: "Harden",
        orbitTitle: "HARDEN",
        orbitSubtitle: "systems & access",
        description:
          "Cut down unnecessary exposure and tighten the services underneath.",
      },
      {
        id: "respond",
        code: "03",
        label: "Respond",
        orbitTitle: "RESPOND",
        orbitSubtitle: "context & action",
        description:
          "Turn an investigation into repeatable steps another teammate can follow.",
      },
    ],
  },

  work: {
    eyebrow: "SELECTED WORK",
    note: "LEARNED BY DOING",
    titlePrimary: "From theory",
    titleEmphasis: "to hands-on.",
    description:
      "Selected projects covering private cloud boundaries, alert triage pipelines, and end-to-end testing.",
    allFilterLabel: "All work",
    filters: [
      { id: "cloud", label: "Cloud" },
      { id: "systems", label: "Systems & security" },
      { id: "quality", label: "Quality & UX" },
    ],
    projects: [
      {
        id: "cloud-boundary",
        category: "cloud",
        featured: true,
        wide: false,
        meta: "CLOUD INFRASTRUCTURE / BACKEND",
        dateLabel: "OCT 2026",
        dateIso: "2026-10",
        titleLines: ["A backend with", "stronger boundaries."],
        summary:
          "Private-subnet deployment for a content-driven web backend with encrypted database connections, scoped IAM roles, and session-managed administration.",
        tags: ["AWS", "PostgreSQL", "IAM", "TLS"],
        context: "Team infrastructure project",
        // Optional external links rendered beside the case-study button:
        // links: [{ label: "Repository", url: "https://github.com/your-handle/project" }],
        visual: {
          type: "architecture",
          label: "CONCEPTUAL ARCHITECTURE / CLOUD",
          boundaryLabel: "PRIVATE SUBNET",
          leftNode: { title: "App Service", subtitle: "Application" },
          rightNode: { title: "Managed DB", subtitle: "PostgreSQL · TLS" },
          metaItems: ["SESSION ACCESS", "SCOPED IAM", "PRIVATE STORAGE"],
        },
        caseStudy: {
          eyebrow: "01 / CLOUD INFRASTRUCTURE · OCTOBER 2026",
          title: "Private-subnet cloud backend",
          lead: "A reference deployment testing how to keep a web backend straightforward to administer without exposing management ports.",
          facts: ["Team project", "Role: Backend & Infrastructure"],
          sections: [
            {
              heading: "The work",
              paragraphs: [
                "Configured the application host and cloud integrations inside an isolated VPC with a private compute instance, managed PostgreSQL, and private object storage.",
              ],
            },
            {
              heading: "Architecture decisions",
              listType: "ul",
              items: [
                "Replaced public SSH access with audited session-manager administration.",
                "Required TLS with certificate verification on every database connection.",
                "Granted object storage access through instance IAM roles with public access blocked.",
                "Restricted database ingress to the application security group.",
              ],
            },
            {
              heading: "What this project taught me",
              paragraphs: [
                "Application code and network rules have to be tested together. Locking down storage solves one risk, while keeping asset delivery reliable in the browser takes separate checks.",
              ],
            },
          ],
          scopeNote:
            "Built and tested in a sandbox cloud account rather than a production storefront.",
        },
      },
      {
        id: "alert-pipeline",
        category: "systems",
        featured: false,
        wide: false,
        meta: "DETECTION / AUTOMATION",
        dateLabel: "JUL 2026",
        dateIso: "2026-07",
        titleLines: ["From noisy alerts", "to a clear playbook."],
        summary:
          "A triage pipeline connecting event collectors, URL reputation lookups, and alert correlation with written response steps.",
        tags: ["Python", "SIEM", "Webhooks"],
        context: "Two-person engineering project",
        visual: {
          type: "pipeline",
          label: "EVENT TRIAGE / WORKFLOW",
          hubLetter: "S",
          hubLabel: "ENGINE",
          steps: ["COLLECT", "CORRELATE", "RESPOND"],
        },
        caseStudy: {
          eyebrow: "02 / DETECTION & AUTOMATION · JULY 2026",
          title: "Alert triage playbook",
          lead: "Connecting incoming suspicious events to a repeatable lookup, correlation, and response flow.",
          facts: ["Engineering project", "Role: Co-author / Detection Pipeline"],
          sections: [
            {
              heading: "My contribution",
              paragraphs: [
                "Co-wrote the response playbook and built the Python collector that normalizes message headers, queries URL reputation checks, and sends structured events to the correlation server.",
              ],
            },
            {
              heading: "The workflow path",
              listType: "ol",
              items: [
                "Collect event headers and extracted indicators.",
                "Correlate enriched records with centralized alerting rules.",
                "Run containment steps and assign an owner.",
                "Store evidence hashes for post-incident review.",
              ],
            },
            {
              heading: "Why it matters",
              paragraphs: [
                "An alert helps only when it arrives with context and a clear next step. Writing the runbook exposed handoff gaps that rules alone could not fix.",
              ],
            },
          ],
          scopeNote:
            "Documented lab workflow; no production incident metrics are claimed.",
        },
      },
      {
        id: "lab-topology",
        category: "systems",
        featured: false,
        wide: false,
        meta: "NETWORKING / ASSESSMENT",
        dateLabel: "MAR 2026",
        dateIso: "2026-03",
        titleLines: ["Seeing the whole", "network picture."],
        summary:
          "A multi-segment lab combining firewall routing, directory services, Linux and Windows hosts, centralized logging, and configuration audits.",
        tags: ["Firewall", "Linux", "IDS"],
        context: "Group lab simulation",
        visual: {
          type: "topology",
          label: "SEGMENTED NETWORK / LAB",
          caption: "SEGMENT / MONITOR / ASSESS",
        },
        caseStudy: {
          eyebrow: "03 / NETWORKING & ASSESSMENT · MARCH 2026",
          title: "Segmented enterprise lab",
          lead: "A simulated multi-zone network for testing how segmentation, directory identity, logging, and vulnerability scanning interact.",
          facts: ["Lab simulation", "Role: Systems Contributor"],
          sections: [
            {
              heading: "The environment",
              paragraphs: [
                "Built an isolated multi-VLAN lab linking a software firewall, a directory server, Linux and Windows workstations, and internal web apps.",
              ],
            },
            {
              heading: "Assessment work",
              paragraphs: [
                "Configured host and network logging, ran baseline configuration checks, and turned scanner reports into concrete hardening changes.",
              ],
            },
            {
              heading: "The takeaway",
              paragraphs: [
                "Monitoring depends on the setup underneath it: explicit routing rules, clean identity boundaries, and authenticated agent enrollment.",
              ],
            },
          ],
          scopeNote:
            "Simulated team lab environment rather than a live corporate network.",
        },
      },
      {
        id: "response-plan",
        category: "systems",
        featured: false,
        wide: false,
        meta: "RELIABILITY / RUNBOOKS",
        dateLabel: "JUN 2026",
        dateIso: "2026-06",
        titleLines: ["A plan for", "the difficult moments."],
        summary:
          "Severity levels, escalation trees, access reviews, and backup verification checklists modeled on NIST CSF 2.0.",
        tags: ["NIST CSF", "RBAC", "Recovery"],
        context: "Team governance simulation",
        visual: {
          type: "checklist",
          label: "INCIDENT READINESS / RUNBOOK",
          steps: ["Prepare", "Investigate", "Recover"],
        },
        caseStudy: {
          eyebrow: "04 / RELIABILITY & RUNBOOKS · JUNE 2026",
          title: "Operational incident runbook",
          lead: "Setting roles, escalation rules, and recovery checks before an outage or security event happens.",
          facts: ["Team simulation", "Role: Systems Administrator"],
          sections: [
            {
              heading: "My contribution",
              paragraphs: [
                "Wrote the administration procedures for asset inventory, role-based access control, emergency account lockouts, and pre-restore backup checks.",
              ],
            },
            {
              heading: "What the plan covered",
              listType: "ul",
              items: [
                "Incident severity tiers and on-call escalation paths.",
                "Least-privilege access controls and multi-factor authentication.",
                "Containment checklists and service recovery verification.",
                "Clear stakeholder update templates.",
              ],
            },
          ],
          scopeNote:
            "Simulation runbook informed by NIST CSF 2.0; not a compliance certification.",
        },
      },
      {
        id: "workflow-qa",
        category: "quality",
        featured: false,
        wide: true,
        meta: "SOFTWARE QUALITY / USER WORKFLOWS",
        dateLabel: "JAN 2026",
        dateIso: "2026-01",
        titleLines: ["Good software needs", "a second pair of eyes."],
        summary:
          "End-to-end test cases and usability checks covering sign-in, search filtering, and booking states for a progressive web app.",
        tags: ["QA", "E2E Testing", "Accessibility"],
        context: "Team product project",
        visual: {
          type: "workflow",
          label: "PRODUCT QUALITY / USER JOURNEY",
          steps: ["Sign in", "Discover", "Complete flow"],
        },
        caseStudy: {
          eyebrow: "05 / SOFTWARE QUALITY · JANUARY 2026",
          title: "End-to-end workflow testing",
          lead: "Functional and usability test coverage across core user journeys in a progressive web application.",
          facts: ["Team project", "Role: Quality Assurance"],
          sections: [
            {
              heading: "My contribution",
              paragraphs: [
                "Wrote and ran test cases covering authentication edge cases, filter behavior, narrow-screen layouts, and booking state transitions.",
              ],
            },
            {
              heading: "The takeaway",
              paragraphs: [
                "Hidden assumptions in a flow quickly turn into user friction. Written test cases give the team a shared bar for what works.",
              ],
            },
          ],
          scopeNote:
            "Testing covered a pre-release prototype during team development.",
        },
      },
    ],
  },

  expertise: {
    eyebrow: "THE TOOLKIT",
    note: "CAPABILITIES, IN CONTEXT",
    titlePrimary: "Know the tools.",
    titleEmphasis: "Understand why.",
    description:
      "The useful part is knowing what a tool can tell you, what it can’t, and what to check next.",
    linkLabel: "See them in practice",
    items: [
      {
        title: "Logging & monitoring",
        description:
          "Log aggregation, alerting rules, file integrity checks, and baseline host telemetry.",
        tools: "PROMETHEUS · WAZUH · OPENTELEMETRY",
      },
      {
        title: "Cloud & infrastructure",
        description:
          "Private networking, identity and access rules, encrypted database links, and Linux administration.",
        tools: "AWS · LINUX · DOCKER · TERRAFORM",
      },
      {
        title: "Security assessment",
        description:
          "Network discovery, web testing, dependency audits, and practical configuration hardening.",
        tools: "NMAP · OWASP ZAP · TRIVY · BURP SUITE",
      },
      {
        title: "Response & documentation",
        description:
          "Runbooks, incident triage, architecture notes, and reproducible verification checks.",
        tools: "NIST CSF 2.0 · GIT · PYTHON · BASH",
      },
    ],
  },

  credentials: {
    eyebrow: "CONTINUED LEARNING",
    note: "CERTIFICATIONS & TRAINING",
    titlePrimary: "A foundation.",
    titleEmphasis: "Always growing.",
    description:
      "Hands-on certifications, technical training, and coursework across systems, cloud, and security.",
    // Optional footnote shown beneath the grid (for example, explaining issuer links):
    // footnote: "Links open the issuer program page.",
    // Optional per-card fields to make a card clickable:
    // url: "https://issuer.example/program",
    // linkLabel: "Program details",
    items: [
      {
        issuer: "CLOUD FOUNDATION",
        type: "CERTIFICATION",
        title: "CSA",
        subtitleLines: ["Certified Systems", "Architect"],
        description: "Cloud networking, IAM, and infrastructure design",
        featured: true,
      },
      {
        issuer: "SECURITY LABS",
        type: "PRACTICAL TRAINING",
        title: "APT",
        subtitleLines: ["Applied Penetration Testing"],
        description: "Reconnaissance, vulnerability analysis, and reporting",
        featured: false,
      },
      {
        issuer: "OPEN ACADEMY",
        type: "CERTIFICATION",
        title: "DFIR",
        subtitleLines: ["Digital Forensics &", "Incident Response"],
        description: "Log correlation, triage workflows, and evidence handling",
        featured: false,
      },
      {
        issuer: "NETWORKING INSTITUTE",
        type: "COURSE CREDENTIAL",
        titleLines: ["Cloud Threat", "Management"],
        description: "Governance, risk assessment, and post-incident review",
        featured: false,
      },
      {
        issuer: "NETWORKING INSTITUTE",
        type: "COURSE CREDENTIAL",
        titleLines: ["Endpoint", "Defense"],
        description: "Operating systems, host telemetry, and device hardening",
        featured: false,
      },
      {
        issuer: "SYSTEMS GUILD",
        type: "TRAINING · 2025",
        titleLines: ["Linux", "Administration"],
        description: "Service isolation, automation, and network debugging",
        featured: false,
      },
    ],
  },

  about: {
    eyebrow: "THE PERSON BEHIND THE WORK",
    note: "STILL CURIOUS",
    titlePrimary: "An early chapter.",
    titleEmphasis: "A clear direction.",
    paragraphs: [
      "I focus on the gap between an alert firing and a clear engineering decision being made.",
      "My work covers private cloud backends, log triage pipelines, and runbooks teammates can use under pressure.",
      "Outside of coursework and labs, I help run study sessions and build small dependency-free utilities.",
    ],
    languages: [
      { name: "English", level: "Fluent" },
      { name: "Spanish", level: "Conversational" },
    ],
    education: [
      {
        period: "2023 - 2027 / IN PROGRESS",
        titleLines: ["B.S. in Computer", "Science & Security"],
        institutionLines: ["State University of", "Technology"],
        note: "Expected graduation: 2027",
      },
      {
        period: "2021 - 2023",
        titleLines: ["Systems &", "Network Foundations"],
        institutionLines: ["Open Technical Institute"],
      },
    ],
    opportunity: {
      prefix: "Open to",
      highlight: "Systems, Cloud, or Security Engineering roles.",
    },
  },

  closing: {
    eyebrow: "THE NEXT STEP",
    titlePrimary: "Ready to learn.",
    titleEmphasis: "Ready to contribute.",
    buttonLines: ["Get the", "short version"],
    summaryLines: [
      "Systems architecture. Security monitoring.",
      "Careful work, clearly documented.",
    ],
    // Opt-in external links. Uncomment and replace with your own URLs:
    links: [
      // { label: "GitHub", url: "https://github.com/your-username" },
      // { label: "LinkedIn", url: "https://linkedin.com/in/your-username" },
      // { label: "Email", url: "mailto:you@example.com" },
    ],
  },

  profileDialog: {
    eyebrow: "ALEX RIVERA",
    title: "The short version.",
    summary:
      "Alex Rivera is a systems and security engineer working on private cloud backends, log pipelines, and incident runbooks. Experienced with AWS, Linux, Python, and operational documentation, and open to entry-level infrastructure or security roles.",
    copyLabel: "Copy introduction",
  },
};
