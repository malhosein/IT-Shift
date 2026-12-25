<div align="center">

# 🖥️ IT Shift — Virtual Workstation

### Experience the daily journey of an IT Support Specialist.

**Receive. Diagnose. Resolve. Document.**

A bilingual, interactive IT support training simulator that puts you inside a fictional corporate IT department — from your first incoming service request to your final incident resolution.

[🚀 Launch the Live Simulator](https://malhosein.github.io/it-shift/) · [🌐 Developer Portfolio](https://malhosein.github.io/portfolio)

**14 Service Desk Cases** · **4 Technical Labs** · **English & Arabic** · **Browser-Based**

</div>

---

## 📖 About the Project

What does a day in IT support really look like?

**IT Shift** is an educational simulation designed to bridge the gap between technical knowledge and practical workplace troubleshooting. Users step into the role of an IT Support Specialist at **ShiftWorks**, a fictional organization with simulated employees, devices, systems, and service requests.

Rather than simply reading theory or answering isolated questions, learners work from a virtual desktop, receive incoming requests, communicate with employees, investigate incidents, choose troubleshooting actions, verify solutions, and document their work.

The project focuses on the workflow, reasoning, communication, and technical fundamentals used in IT support, networking, infrastructure, and endpoint support.

> **Training environment:** All employees, company systems, devices, messages, and commands are simulated. The project does not connect to real corporate systems.

---

## 🎬 Project Demo

Take a 54-second tour of IT Shift — from the virtual workstation and incoming support requests to incident troubleshooting, resolution, technical labs, and the bilingual experience.

<div align="center">

<a href="https://malhosein.github.io/it-shift/media/?lang=ar"><img src="media/it-shift-demo-cover.jpg" alt="Watch the IT Shift project walkthrough" width="100%"></a>

<a href="https://malhosein.github.io/it-shift/media/?lang=ar"><img src="media/watch-ar.png" alt="Arabic audio · English subtitles" width="245"></a>
<a href="https://malhosein.github.io/it-shift/media/?lang=en"><img src="media/watch-en.png" alt="English audio · Arabic subtitles" width="245"></a>

**Full HD (1080p) · 54 seconds · Bilingual audio and translated subtitles**

[🚀 Launch the interactive simulator](https://malhosein.github.io/it-shift/)

</div>

*Original walkthrough slides appear throughout this README. Select a preview to view it at full resolution (1920 × 1080).*

---

## 🧭 Explore the Project

- [🎬 Project Demo](#-project-demo)
- [🚀 Live Demo](https://malhosein.github.io/it-shift/)
- [👨‍💻 The IT Support Journey](#-the-it-support-journey)
- [🛠️ Interactive Workspace](#-interactive-workspace)
- [🎫 Service Desk Scenarios](#-service-desk-scenarios)
- [🧪 Technical Labs](#-technical-labs)
- [🧱 Technology & Architecture](#-technology--architecture)
- [📂 Project Structure](#-project-structure)
- [⚙️ Getting Started](#-getting-started)
- [📚 Learning Resources](#-learning-resources)
- [👤 Developer](#-developer)

---

## 👨‍💻 The IT Support Journey

| Stage | What you do |
| :--- | :--- |
| 🟢 **Start your shift** | Open the virtual workstation and check your shift overview. |
| 💬 **Receive requests** | Simulated coworkers send messages, and incoming cases appear in the service desk automatically. |
| 🎫 **Review a ticket** | Inspect its priority, asset, request details, and the simulated SLA timer. |
| 🔍 **Diagnose the issue** | Examine evidence, use the available simulated tools, and identify the likely root cause. |
| 🛠️ **Apply a solution** | Complete the practical workbench or guided diagnostic actions. |
| ✅ **Verify and resolve** | Confirm the simulated result, select the root cause, and write a resolution note. |
| 📊 **Review performance** | Check your score, errors, hints, elapsed time, and overall progress. |

```mermaid
flowchart LR
    A[Incoming request] --> B[Service desk ticket]
    B --> C[Investigate]
    C --> D[Apply solution]
    D --> E[Verify]
    E --> F[Document and resolve]
    F --> G[Expert feedback]
```

### A shift from start to finish

| Start your shift — virtual workstation | Service desk — incoming support cases |
| :---: | :---: |
| [![Start your shift — virtual workstation](media/slides/01-virtual-workstation.png)](media/slides/01-virtual-workstation.png) | [![Service desk — incoming support cases](media/slides/02-service-desk-queue.png)](media/slides/02-service-desk-queue.png) |

| Document the resolution | Review your score |
| :---: | :---: |
| [![Document the resolution](media/slides/09-document-resolution.png)](media/slides/09-document-resolution.png) | [![Review your score](media/slides/10-review-performance.png)](media/slides/10-review-performance.png) |


## 🛠️ Interactive Workspace

| Application | Purpose |
| :--- | :--- |
| 🎫 **Service Desk** | Manage the ticket queue, work through incidents, document solutions, and review performance. |
| 💬 **Team Chat** | Receive timed employee requests and send messages with simulated contextual responses. |
| ✉️ **Mail** | View fictional internal messages and send simulated replies. |
| 🌐 **Intranet Browser** | Explore the company portal, knowledge base, employee directory, and service-status page. |
| ⌨️ **Terminal** | Practice selected diagnostic commands in a virtual command environment. |
| 🧪 **Technical Labs** | Complete standalone interactive exercises in networking, hardware, and security. |
| 📝 **Shift Notes** | Record troubleshooting notes and handover details locally. |

The desktop supports multiple application windows, automatic incoming tickets, notifications, a shift restart option, and locally saved progress. English is the default interface language, with an Arabic right-to-left mode available.

### Communication and diagnostic tools

| Connect with coworkers | Ask questions and investigate |
| :---: | :---: |
| [![Connect with coworkers](media/slides/03-team-chat.png)](media/slides/03-team-chat.png) | [![Ask questions and investigate](media/slides/04-contextual-replies.png)](media/slides/04-contextual-replies.png) |

| Explore IT commands | English and Arabic experience |
| :---: | :---: |
| [![Explore IT commands](media/slides/14-virtual-terminal.png)](media/slides/14-virtual-terminal.png) | [![English and Arabic experience](media/slides/15-arabic-workspace.png)](media/slides/15-arabic-workspace.png) |


---

## 🎫 Service Desk Scenarios

The service desk contains **14 training cases**: four interactive device workbenches and ten guided diagnostic scenarios.

| Ticket | Incident or request | Focus area |
| :--- | :--- | :--- |
| INC-4101 | New monitor displays no signal | Workstation hardware |
| INC-4102 | Shared printer reports a paper jam | Printer support |
| INC-4103 | PC cannot reach the internal portal | DHCP & IP configuration |
| REQ-4104 | Employee account is locked | Identity & access |
| INC-4105 | Internal names fail to resolve | DNS troubleshooting |
| INC-4106 | Email is stuck in the Outbox | Outlook connectivity |
| INC-4107 | Laptop connected to guest Wi-Fi | Wireless access |
| INC-4108 | System drive is almost full | Endpoint maintenance |
| INC-4109 | Remote employee cannot connect to VPN | Remote access & compliance |
| INC-4110 | Suspicious password-expiry email | Security awareness |
| REQ-4111 | Access request for a project folder | Access management |
| INC-4112 | Desk IP phone has no power | IP telephony & PoE |
| INC-4113 | Lobby camera offline in NVR | CCTV & networking |
| INC-4114 | Meeting microphone not detected | Collaboration support |

### Example walkthrough — INC-4101: monitor displays no signal

| Diagnose the incident | Inspect hardware and connections |
| :---: | :---: |
| [![Diagnose the incident](media/slides/05-diagnose-incident.png)](media/slides/05-diagnose-incident.png) | [![Inspect hardware and connections](media/slides/06-inspect-hardware.png)](media/slides/06-inspect-hardware.png) |

| Apply the fix | Verify the result |
| :---: | :---: |
| [![Apply the fix](media/slides/07-apply-fix.png)](media/slides/07-apply-fix.png) | [![Verify the result](media/slides/08-verify-result.png)](media/slides/08-verify-result.png) |


## 🧪 Technical Labs

Four additional hands-on simulations reinforce core IT support skills independently of the ticket queue.

| Lab | Practical exercise |
| :--- | :--- |
| 🔌 **Network Operations** | Connect a workstation through the correct patch-panel and switch ports, then verify connectivity. |
| 🌐 **DNS Troubleshooting** | Use simulated Windows command-line tools to investigate name-resolution issues. |
| 🖥️ **Hardware Lab** | Select compatible DDR4 memory, install it in the correct virtual slot, and test the workstation. |
| 🛡️ **Security Awareness** | Examine a suspicious email, identify phishing indicators, and choose a safe response. |

### Hands-on lab preview

[![Four interactive technical labs](media/slides/11-technical-labs.png)](media/slides/11-technical-labs.png)

| Practice network operations | Hands-on switch and patch-panel practice |
| :---: | :---: |
| [![Practice network operations](media/slides/12-network-operations.png)](media/slides/12-network-operations.png) | [![Hands-on switch and patch-panel practice](media/slides/13-network-patching.png)](media/slides/13-network-patching.png) |


## 🎯 Learning Objectives

- Structured troubleshooting and evidence-based decision-making.
- End-user communication and incident documentation.
- Networking fundamentals: TCP/IP, DHCP, DNS, Wi-Fi, and switching.
- Workstation, printer, IP phone, and CCTV support.
- Access management, security awareness, and verification of solutions.
- Familiarity with a service desk workflow, ticket prioritization, and simulated SLA tracking.

---

## 🧱 Technology & Architecture

IT Shift is implemented as a lightweight, browser-based application using:

| Technology | Role |
| :--- | :--- |
| **HTML5** | Application structure and embedded training workspaces |
| **CSS3** | Responsive visual design, virtual desktop, and device interfaces |
| **JavaScript (Vanilla JS)** | Window management, case logic, timers, messaging, scoring, and translations |
| **Web Storage API** | Browser-local progress, preferences, and conversations |
| **GitHub Pages** | Static website delivery |

No backend server, database, account registration, external messaging service, or API key is required for the simulator.

```mermaid
flowchart TD
    A[Virtual desktop] --> B[Service Desk]
    A --> C[Technical Labs]
    A --> D[Chat and Mail]
    A --> E[Intranet and Terminal]
    F[Shared case catalogue] --> A
    F --> B
    B --> G[Browser-local storage]
    C --> G
    D --> G
    A --> G
```

## 📂 Project Structure

```text
it-shift/
├── index.html              # Main desktop entry point
├── workspace.js            # Desktop, windows, communication & tools
├── cases.js                 # Additional service desk case catalogue
├── style.css                # Main workspace styling
├── .nojekyll                # Static GitHub Pages configuration
├── README.md                # Project documentation
├── media/                   # Project video, cover, and playback page
│   └── slides/              # 17 original walkthrough images (Full HD)
├── labs/
│   ├── index.html           # Technical lab interface
│   ├── app.js               # Lab interaction and progress logic
│   ├── i18n.js              # Lab language translations
│   ├── style.css            # Lab styling
│   └── bridge.js            # Desktop / lab communication
└── service-desk/
    ├── index.html           # Service desk interface
    ├── app.js               # Ticket, scoring and workbench logic
    ├── style.css            # Service desk styling
    └── bridge.js            # Desktop / service desk communication
```

### 🔗 Quick Source Navigation

| File | Responsibility |
| :--- | :--- |
| [index.html](index.html) | Launch point and page structure |
| [workspace.js](workspace.js) | Desktop experience, timed requests, team chat, mail, internal browser, terminal, and notes |
| [cases.js](cases.js) | Bilingual definitions for the ten additional guided cases |
| [style.css](style.css) | Main desktop layout and responsive appearance |
| [labs/app.js](labs/app.js) | The four standalone interactive lab activities |
| [labs/i18n.js](labs/i18n.js) | Lab translations |
| [service-desk/app.js](service-desk/app.js) | Initial workbench cases, ticket queue, diagnostics, SLA timer, scoring, and resolution notes |
| [labs/bridge.js](labs/bridge.js) · [service-desk/bridge.js](service-desk/bridge.js) | Communication between the desktop and embedded applications |

---

## ⚙️ Getting Started

### Option 1 — Play online

[**🚀 Launch IT Shift in your browser**](https://malhosein.github.io/it-shift/)

For the most complete desktop-style experience, use a laptop or desktop browser.

### Option 2 — Run locally

1. Clone the repository:

```bash
git clone https://github.com/malhosein/it-shift.git
cd it-shift
```

2. With Python 3 installed, start a basic local HTTP server:

```bash
python -m http.server 8000
```

If your system uses `python3`, run `python3 -m http.server 8000` instead.

3. Open [http://localhost:8000](http://localhost:8000).

You can also download the repository ZIP, extract it, and run the same server inside the extracted folder. Serving the application over HTTP is preferable to opening the HTML file directly because browser storage and embedded app communication depend on the page origin.

### Option 3 — Deploy on GitHub Pages

1. Keep all files and subfolders in the repository root.
2. Open **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Select **main** and **/ (root)**, then save.

See the official [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for details.

## 🔐 Data, Privacy & Limitations

- ShiftWorks, its employees, assets, and services are fictional.
- All requests, real-time-style notifications, employee responses, device states, and terminal commands are generated within the local browser simulation. They do not operate on real systems or send messages to real people.
- The service desk and chat share browser-local state, not a backend database or a multi-user messaging platform.
- The browser saves progress on that hosting origin. Clearing browser storage or changing the hosting origin starts a separate progress history.
- Restarting a shift clears ticket results and conversations but preserves independent lab results.
- Timed arrivals operate while the page is active; browser background throttling may delay them.
- This project supports learning and practice; it is not a production ITSM platform or a replacement for authorization, organization-specific policies, or real-world supervision.

## 📚 Learning Resources

The following official and technical references are useful for studying the concepts represented in this simulator.

| Resource | Topic |
| :--- | :--- |
| [Microsoft Learn — Troubleshooting DNS servers](https://learn.microsoft.com/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) | IP configuration, DNS diagnosis, and name resolution |
| [Microsoft Learn — ipconfig](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) | Examining IPv4, DHCP, and DNS configuration |
| [Cisco — What Is Network Switching?](https://www.cisco.com/site/us/en/learn/topics/networking/what-is-network-switching.html) | LAN switching and network fundamentals |
| [CISA — Secure Our World: Online Safety](https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf) | Recognizing and reporting phishing |
| [MDN — localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) | Browser-local persistent state |
| [GitHub Docs — Publishing a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) | Static site publishing |

---

## 👤 Developer

**Eng. Mohamed Al-Hosein**  

IT Support Specialist | CCNA® Certified | SCE-Accredited Computer Engineer

A Computer Engineer and IT Support Specialist with hands-on experience in IT infrastructure, network operations, technical support, and system troubleshooting. My professional focus is on designing, implementing, securing, and maintaining reliable IT environments.

I combine engineering knowledge with practical problem-solving skills, with a strong commitment to network reliability, operational efficiency, infrastructure security, and continuous professional development.

[🌐 Portfolio](https://malhosein.github.io/portfolio) · [💻 GitHub Profile](https://github.com/malhosein) · [🚀 IT Shift Live Demo](https://malhosein.github.io/it-shift/)

[![Try IT Shift — developer and live simulator](media/slides/16-try-it-shift.png)](media/slides/16-try-it-shift.png)

## 💬 Feedback

Suggestions, bug reports, and new training scenario ideas are welcome.

[Open an issue](https://github.com/malhosein/it-shift/issues) or explore the [project repository](https://github.com/malhosein/it-shift).

---

<div align="center">

**From theory to practice — one ticket at a time.**

</div>
