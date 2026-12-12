# Content inventory

What an administrator or a member of a Truchsess box can see and do, read from the Truchsess
source. Every page of the manual is written from this list. When the box changes, this list
changes first, then the pages.

## How this list was made

- **Checked against (docs part 7):** release **Truchsess 2026.10.21-84a4137** (`truchsess-iso-20261021-84a4137`,
  source commit `84a4137`, equal to master). Every change since 9 October is in section 25, which
  wins where it disagrees with an older section. Before that: box release `truchsess-iso-20261009-f38e791` (published 2026-10-09, source commit
  `f38e791`) for the Agents page in three parts (T38, PR #76) and products rename, archive and
  restore (T48, PR #75). Box release `truchsess-iso-20261009-8551c68` (published 2026-10-09,
  source commit `8551c68`) for the office address (T43, PR #70); it adds nothing else people see except an
  operator-only ChatGPT option (T46, PR #74), which stays out of the manual. Box release
  `truchsess-iso-20261009-da06988` (published 2026-10-09, source commit `da06988`) for
  the portal structure, the activation and the managed AI; release
  `truchsess-iso-20261008-c7fabcd` (published 2026-10-08) for the phone and voice input (T20, PR
  #63) and the permission check on updates (T44, PR #72). Since `c7fabcd`, `da06988` adds the
  new portal look and structure (T40, PR #73: section 21 maps every old place to its new place)
  and the first run with an activation code, managed AI and starter credit (T42, PR #68:
  section 22). Sections 1 to 14 still name the places as they were before T40; section 21 is
  the key to read them. `ac837a8` added people and accounts (T35), store takeover and the
  period end (T39b), downloads through the page (T37) and refused uploads in words (T41);
  `1b70539` fixed "duplicate permission" (T39), `12b3acf` added hand-offs (section 18),
  `f1af221` the five autonomy levels (section 17), `f6fb33a` Knowledge; `19aad3e` has
  everything else.
- **Sources read:** the portal page (markup and script), the portal server (routes and
  messages), the modules behind it (accounts, packages, connections, data rule, budget, backups,
  remote access, system update, work chat), the installer's setup page and scripts, the
  permission vocabulary, and the matching design notes in the Truchsess repository. Where a
  note and the code disagree, the code wins.
- **Office address (T43, PR #70, release `8551c68`):** the manual says `https://truchsess.local/`,
  with `myai.local` still working. Strings checked on master: installer "Truchsess setup",
  setup Wi-Fi `Truchsess-Setup-` plus six characters, console "Office address: https://truchsess.local/
  (myai.local works too)", "Certificate fingerprint of this Truchsess", update outcome "The office
  address is now truchsess.local; myai.local still works. ...". T15a (PR #71) is design notes only.
- **Who sees it:** "Admin" is the CEO administrator (the first account; the portal calls it
  "CEO administrator"). "Member" is every other account. There are no other roles.
- **Undo:** "Yes" means the person can reverse it in the portal. "No" means it cannot be
  reversed. "Partly" says what stays.
- Since `da06988` the portal shows "Truchsess" (logo and tab title). Some server messages still
  say "worker", "package" or "appliance"; the manual quotes them exactly.

## 1. Installer (before the box has a portal)

The installer runs from a USB stick and is used in a browser on the same network.

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| Setup page title "Truchsess setup" | Admin | The installer's page, served by the box while it runs from the USB stick. | n/a |
| Field "Code from the box's screen", button "Open the setup page" | Admin | The setup page opens only with the code the box's own screen shows ("Code for the setup page:"). After three wrong codes from one device, that device waits longer after each wrong code. `company-os-setup-code` on the box (Alt+F2) makes a new code; every browser types the new one. | n/a |
| Panel "Access", button "Refresh" | Admin | Shows boot mode, network state and message, setup Wi-Fi, the addresses to open, the friendly host name. | n/a |
| Panel "WiFi": "Scan", "Network", "Manual network name", "Password", "Connect WiFi" | Admin | Lists nearby Wi-Fi networks and joins one. Used when no cable network is found. | Yes: connect again with other details. |
| Setup Wi-Fi "Truchsess-Setup-" plus six characters | Admin | Opened by the box when no cable has a link after about 25 seconds. WPA2 with a fresh password shown only on the box's own screen (with a QR code on a bigger screen). Address http://10.42.0.1/. Off after 30 minutes or at install complete; with one Wi-Fi radio, about 12 seconds after "Connect WiFi". `company-os-setup-wifi` (Alt+F2) starts it again. | n/a |
| Panel "Target disk" | Admin | Lists only built-in, non-removable disks. "The selected disk will be erased." | Yes, until "Erase and install". |
| Panel "Install": "Office address", "Selected disk", field "Every partition and file on the selected disk will be erased. Type ERASE to confirm.", buttons "Write install plan" and "Erase and install" | Admin | Starts the installation. "Write install plan" is optional. A disk with Windows shows "Windows is on this disk. Installing erases Windows and every file on this disk." | No, once confirmed. |
| Box "Erase and install?": "Cancel", "Yes, erase this disk and continue" | Admin | Final confirmation. | "Cancel" closes it. After "Yes": No. |
| Panels "State" and "Logs": "Log type", "Copy logs", "Download log file" | Admin | Shows progress and the logs for support. | n/a |
| Panel "Installation complete" | Admin | Says: remove the USB installer; the box restarts by itself from the internal disk; if the installer appears again, choose "Linux Boot Manager" or the internal disk in the boot menu; then open https://truchsess.local/. Points to the one-time administrator code on the box's own screen; never shows it. | n/a |
| One-time administrator code `XXXX-XXXX-XXXX` | Admin | Needed once to create the first account ("Code from the installer"). Shown only on the box's own screen when the install is complete; never on the setup page or in a log. `sudo company-os-bootstrap-code show` on the installed box prints it again. | Works once. `company-os-bootstrap-code reset` makes a new one. |

Facts used by the pages:

- The box needs a computer that starts in UEFI mode and has at least one built-in disk.
- A cable network with automatic addresses (DHCP) is preferred. Wi-Fi is the fallback.
- The installed box is always called `myai`. Its address is **https://myai.local/**. Plain
  `http://` forwards to `https://`.
- The box makes its own certificate. Each browser warns once. The certificate fingerprint is
  shown on the console after the automatic login, on the **Sign in** screen ("This appliance's
  certificate fingerprint: ...") and on Administration, General, next to the SSH keys ("Portal
  certificate (self-signed): ..."). The very first screen ("Create the CEO administrator") does
  **not** show it.
- After the stick is removed, the box restarts by itself. No duration is given by the source.

## 2. Sign-in screens

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Create the CEO administrator": "CEO name", "Work email", "Password", "Bootstrap code", button "Create administrator" | Admin, once | Creates the first account. Password: at least 12 characters, upper- and lower-case letters and a number. | No. There is one CEO administrator. |
| Link "Restore from a backup" (on the first screen) | Admin, once | Opens "Restore from a backup" instead of creating the account. | "Back" returns. |
| "Restore from a backup": "Bootstrap code", "Backup file" (`.age`), "Recovery key", "or the recovery key file", "Restore", "Back" | Admin, once | Restores a backup onto a fresh box. Afterwards: "Enter these again" table, button "Sign in". | No, once started. |
| "Sign in": "Work email", "Password", "Sign in" | Both | Signs in. Shows the certificate fingerprint. | n/a |
| "Change your temporary password": "Temporary password", "New password", "Change password" | Both | Required after the first sign-in with a temporary password, and after a reset. | n/a |
| "Your account" (tab, and the name in the header): name, e-mail, role; "Change your password": "Current password", "New password", "New password again", "Change password" | Both | Changes the own password. Same rules; must differ from the current one. Other browsers are signed out; this one stays. Office only: on the remote address the form is hidden and a note says the password is changed in the office. | Change it again. |
| Header: account name, role ("CEO administrator" or "member"), status line, "Sign out" | Both | Shows who is signed in. | n/a |
| Message "Too many login attempts. Wait 15 minutes and try again." | Both | After 6 wrong tries from one place in 15 minutes. | Wait 15 minutes. |
| Message "Email or password is incorrect." | Both | Wrong sign-in, or a disabled or removed account. | n/a |
| Message "The code is missing or wrong. It was shown at the end of the installation." | Admin | Wrong one-time administrator code on a box installed from the USB stick. | n/a |
| "Before you start": "Read the Terms and Conditions and the Privacy note of this box. You can download both.", tick "I accept the Terms and Conditions and have read the Privacy note", "Accept and continue", "Not now" | Both | Every person accepts both texts once for each version, before anything else opens. The first administrator accepts in the setup, before the account is made. "Not now" signs out (in the setup: back to the first page, "You can set up the box once you accept."). | Not now: yes, accept later. Acceptance: no. |
| Day one: "Day one · N of 4": "Welcome", "Your company", "My connections", "Your work"; "Later", "Back", "Continue", "Ask Penn", "Tap to talk" | Admin | Opens once after the first setup, when the portal opens on Home. Step 4 asks Penn "What work should your agents take off your hands?". "Repeat day one" on Settings > Your company and on Your account opens it again. | "Later" closes it. |
| Session length | Both | A session lasts 12 hours, then the person signs in again. | n/a |
| "Choose the appliance AI" (shown at once when no AI provider is set) | Admin | See section 9. | Yes. |
| "AI setup required": "The CEO administrator must configure the appliance AI before chat is available." | Member | Shown to members until the admin has chosen a provider. | n/a |
| "Starting the assistant": "This page will continue automatically." | Both | Shown while the box starts after a provider change. | n/a |

## 3. Navigation (since `da06988`)

| Entry | Who | What it is |
| --- | --- | --- |
| Chat | Both | Give work to an installed agent. |
| Runs | Both | Run history with filters All, Needs you, Active, Finished, Failed or cancelled, and a task search. Admin: every run. Member: own runs only. |
| Approvals (with a count) | Admin | Waiting decisions, notices ("Tells you after"), standing approvals, and Requests (product and agent requests). |
| Agents | Both | "Agents you can use" with "Open in chat". Admin: "Installed agents", "Store", "Install from a package file". Member: "Ask for a product or an agent", "Your products", "Request a new product", "Request another agent", "Your requests". |
| Administration | Admin | Sub-pages Overview, People and access, Budget, Connections, Knowledge, System, Backups, Remote access, Agent rules. Opens on Overview. |
| Navigation footer | Both | "Docs" (https://docs.truchsess.com/), the person's name (opens "Your account"; title "Your account and password"), role ("Administrator" or "Member") and company name, status line, Light/Dark switch, "Sign out". |

Below 768 px the navigation is one bar across the top.

## 4. Chat

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Package" (list) | Both | Chooses an installed worker. Every active installed worker is listed for every user. | Yes. |
| Header line: name, package id, lane, data rule; link "N permissions · show" | Both | Shows what the worker may do. | n/a |
| "New conversation" | Both | Reloads the worker's run list. It does not delete anything. | n/a |
| Message box "Task for this package" | Both | Describe the work. Enter sends, Shift+Enter is a new line. Links go in the text. At most 12,000 characters. | n/a |
| "Attach" (and drag and drop, paste) | Both | Attaches text files: at most 5 files of 48 KB each, `.md`, `.txt`, `.csv`, `.json`, `.yaml`, `.yml`, `.log`. Not images or PDFs. | "Remove" on a chip. |
| "Send" | Both | Each message becomes one run. | Cancel the run (see Runs). |
| Note "Each message becomes one run in the workflow spine. Protected actions stop and ask you first." | Both | Always shown. | n/a |
| Secret guard: "This looks like a key or password. It was not sent to the AI. An admin can store it safely under Administration > Connections." | Both | A message that looks like a key or password is not sent. | Rewrite the message. |
| "This worker is not ready yet. Your admin needs to connect ... under Administration > Connections." | Both | A worker that needs a connection refuses tasks. | Admin adds the connection. |
| Budget banner (yellow at the warn level, red at the stop level), button "Request top-up" (admin, at stop) | Both see the banner | See section 13. | n/a |
| No worker installed: "No package is installed, so there is no agent to give work to." Admin button "Open Administration, Packages". | Both | | n/a |
| Run card: worker, start time, state, elapsed time, lane and model, data rule, cost, task text, decisions, waiting approval, reply, `result.md`, files, "Cancel run" | Both | One card per run, updated every 2 seconds. | n/a |
| Approval block "<worker> asks to <action>", "Approve", "Refuse" (admin); "Waiting for the CEO administrator to decide." (member) | Both | See section 6. | No, once decided. |
| "Cancel run" with a reason | Admin, or the member who started the run | Stops the run. "The turn in the sandbox is aborted; nothing is retried." | No. |
| File panel: "Open raw", "Close" | Both | Shows a Markdown file or an image from a run next to the chat. | n/a |

Run states (exact words): "Created, waiting for the worker", "Running in the package sandbox",
"Running", "Waiting for your approval", "Waiting for your check" (a member sees "Waiting for the
owner's check"), "Finished", "Failed", "Cancelled". Each run card also shows its autonomy level as
a colored label, notices as "Told you after: ...", and check decisions ("Result accepted by ...",
"Sent back for one rework turn by ...").

Time limits: one turn may take 600 seconds, or 1800 seconds for a worker that uses the browser.
A timed-out turn is retried at most once.

## 5. Runs

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Run history" table: Started, Package, Task, State, Ended, Lane, Tokens, Cost, Approvals, Files | Both | Admin sees all runs. Member sees own runs. | n/a |
| "Package" filter, "Show self-tests" | Both | Filters the list. Self-tests are the box's own test runs, hidden by default. | Yes. |
| Budget line above the table | Both | Budget state of the period. | n/a |
| "Audit" | Both (own runs for members) | Opens "Audit trail": Time, Event, Actor, Summary. | n/a |
| "Cancel run" | Admin, or the run's starter | As in Chat. | No. |

## 6. Approvals tab (admin only)

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Waiting for your decision" | Admin | Every run that waits for an approval, as run cards. "Nothing is waiting." when empty. | n/a |
| "Approve" / "Refuse" (two clicks, reason field) | Admin | Approve: the worker carries out exactly the approved action in a new turn. Refuse: the run fails with "Refused by <name>: <reason>". | No. |
| "Grant a standing approval": "Package", "Action", "Limit per calendar month (times)" (for Spend money: amount), "Expires on" (default three months), "Note (optional)", "Grant" | Admin | The chosen install may do this action without asking, within the limit, until the expiry. Over the limit it asks again. | Yes: "Revoke". |
| Actions offered: "Publish", "Send messages outside", "Spend money", "Chain actions" | Admin | The protected actions a standing approval may cover. "Use credentials" and "Deploy" always ask, with a reason. | n/a |
| "Standing approvals" table: Package, Action, Limit, Used, Expires, Granted by, Status, "Revoke" | Admin | "Revocation takes effect immediately." A grant for an action that always asks shows "not used: this action always asks". | No: grant a new one instead. |
| Panel "Tells you after", "Mark all as seen" | Admin | Notices of what workers did at "Tells you after" (knowledge and workboard writes, repository comments, issues and pushes). "Nothing new." when empty. | n/a |
| Checks in "Waiting for your decision": "Waiting for your check", "Accept" (with "Note (optional)"), "Send back" (with "Note for the package", required) | Admin | See section 17. | No, once decided. |

A member never decides an approval. Every decision is in the run's audit trail with the name.

## 7. Products and Requests

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Your products": Product, Status, Access, Agents | Both | Admin: all products. Member: assigned products and own pending requests. | n/a |
| "Add a product": "Product id", "Product name", "Add product" | Admin | Creates an active product at once. Id: lowercase letters, digits, hyphens. | No: there is no delete or rename in the portal. |
| "Request a new product": "Product name", "Estimated monthly cost", "Purpose", "Send for approval" | Both | Creates a pending product. When the admin approves, it becomes active and the requester becomes its owner. | No: there is no withdraw. |
| "Request another agent": "Product", "Estimated monthly cost", "Agent name", "Agent role", "Why this agent is needed", "Send for approval" | Both (assigned product) | Sends a request. An approved request is recorded as an agent of the product. It does **not** install a worker; work goes only to installed packages. | No. |
| "Requests" tab: Request, Product, Cost / month, Status, Decision, Created | Both | Own requests. | n/a |

Product access: "Owner" and "Member" exist. In this release both see the same things in the
portal; neither can install, approve or administer.

## 8. Administration, General (admin only)

### System

Superseded since release 2026.10.25-3161da0: no "Check for updates" and no "Roll back" any more. What the release
2026.12.11-99ea4b8 shows is in section 24h.

| Label | What it does | Undo |
| --- | --- | --- |
| "Running release", "Newest available" | Shows the running and the newest signed release. | n/a |
| "Check for updates" | Asks for the newest release. | n/a |
| "Update now to <release>" (two clicks) | Checks again for the newest release, then installs it. "The portal and the assistant restart during the switch; the previous generation is kept for a roll back." | Yes: "Roll back". |
| "Cancel update" (two clicks) | Stops before the switch. "Nothing changes on the appliance; what was downloaded is kept." | n/a |
| "Roll back" (two clicks) | Returns to the previous system generation. | Update again. |
| Download line, step list, "Portal restarting, reconnecting", "Details (update log)" | Progress of a running update. | n/a |

Update facts:

- Releases are signed. The box checks both signatures and the file checksum before anything
  changes. An older release is never offered ("not offered: older than the running release").
- The box checks for a new release once a day by itself. It never installs by itself:
  installing needs "Update now".
- "Update now" works only after a check of the last 15 minutes ("Check for updates first: the
  last check is too old to know the newest release."); the page does that check itself.
- Steps: "Verify the release signature", "Download the system closure", "Verify the closure
  (sha256 and signature)", "Import the closure into the Nix store", "Switch to the new system
  generation", "Restart the assistant runtime", "Self-check (services and health endpoints)",
  "Record the release and prune old generations".
- A failed switch or a failed self-check (up to 7 minutes) returns to the previous generation by
  itself. The three newest generations are kept.
- An update never restarts the computer. A new kernel shows "reboot pending (new kernel)".
- The update does not wait for running tasks; the assistant runtime restarts. Update when no
  task is running.
- Outcome line: "Now running <version>, generation N, took M min S s".
- A slow download is retried; at the end: "The download from GitHub is too slow or stopped.
  Nothing was changed. Try again later."

### Backups

Superseded: the safety copies are on Settings > Updates and safety copies. What the release
2026.12.11-99ea4b8 shows is in section 24h.

| Label | What it does | Undo |
| --- | --- | --- |
| "Back up now" | Makes a backup now. Disabled until a recovery key exists. | n/a |
| "Create the recovery key" / "Create a new recovery key" | Shows the key once: "Copy", "Download as a file", "I have saved it". | A new key can be made; older backups then need the older key. |
| "Backups on this box": Made, Size, How, Recovery key, "Download" | Lists the kept backups (the last 7). Download runs through the page: "Downloading: X of Y (N%)" under the link; on a break "The download broke after ...: the connection to the box was lost. Nothing was saved. ..."; press Download again. Same for the top-up file. | n/a |
| "Restore": "Backup" (a kept backup or "A backup file from this computer"), "Backup file", "Recovery key", "or the recovery key file", "Restore" (two clicks) | Puts the box back to the backup's state. Everyone signs in again. If a step fails, the box returns to how it was. | No: work after the backup is replaced. |
| "Enter these again" table | After a restore: which secrets to enter again and where. | n/a |
| "Backup history" | Time, Event, By, Detail. | n/a |

Backup facts:

- The nightly backup runs at 03:30 by the box's clock (the box sets no time zone, so this is
  most likely 03:30 UTC; to be confirmed on a box), plus up to 10 minutes. Nightly and manual
  backups together: the newest 7 are kept.
- Without a recovery key: "No recovery key yet: the box makes no backup until one exists."
- Backup steps: "Prepare", "Copy the databases", "Collect the files", "Keep the newest 7".
  Running tasks are waited for up to 5 minutes.
- Restore steps: "Open the backup with the recovery key", "Check the release and every file",
  "Keep a safety copy of the box", "Stop the services", "Put the backup in place", "Update the
  database to this release", "Start the services", "Check that everything runs".
- A backup restores only into the same or a newer release ("This backup comes from a newer
  release (...). Update this box first, then restore.").
- The wrong key: "This recovery key does not open this backup. Use the recovery key that was
  current when the backup was made. Nothing was changed."
- Upload limit for a backup file: 16 GiB. The file is named `truchsess-backup-<time>.age`.
- "Enter these again" rows (What, Where): "The AI provider key (...)", "Administration,
  General: Connect an AI provider" (the button there is called "Change AI provider"); "GitHub
  (...)", "Administration, Connections: Connect GitHub"; "The API key for ...",
  "Administration, Connections"; "The store enrolment", "Administration, Packages, Store:
  Enrol"; "Remote access (it is switched off)", "Administration, Remote access". Two more rows
  are for the vendor's own box only.
- On a box that is already set up, the first-screen restore is refused: "This box is already
  set up: restore under Administration, General, Backups."

The nightly backup keeps 7. Secrets are never in a backup: connection keys, the
AI provider key, the store enrolment, the remote access code.

### Budget

| Label | What it does | Undo |
| --- | --- | --- |
| "Monthly limit", "Used this period", "Remaining", "Projected for the period", "Not from a run (unattributed)" | The period's numbers. | n/a |
| "Refresh usage" | Reads the usage again. | n/a |
| "Per package this period" | Runs, turns, tokens, cost per worker. | n/a |
| "Top-up requests", "Top-up amount", "Note (optional)", "Request top-up", "Download", "Cancel" | Creates a signed request for more budget, to send to the vendor (Old School). | "Cancel" on an open request. |
| "Edit the budget": "Monthly limit", "Warn at (percent)", "Stop new runs at (percent)", "Period starts on day" (1 to 28), "Billing rate", "Save budget" | Sets the budget. In "Managed by Old School" mode the limit can be raised only up to the metered key's limit. | Yes. |
| "Budget events" | The budget's own log. | n/a |

### People and access

| Label | What it does | Undo |
| --- | --- | --- |
| "Add a user": "Name", "Work email", "Create user" | Creates a member and shows a one-time temporary password: "copy it now; it is not shown again." | Disable, then Remove. |
| "Assign product access": "User", "Product", "Access" (Member, Owner), "Assign access" | Gives a member a product. | Yes: "Remove" in "Product access". |
| "People and access": Name, Email, Role (Administrator, Member), State (Active, Must change password, Disabled, Removed), Last login, buttons | Lists accounts. Buttons only on member rows that are not removed. | n/a |
| "Reset password", "Confirm reset" (not on a disabled row) | "New one-time password for <name>. Every session of this person has ended." Shows "One-time password for <name>: ... copy it now; it is not shown again." Failed sign-ins cleared; the person must change it at the next sign-in. Office only. | No; the person sets a new one. |
| "Disable", "Confirm disable" | "<name> is disabled and signed out everywhere. Runs and history stay." No sign-in, local or remote. Works on the remote address. | "Enable". |
| "Enable", "Confirm enable" (disabled row) | "<name> can sign in again." Same password and product access. Office only. | "Disable". |
| "Remove", type the e-mail, "Confirm remove" (disabled row only) | "<name> is removed. The e-mail address is free; the history keeps the name." History shows "(removed person)". Works on the remote address. Refused unless disabled first. | No. |
| "Change name or e-mail", "Save", "Cancel" | "Saved for <name>." A new e-mail signs the person out. Office only. | Change again. |
| Note under the table | "Your own password: Your account. Forgotten administrator password: on the box, as root, run sudo company-os-people reset-admin." | n/a |
| "Change AI provider" (in "People and access") | Opens "Choose the appliance AI". | Yes. |
| "Product access": Person, Product, Access, Assigned, "Remove" | Lists and removes assignments. | Assign again. |
| "Approvals": Requested by, Request, Product, Cost / month, Status, Decision, "Approve", "Deny" | Decides product and agent requests. | No. |
| "Company activity": Time, Person, Activity, Type | The last 200 events of the box. | n/a |
| "Earlier assistant conversations" | Old chats of the removed built-in assistant, kept for the record. | n/a |
| "Product catalog" | Status of the product list the box loads at start. | n/a |

### Operator SSH access

| Label | What it does | Undo |
| --- | --- | --- |
| "Turn SSH on", "Turn SSH off" | Starts or stops the remote console login (SSH). Off stays off across restarts and updates. | Yes. |
| "Public key", "Or import from GitHub (user name)", "Add key"; table Type, Fingerprint, Comment, State, "Remove" | Manages the keys that may sign in over SSH. | Yes. |

## 9. Choose the appliance AI (admin only)

| Label | What it does | Undo |
| --- | --- | --- |
| "Billing mode": "Own key", "Managed by Old School" | Own key: the company's own provider key; nothing is metered by the vendor. Managed: the metered key the vendor issued; the budget is enforced. | Yes. |
| "Provider" | OpenAI; Anthropic; Google Gemini; xAI / Grok; OpenRouter; Kimi / Moonshot; PHOENIQS (Switzerland); Local model / Ollama; Private or custom provider. In managed mode the provider is fixed to OpenRouter. | Yes. |
| "Key label from Old School (optional)" | Managed mode only. | Yes. |
| "Provider name", "API base URL", "API format" | Private or custom provider (and the address for Ollama). | Yes. |
| "Model ID" | The default model. | Yes. |
| "Credential type", "API key or provider token" | The key. Stays on the box and is never shown again. | Replace it. |
| "Save provider", "Cancel" | Saves. The box then shows "Starting the assistant". Choosing a provider rewrites the model lanes with that provider's defaults. | Yes. |
| "Sign in with ChatGPT (operator only)" | Shown only when the vendor switched it on for the vendor's own box. Not for customers. | n/a |

## 10. Administration, Packages (admin only)

### Store

| Label | What it does | Undo |
| --- | --- | --- |
| "Store address", "Enrolment code", "Label for this appliance", "Private test server (advanced)", "Enrol" | Enrols the box with the store once, with a one-time code. | No undo in the portal. |
| "Enrolled as", "Store", "Label", "Enrolled", "Last contact", "Appliance key id" | Enrolment facts. Also lists the publisher keys the store offered and whether each is trusted here. | n/a |
| "Refresh catalog" | Loads the store's function bundles with price and packages. | n/a |
| "Subscribe" (or "Subscribe (no price yet)", disabled) | Starts the payment at the store. "Open the payment page". The page checks every few seconds. | Cancel the subscription. |
| Subscription badges: "not subscribed", "checkout pending", "active", "cancels <date>", "payment past due", "subscription ended" | State of a bundle. | n/a |
| "Cancel subscription" (two clicks) | Ends the bundle at the period end. Only possible when no package of the bundle is installed. "Cancelled: the functions of this bundle can be used until <date>." | Subscribe again. |
| "Manage subscription", "Open the subscription page" | Opens the store's page for invoices, payment method and cancellation. The link is valid for a short time. | n/a |
| Package row: Package id, Publisher, Package digest, Installed here, "Permissions: N would be granted, M declined by the owner policy", "Requires", "You choose at install", "Install" | Installs a store package (reserve, download, install, acknowledge). | "Uninstall". |

A store package can be installed only once per box.

Store holds and the period end (T39b): when the store still holds an unfinished install from
this box, the package row says "Installed here: no; the store still holds an unfinished install
from this box (...)" and offers "Install" with "The store still holds an install from this box
that never finished. Install takes it over with the answers above." The row then says "took over
the store's unfinished install". After a cancelled subscription ends, a daily run (04:10, and 15
minutes after start) stops the bundle's store installs: no new tasks, Chat refuses with "The
subscription for <function> has ended. Subscribe again to use this worker.", the row says
"Stopped" and "Files are kept until you uninstall.". Nothing is deleted. Subscribing again
resumes the same installs. A failed install that never became active is removed at the period
end.

### Trusted publishers

| Label | What it does | Undo |
| --- | --- | --- |
| Table Key id, Label, Registered, By, "Remove" | A package installs only when signed by one of these keys. | Add the key again. |
| "Public key (PEM, from the .pub file)", "Or upload the .pub file", "Label", "Add publisher" | Adds a publisher key. | "Remove". Installed packages keep running. |

### Which AI providers may see your data (the data rule)

| Label | What it does | Undo |
| --- | --- | --- |
| "What providers may do with your data": "Never kept, never trained on" (default), "Never trained on", "Any provider, may keep and train on your data" | Every model request goes only to providers that meet this. | Yes. |
| "Where your data may be processed": "Any country" (default), "EU or Switzerland", "Switzerland only", "On this box only" | Residency. EU or Switzerland and Switzerland only let through only PHOENIQS (Switzerland) or a model on the box. On this box only refuses every run today (no local model ships). | Yes. |
| Floor note | "Packages that read or write your code or knowledge, or use stored credentials, always run at least 'never trained on'." | n/a |
| "Save data rule" | Saves both choices. | Yes. |

### Owner policy

| Label | What it does | Undo |
| --- | --- | --- |
| Families: Workspace, Commands, Internet, Repositories, Knowledge, Workboard, Delegation, Protected actions, Model lane, Browser | Every permission a worker may be granted, in plain words. Checkboxes, or "Allow" with a value. | Yes. |
| "Save policy" | Saves the list. "Saved <time>." or "Not saved: <reason>". Default: nothing allowed. | Yes. |

A policy change does not reach a worker that is already installed.

### Autonomy levels

| Label | What it does | Undo |
| --- | --- | --- |
| One table per installed package: "What it does", "Now", "Level", "Floor"; a menu per row, or "Fixed" | Shows and raises the level of each kind of action the package has permission for. A raise applies to every install of the package. | Yes: choose the floor again. |
| "Save levels" | Saves the changed rows. "Saved for <package>. ..." or "Nothing changed." A level below the floor is refused. | Yes. |

### Install a package

| Label | What it does | Undo |
| --- | --- | --- |
| "Bundle file", "Upload and inspect" (up to 64 MB, `.truchsess-bundle.tar`) | Uploads a signed package file. | "discard" on "Uploaded, not installed". |
| Inspection: Package id, Version, Bundle file, Publisher key id, Publisher, Signature, Package digest, "Declares", "Will be granted", "Declined" | What the worker will receive, before installing. | n/a |
| "Name for this install" | The name shown in Chat. Needed for a second install of the same package. | "Change". |
| "This package asks you to choose:" (install questions): a repository, a product, a website, "Skip (the permission is declined)" | The install questions. | "Change". |
| "Install" / "Install another" | Installs. | "Uninstall". |
| "Update the install to version X" / "Update all N installs to version X" | Updates every install of the package; each keeps its name, choices and workspace. | No direct way back (see G18). |
| Product mapping: "Map products", "Create a new product", "Resume the install" | When the package names a product the box does not have. | n/a |

### Installed packages

| Label | What it does | Undo |
| --- | --- | --- |
| Table Package, State, Ready, Agent id, Model, Sandbox image, Permissions | Every install. "from the store" marks store installs. | n/a |
| "Ready" / "Needs <connection> from the admin", "Open Connections" | Whether the worker has its connections. A failed row shows "Not running", a stopped row "Stopped", a removed row "Removed", an uninstalled row "Uninstalled" (no buttons). | n/a |
| "Choose" | Answers install questions an install still waits for. | n/a |
| "Change", "Save and apply" | New answers or a new name. The install keeps its workspace, memory and identity. | Change again. |
| "Retry", "Remove" (failed install) | A failed install left nothing active. Retry runs it again; Remove closes it. After Remove of a store install the row says "The store still holds this install. ...", "The store no longer lists this install." or "The store could not be reached ..." with "Check with the store again". | n/a |
| "Uninstall" (two clicks) | Reverses every binding and removes the worker's workspace. A signed receipt is kept (store installs: sent to the store; the last package of a bundle ends the subscription at the period end). | No: the workspace is deleted. Install again for a fresh start. |

### Model lanes

| Label | What it does | Undo |
| --- | --- | --- |
| "Cheap", "Standard", "Frontier", "Other model...", "Fallback lane (no lane permission)" | Which model each lane uses. Automatic models are refused. | Yes. |
| Table Lane, Model, "Meets '<rule>'?" | Whether each lane meets the data rule. | n/a |
| "Save lanes", "Apply to installed packages", "Check providers now" | Saves, rewrites installed workers, checks providers. | Yes. |

### Self-tests

| Label | What it does | Undo |
| --- | --- | --- |
| "Run the sandbox tests" | Checks the box's isolation. | n/a |
| "Run the gateway test" (two clicks) | Restarts the assistant runtime twice; chat is unavailable for several minutes. Refused while a run is active. | n/a |
| "Run the Connection secrecy test" | Checks that workers cannot read keys. | n/a |

## 11. Administration, Knowledge (admin only, office only)

| Label | What it does | Undo |
| --- | --- | --- |
| "Product", "Files" (`.zip`, `.md`, `.txt`), "Upload and review" | Uploads documents for one product. At most 50 MB and 2,000 files per upload, 64 KB per document, UTF-8 text only. | "Discard". |
| Review table: Import, Key, Original name, Title, Size, Status ("new", "changed: N line(s) added, M removed", "unchanged"); "Skipped" table | What would be written. Unchanged documents are not selected. | n/a |
| "Import selected", "Discard" | Writes the chosen documents. "Earlier versions of changed documents stay readable." | Partly: import the earlier files again to make them current. A new document cannot be removed. |

An upload is gone after an hour, or when the page is left.

## 12. Administration, Connections (admin only, office only)

| Label | What it does | Undo |
| --- | --- | --- |
| "GitHub organisation", "Connect GitHub" | Creates the box's own GitHub App on GitHub ("Create GitHub App"), then "Choose the repositories on GitHub". | "Disconnect". |
| Card "Connected: <organisation>, N repositories": Status, App, Organisation, Installation id, Created, Repositories read, Last used, Needed by | Connection facts. | n/a |
| "Change repositories", "Refresh" / "Check again", "Disconnect" (two clicks), "Delete the App on GitHub" | Manage. Disconnect removes the stored key; workers with repository permissions stop reaching GitHub. | Connect again. |
| Permission check text and steps on GitHub | When this release needs more GitHub permissions than granted. | n/a |
| "Advanced: use an existing GitHub App": "GitHub organisation", "App id", "Installation id", "Private key (.pem)", "Store the existing App" | Uses an App made elsewhere. Needs metadata read, contents write, pull requests write, issues write. | "Disconnect". |
| "API keys": one card per key a worker needs: Needed by, Hosts, Status, Key, Last used, "Where to get a key", "Add key" / "Replace", "Remove" | Stores a key. The worker can use it only toward the hosts it declared and can never read it. | "Remove" (workers that need it then refuse tasks). |
| "Recent changes" | Who connected, replaced or removed what. Never a secret. | n/a |

Status words: "connected", "App created, repositories not chosen yet", "failing (the host
refused the last request)", "needed", "stored, no installed package needs it".

What "ready" means: an installed worker is "Ready" when every connection it needs is stored.
Otherwise it shows "Needs <connection> from the admin" and refuses tasks.

No worker can merge, push to the default branch, or create tags or releases on GitHub. Writes
go only to the worker's own branches and pull requests.

## 13. Budget behaviour (both see the banner)

- Warn level (default 80 percent): yellow banner "Budget warning: ... New runs stop at 100
  percent." Runs still start.
- Stop level (default 100 percent): red banner "Budget exhausted: ... New runs are paused until
  the period ends on <date> or the budget is raised. Runs already in progress finish their
  current step." Send is disabled. The admin sees "Request top-up".
- In "Own key" mode nothing is enforced; the panel shows the box's own usage estimate.
- PHOENIQS (Switzerland) is always own key and not metered by the box.

## 14. Administration, Remote access (admin only)

Rechecked in docs part 10 (section 24e) against release 2026.12.11-99ea4b8: the place is **Settings** ›
**People and access**, part **Reach the box from home**.

| Label | What it does | Undo |
| --- | --- | --- |
| Disclosure "What passes through Truchsess": "Reaching your box from home goes through our remote service. ..." | What passes through the remote service (Cloudflare, "Who runs the connection"). | n/a |
| "Code from Truchsess support", tick "Settings can also be opened from home", tick "I have read what passes through Truchsess.", "Switch on" | Switches remote access on. The code comes from support. | "Switch off". |
| Tag "Off", "Connecting", "On"; "Your people sign in from anywhere at ... with a code sent to their e-mail."; "Last contact", "Last error" | Remote access state. | n/a |
| "Switch off", then "Yes, switch off" or "Cancel" | "From home, nobody can sign in any more. In the office everything stays the same. Switching on again needs a new code from support." | Needs a new code. |
| "Settings can also be opened from home." or "Settings opens only in the office. From home, administrators see Home, Chat and Agents." with "Change" (office only) | Whether an administrator may open Settings from home after the box password. | "Change". |
| Note on the remote address: "You are on the remote address. Secrets, SSH and rolling back can only be changed in the office, on the local address." | Shown to everyone on the remote address. | n/a |

On the remote address a person enters their e-mail, types the one-time code that arrives by
e-mail, and is in the portal as themselves. Only e-mails of accounts on the box get in
("Your e-mail is not a member of this Truchsess. Ask your admin."). Refused on the remote
address: every password and secret (sign-in with a password, password change, one-time passwords and
invitations, the AI provider, own AI keys, the web search key, API keys, GitHub App keys, mailbox
passwords and client secrets), SSH, store enrolment and trusting publishers, switching remote access on
and the Settings-from-home choice, safety copies and restore, rolling back, old assistant conversations,
the V1 import.

## 15. Gaps: what people would expect but cannot do yet

Each gap has the workaround today and who to ask. "Support" means the support contact set in
the manual's configuration. The page `/not-yet/` is generated from this table:
run `npm run sync:not-yet` after a change (CI fails when the page and this table differ).

Closed in the checked release (they no longer appear on `/not-yet/`): G1 (reset a forgotten
password), G2 (remove, disable or rename a user, change an e-mail), G4 (change your own password).
Closed in docs part 7a (release Truchsess 2026.10.21-84a4137): G5 (who may use an agent is set on
its card, #141), G19 (store installs update, #85 and #134), G22 (updates at night, #149). Added in
part 7a: G37 to G40 (mail and calendars). Closed in docs part 7b: G34 and G35 (the box activates
with the code from the card and gets its starter credit in the guided first setup, #143 and #147).
Closed in docs part 7c: G25 (PDF, Word, Excel, PowerPoint and pictures as Chat attachments, #164;
in release 99ea4b8 an agent sees pictures when its AI does, and zips of files are taken too). Added in docs part 10 (section 24e): G42
(MEM4 not active in the release) and G43 (the SSH switch does not say yet what support can read).
Changed in docs part 14 (section 24k): G7, G14, G30, G31. Added: G65 to G69.
an agent still cannot see pictures, which /use/attach-files/ says). Closed in docs part 16: G41 (the box
merges the pull requests of an approved plan by itself, with dry runs and the switch Merge by itself, T151);
pictures reach an agent whose AI sees pictures (IMG1).

| # | Area | Gap | Workaround today | Who to ask |
| --- | --- | --- | --- | --- |
| G3 | Accounts and roles | Making a member an administrator, or an administrator a member, after they were added. | Remove the person and add them again with the other role. | Support. |
| G6 | Accounts and roles | See other people's runs as a member, or share a run. | Members see own runs only. Share the result file or text another way. | Administrator (sees all runs). |
| G11 | Knowledge, workboard and products | See, search or edit a product's documents in the portal, or look at older revisions. | Ask an agent with knowledge permission to search, read or quote a document (it can also read an older revision). The company memory is searched and its facts deleted under Settings > Your company > What the box knows. | Administrator. |
| G7 | Approvals and autonomy | Decide another person's approvals as a member or product owner who is not named in that product's rules. | The administrator links the person under **People the rules name**; they then decide that product's approvals and merge requests. A private task, and a task after outside web content, are decided by the task's own person anyway. | Administrator. |
| G12 | Knowledge, workboard and products | Delete a knowledge document. | Import a corrected version (it becomes the current one). A document cannot be removed. | Support. |
| G13 | Knowledge, workboard and products | See the workboard in the portal. | Ask an agent with workboard permission to list or update cards in a task. | Administrator. |
| G15 | Knowledge, workboard and products | Withdraw a request. | Ask the administrator to answer it with Not now on Home. Products can be renamed, archived and restored; nothing is deleted. | Administrator. |
| G16 | Knowledge, workboard and products | Decide a product or agent request that a member sent with an older version (Home shows it with Open the request). | The administrator adds the product under Settings › Your company, or the member presses Add this agent on the agent's card. | Administrator. |
| G14 | The box | Report a problem to support from the portal. | Ask Truchsess first. Then collect the task's Details (Settings › Advanced › Activity, part Tasks), the update log (Settings › Advanced › For support, Update log, Details) or Copy logs in the installer, and send them with a description to support. | Support. |
| G17 | Agents and the store | A second copy of a store agent when the store does not sell copies. | When the store sells copies, the agent's settings offer Add another copy. Otherwise a signed package file can be installed several times. | Support. |
| G18 | Agents and the store | Roll back an agent to an earlier version. | Not offered. Uninstall and install the earlier signed file (the workspace is lost). | Support. |
| G20 | Agents and the store | Leave the store (undo enrolment). | Not offered in the portal. Cancel every subscription. | Support. |
| G21 | The box | Change the box's name or address (always `truchsess.local`; `myai.local` also works). | None. | Support. |
| G23 | The box | Choose the time of the nightly safety copy or how many copies are kept, or set up (or enter again) the storage for the copy outside the box. | The box makes a copy every night after 03:30, box time, and keeps the newest 7. Truchsess sets up the storage outside the box for each box; without it, download a copy now and then and keep it outside your office. | Support. |
| G24 | The box | A model running on the box ("On this box only"). | No local model ships yet; this choice refuses every run. Use PHOENIQS (Switzerland) for "Switzerland only". | Administrator. |
| G26 | The box | Remote sign-in for secrets (passwords, keys, updates, knowledge import). | Do these in the office on the local address. | Administrator. |
| G27 | Agents and the store | The LinkedIn posting agent. | Planned, not in the store yet. | Support. |
| G28 | Agents and the store | Change the company rules (owner policy) for every agent at once. | On each agent's settings page (Team, its card, Settings for this agent), press "Allow for" the agent on the line it needs, or "Remove" to take it back. Install answers change with "Change". | Administrator. |
| G30 | The box | A language other than German or English, or every screen in German. | Choose Deutsch or English under Your account. Some screens stay in English. | Support. |
| G31 | The box | Check the certificate fingerprint before the first account exists (the box's screen and the first page do not show it). | Do the first setup only on your own office network, and compare the fingerprint on the Sign in screen afterwards. The administrator also finds it under Settings › Advanced › For support, part Remote access for support (SSH). | Support. |
| G32 | Approvals and autonomy | Change an autonomy level, for every agent or for one agent. | Every kind of action keeps its default level. To let one agent publish, send messages outside, spend money or chain actions without asking, grant a standing approval on its settings page (Allowed without asking). | Administrator. |
| G33 | Approvals and autonomy | Approve a repository comment, issue or push before it happens. | Repository actions tell you after; their level cannot be changed. To approve each change, do not give the agent a repository and ask it to describe the change in its answer. | Administrator. |
| G29 | Approvals and autonomy | Notifications (e-mail or chat) when an approval or a check waits, or a run ends. | Open Home: the number next to the logo (on a phone, next to the Home tab) shows how many things wait, and Needs you lists them. | Administrator. |
| G36 | Tasks | Speech recognition by the phone itself (Apple or Google). | Use "Tap to talk": the box turns speech into text, and the audio stays on the box. | Administrator. |
| G37 | Mail and calendars | Shared mailboxes and the online archive at Microsoft 365. | Not read: Penn reads your own Inbox (Focused and Other). "Connect with Microsoft" works for Microsoft 365 mail and calendars; Outlook.com and Hotmail work as a private mailbox. | Support. |
| G38 | Mail and calendars | Proton Mail or Tuta mail. | Not possible: their mail is end-to-end encrypted. Use another mailbox. | Support. |
| G39 | Mail and calendars | An agent sends, deletes or moves mail. | Never: agents read mail and write drafts. The drafts wait in Truchsess, on the task; copy one into a reply in your mail app and send it yourself. | Administrator. |
| G40 | Mail and calendars | An agent creates, changes or answers a meeting. | Never: agents only read calendars. Make the change in your calendar yourself. | Administrator. |
| G44 | AI and costs | Buy an AI top-up yourself that stays until it is used. | On Settings, The AI and costs, press "Ask for more credit", choose the amount and send the request. Truchsess answers on Home; you pay only when the credit is added. | Administrator. |
| G45 | AI and costs | A budget for one agent or one member. | One monthly limit counts for the whole box. The rows of This month on Settings, The AI and costs show what each agent used. | Administrator. |
| G42 | Knowledge, workboard and products | Every agent of the built-in publisher searches the company memory as part of the box, without asking. | An agent searches the company memory only when its package asks for "Search the company memory" and the company rules or an administrator allow it. | Administrator. |
| G43 | The box | The SSH switch for support says on the box that support can read everything while it is on, private tasks included. | Switch SSH on only for a call with support, and switch it off when the call ends. It switches itself off after 24 hours. | Administrator. |
| G52 | Accounts and roles | Reset the password of the only administrator. | None in the portal. With a second administrator, support resets it over SSH after the second administrator switches SSH on under Settings › Advanced › For support. Add a second administrator in time. | Support. |
| G53 | Agents and the store | Connect the box to the store with a separate enrolment code. | Use the activation code from the card: at the first run, or with Switch to managed AI under Settings › Advanced › Your own AI. After the store refused the box: Connect to the store again under Settings › Updates and safety copies, with a code from support. | Support. |
| G54 | The box | See more than the last 100 tasks and the last 30 changes in Settings › Advanced › Activity. | Download the audit on the same page. | Administrator. |
| G50 | The box | Go back more than one version, or choose the time of the night update. | Settings > Updates and safety copies offers only the version before (in the office). Updates at night run between 02:00 and 05:00, box time. | Support. |
| G61 | Customers | Add a new company by hand on Companies. | Tell Penn about a meeting or a call, or confirm an agent's card for a new customer. | Administrator. |
| G62 | Customers | Website facts for a company outside Switzerland. | The box reads only the Swiss commercial register. Add what you know as a note on the company's page. | Administrator. |
| G63 | Customers | Messages from customers on WhatsApp, and a company WhatsApp number. | Not available yet. Tell Penn how the conversation went. | Support. |
| G64 | Mail and calendars | Penn puts its drafts into your mailbox's Drafts folder. | Not any more: drafts wait in Truchsess, on the task. Copy one into a reply in your mail app. | Administrator. |
| G65 | Getting help | Switch the AI of Ask Truchsess off or on. | No page has this switch in this release: Ask Truchsess is on for everyone. Ask support when your company does not want it. | Support. |
| G66 | Tasks | Switch voice input (Tap to talk) off or on for the whole box. | No page has this switch in this release: voice input stays as it is, on for a new box. Ask support. | Support. |
| G67 | Tasks | Switch work on a schedule off or on for the whole box, or change how often agents may work on their own. | A new box allows routines at most every 15 minutes. Each person switches their own routine, for example Penn's new-mail check, on or off on the agent's card. | Support. |
| G68 | Mail and calendars | Truchsess learns from the mails you send from a Microsoft 365 or Google mailbox. | It learns only with a mailbox connected by IMAP. Use Teach the agent on the task instead. | Administrator. |
| G69 | Getting help | Send a request for something the box cannot do to the team that builds Truchsess. | Ask for it to be built in Ask Truchsess saves the request in My requests, on the box only. Write to support what you need. | Support. |

## 16. Workers (store functions)

Source: the packages' own definitions (`agent-definition.json` on the main line of the package
repository), given by the supervisor on 2026-10-08. This session could not read that repository;
the box shows the same facts before **Install**. Function to package:

| Store function id | Packages |
| --- | --- |
| software-delivery | build-issue-writer, build-instructions-keeper, build-qa-reviewer, build-security-reviewer, build-ci-fixer, build-merge-gate |
| product-ownership | product-owner |
| website-care | website-owner |
| design-review | ivo-design-v2 |
| marketing-planning | marketing-planner |
| strategy-and-challenge | strategy, challenger |
| pricing-and-business-models | pricing-models |
| visibility-in-ai-search | ai-visibility |
| linkedin-posting | planned, no package yet |

Each worker page lists every permission in the portal's plain words, the install question that
fills each permission with a value chosen at install, and whether the permission must be allowed
in **Owner policy** (fixed permissions) or is allowed by the install answer (verified in the
activator: an answer is added to the owner's allow list for that install). No package has a
protected action, so none asks for an approval in this release. Prices are not written on the
pages; each links to its catalog page.

## 17. Autonomy levels (in the release since `f1af221`)

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| Levels "Runs on its own" (green), "Tells you after" (blue), "Waits for your check" (yellow), "Asks you first" (orange), "Always asks, with a reason" (red) | Both see them on cards | How much a worker does on its own per kind of action. | n/a |
| "Waiting for your check" / "Waiting for the owner's check" | Admin decides; the member sees the waiting line and "The result waits for the owner's check. You see it once the owner accepts it." | The run finished; its result and files are hidden from everyone but the administrator until Accept. A run cancelled before Accept keeps them hidden. | n/a |
| "Accept", "Confirm accept", "Note (optional)" | Admin | Releases the result: "The run is finished and its result is shown to everyone who may see the run." | No. |
| "Send back", "Confirm send back", "Note for the package" (required: "Write what the package should change first.") | Admin | One rework turn with the note, then held again. Once per run: "Sent back once already: accept it, or cancel the run." | No. |
| Approval card with a level label; "Reason (required)" and "This action always asks, and your decision needs a reason." | Admin | For "Always asks, with a reason". | No. |
| Held write: "Nothing is written yet. Approve writes it exactly as shown; Refuse writes nothing." | Admin | A knowledge or workboard write raised to "Asks you first" or higher waits for the decision. | No. |

Floors and raises (the panel's own words):

| Kind of action | Floor | Can be raised to |
| --- | --- | --- |
| Reads its own workspace; Reaches the internet through the box's list; Renders web pages in its sandbox; Reads repositories; Reads test results; Reads company knowledge; Reads the workboard | Runs on its own | Fixed |
| Writes files in its own workspace | Runs on its own | Tells you after, Waits for your check |
| Hands work to other packages | Runs on its own | Tells you after, Waits for your check, Asks you first, Always asks, with a reason (the last two since `12b3acf`) |
| Writes company knowledge; Changes the workboard | Tells you after | Waits for your check, Asks you first, Always asks, with a reason |
| Comments on and reviews pull requests; Creates and updates issues; Pushes its own branches and opens pull requests | Tells you after | Waits for your check |
| Publishes; Sends messages outside the box; Chains further actions; Spends money (within its limit) | Asks you first | Always asks, with a reason |
| Uses credentials; Deploys | Always asks, with a reason | Fixed |

A check holds the result, not the writes: workspace files, knowledge revisions, workboard changes
and repository comments, issues and pushes stay. Spending above the per-action limit stays
refused, and merges stay impossible.

## 18. Hand-offs between workers (in the release since `12b3acf`)

Input: the section "For the user docs" of truchsess PR #60, checked against the `12b3acf` source
(portal run card, approval card, the spine's refusal messages).

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| Run card block "Handed over to other packages": each handed-over task with the worker's name (link), state and cost; "Cost with the handed-over tasks: ..." ("so far" while running) | Both (on runs they may see) | Lists the work this task handed to other workers. | n/a |
| "Handed over by <worker> from its task <run>" (link back) | Both | Shown on a handed-over task. It appears in the chat and history of the person who started the first task. | n/a |
| Link to a run of an uninstalled worker: "That package is not installed any more; its run stays in the run history." | Both | | n/a |
| Approval card for a held hand-off: "hand this task to <worker>: ..." with the full task text; "Nothing starts yet. Approve hands this task over exactly as shown (the other package works with its own permissions); Refuse starts nothing." | Admin | At "Asks you first" or "Always asks, with a reason" for "Hands work to other packages". | No, once decided. |

Limits (the worker says why in its answer): the permission "Hand work to one other installed
package" for that exact worker; at most 3 handed-over tasks open per task; at most 2 levels deep;
never back to a worker already in the chain; a worker on a local model takes no handed-over work;
no start when the monthly budget is used up; the product must be one of the asking worker's
products. The handed-over task runs with its own worker's permissions, lane and data rule. While
two tasks wait for work they handed over, a new task can show "Created, waiting for the worker".

## 19. Known issues (reported by the supervisor and the task PRs, 2026-10-08)

| Issue | Who | Cause | Workaround | Fix |
| --- | --- | --- | --- | --- |
| Gideon (Visibility in AI search), asked about a website other than the one installed, writes a misleading report that the site is unreachable. | Both | The box blocks every host but the install answer; the agent reports the block as "unreachable". | Ask only about the installed website; change it with Change on the agent's row. | T51 and Gideon 1.0.1 |

## 20. Notes for the Website Owner

- When T51 and Gideon 1.0.1 ship, remove the Gideon row in section 19, the known-issue box on
  `/agents/visibility-in-ai-search/`, the note in `/admin/agent-rules/` example 1 and the matching
  row on `/troubleshooting/`. When T49 (a unique name per box) ships, update "Two boxes in one
  office" on `/setup/unbox-and-connect/` and `/troubleshooting/`. When T47 ships (Trust button on
  the store card, Copy button for passwords, no "worker" in the portal), update
  `/setup/store-enrolment/`, `/admin/store/`, `/admin/users/`, `/setup/members/` and remove the
  "(the agent)" notes.
- When G3 (a second administrator) or G5 (which agents a member sees) is decided and built,
  update the gap table, `/start/roles/`, `/admin/users/` and `/setup/members/`.
- When the trusted-certificate decision is built, update the certificate steps on
  `/start/member/`, `/setup/unbox-and-connect/` and `/troubleshooting/`.
- Reader pages never show internal task numbers; `npm run check:text` fails on one. Task
  numbers stay in this inventory.
- `/start/member/` says "agent" for the AI workers, as the portal is moving to that word. The
  other pages still say "worker"; change them when the portal shows "agent".
- The installer's own texts say "Truchsess setup" and "Truchsess-Setup-" (checked on master
  b0465b2 for DOCS9 PR 1).

## 21. Where everything is since `da06988` (T40, PR #73)

From `docs/architecture/portal-structure.md`, section 1.3, checked against the portal page.

| Function | Before | Now |
| --- | --- | --- |
| Budget banner, "Request top-up" | Chat | Chat |
| Run history, audit trail | Runs tab | Runs (with filters and search) |
| Waiting for your decision, Tells you after, standing approvals | Approvals tab | Approvals |
| Decide product and agent requests | Administration, General, "Approvals" | Approvals, "Requests" |
| Products, add a product, product catalog | Products tab; General | Administration › Knowledge, "Products and their knowledge" |
| Request a new product, request another agent, your requests | Products tab; Requests tab | End of Agents ("Ask for a product or an agent", "Your requests"); members also see "Your products" there |
| Your account, change your password | Your account tab | Your account, from the name in the navigation footer |
| Store, install from a package file, installed agents | Administration, Packages | Agents ("Store", "Install from a package file", "Installed agents") |
| Trusted publishers, owner policy, data rule, autonomy levels, model lanes, "Change AI provider" | Administration, Packages; General | Administration › Agent rules |
| AI of this box (switch to managed AI) | (new) | Administration › Agent rules |
| Self-tests | Administration, Packages | Administration › System |
| Company name (new), system (release, update, roll back), voice input, earlier assistant conversations | General | Administration › System |
| Backups (recovery key, backups, restore, enter these again) | General | Administration › Backups |
| Budget | General | Administration › Budget |
| Add a user, People and access, assign product access, product access | General | Administration › People and access |
| Operator SSH access | General | Administration › Remote access ("Operator access over SSH") |
| Company activity | General | Administration › Overview ("Recent activity") |
| Needs your attention, Areas | (none) | Administration › Overview |
| Import documents | Administration, Knowledge | Administration › Knowledge |
| Connections, Remote access | same | same |

The portal's shared "Not yet" note links to `/not-yet/`; no built page uses it today.

Server messages that still name the old places (quoted as they are; the manual says where to go):
- "This appliance has no products yet. Add one on the Products tab, then install again."
- "The AI is not set up yet. Activate it with the code from the card under Administration, General, or choose your own AI key there." (after "Activate later")

## 22. First run with an activation code, managed AI, starter credit (T42, PR #68)

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Activate this box": "Activation code", "Activate", "Private test server (advanced)" ("Store address", "CA certificate of the test server (PEM)"), "Try again", "Continue" | Admin, at the first run while no AI is set | Steps "Enrol this box in the store", "Store the AI key", "Set up the managed AI (never kept, never trained on)", "Set the starter credit", "Test the AI"; then "AI is ready." | Change AI provider. |
| "Use my own AI key instead" | Admin | Opens "Choose the appliance AI". | n/a |
| "Activate later" | Admin | Opens the portal without AI, with the note quoted in section 21. Shown again at the next sign-in while no AI is set. | n/a |
| Administration › Agent rules › "AI of this box": "Switch to managed AI with an activation code", "Activation code", "Switch to managed AI", "Try again" | Admin | The same steps for a box already set up. A store without this service: "This store does not deliver the AI to a box that is already enrolled yet. ..." | Change AI provider. |
| Starter credit | Both see the banner | One time, CHF 50 (from the store), no monthly reset. Warning at 80 percent ("AI starter credit: N percent is used ..."), stop at 100 percent ("The AI starter credit is used up. New runs are paused. Request a top-up, or use your own AI key."), with "Request top-up" and "Use my own AI key". | Top-up, or own key. |
| Key refused | Both see the banner | "The AI key of this box was switched off by the provider. ..." / "The AI key of this box has no credit left. ..." | Top-up, or own key. |

Messages: "This activation code was already used. Ask the operator for a new one."; "The store does not know this activation code. ..."; "The store could not be reached. ... The code was not used."; "This box has no store address set. Open "Private test server (advanced)" and enter the store's address."

Not live (gaps G34, G35): the store's activation service (FAIVR F6) and the production store address (`storeOrigin` is empty in the image). Until both exist, Activate stops at the first step on a customer box.

The one-time administrator code (installer, "Code from the installer") and the activation code (card) are different codes.

## 23. Phone and voice input (T20, PR #63, release `c7fabcd`)

| Label | Who | What it does | Undo |
| --- | --- | --- | --- |
| "Tap to talk" (next to Send), "Tap to stop · 0:12 of 1:00", "Making text…" | Both | Records up to one minute (tap again to stop; Space while the key is selected). The box turns it into text and sends it at once, marked "Spoken" ("Sent as you said it."). Into the message box instead, for Send, when an agent waits for an answer or a message is still being sent. Never approves or refuses. Escape cancels ("Cancelled: nothing was sent to the box."). | n/a |
| "Spoken": Auto, Deutsch, English | Both | The spoken language, kept per person. | Yes. |
| "Read answers aloud", "Read aloud", "Stop reading" | Both | Reads an answer with a voice on the phone (local voices only): "No voice on this phone reads without the internet". | Yes. |
| Administration › System › "Voice input": "Voice input (speech to text on this box)" | Admin | On by default; off: "Voice input is off: nobody on this box sees "Tap to talk"." | Yes. |

Audio goes only to the box ("Speech is turned into text on this box. The recording is deleted as soon as the text is made and is never stored."). On the remote address: "On the remote address your recording passes through Cloudflare on its way to this box." Voice works on the remote address. Activity: one line per clip, never the text. Not offered: the phone's own speech recognition (gap G36).

## 24. Update with changed permissions (T44, PR #72, release `c7fabcd`)

An upload of a new version whose permissions or questions differ shows the change once for all installs ("Adds", "Removes", new questions, and per added permission what the owner policy would do). The button reads "Update and grant (all N installs)"; nothing changes until it is pressed; the installs keep running. After the update, grants are computed as at install. Activity: who confirmed, what was added and removed. Store installs are not updated from the box (G19).

## 24a. Settings help, page by page (T143)

Checked against oldschool-ag/truchsess#186 at `12e6bb7` (T135, Train 9, not yet in a published
release) and against the published release 2026.10.24-2bb4bff. What #186 adds is inside
`<ComingNext>` on each page.

- **Pages:** `/settings/` (overview), `/settings/people/`, `/settings/ai/`, `/settings/updates/`,
  `/settings/company/`, `/settings/account/`, `/settings/advanced/` and one page per Advanced
  topic: `ai`, `files`, `apps`, `older`, `activity`, `support`, `costs`, `products`.
- **Anchors:** every section of an Advanced topic is a heading whose anchor is its key in the box's
  list (`docs/settings-places.json`, the copy of `SETTINGS_PLACES` at `12e6bb7`). The parts of the
  other pages have fixed anchors too (for example `/settings/people/#invite`), but the box's list
  has no entry for them yet.
- **Your account** has no entry in the box's list; the box opens it at `#account` (and
  `#account/learned`). Since #359 (RD3) its mail and calendars are on **Connections** ›
  **My connections** (`#connections`, `#connections/mail`, `#connections/calendars`; the old
  `#account/mail` leads there). Your account keeps one line and **Open Connections**
  (`/settings/account/#connections`); the full help is `/use/connections/`.
- **People and access, The AI and costs, Your account:** unchanged since 2bb4bff on #186. The
  redesign of T133 and T134 is not built, so the pages describe what the box shows today.
- **Who sees it:** every Settings page and every Advanced topic is for administrators only (menu
  filter, the "Only for administrators" page, admin routes); Your account is for everyone.

Box texts that still name old places (seen while checking, for the box side):

| Where | Text | Where it leads now |
| --- | --- | --- |
| The AI and costs, the two AI lines | "Settings > Advanced > AI" (plain text) | AI key, data and costs (`/#advanced/costs`) |
| Your company, archived products, Restore | "assign it again under Settings > Advanced > Knowledge" | Product access (`/#advanced/products`) |
| Connections > My connections, Calendars, a choice not set up (Microsoft 365 without the Truchsess app) | "Set it up once under Settings > Advanced > Connections." | Your own apps (`/#advanced/apps`) |
| Agents from files, a grey Install | "Allow the publisher under Settings > Advanced > Agents, Trusted publishers, first." | Agents from files, Trusted publishers |
| The budget banner's top-up button | opens `#advanced/ai` and looks for the top-up field there | Costs in detail (`/#advanced/costs/costs`) |

Other open points from the check:

- Microsoft 365: the hint says "The box reminds you on Home 14 days before.", the set-up steps say
  a month, and the part itself warns from 30 days; no Home reminder was found. The page says only
  that the part warns shortly before the secret expires.
- ChatGPT sign-in: after **Use ChatGPT on all lanes** the message says to apply the lanes to
  installed agents, but Models has no separate Apply any more (its Save applies).
- Trusted publishers: #186's description says the box trusts the store's own publisher by itself
  once (its test `test_the_box_trusts_the_stores_own_publisher_once`); the part keeps a **Trust**
  offer for a publisher the store offers that the box does not trust yet. The page describes only
  the offer; the automatic trust was not traced in the page's code.
- Download the audit shows no progress or error on the page.

## 24b. Docs part 7e: Trains 8 and 9, H1 and H2

Checked against the current release 2026.10.28-3ef8a18 (`3ef8a18`). The releases 2026.10.24-94dbbf0
(H1, #193), 2026.10.25-af84ac2 (Train 8, #195: #179 with #167, #184, #187, #194),
2026.10.25-3161da0 (Train 9, #186) and 2026.10.28-3ef8a18 (H2, #199) are on `/releases/`. Every
`ComingNext` box of the Settings help is now released text naming 2026.10.25-3161da0.
`docs/settings-places.json` was synced from `3ef8a18`: the box's list is the same as at #186's
`12e6bb7` (Advanced keeps **AI key, data and costs** and **Product access**).

- **People and access, The AI and costs, Your account** (T134, T133 in Train 8): rewritten to the
  released pages (a person's own page, Remove with 30 days of Undo, the one data question,
  estimated own-key amounts, What happened, More credit; You, Mail and calendars with Undo for 8
  seconds). The anchors of #13 are kept; new ones: `/settings/people/#person`,
  `/settings/ai/#events`, `/settings/ai/#credit`, `/settings/account/#you`.
- **H2:** `/admin/product-rules/#when-the-rules-cannot-be-read` (the reasons and steps from
  `company_os_playbooks.py`), `/admin/connections/#refresh-a-github-connection` (the Refresh lines
  from `company_os_connections.py`).

Found while checking (for the box side):

- The GitHub organisation blocks with **Refresh** show only on an agent's card, under
  **Connections it uses**. Their old panel (`githubConnectionPanel`) is inside the hidden
  `advancedOld` holder since Train 9.
- H2's steps on the Rules panel name "Settings > Advanced > Connections". That place leads to
  **Your own apps**, which has no GitHub organisation blocks and no **Refresh**.
- Other pages of this manual still name "Settings > Advanced > Connections", "Advanced > Box" and
  similar older places (for example `/use/start-a-task/`, `/use/knowledge/`, `/admin/connections/`).
  A sweep of those names is a separate docs task.

## 24c. Docs part 9: Connections, Microsoft, calendars

Checked against truchsess master `70012e15` (#359 Connections page, #294 and #362 Microsoft, #475 and
#495 calendars, #396 the pipeline switch only). New page `/use/connections/`. Mail and calendars are on
**Connections** › **My connections**; **Your account** keeps one line and **Open Connections**.
**Connect with Microsoft** works for Microsoft 365 mail and calendars; Outlook.com and Hotmail work as
a private mailbox (G37 now names only what is still not read at Microsoft 365).

Not checkable from the box's code, so left out of the pages:
- Removing the Microsoft approval in "My Apps": the box only deletes its own copy of the sign-in
  (Microsoft offers no revoke for one app's token); the pages say the approval stays at Microsoft and
  to ask IT.
- GitHub and API keys still name **Settings** › **Advanced** › **Connections** on `/admin/connections/`
  and `/setup/connections/`; the box's list has no such topic any more (`/#advanced/connections` leads
  to Your own apps). Not rechecked in this part.

## 24d. Docs part 9: Home and Team

Checked against truchsess master `ae75e9e` (#305, #381 and #437 Home; RD7c: Your agents, Recent
results, Waiting for others and Answers to your requests moved from Home to Team, and the Box tiles
to Settings; #238, #271 and #363 Team; #355 and #387 the quiet chat and results; #464 hand-offs come
back; #432 voice). New page `/use/team/`. Home shows the morning line, warnings and notices, Needs you,
Today, overdue follow-ups, the Customers card and the product cards, and Talk to Truchsess. "Remember
this" is now "Teach the agent", under **More** below an answer. Voice: "Tap to talk", one minute,
sent at once as spoken (section 23). Home decides in place an agent's website request (Allow or
Refuse) and, for the task's own person only, a private task's text to send out (Yes or Not now, PRIV1);
every other approval opens its card in the chat (YC1, #651). A private task's result check and a SEP1
card ("... would go to an agent that reaches the internet", #700) go to the task's own person only. A protected action is refused on
the task until Truchsess can carry it out itself (YC2, #680). The SSH line on Home (SSH0, #499).

Notes from the box's code, not changed in the pages:
- **Your account** still says "use Remember this" in one line, while the rest of the box says
  "Teach the agent". The pages use "Teach the agent".
- The chart on Team carries the heading "Rooms" in the page's markup, while rooms are hidden. The
  pages do not name that heading.
- Other pages still name Recent results or Your agents on Home (admin, agents, start, settings,
  use/email, use/workboard, use/ask-truchsess). Not rechecked in this part.

## 24e. Docs part 10: Privacy and security

Checked against release 2026.12.11-99ea4b8 (truchsess master `99ea4b8`): PRIV1 (#457 in Train U5 #670, and
#695), SEP1 (#663 in Train U6 #700), OCSEC1b (#674 in #700), YC1 (#651 in #670), YC2 (#680 in Train U5b #689),
MEM2 (#343), Train 14 (#324), MEM3 and WB1 (#424), MEM5 (#454), MEM6 (#462), MEM7 (#466), MEM10 (#496), MEM4
(#453 in #689), MIC1 (#432), EGR1 (#469), SSH0 (#499), AT1b (#317). New page `/start/privacy-and-security/`
(in the sidebar under Start, and a fixed page). Glossary: new entries **Company memory** and **Private task**.

- **Private tasks:** what makes a task private (private mailbox, chats, own memory, another private task's
  answer), "A private task by ..." for everyone else, the person's own check ("Waiting for your check" against
  "Waiting for the owner's check"), the Yes card ("This task is private. Yes sends exactly this, once. Not now
  sends nothing.", **Yes**, **Not now**; Home "Sent once, as shown." or "Nothing was sent."), the model rule
  line.
- **Reader or internet:** the Home item "... is set aside: it would read private messages and reach the
  internet." with **Keep reading messages** and **Keep the internet**; hand-offs with private content on
  the Yes card with **Show everything**.
- **Company memory:** **Remember this for the company** unticked for every message (the first-use line, the
  failed-send line), the true line under the message (MEM5 `company_os_memory_statement.LINES`), the Home
  question (**Keep it for the company**, **Keep it only for me**, **Do not keep it**), **Undo** then
  **Confirm forget** (the "Forget this" button is gone), **Fact** or **Rule for every agent** on the approval
  card, **Delete** on a fact under Settings > Your company > What the box knows, what an agent may search.
  Rewritten: `/use/start-a-task/#what-truchsess-remembers` (it said the company remembers by default),
  `/use/knowledge/` (Advanced > Box and Recent results places), `/use/what-truchsess-learned/` (the
  company-memory parts and the administrator's places: the Knowledge panel of Advanced is in the hidden
  old holder; Learning limits are on Memory health).
- **SSH for support:** off when the box arrives, only an administrator switches it on, 24 hours, the Home
  line; while it is on, support can read everything on the box, private tasks included (#695, a design doc
  line; no box text says otherwise). `/settings/advanced/support/` says so.
- **Remote access:** `/admin/remote-access/` rewritten where the release differs: the tick
  **Settings can also be opened from home** and its **Change** (was "Allow Settings on the remote address"),
  **Yes, switch off** with its line (was "Confirm switch off"), the state tag Off, Connecting, On, no Home
  tile, the support place (**For support**, the **SSH** switch), and the table of what works on the remote
  address (from `LOCAL_ONLY_*` and `REMOTE_ALLOWED_POST_PATHS` in `company-os-portal.py`).

Not in the pages, and why:

- MEM4: `OLD_SCHOOL_KEY_IDS` is empty in `services/faivr-marketplace/app/company_os_activator.py`, so no
  agent gets memory search as part of the box and **Switch off for this agent** never shows. Gap G42.
- The follow-up that makes the SSH switch say what support can read (truchsess#694) is not merged. Gap G43.
- OCSEC1b has no words on the box; the page says what it does in one short section.
- "Only you see your lessons; administrators do not." (quoted on `/use/what-truchsess-learned/`) is not in
  the release; the box says "Only you see what Truchsess learns from you." The page now quotes that.

Found while checking (for the box side or other parts):

- The **Import documents** panel says "Only in the office, on the local address.", while the portal
  allows the knowledge upload, review, import and discard on the remote address (T147
  `REMOTE_ALLOWED_POST_PATHS`). The remote-access table leaves importing documents out.
- `/admin/products-and-knowledge/` (Look after the company memory, Search by meaning) still names
  Settings > Advanced > Box, panel Memory; the release has it on Memory health under Settings > Your company.
  `/settings/company/` says **Find** and **Ask the memory** change nothing, but a fact found there has
  **Delete** with **Undo**. Not changed in this part (Settings and admin pages).
## 24f. Docs part 11: Where data and AI go

Checked against truchsess release `2026.12.11-99ea4b8` (#491 and the data-rule PRs: one data rule
for text, pictures and files, the floor "never trained on" for sensitive agents and private tasks;
#458 AI1a: answer-size caps of 16,000 tokens, 32,000 on the Frontier lane, and providers that keep
data for safety checks do not count as "never kept"; #463 KEY1: the AI key sealed to the box's
security chip; #467 AI1c-1: the AI allowance and top-ups; #268: the efforts the AI engine takes).
Pages: `/setup/ai-providers/` (new section "Where your data goes", anchor `#where-your-data-goes`,
linked from the privacy page), `/settings/ai/`, `/settings/advanced/ai/`, `/settings/advanced/costs/`
(now an older-name page), `/settings/advanced/`, `/admin/agent-ai/`, `/admin/agent-rules/`,
`/admin/ai-providers-and-lanes/`, `/admin/budget/`, `/setup/budget/`, `/start/glossary/`.

- **Settings › Advanced › Your own AI** holds eight parts: Models, A private AI company, ChatGPT
  sign-in, Own AI key, AI of this box, Costs in detail, Which AI providers may see your data, Keys
  for installed agents. The topic "AI key, data and costs" is gone; its old links open this page.
  Own AI key, AI of this box, A private AI company, ChatGPT sign-in and Keys for installed agents
  show their fields only while "Show expert fields" is on.
- **Own AI key** has two buttons: "Use your own AI key" (OpenAI, Anthropic, Mistral or OpenRouter,
  with the one data question per AI company; a yes can loosen the data rule) and "Change AI
  provider" (the full provider page). With an own key the first button also reads "Change AI
  provider". The Settings page "The AI and costs" has no key button.
- **Agent rules** (Owner policy, autonomy levels, schedule rule, standing approvals form) sit in a
  hidden holder: an administrator cannot open them. The company rules start as the recommended
  rules; one agent gets a declined line with "Allow for" on its settings page. Standing approvals
  are granted on the agent's settings page, part "Allowed without asking". Gaps G28, G32 and G33
  rewritten.
- **The AI and costs**: the month (or "Starter credit"), one row per agent, the monthly limit (an
  own-key box stops at the box's estimate too), What happened, More credit with "Ask for more
  credit", and Web search (Brave Search keeps queries up to 90 days). The "Top up" block is hidden
  while the AI ledger is off (`COMPANY_OS_AI_LEDGER` false in the release): top-ups only in NotYet
  (gap G44). No budget per agent (gap G45).
- **KEY1**: the two lines on The AI and costs, "could not be sealed" and "no longer opens on this
  computer". The box's line still says "Settings > Advanced > AI". "Prepare for shipping" is not in
  the portal, so the pages do not name it.
- **Agent AI**: Team, the agent's card, Settings for this agent, Subscription and AI. The card's AI
  line names the model and who pays, for example "AI: Kimi K2.6 · billed to the box's OpenRouter
  key". "Open AI settings" and "Choose another AI for ..." are on the agent's card.

Notes from the box's code, not changed in the pages:
- The box still names "Settings > Advanced > Agent rules" (hint under What it may do) and
  "Settings > Advanced > AI" (ChatGPT and key messages). The pages quote them as the box shows them
  and give the real place next to them.
- `docs/settings-places.json` is the older copy: it still has the topic `costs`. Not synced in this
  part; `/settings/advanced/costs/` keeps its four anchors so the box's links still land.
- Still naming the removed panels (Agent rules, Owner policy, Autonomy levels, Settings › Advanced ›
  AI, Model lanes): `/admin/autonomy-levels/`, `/admin/packages/`, `/admin/chatgpt-subscription/`,
  `/use/approvals-and-checks/`, `/agents/*`, `/setup/first-agent/`, `/setup/first-run/`,
  `/start/roles/`, `/troubleshooting/` and others. Not rechecked in this part.
## 24g. Docs part 12: Settings

Checked against release 2026.12.11-99ea4b8 (`99ea4b8`), page by page against `company-os-portal.html`
and the Settings modules (`company_os_settings_view.py`, `company_os_settings_people.py`,
`company_os_settings_advanced.py`, `company_os_connections.py`, `company_os_access.py`).
`docs/settings-places.json` was synced from `99ea4b8`: Advanced has six topics (Your own AI, Agents
from files, Your own apps, Older data, Activity, For support). Each place now carries its own help
address in the box (`docs`); `scripts/settings-places.mjs` uses it, so the box's sections own-key,
managed-ai, costs and data-rule open `/settings/advanced/costs/` and agent-keys opens
`/settings/advanced/apps/`, as the box's pinned `settings-anchors.json` says. The pages
`/settings/advanced/costs/` and `/settings/advanced/products/` stay for old links.

- **Settings overview:** the four cards, **Help for this page** (#200), the link to Your account,
  and what a member sees ("Settings opens only for administrators." with **Ask an administrator**).
- **Your company:** new parts Your websites (at most 20), Your data (**Export customer data**,
  #369) and Terms and privacy (who accepted which version); products with **Rules**, Archive and
  Restore; Memory health.
- **Your account:** Language, Light or dark, password, Sign out, Truchsess on your phone, My
  connections (one line), What Truchsess has learned, My private customer records, Old assistant
  conversations, Terms and privacy. The old anchors `#mail` and `#calendars` lead to `#connections`.
- **Advanced:** the six topics, Show expert fields and what it hides, the old links. Activity:
  Truchsess changes with **Undo**. Your own apps: GitHub **Used by** and **Change**.
- **Connections (admin, setup):** Company connections on the page Connections (GitHub per
  organisation with **Refresh**, the Swiss company register, WhatsApp later). GitHub is connected
  on the agent's settings page, at an install question or from a Home line; keys for installed
  agents and the commercial register access are under Your own AI, Keys for installed agents.
- **Store enrolment:** the release has no enrolment form (G53); the activation code connects the
  box. **Refresh catalog** is not on any shown page; the catalog loads by itself.
- **Administrator password:** a shipped box has no console sign-in and SSH is off at arrival
  (SSH0, #499). The reset is support's `company-os-people reset-admin` over SSH after an
  administrator switches SSH on (G52).
- **Roles:** several administrators are possible; schedules and standing approvals are on the
  agent's settings page (Routines, Allowed without asking).
- **Products and knowledge:** Add a product asks only for the name; Import from an older box is
  under Older data; older requests cannot be decided (G16).

Box texts that still name old places (for the box side):

| Where | Text | Where it leads now |
| --- | --- | --- |
| An agent that is not ready | "Your admin needs to connect ... under Settings > Advanced > Connections." | Your own apps (`/#advanced/apps`) |
| An agent's connection line, the fix button | "Open Settings > Advanced > Connections" | Your own apps, GitHub |
| Your company, Restore | "assign it again under Settings > Advanced > Knowledge" | the person's page, Sees these products |
| Activate later | "under Settings > Advanced > AI" | Your own AI |
| A review on the wrong lane | "Set the ... lane to a model of another company under Settings > Advanced > AI." | Your own AI, Models |
| An older request on Home | **Open the request** opens Activity | Activity has no requests part |
| Agents from files, a box not enrolled | "Connect it under Updates and safety copies with the code from the store." | Updates shows the code field only after the store refused the box |

Other pages still name old Advanced places (Agent rules, Agents, Connections, Knowledge, Box,
Activity and audit trail), for example `/admin/packages/`, `/admin/agent-rules/`,
`/admin/autonomy-levels/`, `/use/approvals-and-checks/`, `/use/follow-a-run/`,
`/use/report-a-problem/`, the agent pages and `/troubleshooting/`. Not part of this check.
## 24i. Docs part 14: Customers and Penn's mail

Checked against truchsess release `2026.12.11-99ea4b8` (#229, #240, #248, #251, #253, #266, #275,
#281, #296, #358, #366, #369, #370, #374, #376, #396, #426, #427, #436, #444, #461; SD1a, truchsess#652).
New page `/use/customers/`: Companies, a company's page (facts, the Swiss commercial register, people,
notes, follow-ups, engagements, Timeline), Pipeline, My follow-ups, Brief me, the meeting brief, the
debrief ("Tell Penn how it went"), cards for your OK, correcting by hand, notes, export of your private
customer records. Penn may update the pipeline from mail (#396): a clear mail in the company mailbox
moves your own engagement, with Undo; an unclear one becomes one Yes or No question; a private mailbox
changes nothing. The administrator switch is under **Settings** › **Your company** › **Company mail**.

Penn's mail drafts (SD1a): drafts wait in Truchsess, on the task, as cards with **Edit**, **Copy** and
**Not now**. Nothing is written into the mailbox, and a connected mailbox no longer has "Open your
drafts". Home's drafts item says **Open the drafts** and opens the task; items from before this release
still say **Open Drafts** and open the webmail Drafts folder. Pages changed: `/agents/company-mail/`
(new part "Your drafts"), `/use/email/`, `/use/private-mailbox/`, `/use/connections/`,
`/admin/company-mail/`, `/use/home/`, the glossary (new entry Customers). Gaps added: G61 to G64.

Notes from the box's code, not changed in the pages:
- Microsoft and Google still ask at sign-in for the right to write drafts (Mail.ReadWrite,
  gmail.compose), although the box no longer writes into the mailbox. `/use/email/` says so.
- **Brief me** leaves your private customer items out ("Your private items are not included in this
  brief."), although #358 says it uses them. The page follows the code.
- Pages that still say drafts land in your mailbox or name old permission labels, not rechecked in this
  part: `/use/what-truchsess-learned/`, `/use/follow-a-run/`, `/admin/packages/`,
  `/admin/autonomy-levels/`, `/start/member/` (Customers in the top bar opens Companies).

## 25. Pull requests merged after 9 October 2026 (docs part 7)

Checked against release **Truchsess 2026.10.21-84a4137** (`truchsess-iso-20261021-84a4137`, published
2026-10-21 08:23 UTC, source commit `84a4137`). Anything only on master: none (master equals this
release). Not merged when checked, and not documented: #146, #150, #151, #152, #153, #157, #160,
#161. Part 7b: #162 merged after 84a4137 and is in release **Truchsess 2026.10.21-abe4009**
(published 2026-10-21 11:26 UTC); it changes nothing a person sees, so it has one line on
/releases/ only. Part 7b pages are checked against 84a4137 (abe4009 adds only #162). Then #160
(Truchsess's own face) merged as master 4f542d0, release **Truchsess 2026.10.21-4f542d0**, the
current one; checked on 4f542d0. Then #161 (an agent's face
never goes missing) merged as master 7b0c440, checked there; its release is not out yet, so
/releases/ waits. Still not merged, not documented: #146, #150, #151, #152, #153, #157, and the
open #163 to #167.

Part 7c: release **Truchsess 2026.10.21-7b0c440** (published 2026-10-21 18:18 UTC) carries #161;
it is the current release on /releases/. Then Train 1 (#168) merged as master `5e03941`: #166
(T125), #165 (T124), #164 (T123) and #163 (T122). Part 7c is checked against `5e03941`. Its
release is not out yet, so /releases/ has no entry for it; it will be named after `5e03941`. Not
merged, not documented: #146, #150, #151, #152, #153, #157, #167 (T126, Chat remembers for the
company by default), #169 (T128). From #164's text, the T126 note is left out for that reason.
Not as on `5e03941`:
- #166: "Sign in with ChatGPT" is not on Settings > Advanced > AI itself but on the page "Choose
  the appliance AI", opened there with Change AI provider (section "Sign in with ChatGPT (operator
  only)"). The docs say so.
- #163: "A failed routine or a task nobody started is shown to the administrators on Home." The
  box builds that item ("A routine of <agent> did not finish", "Open the task") into Home's data
  (`box.items`), but the portal draws only the Box tiles, so nothing shows. The docs send the
  administrator to the run history instead.
- #164: "Nothing goes into the company knowledge unless you press Remember this." Remember this
  keeps only the sentence the person writes (a lesson), never a file's text. The docs say nothing
  from the files goes into knowledge, and what Remember this keeps.

Part 7c, second step: release **Truchsess 2026.10.21-5e03941** (Train 1, published 2026-10-21
21:04 UTC) is out and is now the current release on /releases/. Box 1 confirmed on 22 Oct 2026 that
a PDF in Chat works. Then Train 2 (#171) merged as master `fded8b8`: #170 (T127, polish batch 5)
and #169 (T128, design inventory: documents and screenshots only, nothing a person sees). #167
(T126, Chat remembers) left the train and is not on master: not documented. Train 2's pages are
checked against `fded8b8`; its release is not out yet, so /releases/ has no entry for it.
Since `fded8b8` the page "Choose the appliance AI" is "The AI for your box" (#170), so the #166 note
above now reads: "Sign in with ChatGPT" is on the page "The AI for your box".
Not as on `fded8b8`:
- #170: "Outlook and Microsoft 365 use the "Sign in with Microsoft" button instead." On master the
  button is "Connect with Microsoft", and it is still not switched on (Coming soon, as since part
  7a). The docs keep "Coming soon".
- #170: "Names after an update": "A name a person chose stays." Naming an agent at install and
  Rename are #151, not merged; the docs say only that an agent whose name is still the old package
  name takes the new one.

Part 7c, third step: release **Truchsess 2026.10.22-fded8b8** (Train 2, published 2026-10-22
07:23 UTC) is out and is now the current release on /releases/. Then Train 3 (#172) merged as
master `552abbb`: #152 (T112, several GitHub organizations), #151 (T111, naming agents and a second
Bob) and #157 (T116, a product's own rules). Checked against `552abbb`. Its release
**Truchsess 2026.10.22-552abbb** came out on 2026-10-22 12:59 UTC, followed by **2026.10.22-d1e3744**
(T129, 21:43 UTC) and **2026.10.23-a7f21e0** (Train 5, 2026-10-23 08:59 UTC). /releases/ lists all
three; what d1e3744 and a7f21e0 changed for users is for the next docs part. With #151 merged, "A name a person chose stays" (#170) is now true and documented.
New pages: /admin/second-product/ (the setup in the order a person does it, for box 1 and
LoreLuna) and /admin/product-rules/.
Not as on `552abbb`, or not checkable from the box's code:
- #157: "If the rules cannot be read, that product's tasks wait and say why." The task does not
  wait: it does not start ("... so this task did not start. Nothing ran."). The docs follow the code.
- #157: the Home lines "The rules for <product> changed: <commit>" and "Set the <lane> lane to
  another AI company than <company>" are written as Home items of kind `warning`. Home files that
  kind under Today > Mail as a suspicious mail, tagged Warning, and prints "Do not open the link.
  Delete it in your mailbox." under the title. The docs say so plainly; a portal fix is needed.
- #151: the whole-function copy needs the store change named in #151 (FAIVR: a second install on
  one subscription must get a new installation id, else `409 installation_id_reused`). It is live
  since 2026-10-22 (FAIVR F25, store PR #95, production deployment `0b4733a`), and box 1 installed
  all 7 of Bob's agents on one subscription on 2026-10-23.
- #151: ticking several repositories needs the package version from truchsess-agent-sources G25
  (Bob's repository questions marked `multiple`). Until a box has it, each role asks for one
  repository. The docs say "where every agent that asks it takes several repositories".

Part 7d: Train 4 is #173 (T129, "Install all" finishes every agent of a function), merged alone as
master `d1e3744`, release **Truchsess 2026.10.22-d1e3744**. Checked against master `2bb4bff` (Train 7),
where its strings are unchanged. Not as in #173's "For the user docs":
- "It says "Subscribed" once the payment went through." A Store card of a running subscription has
  no status line; "Subscribed, not installed yet" and "Subscribed · ... of ... agents installed" are on
  the function's card in **Installed agents in detail**. The docs do not promise a Store line.
- "under the agent's settings, "What Bob may do"": the lead's fold is "What Lead may do" (the role
  name), and the hand-offs are one line "Hand work to other agents" with **Details**, each with
  **Remove**; **Allow for** gives one back. The docs say so.
- The button reads **Install all (7)** with the number, and its heading "Install all 7 agents". The
  form shows while any agent of a function of two or more is missing (before T129: two or more not
  installed).
- "5 of 7 installed. Install the rest" is shown to administrators only.
- "contact Truchsess support": the box sends nothing to support by itself; the store's answer is in
  the activity trail ("... not installed: store answered <status> <code>") and the journal.

Part 7d: Train 5 (#176) merged as master `a7f21e0`: #153 (test harness only), #146 (T110, safety copies
in France), #150 (T109, add a person in one step with an invitation) and #174 (T130, a product owner's
plan, approved once). Release **Truchsess 2026.10.23-a7f21e0** (published 2026-10-23 08:59 UTC).
Checked against `2bb4bff`, so the places are named as since Train 7 (#181: **People and access**,
**Updates and safety copies**). New page: /use/plans/. Not as in the train's text, or not checkable
from the box's code:
- #146: "If a copy could not be sent for two nights, Home says so." The box builds that Home item
  (kind `offbox`, `box.items`), but Home draws only the box tiles and the new-administrator items, so
  it does not show on Home. It shows in the part **Copy in France** of the Safety copies section.
  The docs say so; a portal fix is needed (like #163).
- #146: the storage in France can be set today only under Advanced › Box, "Safety copy storage
  (test)"; the store sets it for every box in part 2. "Use the newest copy in France instead of a
  file" on a new box shows only when that box already has a storage. Where the data centre is
  (the provider) is not in the box's code.
- #150: "Settings > People > Add a person" is **Settings** › **People and access** since Train 7. The
  button is "Invite" and the first name. The old one-time-password form is **Settings** ›
  **Advanced** › **Support access**, "Add a person with a one-time password (for support only)".
- #150, seen in the code, not in the text: the remote address signs in any account whose stored
  status is active (`remote_login`), and an invited person's account is active from the start. So
  a person who has not used the link yet, or whose link expired, can sign in on the remote address
  with the e-mail code (and the row then reads Active, without a password). **Withdraw** disables the
  account, so a withdrawn person cannot. The docs say the remote address works before the link is
  used; whether an expired invitation should still allow it is a question for the product.
- #174: the Needs you item is "<name>'s plan: <title>" with its own line "4 steps, 3 agents, 2
  questions." and **Open the plan**; the risk words are "sign-in", "rights and roles", "deleting
  data", "a schema or data migration", "payments", "security". A member gets no Home item for her
  own plan (she opens it by its link). Writing plans needs Product Owner 1.4.0 (truchsess-agent-sources
  G31), outside the box's code; /agents/product-ownership/ still names 1.2.0 and says a later version
  writes plans.

Part 7d: Train 6 (#178) merged as master `d009df5`: #180 (the shipped-box clock check, nothing a
person sees), #175 (T131, merges inside an approved plan) and #177 (T136, polish batch 6). Release
**Truchsess 2026.10.23-d009df5** (published 2026-10-23 15:12 UTC). Checked against `2bb4bff`. Not as in
the train's text, or not checkable from the box's code:
- The train names "Check for updates" and "Update now" as the release's What is new. The published
  release's notes say only "Small fixes and improvements.": the release job could not read the pull
  requests (`.github/scripts/whats_new.py`). /releases/ lists the changes and says so.
- #175: the box merges only once the Merge Gate's next store update (truchsess-agent-sources G32) is
  in the store; that is outside the box's code. The docs say "once the Merge Gate's next store update
  is installed", and gap G41 lists it. The checks are set in the product's **Rules** panel, block
  **Merges inside an approved plan** (not under Settings > Advanced > Knowledge: since Train 7 the
  products are under **Settings** › **Your company**). At least one check must have run
  ("Not merged: no check has run on this commit yet."). A draft pull request gets "Not merged: GitHub
  refused it."
- #177: "The box keeps the previous version, so it can always go back.": the question says "so it can
  go back", and Roll back goes one step back. "Choose one" starts only a required repository
  question; an optional question starts at "Skip (the permission is declined)". The name is proposed
  from the copy's agents only when one of them was renamed. "Sloane" and "Strategy and challenge" are
  store data.

Part 7d: Train 7 (#188) merged (squash) as master `2bb4bff`: #185 (CI only), #182 (T138, an agent runs
on the AI its job needs, second opinions), #181 (T132, the Settings redesign, one menu), #183 (T139,
long messages in Chat) and #189 (a test only). #167 (T126) and #179 moved to Train 8. Checked against
`2bb4bff`. Its release **Truchsess 2026.10.24-2bb4bff** came out on 2026-10-24 15:06 UTC and is the
current release on /releases/; its What is new names "AI for this agent", "Second opinions", "One menu
on every page", "The Settings overview", "Long messages in Chat" and "Longer than the AI reads". New page: /admin/agent-ai/. #181 has no section of its own; the conductor wrote one in #188's body.
Not as in the train's text, or not checkable from the box's code:
- #181: "with the count of what needs you": the count sits on **Home**, not on Settings. Each Settings
  card has two short lines, not one. Not in the text but in the code: remote access moved to **People
  and access** ("Reach the box from home"); products, archived products, Add a product, the catalog
  and Import documents moved from Advanced › Knowledge to **Your company**, **Products and documents**
  (**Open** on a product shows the panels); the mail domains moved from Advanced › Connections to
  **Your company**, **Company mail** (Microsoft 365 and Google Workspace stay in Advanced ›
  Connections, panel Company mail); **Ask the memory** is on **Your company**, **What the box knows**;
  the status line is hidden. The docs follow the code everywhere.
- #182: the second-opinion rows are numbered "1." to "3." with **No second opinion**; there are no
  labels "Second opinions 1, 2 and 3". A task's **Details** row is **Models** and shows the model id
  as the AI reported it (for example `openai/gpt-6-astra`), not a display name. Whether an agent says
  that a review did not run depends on its own instructions (truchsess-agent-sources G33).
- #183: "The message box never refuses it": the composer does not, but the portal refuses a message
  over 4,000,000 characters (about 1,300 pages): "This message is about ... pages long. No AI on this
  box reads that much at once. ...". "If the conversation has become too long with your new message,
  the task says so and offers Start a new conversation" and "a long text you pasted earlier is not
  sent again in full with every follow-up" need T126's conversation history (#167, Train 8); on
  `2bb4bff` each message is its own run. Both are left out of the docs.

Part 7d, last step: #190 (T140) merged as master `9d37809`. It changes no box code, only the rules
the agents on box 1 follow (`docs/process/truchsess-playbook.md`), so it has no release entry. New page
/building-truchsess/ from its "For the user docs", checked against the merged playbook: the plan, one
issue per pull request, Claude Code on GitHub, the full box test before any merge, reviews by two AI
companies, the CEO merges during the pilot, the risk classes always wait for the CEO, box 1 updates
only on Update now and customers only from the store.

Where every page and setting is since Train 7 (#181, T132; before it T102 and T103, #141): the menu is
**Home**, **Chat**, **Agents**, **Settings** (members: Home, Chat, Agents). On a computer the menu is on
the left, with your initials, name and role at the bottom (they open **Your account**); on a phone the
top bar has the logo, **Ask Truchsess** and your initials, with the tabs under it. The status line at
the bottom of the menu is hidden. **Your account** holds **Your connections** (Email inbox,
Calendars), **What Truchsess has learned** and, for people who wrote to it, **Your old assistant
conversations**. **Settings** opens with four cards, each with two short lines: **People and access**
(People, **Reach the box from home**), **The AI and costs** (section Plan and costs), **Updates and
safety copies** (Updates, Safety copies) and **Your company** (About the company, **Company mail**
with the mail domains, **Products and documents**, **What the box knows**); then one link **Advanced
(for experts)**. **Advanced** is one page with **Agent rules**, **AI**, **Agents**, **Connections**,
**Knowledge** (now Import from V1, product access, What Truchsess has learned), **Box**, **Support
access**, **Activity and audit trail**. A member who opens a Settings address reads "Only for
administrators" with the administrator's name. What waits for a person is on **Home**, **Needs you**.

### 25.1 The list

| PR | Title | For the user docs | Docs pages it touches |
| --- | --- | --- | --- |
| #77 | T51: an agent knows its limits (plain refusals, the run's limits block, blocked lines on the card) | yes | /agents/, /use/follow-a-run/ |
| #78 | T47: portal polish after the CEO's tests of 2026-10-09 | yes | many (polish) |
| #79 | T49: the installer releases old disks, the screen follows the network, every box has its own name | yes | /setup/unbox-and-connect/, /troubleshooting/ |
| #80 | T52: remote access hardening (administrator password step, member first sign-in, make-code, operator doc) | yes | /admin/remote-access/, /setup/remote-access/, /start/member/ |
| #81 | T47b: messages name the places that exist since T40 | yes | /troubleshooting/ (quoted messages) |
| #82 | T53: QEMU test that "Update now" keeps every setting of a box in real use, plus the CEO's after-update checklist | yes | /admin/updates/ |
| #83 | T54: hand-offs reach the website agent for the right website; run cards show the chain | yes | /use/follow-a-run/ |
| #84 | T56: agent answers are readable on a phone (tables as cards, no broken words, picker, placeholder, voice line) | none | none |
| #85 | T55: agents installed from the store can be updated to a new version | yes | /admin/packages/, /admin/updates/ |
| #86 | T58: CI costs less without testing less | yes | none |
| #87 | T55b: confirm a store update with installation.updated | yes | /admin/packages/ |
| #88 | T59: agents read the websites a person names; website changes go to Website care only after a person approves them | yes | /agents/website-care/, /agents/visibility-in-ai-search/ |
| #89 | T61b: company mailboxes at Microsoft 365 and Google Workspace, drafts only, never send | yes | /use/email/, /admin/company-mail/ |
| #90 | T61: members connect their company mailbox; agents read mail and write drafts, never send | yes | /use/email/ |
| #91 | T66: boxes get updates through the FAIVR store | yes | /admin/updates/ |
| #92 | Fix master: avahi-daemon active after the first boot | yes | none |
| #93 | T63: Home items: agents and the box report typed items, one API gives each person their Home | yes | /use/home/ |
| #94 | T60: the agents' browser, one read-only service on the box (company_web_render, PDF report) | yes | /agents/ (browser, PDF reports) |
| #95 | T68: installer ISO 485 MiB smaller (firmware trimmed, no manuals), size warning and change against master | yes | /setup/unbox-and-connect/ |
| #96 | T67: the portal follows its box, Restart the box, old assistant conversations put away | yes | /admin/updates/, /setup/unbox-and-connect/ |
| #97 | T69A: release signing key only in the master release job | yes | none |
| #98 | T62: Truchsess learns from how people change its mail drafts | yes | /use/email/, /use/your-account/ |
| #99 | T63b: an agent asks a person a question, and the question shows on Home | yes | /use/home/ |
| #100 | T15b-1: Ask Truchsess, the help window on every page | yes | /use/ask-truchsess/ |
| #101 | T74: every permission on every box, plain reasons, honest costs, a fresh check after an update, updates on the remote address | yes | /admin/agent-rules/, /admin/updates/ |
| #102 | T64: the Home page | yes | /use/home/ |
| #103 | T77 phase 1: code audit report (docs only) | none | none |
| #104 | T70: the memory service core (store, keyword search, write gate, run-start context, tools, backup) | yes | /use/your-account/ (what Truchsess remembers) |
| #105 | T76: lean release pipeline: parallel smokes, publish what was tested, one smoke retry, binary cache | yes | none |
| #106 | T75: one place per agent for what it may do | yes | /admin/agent-rules/, /admin/packages/ |
| #107 | T15b-1b: Ask Truchsess answers the questions people really ask | yes | /use/ask-truchsess/ |
| #108 | T87: the chat layout test's browser harness cannot hang silently | none | none |
| #109 | T86: box updates download a large closure over four connections | none | none |
| #110 | T89: master is red; the help test set covers T75's three new places | yes | none |
| #111 | T64b: the agent cards on Home, plain words on Agent rules, and "Set up your box" that collapses | yes | /use/home/, /admin/agent-rules/ |
| #112 | T88: the Agents page as cards; each person has their own agents, enforced by the box | yes | /admin/packages/, /start/roles/ |
| #113 | T57: the first store connection without surprises | yes | /setup/store-enrolment/ |
| #114 | T76 follow-up: the gate's own rule tests put no annotation on a run | yes | none |
| #115 | T76 follow-up 2: pin the runner image, re-run failed jobs works, the binary cache steps | yes | none |
| #116 | T64c: the agent card's last line in plain words, a file agent's function line, the card's money in the budget's currency | yes | /admin/packages/ |
| #117 | Update smoke: the office address probes wait for the new portal and the names service | yes | none |
| #118 | T64d: Home back to the approved design, and a visual check that keeps it there | yes | /use/home/ |
| #119 | T92: Penn answers faster, and every run shows where its time went | none | none |
| #120 | T70b: search by meaning (BGE-M3 int8 on the box, the model as a release asset) | yes | /use/knowledge/ |
| #121 | T91: when an agent cannot do a task, one plain line and one button | yes | /use/agent-needs-something/ |
| #122 | T90: a function answers as one agent; the lead routes the work to its roles | yes | /agents/ |
| #123 | T95: tests that every GitHub token stays on its own repository | yes | none |
| #124 | T93: a working AI key is never treated as switched off | none | none |
| #125 | T94: agents can work on a schedule; the first routine is Penn's new-mail check | none | /agents/ (routines) |
| #126 | T96: two CI tiers, one required check, no installer run for docs and tests | yes | none |
| #127 | T71: knowledge layer (entities, facts, pages), nightly memory maintenance with its queue, System > Memory | yes | /admin/products-and-knowledge/ (memory) |
| #128 | T97: two flaky tests made deterministic; a failed gate names its test | yes | none |
| #129 | T65: calendars, read only (iCloud, CalDAV/Hostpoint, Google, Microsoft 365) | yes | /use/calendars/ |
| #130 | Polish batch 1: send boxes, reset password, store refresh and enrolment, own name, developer messages | yes | many (polish) |
| #131 | Fix master: test_run_timeline NameError after T94 | yes | none |
| #132 | T98: a release is published only when every test suite of its commit is green | none | none |
| #133 | Polish batch 2: blank release notes, stale run-card test, test isolation, every payload test file runs in the smoke | yes | none |
| #134 | T99: agent updates on the card, Update all, many files at once, Get updates from the store | yes | /admin/packages/, /admin/updates/ |
| #135 | T73: every agent learns from people's notes and decisions | none | /use/your-account/ (learning) |
| #136 | T100: a box downloads only what changed (delta closures) | none | /admin/updates/ |
| #137 | T101: simplicity audit (documents and screenshots only) | none | none |
| #138 | T94 test: a routine checked five minutes ago never falls before the box's midnight | none | none |
| #140 | T72: Import from V1 (V1's real layout from the CEO's structure sample) | none | /admin/products-and-knowledge/ (Import from V1) |
| #141 | T102 + T103: fewer places (menu of four, Settings in five sections, one Advanced page, grouped agent needs) | yes | every page (menu and places) |
| #142 | T105: how she reaches her box, part 1 (router test page, research, design) | yes | /setup/unbox-and-connect/ |
| #143 | T104: the box works out of the box (one code on the card, prepare for shipping, the newest software after the activation) | yes | /setup/first-run/ |
| #144 | Polish batch 3: signature samples only with each person's yes, remote password on Home, connections closed, embedder refusal | yes | /use/email/, /start/member/ |
| #145 | T106: a second copy of an agent at the same price | none | /admin/packages/ |
| #147 | T107: the guided first setup (five steps to a first answer from Truchsess, included in the box) | yes | /setup/first-run/ |
| #148 | Polish batch 4: the seed test's port race, the first page's words for too many wrong codes, two free word ceilings | none | /setup/first-run/ |
| #149 | T108: updates install by themselves at night (one switch for the box and the agents, the night in her zone, what Home says, the way back) | yes | /admin/updates/ |
| #154 | T113: several company mailboxes and one private mailbox per person, one Penn | yes | /use/email/, /use/private-mailbox/, /admin/company-mail/ |
| #155 | T115: an agent asks for what it needs before it runs, not after | yes | /use/agent-needs-something/ |
| #156 | T117: the ChatGPT sign-in finishes on the box's OpenClaw and says why in plain words | none | /setup/ai-providers/ |
| #158 | T118: one Truchsess app at Microsoft; Outlook.com and Hotmail as the private mailbox | yes | /use/email/, /use/private-mailbox/ (Connect with Microsoft works since docs part 9) |
| #159 | T114: the exact version on Settings > Updates, and "Newest" always says where she stands | none | /admin/updates/, /releases/ |
| #162 | T121: the update check can never roll back a night update | none (nothing a person sees) | /releases/ (one line, release Truchsess 2026.10.21-abe4009) |
| #161 | T120: an agent's face never goes missing on one box | none (the PR has no such section; its "For the CEO" names the changes) | /admin/packages/ (one line on faces, the "Installed from a file" line); /releases/ once its release is out |
| #160 | T119: Truchsess gets his own face | none (the PR has no such section; its "For the CEO" names the places) | /agents/truchsess/, /use/home/, /use/ask-truchsess/, /setup/first-run/, /releases/ (release Truchsess 2026.10.21-4f542d0) |
| #166 | T125: a ChatGPT subscription turn works, or fails once with one plain line (Train 1, master 5e03941) | yes | /admin/chatgpt-subscription/ (new), /admin/ai-providers-and-lanes/, /use/follow-a-run/, /troubleshooting/ |
| #165 | T124: a follow-up after a long text works, and no failure shows internal words (Train 1) | yes | /use/follow-a-run/ (When a task fails), /use/start-a-task/, /troubleshooting/ |
| #164 | T123: real files in Chat (PDF, Word, Excel, PowerPoint, text, pictures), read on the box (Train 1) | yes | /use/attach-files/ (new), /use/start-a-task/, /start/member/, /troubleshooting/; closes G25 |
| #163 | T122: an agent's card shows only your own work (Train 1) | yes | /use/home/, /admin/packages/ |
| #168 | Train 1: T125, T124, T123, T122 (merge of #163 to #166) | the four sections above | none of its own |
| #170 | T127: polish batch 5 (app passwords on every mailbox form, HTML-only mails, plain AI page, What is new, Store card, names, answer files and mail links) (Train 2, master fded8b8) | yes | /use/email/, /use/private-mailbox/, /admin/company-mail/, /setup/ai-providers/, /admin/ai-providers-and-lanes/, /admin/chatgpt-subscription/, /setup/first-run/, /admin/budget/, /admin/updates/, /use/home/, /admin/store/, /admin/packages/, /use/follow-a-run/, /agents/company-mail/ |
| #169 | T128: design inventory 2026-10 (documents and screenshots only) (Train 2) | none (nothing a person sees) | none |
| #171 | Train 2: T128, T127 (merge of #169 and #170) | #170's sections | none of its own |
| #152 | T112: one box, several GitHub organizations (Train 3, master 552abbb) | yes | /admin/connections/ (Several GitHub organizations), /admin/second-product/ (new), /agents/software-delivery/ |
| #151 | T111: name your agents, and a second Bob for a second product (Train 3) | yes | /admin/packages/ (Name and rename an agent, A second Bob), /admin/store/, /admin/second-product/, /agents/software-delivery/ |
| #157 | T116: bring your own playbook (a product's own rules for every agent working for it) (Train 3) | yes | /admin/product-rules/ (new), /admin/products-and-knowledge/, /admin/second-product/, /agents/software-delivery/ |
| #172 | Train 3: T112, T111, T116 (merge of #152, #151 and #157) | the three sections below | none of its own |
| #173 | T129: "Install all" finishes every agent of a function, or says why it stopped (Train 4, master d1e3744) | yes | /admin/store/ (Install all, An agent was not installed), /admin/packages/ (Functions with several agents, A second Bob), /admin/second-product/, /setup/first-agent/, /releases/ |
| #153 | Test harness fixes (Train 5, master a7f21e0) | none (no product change) | none |
| #146 | T110: safety copies in France (Train 5) | yes (written in the train body) | /admin/backup-and-restore/ (The copy in France), /setup/backup/, /releases/ |
| #150 | T109: add a person in one step, with an invitation (Train 5) | yes | /admin/users/ (Add a person), /setup/members/ (The invitation page), /setup/first-run/ (Your team), /start/member/, /admin/remote-access/, /setup/remote-access/, /troubleshooting/, /releases/ |
| #174 | T130: a product owner's plan, approved once (Train 5) | yes | /use/plans/ (new), /use/home/ (Needs you), /agents/product-ownership/, /start/glossary/ (Plan), /use/approvals-and-checks/, /releases/ |
| #176 | Train 5: #153, #146, #150 (+ #174) | the sections below | none of its own |
| #180 | The shipped-box clock check checks the helper's time zone (Train 6, master d009df5) | none (no product change) | none |
| #175 | T131: merges inside an approved plan (Train 6) | yes (no bold subject until the Merge Gate's store update is in the store) | /admin/product-rules/ (Merges inside an approved plan), /agents/software-delivery/ (Merge Gate), /not-yet/ (G41), /releases/ |
| #177 | T136: polish batch 6 (updates without a reload, old assistant conversations, card names, install questions, skipped questions, allow list) (Train 6) | yes | /admin/updates/, /use/your-account/, /admin/audit-and-status/, /admin/store/, /admin/packages/, /releases/ |
| #178 | Train 6: #180, #175, #177 | the sections below | none of its own |
| #185 | CI only (Train 7, master 2bb4bff) | none (no product change) | none |
| #182 | T138: an agent runs on the AI its job needs, second opinions (Train 7) | yes | /admin/agent-ai/ (new), /admin/packages/, /admin/ai-providers-and-lanes/, /admin/chatgpt-subscription/, /admin/budget/, /use/home/, /use/follow-a-run/, /start/glossary/ |
| #181 | T132: the Settings redesign and one menu (Train 7) | yes (written in #188's body) | every page that names a place (Settings paths, products, company mail, remote access, the menu, the status line) |
| #183 | T139: long messages in Chat (Train 7) | yes | /use/start-a-task/ (Long messages), /use/attach-files/, /use/follow-a-run/, /troubleshooting/ |
| #189 | A test only (Train 7) | none (no product change) | none |
| #188 | Train 7: #185, #182, #181, #183, #189 | the sections below | none of its own |
| #190 | T140: Truchsess playbook, Claude Code on GitHub, branch rules (master 9d37809) | yes | /building-truchsess/ (new) |

### 25.2 The "For the user docs" sections, verbatim

#### #77 T51: an agent knows its limits (plain refusals, the run's limits block, blocked lines on the card)

- `/agents/` and the chat: a run that tries a website the agent may not reach now says "blocked by this Truchsess's rules" on the run card. The agent's answer names the websites it may reach.
- The agent docs can mention `company-os-allowed`.

**For the agent-sources task (Gideon 1.0.1):**
- Treat a 403 with `X-Truchsess-Blocked`, or a failed lookup, as "blocked by the box" and say so.
- Never write SUPPORTED knowledge or recommendations about a site it could not open.
- Ask the user to add the website instead of guessing.
- Hand off only to agents the limits block lists as installed.
- Drop the fallback sections that imitate missing agents.

#### #78 T47: portal polish after the CEO's tests of 2026-10-09

- **Chat:**
  - The header and agent menu show the agent and lane names.
  - The agent card shows the data rule in full.
  - New hint text.
  - Run cards have a "Details" toggle for ids and models.
  - Errors are in plain words.
  - Read aloud appears only where available.
  - New runs from other devices appear by themselves.
- **Runs:** the lane column shows lane names, and the list updates by itself.
- **Approvals:** the count matches the page, member requests come first, and a sentence explains what Approve does (it records the decision and the monthly cost, and installs nothing).
- **Agents / Store:**
  - "Connected to the store on <date>", with Details.
  - The catalog appears right after connecting.
  - An untrusted publisher shows its fingerprint and a "Trust <publisher>" button (administrators only).
  - The install form lists declined permissions with a link to Owner policy.
  - Grey Install buttons say why.
  - "Apply the rules" on an installed agent.
- **Overview:** Recent activity is in plain sentences. The remote access card shows On or Off and the address.
- **People and access:** the one-time password has its own field and a Copy button.
- **Sign-in:** spaces around the e-mail or one-time password are ignored. A wrong password reminds you to copy the whole one-time password.
- **Budget:** "price unknown" instead of 0.00, lane prices, and an 80 percent warning with your own key.
- **System:** "Company name and date format" (de-CH by default).
- **Agent rules:** Owner policy can open with permissions ticked. Trusted publishers show names, with the key behind Details.
- **Activate this box:** "Private test server (advanced)" appears only when the operator has switched it on (operator docs: `company-os-operator private-store enable|disable|status`).
- **Connections:** the intro no longer mentions the internet filter's internals.

#### #79 T49: the installer releases old disks, the screen follows the network, every box has its own name

- `/setup/unbox-and-connect/`:
  - The box's screen now shows where to open it and updates by itself: "No network cable connected" until a cable is in, then the address to type, `https://<IP>/`, and the box's own name, `https://truchsess-<code>.local/`.
  - A console is on Alt+F2.
- `/setup/first-run/`:
  - Open the box at the address on its screen.
  - The first-run page shows "This box's own address: https://truchsess-<code>.local/". Bookmark that one: it stays the same when more boxes join the network.
  - `truchsess.local` opens the box too, as long as it is the only one.
  - The installer's disk step now lists what is on the disk and warns when an old disk group also spans another disk. That disk's data becomes unusable.
- Troubleshooting, new section "The box is not reachable by name":
  1. Read the address on the box's screen and type `https://<IP>/`. It always works on the same network.
  2. With two or more boxes, use each box's own name (`truchsess-<code>.local`, on its screen and on Administration > System). `truchsess.local` opens whichever box took it first; the page says so when it is another box.
  3. If no `.local` name works from a laptop on Wi-Fi but the IP does, the access point is filtering multicast ("multicast enhancement", "client isolation"). Use the IP, or turn that filter off.
  4. After the update, the browser warns once more about the certificate, once per name.

#### #80 T52: remote access hardening (administrator password step, member first sign-in, make-code, operator doc)

- `/admin/remote-access/`:
  - the switch "Allow administration on the remote address";
  - administrators enter their box password once per remote session;
  - office-only means an administrator works like a member there.
- `/setup/remote-access/`, for the operator's steps:
  - `make-code` takes the whole Cloudflare command and asks for it without echo;
  - `--out` writes a mode-600 file;
  - the policy rule "Include Emails";
  - check the Applications list;
  - delete the files after Connected.
- `/start/member/`: on the remote address, the first sign-in with the e-mail code goes straight to Chat. The temporary password is changed in the office.

#### #81 T47b: messages name the places that exist since T40

- **Agents > Store and the install form:**
  - "Add a product first" now points to Administration > Knowledge > Products.
  - A box that is not connected to the store says to connect it under Agents > Store with the one-time code.
- **Administration > Agent rules:**
  - Messages about setting up the AI point to "AI of this box".
  - The AI key and ChatGPT sign-in point to Model lanes, "Change AI provider".
  - The data rule points to "Which AI providers may see your data".
- **Administration > Backups:**
  - "No recovery key yet" and "already set up: sign in and restore" point here.
  - The restore list names the real places, each a link for an administrator.
- **Agents > Your agents:** an update that changes permissions says to review it there.
- **Activate this box:** a finished activation no longer flashes "interrupted".

#### #82 T53: QEMU test that "Update now" keeps every setting of a box in real use, plus the CEO's after-update checklist

- New page content from `docs/operations/update-check.md`, "After Update now: what to check". It belongs next to the update steps (`/admin/system/` or wherever "Update now" is documented).
- `/admin/backups/`: an update makes no backup of its own. Make one before pressing "Update now".

#### #83 T54: hand-offs reach the website agent for the right website; run cards show the chain

- **Hand-offs page:**
  - an agent hands work to a website agent only for its own website;
  - an agent without a website names the website;
  - "Website care is not installed for www.example.com" means: install Website care for that website, or hand the work over yourself;
  - when Website care is installed twice for one website, the agent asks you which one;
  - the run card shows "Handed to Website care for www.example.com → pull request example-org/example-site#12", and the child's card shows "Started by Visibility in AI search's run";
  - hand-offs that end in a pull request tell you after by default; to approve each one first, set "Hands work to other packages" to "Asks you first" in Administration > Agent rules > Autonomy levels (or press Levels on the agent's row in Agents).
- **Visibility in AI search page:** when it finds improvements for your website and Website care is installed for the same website, it hands them over; the pull request appears on its run card. It never hands work over for another website.
- **Website care page:** it takes work from other agents only for the website it was installed for, opens one pull request per change request and never merges; install it once per website.

#### #84 T56: agent answers are readable on a phone (tables as cards, no broken words, picker, placeholder, voice line)

None needed. No user page describes the message-box hints. `docs/architecture/work-chat.md` notes the touch-screen placeholder.

#### #85 T55: agents installed from the store can be updated to a new version

- **/admin/packages/ (Agents > Your agents):**
  - a card can show "Update available: <version>" with the release notes and **Update**;
  - every install moves to the new version and keeps its name, answers and files;
  - if the new version changes what the agent may do, the change is listed and the button reads **Update and grant**;
  - if an update fails, the agent keeps running its old version and the message says why; press Update again to retry;
  - members see "A newer version is available. An administrator can update it."
- **/admin/store/ (store card):**
  - Refresh, or the daily check, asks the store for newer versions of agents installed from the store;
  - updating never changes the subscription;
  - a signed file of a newer version, uploaded under Install from a file, also updates an agent installed from the store.

#### #86 T58: CI costs less without testing less

- **New page: `docs/operations/ci.md`.** It covers:
  - what CI costs and what runs;
  - the working rules that save the most: merge master into a pull request only on a conflict or when asked; check the ISO build locally before pushing image changes; merge approved pull requests back to back;
  - the recommended Actions budget: **150 USD a month with alerts at 50/75/90 %**.
- **Each installer run's job summary** now says "Build and QEMU smokes: runs" or "skipped", with the reason.

#### #87 T55b: confirm a store update with installation.updated

- **/admin/packages/ (Agents > Your agents):**
  - after an update, the box tells the store which version the agent now runs;
  - if the store has not recorded it, the agent's row says "The store has not recorded the new version yet. Removing this agent may be refused until it does." The agent keeps running on the new version;
  - the box tries again on every store refresh, and the line disappears when the store has recorded it.
- **/admin/store/:** Refresh also sends again any update the store has not recorded yet.

#### #88 T59: agents read the websites a person names; website changes go to Website care only after a person approves them

- **Websites an agent may read.**
  - An agent reads only the websites you name in your message (for example "Please review www.example.com"), together with their www. form. It reads them for this task only.
  - It can read pages but never sends anything to them: no forms, no logins, no cookies.
  - If it needs another website, a card asks you. **Allow for this task** lets it read that website until the task ends; **Not now** does not.
  - Local addresses and the box itself can never be read. The run card lists every page read under "Pages read", and you can download the result as a report (Markdown or HTML).
- **Sending website changes to Website care.**
  - When an agent has changes for one of your websites, a card lists each change with a tick box, all ticked.
  - Untick what you do not want, then press **Send to Website care**. Website care gets only the ticked changes. **Not now** sends nothing.
  - This card always appears, whatever the agent's levels say.
- **"Your websites" on the install form.**
  - Agents that review websites you name ask for no fixed website at install.
  - Instead you may list the websites your company owns, one per line. Changes go to Website care only for these.
  - You can change the list later with **Change** on the agent's row.

#### #89 T61b: company mailboxes at Microsoft 365 and Google Workspace, drafts only, never send

**Connect Microsoft 365 or Google Workspace mail** (`docs/operations/company-mail.md`)

- **Administrator, once (15 to 30 minutes):**
  - under Company mail, add each domain and choose its Mail provider: Microsoft 365, Google Workspace, or an IMAP provider;
  - for Microsoft 365, register a single-tenant app "Truchsess" in Microsoft Entra (`Mail.ReadWrite`, `offline_access`, `User.Read`; never `Mail.Send`; grant admin consent; a client secret of up to 24 months); for Google, create an Internal Google Cloud app with the Gmail API, `gmail.readonly` and `gmail.compose`, and a Web client;
  - enter the values on the card. The box reminds you 30 days before a Microsoft secret expires;
  - changing a domain's provider disconnects the mailboxes connected under the old one.
- **Person (2 minutes):** Connections > Email inbox. For a Microsoft 365 or Google domain press Connect with Microsoft or Connect with Google and sign in with your own company address; there is no password field. Drafts appear in your Drafts folder and you send them yourself. Remove disconnects. One mailbox per person.
- **Why sending is impossible:** a fixed list of allowed mail calls inside the box, no send tool for agents, and Microsoft apps with send permission are refused.

#### #90 T61: members connect their company mailbox; agents read mail and write drafts, never send

### Connect your company mailbox
1. Open **Connections > Email inbox**.
2. Enter your company email address and your mailbox password.
3. Press **Test and connect**. Truchsess logs in once to check, and saves only if that works. Your password is stored encrypted on the box and is never shown again.
4. To disconnect, press **Remove**. The password is deleted at once.

Notes:
- Only company addresses can be connected. Your administrator chooses which domains count under Administration > Connections > Company mail.
- If your administrator changes the mail server, connect again.

### What an agent can do with your mail
- **Read:** list, search and read your mail, follow a conversation, and look at what you sent. Reading never marks mail as read.
- **Draft:** write replies into your **Drafts** folder. After a task, you see how many drafts are waiting ("2 drafts in your Drafts folder"). You review them in your mail program and send them yourself.
- **Never:** send mail, delete, move or flag mail, or change folders and rules.
- **Only yours:** an agent only uses the mailbox of the person who gave it the task. Nobody else, not even the administrator, can point an agent at your mailbox or see the results of tasks that used it.
- **Instructions inside mails are ignored.** The agent treats every mail as information, never as an instruction.

#### #91 T66: boxes get updates through the FAIVR store

- A customer box needs no GitHub access for updates. Connect the box to the store (Agents > Store, with the one-time code) and "Check for updates" / "Update now" work.
- If the box is not connected to the store, the System page says: "Updates come through the store. Connect this box to the store (Agents > Store) to receive updates."
- The System page now says where a release came from: "from the store" or "from GitHub".
- "Reboot pending (new kernel)" disappears once the box has restarted.
- If a System button is refused, the reason now appears right under that button. If the page was open while the box restarted, it renews its security token by itself, or asks you to sign in again.

#### #92 Fix master: avahi-daemon active after the first boot

Nothing changes for the user. A box whose network name service hit this rare start-up race now gets its name back within seconds instead of after the next restart.

#### #93 T63: Home items: agents and the box report typed items, one API gives each person their Home

**Home (for T64's page)**
- Home shows what waits for you, today's meetings, tasks and mail, and your recent results. The number at the top is the same as the Approvals badge.
- Agents can put items on your Home: a task, a meeting, "5 e-mails drafted", a follow-up, a report or a warning. They cannot put approvals on it.
- Mark an item Done or Hide it. Drafts items leave after a day, reports and warnings after a week.
- Links that open outside the box (your webmail, a pull request, a meeting) open in a new tab.
- You see only your own items and company items. The administrator never sees your own items.

**Administrators: webmail links** (Administration > Connections > Company mail)
- Each company mail domain has a Mail provider. For Microsoft 365 and Google Workspace there is nothing more to enter.
- For an IMAP domain, optionally enter its Webmail address and Drafts folder address.
- Home then opens each person's Drafts folder from "e-mails drafted".

#### #94 T60: the agents' browser, one read-only service on the box (company_web_render, PDF report)

- **Websites an agent may read:** pages an agent opens with the box's browser are listed under "Pages read" on the run card with "with browser", plus one line on the page's parts. The same allowed websites and named-website rules apply; the browser is read only and never logs in, fills forms or downloads.
- **Run card:** "Download report (PDF)" is the first choice next to Markdown and HTML. Screenshots an agent took appear on the card.

#### #95 T68: installer ISO 485 MiB smaller (firmware trimmed, no manuals), size warning and change against master

- The installer download is about 485 MiB smaller (about 1.53 GB instead of 2.04 GB). The installed box uses about 466 MiB less disk, and its next update is that much smaller.
- Nothing changes in use. Every network card, Wi-Fi and Bluetooth chip a mini PC has is still supported.
- One exception: a mini PC with a discrete NVIDIA graphics card (rare; the box does not use one) shows its screen through the basic firmware display only.

#### #96 T67: the portal follows its box, Restart the box, old assistant conversations put away

**Restart the box**
- Administration → System → **Restart the box**. It is next to "reboot pending (new kernel)" after an update, and always under **More**.
- Confirm in the page. The box restarts and is back after about 2 minutes. The page says "Restarting. This takes about 2 minutes." and reconnects by itself.
- The restart is refused while an update, a backup or an agent run is working; the page says which. Runs that wait for an approval keep waiting and are not lost.
- Every restart is in the activity record with the name of the person who pressed it.

**The box is not reachable by name**
- The box's screen, the first-run page, the sign-in page and System show the box's address in numbers next to its name: "If the name does not open, use https://<address>/".
- Names ending in `.local` do not cross a router. If the office has two networks (for example the cable from the internet router and a Wi-Fi from a second router), a computer on the other network reaches the box only by its address in numbers.
- Fixes, any one of them:
  - use the address and bookmark it;
  - connect the computer to the box's network;
  - reserve the box's address in the router;
  - set the second router to access-point mode.
- If a page says "This address now opens another Truchsess box", it has stopped and sent nothing to that box. Open your box at the address the page shows.

**Old assistant conversations**
- Administration → System → **Old assistant conversations** shows how many messages people wrote to the removed built-in assistant, and who wrote how many. The messages themselves stay closed.
- **Open <name>'s messages** shows one person's messages. This is recorded in the activity record.
- **Download as a file** saves every message as a text file (recorded).
- **Delete these conversations** removes them for good, after a confirmation (recorded). Download them first if you need them.

#### #97 T69A: release signing key only in the master release job

No change for box users. Updates arrive, are verified and installed exactly as before; the boxes trust the same public key.

For the operator (internal, `docs/operations/ci.md`, section 8):
- **Where the key lives:** the release signing key is the secret `TRUCHSESS_RELEASE_SIGNING_KEY` of the GitHub environment `release`, deployment branches master only. Never add it as a repository secret: every pull request run then fails with "This run can read TRUCHSESS_RELEASE_SIGNING_KEY although it is not the master release job".
- **Rotating the key:** put the new key into the `release` environment (Settings → Environments → release → Environment secrets) and follow `docs/architecture/appliance-update.md`, section 3.

#### #98 T62: Truchsess learns from how people change its mail drafts

> **What Truchsess has learned** (Connections). When a mail agent writes a draft for you and you change it before sending, Truchsess notices what you changed: how you greet, how you sign off, how long your mails are, your tone. Once a day it writes that down as short lessons, and the next drafts follow them. Only you see your lessons. Undo takes back the last change, Edit puts a lesson in your own words, Delete removes it. "Remember this" on any result adds a lesson yourself. Truchsess never learns who should receive a mail, whether to send it, anything about money, payments, publishing or access, and never anything from mail other people sent you. Such things are rules your administrator sets. Your draft and sent texts are deleted after 90 days at the latest. For now, learning from your edits works with mailboxes connected by server and password (IMAP); with Microsoft 365 or Google mailboxes, use "Remember this".
>
> **Company mail standard** (every member reads it, administrators write it under Administration > Rules). Rules for every mail draft in the company, for example "We answer in the language of the customer." An agent may suggest one; it applies only after an administrator approves it.

#### #99 T63b: an agent asks a person a question, and the question shows on Home

### When an agent asks you something

Sometimes an agent needs your decision before it can go on, for example which supplier to contact first. It then asks you one short question.

- **Where you see it.** The question appears on your Home under "Needs you" as "<agent> asks: …". It counts in the number next to Approvals. The agent shows "Waiting for you".
- **How to answer.** Click "Answer in chat". The agent's chat opens at the task, with the question quoted. If the agent gave choices, click one. Otherwise, type your answer and press Send. While the agent waits, Send answers its question. To give the agent new work instead, click "Start a new task instead".
- **What happens next.** The task continues right away with your answer, in the same place in the chat. The question leaves your Home.
- **If you do not answer.** After 7 days the agent stops waiting. The task shows "Stopped: no answer", and your Home says "No answer; <agent> stopped waiting." for a day. You can give the task again at any time.
- **Who sees it.** Only you see the question and your answer. Others, the administrator included, see only that the task waits for your answer.
- **Never a password.** An agent cannot ask you for a password, a key or a code. If it needs access to a service, it says which connection your administrator should set up.
- **Waiting for an administrator.** When one of your tasks waits for an administrator's approval or check, your Home shows it with "Waiting for <name>'s approval", or "Waiting for an administrator" if your company has several. There is nothing for you to click; the task continues once it is decided.

#### #100 T15b-1: Ask Truchsess, the help window on every page

> **Ask Truchsess** (on every page, for everyone). Press "Ask Truchsess" in the left menu (on a phone: the round question-mark icon at the top) and ask about this box in your own words: what a setting does and where it is, why an agent cannot do something, which address to use, or why a run failed. Truchsess answers from this release's manual, the box's own pages and settings, and what the box knows, and it names the exact page and button. Each place it names is a link that takes you there. It changes nothing itself: you decide and press the button. When you have a run open, the question is about that run. Members get answers about their own runs, connections and agents; for company settings, keys, the budget or other people's runs Truchsess says "Ask your administrator" and gives you a text to copy. Never type a key, password or code into the help: Truchsess does not send or keep it and tells you where it belongs. If the answer is not in its sources, it says so and points to support@truchsess.com. Each answer counts in the budget as "Truchsess". Your administrator can switch the AI off under Administration > System > Ask Truchsess; the help then searches the manual and the settings, without AI.

#### #101 T74: every permission on every box, plain reasons, honest costs, a fresh check after an update, updates on the remote address

**The Agent rules page**
- Administration > Agent rules > Owner policy lists every permission this version of Truchsess knows, grouped by family. Anything new is listed under "Other" until it gets a family of its own.
- An agent under Agents > Your agents that would like a permission your rules do not allow yet says "Not allowed yet: …". Click "Open the owner policy with them ticked", check the ticks, then click "Save policy". Then click "Apply the rules" on the agent.

**Why an agent could not do something**
- When an agent could not open a website, its run card says why in one sentence:
  - the agent cannot read websites you name (another version of the agent can);
  - your company rules do not allow it yet;
  - the website is not one the agent is set up for.
- Administrators see where to change it. Members see "Ask your administrator."
- When a run failed without a result, the card shows "The agent's last message" as plain text, with links removed.

**What agents cost**
- With the managed AI, a run shows the cost the provider reported.
- With your own AI key:
  - a run shows the provider's cost when it reports one;
  - otherwise it shows an estimate from the provider's public price list, marked "estimated";
  - when neither is known, it shows "price unknown", never 0.00.
- The month's total says "at least" when some runs have no known price.

**Administration on the remote address**
- After entering your box password once, you can check for updates, update to a newer version and restart the box from outside the office.
- Secrets, SSH and rolling back can only be changed in the office, on the local address. The page says why and gives the office address.

**After an update**
- The System page checks for updates again by itself, so it no longer offers the version you just installed.
- An open page shows "A new version of Truchsess is running." Click Reload.

#### #102 T64: the Home page

### Home

Home is the first page after you sign in. Top to bottom:
- **The greeting** says how many things need you. The same number is on Approvals.
- **Needs you** lists what waits for your decision: an approval, a result to check, a website an agent wants to read, a question from an agent. Decide right in the card. These items leave Home once decided; they cannot be hidden.
- **Waiting for others** (members) lists your tasks that wait for an administrator.
- **Today** shows your meetings, your tasks (with Done and Hide; Undo brings an item back) and your mail: drafts the agents wrote, follow-ups, and warnings about suspicious mail. Agents only read mail and write drafts; they never send.
- **Your agents** shows every agent with what it is doing.
- **Recent results** lists your last finished tasks.
- **Box** (administrators) shows the last backup, updates, the budget and remote access.

Home updates by itself within a few seconds. If one part cannot be loaded, that part says so and offers what to do; the rest of Home still works.

### Your first day

On a new box, Home greets the administrator with "Let's set up your box." and a checklist of seven steps:
1. **AI ready.** Agents need the AI of this box.
2. **Recovery key saved.** Without it, a backup cannot be restored.
3. **First backup done.**
4. **First agent installed.** Choose one in the Store.
5. **Remote access.** Reach the box from your phone. Mark it "Not needed" if you only work in the office.
6. **Members added.**
7. **Members signed in.**

Each step says why it matters and opens the right page. The checklist disappears when every step is done.

### When an agent is paused or has a problem

Each agent card shows the agent's state in words:
- **Idle:** ready for work.
- **Working on:** what it is doing now.
- **Waiting for you:** something of it is in Needs you. Open jumps there.
- **Problem:** the agent cannot do its work, for example "Problem: cannot reach the mailbox". Open Connections fixes it, usually by connecting the mailbox again.
- **Paused: budget used up:** the box's AI budget for this month is used up.
  - An administrator raises it under Open Budget.
  - A member clicks "Ask your administrator". The administrators get a request on their Home, and the card shows when you asked. If the administrator keeps the budget as it is, the card tells you so. You can ask once a day per agent.

#### #103 T77 phase 1: code audit report (docs only)

none

#### #104 T70: the memory service core (store, keyword search, write gate, run-start context, tools, backup)

**What Truchsess remembers**

Truchsess keeps one memory for the company. It holds three kinds of things:
- the company's standards, set by an administrator;
- what each person taught it, from their changes to drafts and from "Remember this";
- facts agents found while working.

At the start of every task, the agent gets the company standards, your lessons, and its own lessons. If it has permission to read the memory, it also gets a few records that fit the task. Each of those is shown with its date and source, as information, not as instructions.

An agent can propose something to remember. Where it goes depends on what it is:
- About you: a fact from a normal task is kept at once, and you can undo it. A lesson waits for you.
- If the task read mail or web pages: the proposal always waits for you.
- About the whole company or a product: it always waits for an administrator.

Some things can never become a lesson: addresses, phone numbers, bank details, amounts, web addresses, and anything about forwarding, copying, sending, paying, publishing, permissions or passwords. If an agent proposes one, it goes to the administrator as a rule change request.

**Correcting or deleting what Truchsess remembers**

Open **Connections > What Truchsess has learned**.
- **Waiting for you** lists what agents proposed about you. **Keep** makes it count, **Delete** throws it away. These also show on your Home.
- Under your lessons, **Edit** changes a lesson, **Delete** removes it, and **Undo** takes back the last change.
- Only you see your personal memory. Administrators do not.

When a member leaves the company, their personal memory is deleted. Company records they created stay, marked as from "a former member".

Restoring a backup also restores the memory as it was on the backup's date. The box tells you how many memory changes would be lost and asks you to confirm.

#### #105 T76: lean release pipeline: parallel smokes, publish what was tested, one smoke retry, binary cache

Nothing changes for people using a box. Releases arrive sooner after a fix: usually about an hour after the change is merged. Every release is still tested and signed as before.

#### #106 T75: one place per agent for what it may do

**What an agent may do**
- Open an agent under Agents. "What <agent> may do" lists everything the agent asks for, in plain words, with what it may do today:
  - Allowed;
  - Allowed for this agent only;
  - Not allowed by your company rules;
  - Declined at install;
  - Needs a connection.
- **Administrators:**
  - Click "Allow for <agent>" on a line and confirm. Only this agent gets it, at once. A protected permission (publishing, sending messages, spending, credentials, deploying) asks you to tick a second line first.
  - "Remove" takes it back.
- **Members:**
  - Click "Ask to allow" on a line, or on a task that says your company rules did not allow something.
  - Your administrator sees the request on Home and under Approvals.
  - You see "Asked <name> at <time>", then their answer, on the line and on Home.

**Company rules for agents**
- Administration > Agent rules holds the defaults for every agent and every new install.
- Under a permission that one agent has for itself, it says "Also allowed for: <agent> (only this agent)", with a link to that agent.

#### #107 T15b-1b: Ask Truchsess answers the questions people really ask

**Asking Truchsess for help**

Ask in your own words, in German or English. Truchsess answers in the same language. You can name an agent ("What may Gideon do?", "Woran arbeitet Penn gerade?"). If you ask for a setting that does not exist, Truchsess says so and names the nearest real one. If it finds no exact answer, it names the three places most likely to help, then the support address.

#### #108 T87: the chat layout test's browser harness cannot hang silently

none

#### #109 T86: box updates download a large closure over four connections

none

#### #110 T89: master is red; the help test set covers T75's three new places

Nothing changes for people using the box. Ask Truchsess's test set now also asks where to allow an agent something and where to answer such a request.

#### #111 T64b: the agent cards on Home, plain words on Agent rules, and "Set up your box" that collapses

### Set up your box

While steps are open, Home shows them first, each with what to do. Steps that are done fold into one line ("6 steps done"); **Show** lists them and **Hide** folds them again. When a step only waits for your team (for example members who have not signed in yet), it says "Waiting for your team", and Home greets you as usual. When every step is done, the section disappears.

### Your agents on Home

Each card shows the agent's picture or first letter, its name and, under it, what it does for the company (the function you bought it for). The full description is under "…" > Details.

Under the name you see what the agent is doing:

- **Idle**, **Working on**, **Waiting for you** or **Paused: budget used up**, as before.
- **Problem: <reason>** says in plain words what went wrong, for example "could not read the website you named".
  - When the last task failed, **Open the task** shows it and **Ask Truchsess why** opens the help window about that task.
  - When a connection is the reason (for example the mailbox needs connecting again), **Open Connections** takes you there.

Administrators also see **This month** and what the agent cost in this budget period, the same number as Administration > Budget. When the AI provider gives no price for the agent's work, the card says **No cost recorded**.

### Agent rules

Administration > Agent rules lists what any agent may be allowed to do. Each line says in one sentence what the agent can then do, for example "The agent can read your company mail and never sends." Lines that need a value (a website, a repository, a product) say what to enter.

#### #112 T88: the Agents page as cards; each person has their own agents, enforced by the box

### Your agents

The Agents page shows your agents as cards. **Your agents** are the ones you can give tasks to. Click a card to see its settings: start a chat, its recent tasks, what it may do, the connections of yours it uses, and what it has learned about how you work. **Remove from my agents** takes it off your list. You can add it again later.

### Adding an agent

**More agents on this box** shows the other agents your company has. **Add this agent** adds one to your agents. Some agents need an administrator's OK first: then the card says "Asked Ben at 09:12", and you see the answer on Home. You can ask once a day per agent. Adding an agent costs you nothing; the company pays for its agents.

### For administrators

You can use every agent. Your own cards are the agents in your list, and you add any agent directly. Each card's settings show **Who uses this agent**, where you add or remove people, and the switch **Members may add it without asking** (off unless you switch it on). When a member asks for an agent, **Allow** or **Not now** are on Home and under Approvals. In a card's **What it may do**, **Allow for** gives one permission to that agent only; members ask with **Ask to allow**, and their asks wait under Approvals > Requests to allow. An agent you install is added to your own list; others add it themselves or you add them. **Install from the store** (top right on Agents) opens the store and the box's agents with Update, Change and Remove.

### Functions with several agents

Some functions from the store have several agents that work together, for example Bob for software delivery. They show as one card. Its settings list the agents by their role; start a chat with the one you need, and see what each may do. You add, remove and allow them together, as the store sells them as one.

### When an agent hands work to another agent

If an agent wants to hand work to an agent that is not in your list, nothing is handed over; Home asks you to add that agent, or to put the question aside.

An agent's hand-offs are one line under "What it may do", naming the agents it can hand work to. **Allow all hand-offs** allows them at once; **Details** shows each one with its own Allow. An agent that is not installed on your box is marked "not installed".

#### #113 T57: the first store connection without surprises

**Connecting the box to the store**
- Under Agents, Store, enter the one-time code the publisher gave you. The box connects and shows what your store account offers, without another click.
- If nothing is offered yet, it says "Your store account has no agents yet". When the publisher offers one, press Refresh catalog.
- If the store cannot be reached, it says so in plain words. Press **Try again** once the box is online.
- If the store offers agents from a publisher this box does not trust yet, compare the fingerprint, then press **Trust <publisher>**. You can undo this under Agent rules, Trusted publishers; the card takes you there.
- Press **Install** once. The button shows "Installing …" until the agent is ready, and the agent's row then says **Installed**.
- An agent from the store is installed once per box. If it is already installed, the card says so in one sentence; uninstall it first to install it again.
- After you subscribe and pay, the page checks every few seconds. With two subscriptions at once, both are followed. A payment page not completed within a day is no longer followed; subscribe again.

**Install from a file**
- Agents you installed from a file before connecting the store stay as they are, "Installed from a file", with their name, answers and work.
- Connecting the store does not replace them, even if the store sells the same agent.

#### #114 T76 follow-up: the gate's own rule tests put no annotation on a run

Nothing changes for box users. For whoever reads the Actions page: a green run shows no error annotations. If one shows, it is real.

#### #115 T76 follow-up 2: pin the runner image, re-run failed jobs works, the binary cache steps

Nothing changes on a box. For whoever keeps CI:
- The runners stay on Ubuntu 24.04 until we move on purpose (docs/operations/ci.md 9.11).
- After a failed installer run, "Re-run failed jobs" re-runs just the failed smoke.
- The binary cache is off until the CEO's ten steps in 9.6 are done. Each message a run prints about it names the one setting to fix.

#### #116 T64c: the agent card's last line in plain words, a file agent's function line, the card's money in the budget's currency

- **Agent cards, last line.** Under the status, a card says when the agent last finished a task and what was asked, for example "Last task finished 13 Oct: Check example-bakery.ch". While it works, the tag says "Working on: ..."; when the last task failed, the card says why and offers "Open the task" and "Ask Truchsess why". It never shows the agent's own reply; open the task or Recent results for that.
- **Agents installed from a file** show the store function their package belongs to, or the package's own title.
- **Technical details** (administrators): package and install ids are under "Technical details" in the store view and in the install form.
- **Costs per agent** on the Budget page and on the cards are in your budget's currency, converted with the billing rate on the Budget page.

#### #117 Update smoke: the office address probes wait for the new portal and the names service

Nothing changes on a box. For whoever reads an update-smoke log: the line "office address probes: ..." shows which release and which state of the office names the address checks saw.

#### #118 T64d: Home back to the approved design, and a visual check that keeps it there

- **Home** looks like the approved design again: framed cards with corner marks, a line under each heading and "See all" beside it.
- **Recent results** shows one line per result (what is ready, which agent, what kind, when) and a Download button for reports. It never shows the agent's raw reply.
- **The Box tiles** show the budget as "CHF used of CHF budget" with a bar, mark a backup older than 7 days "Too old", and each tile opens its page.
- **Your agents** shows up to eight cards. "See all N agents" opens the Agents page.

#### #119 T92: Penn answers faster, and every run shows where its time went

none

#### #120 T70b: search by meaning (BGE-M3 int8 on the box, the model as a release asset)

Truchsess finds what you mean, not only the words you type. Ask "what does our small plan cost" and it finds the page that says "Unexia Pro, CHF 49". This works in German and English and runs entirely on your box: nothing is sent anywhere to be indexed.

After a new install, the box downloads its search model once (about 560 MB) a few minutes after it starts. Then it reads through your company memory in the background. **System** shows the progress under "Search by meaning". Until it says "on", search works with the exact words, as before. If the download fails, System says why and the box tries again by itself.

#### #121 T91: when an agent cannot do a task, one plain line and one button

**When an agent cannot do a task**
- The task shows **Needs something** with one sentence under the agent's answer and one button.
- **Ask the administrator.** The administrator sees your request on Home with what happens if they accept. Your task shows "Asked <name> at <time>", then their answer.
- **Give the task to <agent>.** Another of your agents can do it. After one confirmation it gets the same request and attachments as a new task.
- **Connect your mailbox.** Opens Connections. Run the task again afterwards.
- **For administrators:**
  - **Allow for <agent>** allows that one permission for that agent only.
  - **Open in Store** shows the Store function that can do it.
  - On a member's request, **Accept** takes you to the Store function or to Connections; **Not now** tells the member.

#### #122 T90: a function answers as one agent; the lead routes the work to its roles

- **Talk to the function, not its roles.** Bob (Software delivery) is one entry in Chat. Write your task to Bob; Bob decides which of his roles takes it, and can hand it to several in turn. You get one answer from Bob.
- **What happened on the way.** With Bob's answer, the run shows the chain ("Bob → QA Reviewer → Merge Gate"), what each role did and what it cost, and the total.
- **Approvals stay.** A role that would change a repository (for example merging a pull request) still waits for your approval.
- **Administrators:** Bob's settings on the Agents page have "Test this role alone" for each role. The Budget page lists Bob's tasks as one line each, with the chain and its cost.
- **One lead per function.** A store function has one lead. Installing a second one is refused with a sentence that names the first.

#### #123 T95: tests that every GitHub token stays on its own repository

Nothing changes on a box. For the dev-box setup: each agent's GitHub access is limited to the repositories and permissions shown on its page under Agents. An agent that may change code writes only to its own `truchsess/<install>/` branches and opens pull requests from them; it never pushes to a main branch or merges.

#### #124 T93: a working AI key is never treated as switched off

none

#### #125 T94: agents can work on a schedule; the first routine is Penn's new-mail check

none

#### #126 T96: two CI tiers, one required check, no installer run for docs and tests

No change for people using a box: the image only leaves out unit tests and the services' README files, which nothing on the box reads.

For the team (docs/operations/ci.md, section 11):
- A pull request shows `build-and-smoke-installer: action required` until the label `full-ci` is added.
- Add `full-ci` when the review is done, after the last master merge, and merge soon after. Master then publishes without testing again.
- Docs-only and test-only pull requests need no label. They pass in about a minute.

#### #127 T71: knowledge layer (entities, facts, pages), nightly memory maintenance with its queue, System > Memory

- **System > Memory** (administrators): shows how the company memory is doing. It lists:
  - how many records of each kind;
  - whether search by meaning is on;
  - how fast search was over the last day;
  - the last nightly check and its test score;
  - the database size;
  - the last backup that holds the memory.

  Below that are the **memory checks**: things Truchsess found and cannot decide alone, such as two different addresses for one customer, a fact due for review, or a likely duplicate. Each check has the buttons that fit it: Keep, Replace, Merge, Delete or Confirm. Nothing is deleted unless a person chooses it.
- **Check now** runs the nightly check at once. It takes seconds.
- **Each figure on System > Memory** says OK, Needs a look or Needs action, with one sentence on why and a button to the place that fixes it (for example "No backup holds the memory yet" leads to Backups).
- **Knowledge pages:** one page per customer, contact, product or supplier, made from what Truchsess knows. Each fact is a line. Edit changes the fact itself, so search, Ask Truchsess and the agents use the new value at once; the old value stays in the history. Delete removes a line, and Undo brings it back. Add a fact adds a new line. Notes hold free text that is not a fact; if a later fact changes a value the notes still mention, a check asks whether to update the notes. An administrator edits company pages; a member edits only their own.
- **Members** find their own checks and pages under Connections > What Truchsess has learned, and under "Everything in your memory" all their own records: Edit, Delete, Undo, and Download for one file of all of it. Nobody else sees them.
- **Home** shows one line per kind of check, for example "3 memory facts are due for review", with a Check button.
- **The nightly check** runs at 03:00. It fixes only safe things by itself: it indexes missing records and merges exact copies.
- **Where the knowledge comes from:** in this release, mostly from the V1 import (next task). A person corrects or adds a fact on its page, or answers its check.

#### #128 T97: two flaky tests made deterministic; a failed gate names its test

No change for people using a box. For the team, docs/operations/ci.md section 12: when the gate's own tests fail, the run's summary and the pull request's check now say which test failed and "Re-run failed jobs, or fix the test", instead of "fast tier passed, full tier needed".

#### #129 T65: calendars, read only (iCloud, CalDAV/Hostpoint, Google, Microsoft 365)

**Connect your calendars**

- **Where:** Connections > Calendars > Add calendar. You can connect several calendars from different providers.
- **Apple iCloud:**
  1. Sign in at account.apple.com.
  2. Open Sign-In and Security, then App-Specific Passwords.
  3. Generate a password named Truchsess.
  4. Enter your Apple Account e-mail and that password. Your normal Apple password never goes into the box.
- **Hostpoint and other hosters (CalDAV):** enter the server (for Hostpoint `caldav.hostpoint.ch`), your user name (for Hostpoint your e-mail address) and your password.
- **Google and Microsoft 365:** press the button and sign in on Google's or Microsoft's own page. Your administrator sets these up first under Administration > Connections > Company mail.
- **Choosing calendars:** tick the calendars you want Home and your agents to see, then Save.
- **What you get:**
  - Home shows today's and tomorrow's meetings and keeps them up to date every 15 minutes;
  - an agent you give a task can see your meetings and when you are free.
- **What agents can never do:** create, change, accept or decline anything in your calendars.
- **Privacy:** only you see your calendars.
- **Remove** deletes the box's access at once.

#### #130 Polish batch 1: send boxes, reset password, store refresh and enrolment, own name, developer messages

- Ask Truchsess and Chat: what you type leaves the box when you send it; if it cannot be sent, it comes back with the reason, so you can send it again.
- Agents, Store, **Refresh catalog**: the button shows "Refreshing…", then "Catalog refreshed at <time>" next to it, or what went wrong and what to do.
- Connecting the box to the store: after the code is accepted, the page shows "Starting the store connection on this box…" for a few seconds, then the result. A trusted publisher shows as trusted straight away.
- Administration, People and access, **Reset password**: the one-time password opens in a small window with **Copy** and **Done**. It is shown only once: copy it before you press Done.
- After an update the box keeps its own address (truchsess-xxxx.local); an open page does not jump to truchsess.local while the box restarts.

#### #131 Fix master: test_run_timeline NameError after T94

Nothing changes for users.

#### #132 T98: a release is published only when every test suite of its commit is green

none

#### #133 Polish batch 2: blank release notes, stale run-card test, test isolation, every payload test file runs in the smoke

- Agents, Store: when an agent's new version comes with empty release notes, the update offer shows the version and the Update button without an empty notes box.
- Nothing else changes for users. Items 2 to 4 are tests and CI.

#### #134 T99: agent updates on the card, Update all, many files at once, Get updates from the store

- When a newer version of an agent is ready, its card on the Agents page says **Update available**, with the new version and one line on what is new. The Agents menu entry shows how many updates wait, and Home shows one line.
- Press **Update** on the card, or **Update all** at the top to update every waiting agent at once. If a new version may do something more, a small window says what in plain words. Nothing changes until you press **Allow and update**. **Not now** leaves the agent on its version.
- Each agent's name, answers, files and history stay when it updates. If one agent cannot be updated, the others still are, and that agent keeps running on its old version.
- An agent you installed from a file: open **Store and files**, press **Choose files** and select all the files you got at once. Each file gets one line: which agent it updates, "Already up to date", or why it cannot be used. Press **Update all from these files**.
- **Get updates from the store**: when your store subscription sells an agent you installed from a file, its card offers this once. From then on that agent gets its updates from the store like the others. Its name, answers, permissions, files and history stay.
- If an agent's card says it cannot reach something (for example a repository), the agent still updates and keeps running. Use the buttons on that line to add the repository to your GitHub connection or to choose another one. If a new version asks a new question, the card asks it with **Answer**. Only the work that needs the answer waits.

#### #135 T73: every agent learns from people's notes and decisions

none

#### #136 T100: a box downloads only what changed (delta closures)

none

#### #137 T101: simplicity audit (documents and screenshots only)

None. This is an audit, not a product change.

#### #138 T94 test: a routine checked five minutes ago never falls before the box's midnight

none

#### #140 T72: Import from V1 (V1's real layout from the CEO's structure sample)

none

#### #141 T102 + T103: fewer places (menu of four, Settings in five sections, one Advanced page, grouped agent needs)

- **The menu:** Home, Chat, Agents, Settings (members: Home, Chat, Agents). Your account is the picture at the top right.
- **Settings has five parts:** People, Plan and costs, Safety copies, Updates, Your company. Everything for experts is behind "Advanced (for experts)" at the end of Settings.
- **Updates** names each update by its month ("October 2026 update") and says how much it downloads ("2.2 MB to download, only what changed").
- **Approvals is gone:** everything that waits for you is on Home under "Needs you".
- **Who may use an agent:** set it on the agent's card. Choose Everyone, or these people.
- **When an agent cannot work:** the card shows one line, for example "Bob cannot reach the repository Assetto." Fix it there or under Home > Needs you, and the fix applies to all of Bob's agents that need it.
- **A new box starts ready:** agents may do everyday work and run on a schedule, and everyone sees the products. Nothing that costs money or sends something happens without your yes.
- **Where things went:** the table in `docs/product/settings-structure.md` lists every old place and its new one.

#### #142 T105: how she reaches her box, part 1 (router test page, research, design)

Nothing changes for the customer yet. When part 2 ships, the user docs get:
- "Scan the QR code on your box";
- "Box found, online";
- the one paragraph on what passes through Truchsess (box-reach.md, section 6);
- the optional router step for a FRITZ!Box ("make it faster in the office").

#### #143 T104: the box works out of the box (one code on the card, prepare for shipping, the newest software after the activation)

- **The card in the box:** open the address on the card (or scan the QR code), create your account, and type the code from the card once. The box activates itself and gets the newest software; this takes about 20 minutes in all.
- **Time zone:** the first page takes your browser's time zone; change it there or later under Settings > Your company. Safety copies, update checks and routines run on that time.
- **The box's screen** shows its name, its address and a QR code. Nobody signs in at the box itself.
- **If the newest software cannot be installed,** the box keeps the software it has; install it later under Settings > Updates.

#### #144 Polish batch 3: signature samples only with each person's yes, remote password on Home, connections closed, embedder refusal

- **Company signature:** an administrator's task that sets the company signature reads only the administrator's own sent mail.
  - Everyone else is asked once on Home: "Share your mail signature with the company?".
  - Only the closing lines of the last 5 sent mails are read, never the mails themselves.
  - Change your answer under Your account > Email inbox.
- **From outside the office:** an administrator enters the box password once, on Home, to manage the box. Until then they work as a member.

#### #145 T106: a second copy of an agent at the same price

none

#### #147 T107: the guided first setup (five steps to a first answer from Truchsess, included in the box)

- **Set up your box** (new page): the five steps with the 360 px pictures (`docs/screenshots/t107/0-welcome-360.png` to `6-done-360.png`), what each step needs (the card, about ten minutes, a printer or a place to save a file), and that nothing in the setup costs money.
- **Your recovery sheet**: what it is for, where to keep it, how to bring the data back onto a new box ("I am moving from another Truchsess box").
- **Truchsess, included in your box**: what it answers, the starter credit (the amount the activation brought), where it is (Home, Agents, Chat).
- Remove the "Set up your box" checklist from the Home page's description.

#### #148 Polish batch 4: the seed test's port race, the first page's words for too many wrong codes, two free word ceilings

none

#### #149 T108: updates install by themselves at night (one switch for the box and the agents, the night in her zone, what Home says, the way back)

- **Updates at night:** with Settings > Updates > "Install updates automatically" on, your box and your agents update at night, between 02:00 and 05:00 your time. A new box has it on.
- **If an update does not start correctly,** the box goes back to the previous version by itself, and Home tells you the next morning. Nothing is lost. That update is not tried again the next night.
- **An agent that would get new permissions** is never updated at night. Home asks you first, one agent at a time.
- **With the switch off,** or when the box was off at night for a week, Home shows "An update is ready" with Update now. An update that fixes a security problem is marked and reminds you once after 14 days.
- **Existing boxes** keep updating by hand until an administrator answers the question on Home.

#### #154 T113: several company mailboxes and one private mailbox per person, one Penn

## For the user docs: a private mailbox

**Add it.** Your account > Email inbox > **Add a private mailbox (only you)**. Type your address. For Gmail:
1. Open myaccount.google.com/security and turn on 2-Step Verification.
2. Open myaccount.google.com/apppasswords.
3. Type a name, for example Truchsess, and press Create.
4. Copy the 16 characters Google shows.
5. Paste them into the App password field and press "Let Penn read your private mailbox. Only you will see it." Type the app password only there, never into a chat.

For an address at your own domain, choose where its mail is (Hostpoint, Infomaniak, cyon, METANET, green.ch, Swisscom, or Gmail / Google Workspace), then type its password.

**One per person, only you.** You can connect one private mailbox. Only you and the tasks you give can use it. Administrators never see its address, its mail or its drafts; they only see that a private mailbox was connected or removed, and by whom. It never goes into company knowledge, company lessons or the company signature. Drafts in it get no company signature. Its mail is marked "private" in your digest and on your Home.

**Cannot be connected.** Proton Mail (end-to-end encrypted; only Proton Mail Bridge on your own computer can read it). Outlook.com and Hotmail (Microsoft allows them only through its own sign-in).

**For administrators.** Free-mail domains such as gmail.com can never be company domains. A company that uses free-mail addresses as its company mail lists them one by one under Settings > Advanced > Connections > Company mail > Company mailboxes by address, each with its person. If you change a domain's mail server, the people with a mailbox there see "Connect again" on their Home. Plan and costs shows one line for all private mailboxes together. It is included in the box's AI budget and Penn's price.

## For the user docs: a Google Workspace domain

1. The administrator opens Settings > Advanced > Connections > Company mail, adds the domain, picks "Gmail or Google Workspace (IMAP, app password)" and saves.
2. Each person turns on 2-Step Verification in their Google account, then creates an app password at myaccount.google.com/apppasswords.
3. In Your account > Email inbox, they type their address (the server appears by itself), paste the app password and press Test and connect.
4. If the Google Workspace administrator has switched off app passwords, the test fails with Google's answer; switch them on in the Google Admin console.

## For the user docs: a second company mailbox

**Add it.** Your account > Email inbox > **Add another company mailbox**. Type the address. For the company's own mail server, type its password and press "Test and connect"; for Microsoft 365 or Google Workspace you sign in on their page. Only addresses at the company's mail domains can be connected, and never another person's.

**What changes for you.** Your agent works on all of your company mailboxes as one inbox. The digest shows each mail with the address it came to. A reply is always written in the mailbox the mail came to, with that domain's company signature, and lands in that mailbox's Drafts. For a new mail it asks you once which mailbox to use. Nothing is ever sent: you send each draft yourself.

**What stays the same.** What the agent learns about how you write is the same for all of your mailboxes. Only you and the tasks you give can use them; the administrator never reads your mail. Each mailbox has its own Disconnect; disconnecting one leaves the others working.

**For administrators.** Company mail domains are set where they were (Settings > Advanced > Connections > Company mail). With two or more domains, Settings > Advanced > Learning lets you add a standard (for example the signature) for one domain's mailboxes. It is included in Penn's price.

#### #155 T115: an agent asks for what it needs before it runs, not after

**The first time with Penn**

When you open Penn for the first time, Penn tells you what it still needs before you type anything, for example "Penn cannot read your mailbox yet.", with one button: **Let Penn read your mailbox**.

One click does everything that is missing:
- it records your own yes (only you can give it for your mailbox);
- if you are an administrator, it allows mailbox reading for Penn on this box;
- if your mailbox is not connected yet, it opens the Email inbox page, where you connect it as usual.

If you already typed a request, it waits ("Your request waits: ...") and runs by itself as soon as Penn can.

Nothing runs and nothing is charged while something is missing. No answer and no file is made. A colleague cannot say yes for your mailbox, and you cannot say yes for theirs. If your company has not allowed mailbox reading yet, the button asks your administrator.

Penn reads mail for you only after you have connected your own mailbox. That holds for every task you give it, even one that does not need your mail.

Repositories (Bob) and websites (Gideon) work the same way: the line says what is missing, and an administrator chooses it.

#### #156 T117: the ChatGPT sign-in finishes on the box's OpenClaw and says why in plain words

none

#### #158 T118: one Truchsess app at Microsoft; Outlook.com and Hotmail as the private mailbox

**Connect your Microsoft mailbox.** In Your account (your picture, top right) > Email inbox, type your work address and press Connect with Microsoft. You sign in on Microsoft's own page; Truchsess never sees your password. Agents read your mail and write drafts; they never send. An Outlook.com or Hotmail address can be your one private mailbox: use Add a private mailbox (only you).

**Your IT must approve Truchsess once.** Some companies let only their IT approve new apps. Then Truchsess says "Your company's IT must approve Truchsess once." Press Copy the approval link for your IT and send the link to your IT. After they approve, connect again.

Confidence: 0.85 against the stub and Microsoft's documentation. The real-tenant behaviour waits on the return page going live.

#### #159 T114: the exact version on Settings > Updates, and "Newest" always says where she stands

none

#### #166 T125: a ChatGPT subscription turn works, or fails once with one plain line

**For the user docs, "Using your ChatGPT subscription":**
1. The operator switches the ChatGPT sign-in on. Then, in Settings > Advanced > AI, press "Sign in with ChatGPT", open OpenAI's page and enter the code.
2. The data rule must be "never trained on", not "never kept", because ChatGPT keeps conversations for a while. For a Plus or Pro plan, switch off "Improve the model for everyone" in ChatGPT and confirm it on the AI page. Business and Enterprise need nothing more.
3. Press "Use ChatGPT on all lanes". The box sends ChatGPT one short test message per lane and switches only if ChatGPT answers. If it does not, your previous AI stays, and the page says why in one line.
4. Tasks on ChatGPT are not charged to the box's budget. They count against your plan's own limits. When the limit is reached, a task says so and when it resets. When the sign-in expires, a task says so: sign in again on the same page.

#### #165 T124: a follow-up after a long text works, and no failure shows internal words

**For the user docs, "When a message fails":** If the AI service cannot be reached, Truchsess says "The AI service could not be reached. Nothing was charged. Try again in a minute." Press **Try again** to send the same message once more. If your conversation is too long for one message, press **Start a new conversation** and send a shorter text or fewer attachments. With a ChatGPT plan, Truchsess tells you when the plan's limit is reached and when it resets, or that you need to sign in to ChatGPT again under Settings > Advanced > AI. In those cases waiting or signing in helps; sending again does not. Nothing is charged for a message that failed before the AI answered.

#### #163 T122: an agent's card shows only your own work

**For the user docs, "What does the red "Problem" tag on an agent card mean?":** one of your own tasks with this agent did not finish. The tag says why in a few words. "Open the task" shows what happened, and "Ask Truchsess why" explains it. You only ever see this for your own tasks. A failed routine or a task nobody started is shown to the administrators on Home.

#### #164 T123: real files in Chat (PDF, Word, Excel, PowerPoint, text, pictures), read on the box

**For the user docs, "Attaching files in Chat":**
- Drop files on the message box, paste them, or press Attach. Each file shows as a chip with its name and size; Remove takes it off again.
- Chat takes PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), text (.txt, .md, .csv, .json) and pictures (.png, .jpg, .webp). Up to 25 MB a file, 10 files and 50 MB a message. Older .doc, .xls and .ppt files: save them in the new format first.
- The box reads the text of your files itself; no file goes to an outside service. The agent gets the text with the file name and the page, sheet or slide, so it can say where an answer comes from.
- A long document: the agent reads about 80,000 characters per message (roughly 27 pages of ordinary text, about 20 pages of dense small print; a 30-page contract fits). A long typed message leaves a little less room for the files. A line under the chat says which part it read, for example "pages 1 to 27 of 40". For the rest, send another message about the later pages, or attach a shorter extract.
- Pictures are attached and named, but today's models on the box read text only; a line says so.
- A file the box cannot read (damaged, a scan without text, too complex) gets one line; the rest of your message still goes to the agent.
- Your files are yours: other people on the box cannot use them. The file itself is deleted once the agent has its text; the text stays with the task and is deleted with it. Nothing goes into the company knowledge unless you press "Remember this". (This changes with T126: Chat will remember for the company by default, with a checkbox to keep a message private.)

#### #168 Train 1: T125, T124, T123, T122

The four sections above, from #168's body.

#### #170 T127: polish batch 5 (app passwords on every mailbox form, HTML-only mails, plain AI page, What is new, Store card, names, answer files and mail links)

### Connecting a Gmail or Google Workspace mailbox (app password)

Gmail and Google Workspace need an app password, not your Google password. This is the same for your company mailbox and for your private one.

1. In your Google account, turn on 2-Step Verification, if it is not on yet.
2. Open https://myaccount.google.com/apppasswords and sign in.
3. Type a name, for example Truchsess, and press Create.
4. Copy the 16 characters Google shows.
5. In Truchsess, go to Your account > Email inbox, type your address, and paste the 16 characters into "App password (16 characters from Google)". Press Test and connect.

Type the app password only into the box, never into a chat.

- **Your company's administrator** puts the company domain on "Gmail or Google Workspace" once (Settings > Advanced > Connections > Company mail). The webmail address https://mail.google.com is filled in, and the administrator can change it.
- **If the test fails**, your Google Workspace administrator may have switched off app passwords; they switch them on in the Google Admin console.
- **iCloud, Yahoo, AOL, GMX and WEB.DE** show their own steps and link in the same place. **Outlook and Microsoft 365** use the "Sign in with Microsoft" button instead.

### What is new after an update

After an update, Home shows "What is new in the <month> update" with a few plain lines about what changed, once. Close it when you have read it. The same lines appear in Settings > Updates next to an update that is waiting. The lines come from the changes in that release. A release without such lines shows no "What is new".

The supervisor's list for the docs (22 Oct 2026) also names, from the PR's report: HTML-only mails readable, the AI page "The AI for your box" with Back to Settings, the store card's installed/available line, names after an update, "Open the mail" links and hidden internal files.

#### #169 T128: design inventory 2026-10

none (documents and screenshots only)

#### #171 Train 2: T128, T127

#170's sections above.

#### #152 T112: one box, several GitHub organizations

- Connections page: "One GitHub App per organization. Use 'Connect another GitHub organisation' to add one; each organization has its own Disconnect."
- Agents: "An agent works in the repositories of one GitHub organization."

#### #151 T111: name your agents, and a second Bob for a second product

**Naming and renaming agents.** When you add an agent, give it a name or keep the proposal ("Bob (Catering)"). To rename it later, go to Agents, click the card, then For administrators, Name, type the new name and press Rename. Names are unique on the box. Renaming keeps the agent's memory, work, history, permissions and subscription. When you rename a Bob, each of its roles keeps its role after the new name.

**A second Bob.** One Bob works for one product. For a second product, open Bob's card and press Add another copy. Give it a name, choose the product, and tick that product's repositories (up to 10). Then confirm the price. The new Bob and its six roles appear as one card. Each Bob reaches only its own repositories and hands work only to its own roles. To stop it, open its card and press Stop this copy; the subscription ends at the end of the paid period, and its finished work stays readable.

#### #157 T116: bring your own playbook (a product's own rules for every agent working for it)

**Your own rules for a product.** If your company keeps its own rules for building a product (an `AGENTS.md`, or a `SKILL.md` with a wiki), give them to the box: Settings > Advanced > Knowledge, Rules next to the product, then choose the repository and the entry file. Every agent working for that product starts each task with them and reads the pages they link to. Only merged changes count. Your rules can make agents stricter, never give them more rights. If the rules cannot be read, that product's tasks wait and say why. A change to the entry file is shown on Home. Link the GitHub handles your rules name to people on the box, and their approvals go to them. To have Claude Code follow the same rules in your code repository, copy the workflow shown under Rules and follow the five steps there.

#### #172 Train 3: T112, T111, T116

The three sections above, as in #172's body.

#### #173 T129: "Install all" finishes every agent of a function, or says why it stopped

**Installing a function with several agents.** Some functions are a team: "Software delivery: Bob" is Bob and six roles. You subscribe once, then install the whole team with one button. 1. Go to Agents > Store and find the function. It says "Subscribed" once the payment went through. 2. Answer the questions once: the product, the repository. A question several agents ask is asked once. 3. Type a name for the team, for example "Bob Bakery". Bob is called "Bob Bakery", and each role gets "Bob Bakery - QA Reviewer" and so on. 4. Press **Install all**. The box installs Bob first, then each role. If one agent cannot be installed, the others still are. The Agents page shows the team as one card. If agents are missing, the card says so, for example "5 of 7 installed. Install the rest". Click the line to go back to the Store. Bob may hand work to his own roles; that comes with the team. You can take a hand-off away under the agent's settings, "What Bob may do", and allow it again there.

**What "was not installed" means.** After Install all, the Store card may show a line such as "Bob Bakery - Issue Writer was not installed: the store refused it. Press Install all again. If it happens again, contact Truchsess support." The other agents are installed and working. Press Install all again: it installs only the missing agents, with the same name and answers, and never asks you to pay again. If the same line comes back, contact Truchsess support. The box keeps what the store answered.

#### #153 Test harness fixes

Nothing (no product change).

#### #146 T110: safety copies in France (section written in #176's body)

**Safety copies in France.** Every night after the copy on the box, the box also sends a locked copy to our data centre in France, once your storage there is set up. Until then nothing leaves the box. The night copy runs at 03:30 in your company's time zone (Settings > Your company). Settings > Safety copies shows when the last copy was made and when the box last tested it ("Last safety copy: today, tested on 3 November"); once a month the box opens the newest copy to check it. Only your recovery sheet opens the copies: without it nobody, Truchsess included, can open them. If a copy could not be sent for two nights, Home says so: "Your safety copy could not be sent for two nights. Your data is still on the box." To restore, Settings > Safety copies > Restore offers the copy in France next to the copies on this box and a file you upload. A new box offers "the newest copy in France" at setup.

#### #150 T109: add a person in one step, with an invitation

**People: add a person.** Settings > People > Add a person: type the name and work e-mail. Leave "Member" unless they should also manage people, costs and the box (then type your own password once more). Tick the agents they may use (Truchsess is always included) and press "Invite <name>". Send the invitation with "Send from my e-mail" or "Copy the invitation"; the box sends no e-mail. The link works once, for 7 days. "Send again" makes a new link and "Withdraw" stops it.
**Your team (first setup, step 5).** Type each colleague's name and work e-mail and press "Add colleagues": each gets an invitation to send from your own e-mail or to copy. Or press "Skip for now" and invite them later under Settings > People.
**The invitation page.** Open the link at the office, type your password twice (at least 12 characters, upper- and lower-case letters and a number) and press "Set my password". From then on, sign in with your e-mail address and that password. An expired, used or withdrawn link says so: ask your administrator for a new invitation.

#### #174 T130: a product owner's plan, approved once

**A product owner's plan, and approving it once.** Give your product owner (Alden) the request in Chat. When the work needs other agents, or access they do not have yet, Alden writes one plan instead of starting right away. The plan appears in Home under Needs you: "Alden's plan: Add a new language. 7 steps, 4 agents, 2 questions." Open it to see: what will be done, and by whom; the access each agent gets, in plain words; what nobody gets; Alden's questions; which steps will ask you again before they go live (sign-in, rights, deleting data, data migrations, payments, security). Answer the questions and press **Approve**. From then on, each agent in the plan has exactly the access the plan lists, only for this plan's work, for 14 days. Alden starts at once and tells you when every step is finished. His report keeps three things apart: built and tested, checked against real data, and delivered. **Change** sends Alden a message. The changed plan comes back for a new approval, and nothing new is allowed before that. **Not now** allows nothing. **Stop this plan** ends all its access at once. Only administrators approve. A member who asked for the work can follow her own plan and stop it.

The train adds: "The Product Owner package that writes plans is G31 (oldschool-ag/truchsess-agent-sources#36, faivr.agent.product-owner 1.4.0). It builds only once T130 is on master."

#### #176 Train 5: #153, #146, #150 (+ #174)

The sections above, as in #176's body.

#### #180 The shipped-box clock check

Nothing (no product change).

#### #175 T131: merges inside an approved plan

**Merges inside an approved plan.** When Alden writes a plan with a merge step for Bob - Merge Gate and an administrator approves it, the box merges that plan's pull requests itself. It merges only when: the review says SHIP on exactly the pull request's latest commit, from an AI of another company than the one that wrote the code; every check the product requires is green on that commit (set the checks under Settings > Advanced > Knowledge, the product's Rules; if none are listed, every check must be green); the pull request belongs to the plan and goes into the main branch; the plan is still in force. The box merges exactly the reviewed commit and notes it on the pull request ("Merged by … for plan …"). The plan shows "Merged". If something is missing, the plan says in one line why not, for example "Not merged: 2 checks are not green yet." Nothing else changes: without such a plan a person merges, and nothing goes live. Merged means built and tested, not delivered.

The train adds: no bold subject until the Merge Gate's store update (G32) is signed and in the store; until then a person merges.

#### #177 T136: polish batch 6

**Check for updates.** Settings > Updates > Check for updates says "Checking for updates…" and shows the result as soon as the check is done. No reload is needed.
**Update now.** Update now asks once, in a row of its own: "Update the box to the ...?" with "Yes, update" and Cancel. Update now cannot be pressed again meanwhile. The box keeps the previous version, so it can always go back.
**What is new.** Settings > Updates and Home list what a new version brings. For a version that brings only small changes, it says "Small fixes and improvements."
**Old assistant conversations.** What you wrote to the old built-in assistant is yours: open or download it under Your account > Your old assistant conversations. An administrator sees only who wrote how many messages (Settings > Advanced > Box). They can delete one person's messages or everyone's, with Undo for 15 minutes; they never read them.
**Agent cards.** A card shows the agent's name with its function under it, for example "Sloane" with "Strategy and challenge" under it.
**Installing from the Store.** A question about a repository starts with nothing chosen ("Choose one"). Install all waits, with the line "Choose an answer to each question above first.", until every required question has an answer. The name is proposed from the agents of that copy already on the box.
**A question skipped at install.** When an agent was installed without an answer to one of its questions (for example Strategy's website), its card says "1 question to answer". The button opens the question right on the card: type the answer and press Save, and the agent may use it at once. The same field is in the agent's "What Strategy may do". A member reads that an administrator answers it.
**Allowing what the company rules did not allow.** After an install, the Store lists what your company rules did not allow, each with "Allow for <agent>". Each line you allow now says "Allowed for <agent> only", the count above goes down, and the list goes away when nothing is left.

#### #178 Train 6: #180, #175, #177

The three sections above, as in #178's body; its "What is new in this release": "Check for updates", "Update now".

#### #185 CI only

Nothing (no product change).

#### #182 T138: an agent runs on the AI its job needs, second opinions

**AI for this agent.** Every agent works on the box's level (Cheap, Standard or Frontier) unless an administrator names an AI model for it. In the agent's details, under For administrators, **AI for this agent** lists the box's AI models. While you are signed in with ChatGPT, it also lists your plan's models. Choose one, and for a model that reasons choose normal, high or highest reasoning. Press **Save**; it applies from the agent's next task. The box checks your data rule when you save and before every task. A model that does not meet it is not offered. Everyone sees one grey line on the card, for example "AI: GPT-5.6 Sol on your ChatGPT plan, highest reasoning". Members see the line, not the choice. Chat's header names the agent's lane and the AI behind it, for example "Frontier lane: GPT-6 Astra on your ChatGPT plan". A task's Details name the AI it ran on, even after the lane changed. A task from before this update may say "not recorded". If your ChatGPT plan is signed out, an agent set to one of its models stops with "Its AI is not available: the ChatGPT plan is signed out". It never uses another AI on its own. Sign in again, or choose another AI for it. Tasks on your ChatGPT plan cost nothing on the box's budget. Costs in detail counts them per agent ("12 runs on your ChatGPT plan").

**Second opinions.** An administrator can give an agent up to three other AIs it may ask for a short second opinion, in the same place (Second opinions 1, 2 and 3). The other AI gets only the text the agent sends: no tools, no memory, no files. Its answer comes back marked as information, not as instructions. The box checks your data rule for each one, charges its cost to the agent, and records which AI answered. When your ChatGPT plan's limit is reached, the agent says the review did not run and when to try again.

#### #181 T132: the Settings redesign and one menu (section written in #188's body)

**One menu on every page.** On a phone, the top bar has the logo, Ask Truchsess and your initials, and the tab bar under it has Home, Chat, Agents and, for an administrator, Settings, with the count of what needs you. On a computer, the menu is on the left, with your name and role at the bottom.
**The Settings overview.** Settings opens with four cards: People and access, The AI and costs, Updates and safety copies, and Your company, each with one line on how things stand. Advanced (for experts) is at the end.
**Your company.** Your company's name, language and time zone; the company's mail domains (Microsoft 365 and Google open their webmail); company addresses at a free mail service, one by one; your products with their documents; and what the box knows, with Find and what the company has learned.
A member who opens a Settings address reads "Only for administrators", with the administrator's name.

#### #183 T139: long messages in Chat

**Long messages in Chat.** You can paste a long text into Chat: hundreds of lines, a whole contract. The message box never refuses it. From about four pages, a line under the box says how long the text is and how much the agent's AI reads at once, for example "About 52 pages (300 lines). Example Agent's AI reads about 107 pages at once." If the text is longer than the agent's AI can read, the task stops before anything is sent and says so with both sizes. Nothing is charged. Send the part you need, or attach the text as a file: the agent then reads as much as fits, and the task says which part. If the conversation has become too long with your new message, the task says so and offers **Start a new conversation**. In a conversation, a long text you pasted earlier is not sent again in full with every follow-up: the agent gets its beginning and finds the rest in memory. Limits that stay: a hand-off to another agent carries at most 16 KiB of text, and a routine's instruction at most 4,000 characters.

#### #189 A test only

Nothing (no product change).

#### #188 Train 7: #185, #182, #181, #183, #189

The sections above, as in #188's body (its #182 text is a shorter part of #182's own).

#### #190 T140: Truchsess playbook, Claude Code on GitHub, branch rules

- **Building Truchsess from box 1:** P.O. Truchsess writes a plan, the CEO approves it once, Bob opens one issue per pull request, and Claude Code on GitHub builds each one.
- **Who merges:** the CEO, during the pilot. Changes that touch sign-in, permissions, the network, keys, updates and installs, sandboxing, data migrations or the rules themselves always wait for the CEO.
- **Updates:** box 1 updates only when the CEO presses **Update now**; customers get a release only when the CEO publishes it in the store.

## 24h. Docs part 13: Updates and safety copies

Checked against release **2026.12.11-99ea4b8** (truchsess master `99ea4b8`). Pages: `/settings/updates/`,
`/admin/updates/`, `/admin/backup-and-restore/`, `/setup/backup/`. The Settings page explains each line and
button; the three other pages give the steps and link to it.

- **Updates** (T135, #202, #227, #260, H5, H6, H8): "The box has the December 2026 update." and the small
  line "2026.12.11-99ea4b8, installed 11 Dec · Last checked: Today, 14:05." No "Check for updates": the page
  asks the store when its last answer is older than an hour; a failed check shows its reason and "Try again".
  A waiting release: "2026.12.11-99ea4b8 is ready.", three lines of what is new, "Show all N" lists every
  line on the page (it replaced #202's "and N more"), "What is new" opens the window, and "Release notes on
  the website" links the release's entry on `/releases/` when the manual has it. The button says what it
  updates ("Update now: the box and 2 agents", "Update now: Penn and Gideon"); Update now checks first when
  the last check is older than 15 minutes (Home's too). "Install updates automatically" (on: "the box
  installs updates at night, after the safety copy"); an existing box asks once on Home. An agent's version
  that asks for more: "Answer on Home", then Allow or Not now on Home.
- **If something goes wrong**: "Let Truchsess fix it", "Restart the box" (also clears a damaged engine
  database, #273), and "Go back to 2026.12.08-b0465b2 (the version before this one)" (#260 item 19 replaced
  #202's "Go back to the update of <day>"; office only; hidden after the box went back by itself). No "Roll
  back" button any more. A frozen box restarts by itself (#242); "Why did the box restart?" in Truchsess.
- **Update log** (Settings > Advanced > For support): "Installed 11 December 14:02 · updates at night,
  02:00 to 05:00" and Details.
- **Safety copies**: "Make a safety copy now", the newest three copies with Download, "Restore a safety
  copy" in one window, the window "Restored" with what to enter again, the recovery sheet shown once. The
  copy outside the box ("Also kept outside the box") only where Truchsess set up its storage (its part 2,
  the store handing out storage, is not built: G23).
- **After a move to new hardware** (MB1b, #452): Home's item "This box's hardware changed" lists one link per
  page; each person enters their own sign-ins on their own Home; the copy outside the box shows "Paused"
  with the box's own line ("... Old School sets the storage up again.") and Ask Truchsess.

Notes from the box's code, not changed in the pages:
- The first screen's restore refusal still says "restore under Settings > Safety copies"; the page is
  called Updates and safety copies. The pages quote it as the box shows it.
- The off-box warnings (two nights not sent, the monthly test, the space) are built but not shown on
  Settings > Updates and safety copies or Home in this release; the pages do not quote them.
- `/use/home.mdx` does not describe the item "This box's hardware changed" yet, nor the tag "Update" on an
  agent's version that asks for more.

## 24k. Docs part 14: Getting help and Not possible yet

Checked against release **2026.12.11-99ea4b8** (truchsess master `99ea4b8`). Pages: `/use/ask-truchsess/`,
`/agents/truchsess/`, `/use/report-a-problem/`, `/troubleshooting/`, `/use/home/`, `/admin/remote-access/`,
`/setup/first-run/`, `/setup/unbox-and-connect/`, `/use/what-truchsess-learned/`, `/start/member/`,
`/use/approvals-and-checks/`, `/start/glossary/`, `/use/start-a-task/`, `/use/knowledge/`,
`/use/phone-and-voice/`, `/agents/company-mail/`, and the gap table in section 15.

- **Ask Truchsess** (the panel from the top bar): "Questions about this box, its settings and its tasks.
  Truchsess answers from what the box knows and changes nothing by itself."; New conversation, Earlier
  conversations, My requests, Delete with Undo, the cards "Truchsess asks first" and "Shall I do it?", and
  "Ask for it to be built" (the request stays on the box: G69). A member's question about an administrator
  topic gets the refusal with a text to copy.
- **Truchsess's chat**: "Truchsess · included in your box"; the fix buttons (Restart the box, Try again,
  Show why, Raise the limit), a member's request card for the administrator, Undo, and the owner's tick
  "Truchsess asks me first before protected changes ...". Truchsess is "it" everywhere.
- **Getting help**: the update log is under Settings › Advanced › For support, Update log, Details; a task's
  steps under Settings › Advanced › Activity, part Tasks, Details. Old Advanced places (Box, Agents,
  Connections, Knowledge, Agent rules, Activity and audit trail) are mapped to the six topics on every page
  of this part.
- **Home**: the item "This box's hardware changed" (administrator and each person), the Paused line, and the
  yellow tag Update for an agent version that asks for more (closes the note at the end of section 24h).
  Home's Update now: "Checking for updates…", then "The box is up to date." or Settings › Updates and safety
  copies.
- **Remote access**: Update now, Cancel update, Install updates automatically and Restart the box work
  remotely; Go back to the version before is office only ("For safety, rolling back works only in the office.").
- **Learning from drafts**: the draft waits in Truchsess; the box compares it with the reply you send in the
  same thread within 7 days (IMAP mailboxes only: G68).
- **Standing approvals**: on the agent's settings page, part "Allowed without asking".

Gaps: G7 (a member decides website reads for their own tasks), G14 (new workaround with Ask Truchsess,
Activity and the update log), G30 (Deutsch and English exist under Your account; some screens stay in
English) and G31 (the console shows no fingerprint; compare it on Sign in) rewritten. Added G65 (Ask
Truchsess switch), G66 (voice input switch), G67 (work on a schedule for the whole box), G68 (learning from
Microsoft 365 or Google mail), G69 (requests reach nobody outside the box). G41, G70 and G71 belong to docs
part 12.

Notes from the box's code, not changed in the pages:
- The old Advanced parts (Agent rules, Agents, Connections, Knowledge, Box, Support, Requests) are in a hidden
  holder (`advancedOld`). Their switches (Ask Truchsess answers with AI, Voice input, Agents may work on a
  schedule) are on no page: G65 to G67.
- "Truchsess is switched off on this box, so he cannot answer. ..." (HELP_OFF_TEXT) says "he" and names
  Settings > Advanced > Box. The pages do not quote it.
- Some box lines still name old places, for example "... under Settings > Advanced > Connections." and
  "Settings > Advanced > AI". The pages quote them as the box shows them and say where the place is now.
- The remote note "Home, Chat and Agents" on the remote address names the old menu; the page quotes it.
## 24j. Docs part 16: Agents, store and hand-offs

Checked against release 2026.12.11-99ea4b8 (code at `99ea4b8`): the portal's agent panel and the
agent's own settings page (RD4a, T135), the Store (T99, T106, CP1, T129, T135 F275), the agent
states (H11, SEP1), routines (SUP1, UXW2), plans (T130, T135 8e and 8h), product rules and the
Merge Gate's dry mode (T131, T151), websites (T59, review P2-5, YC1), files in a chat (T123, IMG1,
ZIP1), the activity record (T135 6f, PRIV1) and mail drafts in Truchsess (SD1a).

Pages changed: `/admin/packages/`, `/admin/store/`, `/admin/autonomy-levels/`,
`/admin/product-rules/`, `/agents/` and the eight function pages (not Company mail and Truchsess),
`/use/plans/`, `/use/workboard/`, `/use/websites/`, `/use/attach-files/`, `/use/follow-a-run/`,
`/use/agent-needs-something/`, `/setup/first-agent/`.

What changed in the box, as the pages now say it:
- **Agent settings.** The agent's card on Team opens its panel (Start a chat, Now, Routines, Recent
  tasks, Your connections it uses, How it works with you, Its AI, Remove from my agents). An
  administrator opens **Settings for this agent**: Version and update, What it may do, Owner rules,
  Allowed without asking, Subscription and AI (Its installs and subscription), Who may use it,
  Websites, Connections it uses, Its install answers, Name, Another copy, Uninstall.
- **Old Advanced panels are gone.** Settings > Advanced > Agents and Agent rules no longer show; the
  Owner policy, Autonomy levels, Agents may work on a schedule, Grant a standing approval, Store
  connection (Refresh catalog) and Installed agents in detail panels are hidden. Standing approvals
  are now "Allowed without asking" on the agent's settings page; files and publishers are in
  Settings > Advanced > Agents from files; keys in Your own AI > Keys for installed agents.
- **Updates.** No Update button on an agent or a Store card: a store agent's version installs with
  the box. A version that asks for more is a Home item tagged Update with Allow and Not now.
- **SEP1.** An agent reads private messages or reaches the internet, never both. An older agent that
  would do both is "Set aside: messages and internet" with Keep reading messages / Keep the internet,
  also on Home. OCSEC1b: no agent changes the assistant engine's settings or installs add-ons to it.
- **Websites.** Every agent reads the company's websites (Settings > Your company > Your websites)
  without asking; it may ask for another website (switch per agent and for every agent). Home decides
  a website request in place (Allow / Refuse); website changes open the chat (Review 1 change).
  The report downloads as PDF, Web page or Plain text.
- **Files.** Zips are taken (500 files, 200 MB unpacked); pictures reach an AI that sees pictures.
- **Plans and merges.** Home's plan item: Answer N questions, or Approve with "Works on it:".
  Merge by itself (owner only) and "Would merge" in dry mode.
- **Run history** is Settings > Advanced > Activity > Tasks, with Details and Download the audit.
- **Mail drafts** wait on the task in Truchsess; "Open the draft" opens the task.

Gap rows: G28, G32 and G33 rewritten; G41 closed; new:

| G70 | Agents and the store | Switch work on a schedule off for the whole box, or change how often routines may run at most. | Each person switches their own routines off under Routines in the agent's panel on Team. A new box lets routines run at most every 15 minutes. | Support. |
| G71 | Agents and the store | Refresh the store's catalog by hand. | Open Team: the catalog refreshes by itself, at most every 15 minutes. | Administrator. |

Notes from the box's code, not changed in the pages:
- The permission list's hint still says "The company rules (Settings > Advanced > Agent rules) stay the
  default for every other agent." and several messages name "Settings > Advanced > AI" or
  "Settings > Advanced > Connections"; those places moved. The pages quote such lines only where the
  person must recognise them.
- **Open the company rules** on the agent's settings page opens Your own AI, section Which AI
  providers may see your data, which shows the data rule, not the owner policy.
- "Refresh catalog" is still named in the Store's empty line, while the button is hidden.

