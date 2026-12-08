# DOCS9 step 1: merged truchsess PRs since 2026.10.28-3ef8a18 mapped to the docs (master b0465b2, docs main e49c8d3)

# DOCS9 step 1, batch 1: merged PRs mapped to the user docs

Docs: truchsess-docs main e49c8d3, paths relative to src/content/docs. Code: master b0465b2 (`P` = apps/installer/nixos-image/payload, `S` = services/workflow-spine/app).
Trains are split into one block per member (the train's own section only points to the members).

### #206 Train 10 (members #197, #200, #203, #201) | - | see the four member blocks below

### #197 (train #206) spine test timers | - | internal
- Tests only.

### #200 (train #206) Help on every Settings page | settings-other | MISSING
- pages: settings/index.mdx (its description promises "where each page's help is" but the body never says it), each settings/*.mdx, use/ask-truchsess.mdx
- what the docs must say:
  - Next to each Settings page's title, "Help for this page" (on a phone, the question mark) opens the part of this manual for that page, in a new tab. Your account has it too.
  - When Ask Truchsess answers a question about a Settings page, its last line is that page's help link.
- master check: P/company-os-portal.html:15757 ("Help for this page")

### #203 (train #206) runs, safety copy, GitHub tokens | safety-copies-restore | WRONG
- pages: setup/first-run.mdx, use/follow-a-run.mdx, settings/updates.mdx (#safety-copies)
- what the docs must say:
  - While the box makes a safety copy, what you start waits and then runs; it says "Waits for the safety copy, about 2 minutes".
  - In the first setup, the first safety copy starts when the setup is done (not at step 3).
  - The result file of a failed task opens like any other.
- wrong today: setup/first-run.mdx:80 "The box starts its first safety copy by itself: "Making the first safety copy…", then "The first safety copy is made."" (step 3). Also :85 "You can go on before the first safety copy is finished." is moot.
- master check: P/company-os-portal.py:2508 "The first safety copy starts when the setup is done."; P/company_os_guided_setup.py:9; P/company_os_packages_helper.py:1260 "Waits for the safety copy, about 2 minutes"

### #201 (train #206) hand-offs per copy, and to a team's lead | plans-handoffs | MISSING
- pages: admin/packages.mdx (#what-an-agent-may-do, :98; #functions-with-several-agents, :108)
- what the docs must say:
  - The line "Hand work to other agents" names each installed copy by its name; Details lists each copy with its own Allow and Remove (still one grouped line with "Allow all hand-offs for <agent>").
  - A new copy is allowed by default for agents of the same product (or the same website or GitHub organisation); copies of another product show "Not allowed" until allowed.
  - To give work to a team such as Bob, an agent hands it to the team's lead, which picks the roles.
  - After this update, earlier reach is kept; a copy of another product is marked "Kept from before the update: <name> works for another product. Remove it if <agent> should not hand it work." Home lists the changes once.
- master check: P/company_os_packages.py:1104-1121 (grouped line, per-copy names), :1265 ("Kept from before the update")

### #202 Polish batch 7 A: Home and Updates (box lines, What is new, exact version, Go back) | updates-releases | WRONG
- pages: use/home.mdx, settings/updates.mdx, admin/updates.mdx
- what the docs must say:
  - Home shows box lines at the top with Open: a product's rules changed, a lane must use another AI company, a routine nobody started did not finish (with why).
  - Updates shows the exact version and its install day in small text under the update's name, now on one line with the last check: "2026.10.28-3ef8a18, installed 28 Oct · Last checked: Today, 10:42."
  - "and N more" was replaced by "Show all N" (#227/H6), and the Go back label by the exact version (#260); see those blocks.
- wrong today: admin/updates.mdx:112 "Under **On this box** ... "Version 2026.10.21-84a4137, installed 21.10.2026, 10:15"" (no "On this box" label, format changed); use/home.mdx:30 lists only three one-line notices (AI key, routine stopped, mailbox), not the box lines.
- master check: P/company_os_settings_updates.py:133 (version line), :569 (Last checked), P/company-os-portal.html:15039 (joined with " · "); P/company_os_home.py:1910 box_line (title, line, Open)

### #211 Train 11 (members #208, #209, #207) | - | see the three member blocks below

### #208 (train #211) a new plan without an id is accepted | - | internal
- "Nothing changes for people": a product owner's plan reaches Needs you as already described (use/plans.mdx).

### #209 (train #211) "Update and grant" grants what it showed | agents-store | WRONG
- pages: admin/packages.mdx (#changed-permissions, Your choices), use/home.mdx (Needs you), admin/updates.mdx:136
- what the docs must say:
  - Update and grant gives that agent the new permissions the update shows, for that agent only; company rules and other agents do not change; each can be removed on the agent's card.
  - Protected permissions stay off after an update (publishing, outside messages, spending, stored credentials, deploying, irreversible transactions); an administrator turns one on on the agent's card with its second line.
  - The result says what the agent may now do, e.g. "Alden may now write plans an administrator approves once."
  - An earlier Update and grant that left a permission out shows once on Home with Allow and Not now; one Allow covers several agents of one package; night updates never add a permission (a version asking for more waits on Home).
- wrong today: admin/packages.mdx:385 "After the update each install receives what the owner policy allows plus its answers, as at a new install. A permission the owner policy does not allow stays declined."; :481 same rule in Your choices.
- master check: P/company_os_packages.py:773-781 ("<name> may now ...")

### #207 (train #211) the review line names the real model; each product's playbook decides who reviews | plans-handoffs | MISSING
- pages: admin/product-rules.mdx (:50-54), agents/software-delivery.mdx (:31)
- what the docs must say:
  - A product's playbook can say reviews may come from any company and only the verdict must come from another model than the coder's; a merge then also needs the cross-company review the playbook names, on the exact commit.
  - A reviewer with its own AI is checked and labelled with that AI, not its level's.
  - If a reviewer's own AI is from the coder's company, the review does not run; Home shows "Open its AI settings".
  - Each second opinion is named in the review's first line; one from the coder's company does not run.
- master check: P/company_os_home.py:1914-1916 (H3: "Open its AI settings" kept on the box line)

### #212 Train 12 (members #205, #204) | - | see the two member blocks below

### #205 (train #212) Truchsess as the advisor, briefings, the newest manual | truchsess-operator | WRONG
- pages: setup/first-run.mdx (#meet-truchsess), agents/truchsess.mdx, use/ask-truchsess.mdx, use/home.mdx (admin box lines)
- what the docs must say:
  - Describe the work you want taken off your hands (help panel or Chat): Truchsess recommends up to three agents from the Store; from a recommendation you start a chat, add an agent that is on the box, or ask your administrator to add one from the Store.
  - When nothing fits, Truchsess writes a briefing for the Truchsess team; you edit it and send it from your own mail app (one-press sending is NOT built: "follows with a store update"). Administrators see one Home line per briefing sent, with its text.
  - Truchsess answers from the newest user documentation and ends with a link to the manual page.
  - First setup step 4 asks "What work should your agents take off your hands?" with **Ask Truchsess** and **Skip for now**.
- wrong today: setup/first-run.mdx:93 "type your own question under **Ask Truchsess something** and press **Ask**"; :96 "Press **Continue**."; :98 "**Continue** also works without an answer."
- master check: P/company-os-portal.html:3909 (label), :3913 (Ask Truchsess / Skip for now); P/company_os_home.py:689 advisor_items

### #204 (train #212) company websites without asking, one-click websites, remote doors | settings-other | WRONG
- pages: use/websites.mdx, settings/company.mdx (no "Your websites" part), setup/first-run.mdx (step 1), admin/packages.mdx (agent card), admin/remote-access.mdx
- what the docs must say:
  - Settings > Your company > Your websites (up to 20): every agent reads them without asking, read only.
  - The first setup asks once, optionally, for "The company's website".
  - For any other website the agent asks on its card; "Allow for this task" lets it read it for that task only.
  - An administrator switches "May ask to read other websites" on or off per agent on its card, or off for every agent; it starts off for agents that read company data.
  - Working from home: steps that need a typed password say to use the box's own network. Microsoft/Google sign-in from home works only "once the sign-in return page is updated" (not stated as done).
- wrong today: use/websites.mdx:7 "An agent reads only the websites you name in your message"; :21 "lists the company's own websites under **Your websites** when installing the agent"; :71-78 (Your websites at install, changed via Advanced > Agents > Change).
- master check: P/company-os-portal.html:4690-4691 ("Every agent may read these websites without asking ..."), :3683 (setup field), :17695/:17716 (per-agent and every-agent switch)

### #227 Train 13: Truchsess as the box operator; Update now checks first; What is new; H8; H9 | truchsess-operator | WRONG
- pages: agents/truchsess.mdx, use/ask-truchsess.mdx, settings/advanced/activity.mdx, use/home.mdx, settings/updates.mdx, admin/updates.mdx, admin/packages.mdx
- what the docs must say:
  - In Chat, Truchsess answers, searches and reads the web, helps with documents, and changes the box for the owner and administrators. Members ask; a change they ask for goes to the owner and administrators.
  - It asks first (Yes / No under the question) before deleting company data, sending data out, sign-in or access changes, secrets, money, publishing, or switching off a safety function; firewall, SSH or remote access need "Yes, I am at the box". The owner can untick "Truchsess asks me first before protected changes" in Chat with Truchsess.
  - Every change is logged and can be undone: Settings > Advanced > Activity, "Truchsess changes", or "Undo your last change" in Chat; a watchdog undoes a change that breaks the box.
  - Update now on Home checks for the newest release first: if a newer one came out, nothing is installed and Settings > Updates shows it; if already up to date, the card goes away. Settings > Updates shows "Last checked: ..." and a failed check with its reason and Try again; "Show all N" opens every note line on the page, grouped by update and dated, newest first; a "Release notes on the website" link under an update the manual describes; after a failed check the line "The update of <day> did not pass its check, so the box went back to the <name> by itself. Nothing was lost."
  - Recent changes gets one line per requested update; agents keep their files until uninstalled (no update, Change, retry, failed update or ended subscription deletes them); a stopped helper job no longer blocks Restart.
- wrong today: agents/truchsess.mdx:74 "Truchsess changes nothing on the box. ... It does no work for your company, such as reading mail or writing posts ... You cannot attach files"; :9 "Truchsess answers from four sources only"; settings/updates.mdx:21 "up to three lines of what is new" and :26 (window only); admin/updates.mdx:188 "A newer update came out after this page showed the last one. Nothing was installed. ..." (master: "A newer release came out since this was shown. Check it here.").
- master check: P/company-os-portal.html:7536, :7597 (ask-first switch), :7549 ("Yes, I am at the box"), :5348 ("Truchsess changes"); P/company-os-portal.py:10895 ("Undo your last change"); P/company_os_operator_tools.py:1089-1092 (web_search, web_fetch); P/company_os_settings_updates.py:82, :93, :222, :569, :579, :583. Note: the help panel (not Chat) still says "Truchsess ... changes nothing by itself" (P/company-os-portal.html:5775), so use/ask-truchsess.mdx:89/:182 is right for the panel but must say Chat with Truchsess does act.

### #229 C1: CRM on the box (Customers, cards for your OK, Pipeline, My follow-ups) | customers-crm | NEW PAGE
- pages: NEW PAGE use/customers.mdx "Customers"; also admin/packages.mdx (two new permission lines), start/roles.mdx, not-yet.mdx
- what the docs must say:
  - Customers lists the company's customers with last contact; search by company, person or web address. Pipeline: deals by stage, Only mine. My follow-ups: yours, due first.
  - An agent's card proposes a customer, deal or follow-up: Add for company, Keep private (only you see it, administrators included) or Ignore; nothing is kept before you tap.
  - Same person: records with the same e-mail or phone are joined; same name only, you decide; Undo puts both back. Delete this person removes them everywhere and keeps a never-contact note. Do not contact hides e-mail and phone from everyone and every agent; only an administrator lifts it.
  - Agent permissions "Sees your customers and deals" and "Suggests new customers, deals and follow-ups for your OK".
- master check: P/company-os-portal.html (Keep private, Add for company, Do not contact, Delete this person, My follow-ups, Only mine all present)

### #242 H12a: box 1 can update; a frozen box comes back; the previous boot's log | updates-releases | MISSING
- pages: admin/updates.mdx (#what-happens-by-itself), troubleshooting.mdx, agents/truchsess.mdx
- what the docs must say:
  - An update finishes on a box with many agents: the assistant starts first, then the agents are set up.
  - A box that hangs restarts by itself; a network card that stops answering is brought back; nothing is lost.
  - Owner and administrators can ask Truchsess "Why did the box restart?" and it shows how the last start ended.
- master check: P/company_os_operator_boot.py:4

### #238 H11: an agent you pay for never disappears from Agents | agents-store | MISSING
- pages: admin/packages.mdx (#your-agents, #what-a-card-shows), admin/store.mdx (#an-install-the-store-still-holds)
- what the docs must say:
  - On Agents, an agent that does not run keeps a marked card with its state ("Install failed", "Files missing", "Uninstall not finished", "Not on this box: the store still holds its install") and one button: Retry, Install again, Finish uninstall, or "Uninstall, then install again". Members read the step and ask an administrator.
  - "You have every agent on this box" shows only when every agent runs; otherwise the line counts the marked cards.
  - The Store card shows the same state line and button ("Install again" when the store still holds an install from this box). Truchsess names such an agent as its store card does and says what to press.
- master check: P/company_os_agent_states.py:50-54 (states), :170-187 (buttons); P/company-os-portal.html:4182

### #217 T151: "Would merge" exactly when the playbook allows | plans-handoffs | WRONG
- pages: admin/product-rules.mdx (#merges-inside-an-approved-plan), agents/software-delivery.mdx (Merge Gate), use/plans.mdx:54, not-yet.mdx:28
- what the docs must say:
  - Dry mode (default): for a product whose rules state merge rules, the box checks everything and says "Would merge: commit …" on the pull request and in the plan; a person merges with GitHub's button. The rules show "Dry runs: N passed" (passed = the person merged exactly the commit the box would have).
  - "Merge by itself": only the owner switches it on; the box recommends it after three dry runs passed without a correction and never switches it on itself.
  - The QA Reviewer gets one review of each new commit of a plan's pull request; if its AI is not the one the rules name, Home says which it needs.
  - "Not merged: ..." reasons (no lane label, Merge Gate verdict pending, GitHub workflows, protected area, on hold, a person must decide, no review record, too many files).
- wrong today: admin/product-rules.mdx:58 "It works once the Merge Gate's next store update is installed; until then a person merges."; :64 "the box merges each of the plan's pull requests itself"; agents/software-delivery.mdx:223 "Coming with the Merge Gate's next store update ..."; not-yet.mdx:28 "Coming with the Merge Gate's next store update."
- master check: S/company_os_merges.py:58, :86-89, :250-259 (owner-only switch), :573 ("Would merge: commit ..."); P/company-os-portal.html:12990-13002; P/company_os_home.py:923

### #240 C2: tell Truchsess how a meeting went; Home Today and reminders | customers-crm | NEW PAGE (and WRONG on Home)
- pages: use/customers.mdx (new), use/home.mdx (#today), agents/truchsess.mdx
- what the docs must say:
  - Type or say in Chat how a meeting went; check the card; tap Do all.
  - Follow-ups and Waiting show on Home under Today with Done, Move, Still waiting.
  - A follow-up mail is a draft your mail agent writes in your Drafts; you send it.
  - Private customers: hand them over or delete them; deleted 30 days after you leave if you did neither.
- wrong today: use/home.mdx:36 "**Today** ... in three groups: **Meetings**, **Tasks** and **Mail**" (master adds follow-ups and waiting and shows one list, three rows then Show all).
- master check: P/company-os-portal.html:32632-32638, :30956 ("Follow-ups"), :31004 ("Waiting"), :31017 ("Still waiting")

### #233 H10: Truchsess's ask-first never loops | truchsess-operator | MISSING
- pages: agents/truchsess.mdx (new section on asking first)
- what the docs must say:
  - Tap Yes or No under the question, or type yes while one question waits; a spoken yes does not count. The command then runs once and Truchsess answers; asking again shows the same question.
  - Once a conversation holds outside text (an agent's result, a web page, a mail, a document), Truchsess asks before every change in it; read-only checks still run; a new conversation starts without it.
  - Agents are named as on Agents and in the Store, with state and next step (e.g. "installed but stopped: its subscription ended; subscribe again in the Store").

### #225 TC: test channel design | - | internal
- Design only; "Nothing for users yet". The channel switch and Home line come with TC3/TC4, not built here.

### #216 T142: OpenClaw for GPT-6.1 Sol on the ChatGPT plan (report) | - | internal
- "Report only: nothing changes on the box".

### #236 LI1: LinkedIn agent design | - | internal
- Design only, no code. not-yet.mdx:59 (LinkedIn posting agent planned) stays true.

### #237 WA1: WhatsApp relay and one-day test (design, relay code, runbook) | customers-crm | internal
- Marked "(coming)": not usable by a customer. Master shows the row "Company WhatsApp number" as later / not available yet (P/company-os-portal.html:25117). Docs may add it to not-yet.mdx only; do not describe it as working.

### #241 H12b: field update smoke | - | internal
- "Nothing changes for people."

### #244 H13: an agent never hands work to one that cannot do it | plans-handoffs | MISSING
- pages: use/agent-needs-something.mdx, use/follow-a-run.mdx (#hand-offs-between-agents)
- what the docs must say:
  - On a needs-something card, "Give the task to <agent>" appears only for an agent that can do the whole task; otherwise the line names what the task needs and what you can do.
  - An agent names what the work needs; the box refuses a receiver that cannot do it.
  - Draft a reply needs an agent of yours that writes mail drafts; without one the card says so.
- master check: P/company_os_run_needs.py:713

### #248 C1b: correct customers by hand, notes, one debrief card | customers-crm | NEW PAGE
- pages: use/customers.mdx (new)
- what the docs must say:
  - On a customer's page: Rename; Delete this customer, with Undo for 30 days under "Deleted in the last 30 days".
  - Notes newest first, with who and when; Add a note.
  - Add a person, Change; Add a follow-up for a day or a month, for you or a colleague.
  - Undo on the confirmation line and under "Your changes here", for 30 days.
- master check: P/company-os-portal.html ("Deleted in the last 30 days", "Your changes here" present)

### #253 H14: Truchsess always answers | truchsess-operator | MISSING
- pages: agents/truchsess.mdx (If it does not work), use/customers.mdx (new)
- what the docs must say:
  - When Truchsess cannot write a full answer, the box says what it found itself (e.g. how the last start ended) and suggests asking again; no "gave no answer".
  - Telling Truchsess how a meeting or mail with a customer went gives one card to tap, or first one question when the customer is new.
  - Questions Truchsess asked before 4 November no longer wait.

### #215 H7: each agent copy shows only its own data; a GitHub organisation per product | settings-other | MISSING
- pages: settings/advanced/apps.mdx (#github), admin/connections.mdx (#several-github-organizations), admin/packages.mdx (#open-an-agents-settings)
- what the docs must say:
  - Opening an agent shows that copy only; each copy opens from its own card on Agents.
  - The agent's panel shows the GitHub repositories it works on and the organisation connection it uses.
  - Under Settings > Advanced > Your own apps > GitHub, each organisation says which products' agents may use it ("Used by: ..."); an administrator changes it with Change (logged). The first agent installed into a newly connected organisation decides its product (logged).
  - If an agent may not use an organisation, the box refuses before anything reaches GitHub, and the panel says why with a button to the setting.
- master check: P/company-os-portal.html:24225, :24275, :24358

### #260 Polish batch 8: Home and Updates say what they mean | updates-releases | WRONG
- pages: settings/updates.mdx, admin/updates.mdx, use/home.mdx, admin/product-rules.mdx:93, admin/packages.mdx (card version)
- what the docs must say (no "For the user docs" section; from the PR body and master):
  - Rules changes: one line per product at the top of Home for administrators, "The rules for X changed: <title>" (or "changed N times since you last looked") with Seen and Open; Open shows the change on Home.
  - The waiting version is named exactly: "2026.11.04-5e78150 is ready."; the button says what it updates: "Update now: the box", "Update now: the box and 2 agents", "Update now: Penn and Gideon"; on an up-to-date box "The box is up to date; 3 agent updates are waiting."
  - Go back names the exact version: "Go back to 2026.10.28-3ef8a18 (the version before this one)"; after the box went back by itself there is no Go back.
  - After Allow on an agent's grant card the card leaves Needs you, then "Penn 1.4.0 is ready." or the reason; Recent changes gets one result line per agent update; an agent card on Agents shows its version ("Penn 1.4.0"); New conversation in an agent's chat starts an empty screen with "Show earlier conversations (N tasks)".
- wrong today: settings/updates.mdx:21 "The November 2026 update is ready." (master names the version); :27 question "Update the box and its agents to the November 2026 update now?" (master: "Update the box and 2 agents to the November 2026 update (2026.11.04-...) now?"); :68 "for example **Go back to the October 2026 update**"; admin/product-rules.mdx:93 "Today this line is shown under **Today**, in the group **Mail**, tagged **Warning**".
- master check: P/company_os_settings_updates.py:427, :437-439, :446, :644; P/company_os_home.py:1864-1880 (rules lines with Seen/Open)

### #258 CI: neutral ids in portal tests | - | internal

### #251 C2b: the debrief reads ordinary words, five languages, Change on the card | customers-crm | NEW PAGE
- pages: use/customers.mdx (new)
- what the docs must say:
  - Say how it went in your own words: names, dates like "in January" or "by Friday", how you were in touch.
  - Change on the card corrects the customer's name, a new contact's name, or a follow-up's day or month before Do all.
  - Without AI credit Truchsess still reads dates and how you were in touch.

### #262 Read aloud: each new answer read by itself | settings-other | WRONG
- pages: use/phone-and-voice.mdx (#have-answers-read-aloud, Your choices)
- what the docs must say:
  - With "Read answers aloud" ticked, each new answer is read aloud when it arrives, while the page is open; the play button under an answer reads it again.
  - Next to the tick, choose a voice per language and press Try; the box remembers it for you. A downloaded Premium voice (Mac/iPhone, Spoken Content in Accessibility) is used by itself.
  - "Tap here to let this page speak" when the browser blocks speech; one tap and answers are read.
- wrong today: use/phone-and-voice.mdx:49 "Each answer now has a **Read aloud** button. Tap it."; :94 "Adds **Read aloud** to each answer."
- master check: P/company-os-portal.html:11083, :11350, :11476

### #264 H18: no MCP server outside the store | - | internal
- Security hardening of Truchsess's engine and OpenClaw. Only visible effect: a refusal line "Truchsess did not start: an OpenCode setting outside the box's own was found (<path>) ..." (PR body); not needed in the manual beyond troubleshooting.

### #265 MW1: memory works for agents (box side) | memory | MISSING
- pages: settings/company.mdx (#knows), use/what-truchsess-learned.mdx, use/knowledge.mdx
- what the docs must say:
  - A message whose task was refused or never reached the AI is not kept in company or product memory.
  - What you type to an agent is kept as your request: in your earlier conversations and your own search, deletable; no other task or agent gets it.
  - Settings > Your company > What the box knows shows "This week": facts that came in and what waits for a check.
  - The link Memory health (under the company memory) shows how memory is doing, with Check now and the weekly list; reading changes nothing; the Monday item goes with Done.
- master check: P/company-os-portal.html:4820 (Memory health link), :14611 ("This week ..."), :12901 (Check now)

### #252 H15: a failed Retry is never silent | agents-store | MISSING
- pages: admin/packages.mdx (#failed-install-retry-or-remove)
- what the docs must say:
  - "The install stopped halfway on <date>" on an "Install failed" card means the box went down during an install or update; Retry binds the agent again and keeps its files and memory.
  - After Retry or Remove the card shows the box's answer under the state line; Recent changes has the same line.
- master check: P/company_os_agent_states.py:119-124

### #269 Docs pin e49c8d3 | - | internal

### #268 H17: offer only the efforts the engine takes | agents-store | WRONG
- pages: admin/agent-ai.mdx, admin/product-rules.mdx (review rules), use/home.mdx (admin lines)
- what the docs must say:
  - Reasoning in "AI for this agent" offers only the levels the engine takes for that model; the top one reads e.g. "High, the highest this box offers for GPT-6.1 Sol". A saved level no longer taken runs at the highest available and the card says so.
  - Test sends one short question to the saved AI first; a refused level is named.
  - A review at the rule's effort or more counts, less never; the model must match exactly.
  - Home tells administrators when a product's review rule asks for more than the box can offer, with Open on the product's rules.
- wrong today: admin/agent-ai.mdx:25 "choose **Normal reasoning**, **High reasoning** or **Highest reasoning**."
- master check: P/company_os_agent_models.py:546

### #271 H19: Start a chat opens that agent's own chat | agents-store | MISSING
- pages: admin/packages.mdx:49, use/start-a-task.mdx:21
- what the docs must say:
  - Start a chat on an agent's panel opens that agent's chat; when it cannot chat yet, the line under the button says why and what to do.
- master check: P/company-os-portal.html:877

### #273 H18b: Truchsess says why it does not start | truchsess-operator | MISSING
- pages: agents/truchsess.mdx (If it does not work), troubleshooting.mdx
- what the docs must say:
  - When Truchsess cannot start, the chat names the reason; Settings > Updates and safety copies > Restart the box clears a damaged engine database; conversations stay.

### #261 T79: Swiss public company data on the box | customers-crm | NEW PAGE
- pages: NEW PAGE agents/swiss-company-data.mdx "Swiss company data your agents can read"; admin/connections.mdx (the optional access)
- what the docs must say:
  - With "Read Swiss public registers and tenders" an agent looks up the commercial register, the gazette (SHAB) and simap.ch tenders; with "Use the box's browser" also a company's website and Impressum, under the website rules.
  - Every fact names its source and the day read; tenders carry simap's notice; register data is without warranty and legal effect (only the certified extract and SHAB text bind).
  - Only reads, sends nothing, keeps nothing beyond a day, one question at a time, never returns or guesses a person's own e-mail.
  - Register access: superseded by #281 (no access needed). Master daily caps: own Zefix access 500, through the Truchsess store 200, LINDAS 200; order own access, then store, then LINDAS.
- master check: S/company_os_public_data.py:1-24, :66-72; P/company_os_connections.py:1411

### #275 C2c: notes never cut; an agent proposes a note; LinkedIn and WhatsApp | customers-crm | NEW PAGE
- pages: use/customers.mdx (new)
- what the docs must say:
  - A note holds up to 20'000 characters, keeps a pasted conversation's lines; a longer one is refused, never cut.
  - An agent can propose a short note on a customer card, kept only with Add for company or Keep private.
  - Last contact shows LinkedIn and WhatsApp as such.

### #279 H18c: Truchsess's engine heals itself | getting-help | MISSING
- pages: settings/advanced/support.mdx, agents/truchsess.mdx
- what the docs must say:
  - After two failed starts the chat asks for a restart; Settings > Advanced > For support shows the engine's last failure ("Truchsess's engine" row).
- master check: P/company-os-portal.html:13779-13783

### #266 C9a: Found online, the register part | customers-crm | NEW PAGE
- pages: use/customers.mdx (new)
- what the docs must say:
  - Adding a Swiss customer looks it up in the register and shows a card (legal name, UID, address, purpose ...); nothing is kept before Do all. A foreign company gets one line; its website facts are NOT built yet ("follow in a later update").
  - Several matches: the card asks which one; nothing is chosen for you. Check again on the customer's page asks once more.
  - Register data is without warranty; only the certified extract binds.

### #281 LINDAS: the register without an access | customers-crm | NEW PAGE
- pages: agents/swiss-company-data.mdx (new), use/customers.mdx (new), admin/connections.mdx
- what the docs must say:
  - No access needed: the box reads the register through LINDAS; the free FOJ access is optional, and with it Zefix is asked first (master: then the Truchsess store, then LINDAS).
  - LINDAS lists active companies only: missing = "Not found in the Swiss commercial register (via LINDAS)", never "deleted"; a company in liquidation is shown as such.
  - When LINDAS does not answer, the box tries the next day; administrators see one Home line naming the service.
  - At most 200 questions a day per box via LINDAS, shared by agents and Customers, one at a time.
- master check: S/company_os_crm_online.py:51; S/company_os_public_data.py:66; P/company-os-portal.html:25115 (connections row "No key needed")

### #276 PC1 B: the calendar row says who reads it | calendar | MISSING
- pages: settings/account.mdx (#calendars), use/calendars.mdx:46, use/agent-needs-something.mdx
- what the docs must say:
  - Under Settings > Your account > Mail and calendars, each calendar says which agents propose times from it, or "Home shows your meetings. No agent reads this calendar yet."
  - When an agent needs your calendar, the step opens your own Mail and calendars, for every person, not only administrators.
- master check: P/company-os-portal.html:26029

## Pages wrong today

1. setup/first-run.mdx:93, :96, :98 (#205): step 4 now asks "What work should your agents take off your hands?" with **Ask Truchsess** / **Skip for now**; a new administrator looks for "Ask Truchsess something", **Ask** and **Continue**. Also :80 (#203): the first safety copy starts when the setup is done, not at step 3. Step 1 also has an optional website field the page omits (#204).
2. agents/truchsess.mdx:74 and :9 (#227): "Truchsess changes nothing on the box" and "answers from four sources only". On master, in Chat it changes the box, searches the web and can send data out after a Yes. An administrator who trusts the page underestimates what Truchsess can do, and the page never mentions the ask-first switch or Undo.
3. admin/updates.mdx:121, :144-145, :183-185, :196, :200 (#202, #227, #260): it tells the reader to press **Check for updates** and to use **Roll back** under Advanced > Box. Neither exists on master: the box checks by itself, with Try again only after a failed check, and Go back is on Settings > Updates and safety copies > If something goes wrong. Also :112 (version line format and "On this box"), :122 ("up to six plain lines"), :129 ("Back up now"; master says "Make a safety copy now") and :188 (the wording of the newer-release notice).
4. use/websites.mdx:7, :21, :71-78 (#204): it says agents read only the websites you name, and that Your websites is set per agent at install. On master every agent reads Settings > Your company > Your websites without asking. This is a privacy statement that is now false.
5. admin/product-rules.mdx:58, :64, agents/software-delivery.mdx:223, not-yet.mdx:28 (#217): these say merges are "coming" and that the box merges an approved plan's PRs itself. On master the default is dry mode ("Would merge", a person merges), and "Merge by itself" is owner-only.
6. settings/updates.mdx:21, :27, :68 (#260): the ready line, the Update now question and the Go back label do not match master. Master names the exact version ("Go back to 2026.10.28-3ef8a18 (the version before this one)") and labels the button "Update now: the box and N agents".
7. admin/packages.mdx:385, :481 (#209): Update and grant now grants the permissions the update showed to that agent only, and protected ones stay off. The page says the owner policy decides.
8. admin/product-rules.mdx:93 (#202/#260): the rules-change line is now at the top of Home with Seen and Open. It is no longer under Today > Mail tagged Warning.
9. use/home.mdx:36 (#240) says Today has three groups, but master adds Follow-ups and Waiting in one list. :30 also misses the box lines (#202).
10. admin/agent-ai.mdx:25 (#268): the page offers three fixed reasoning levels, but master offers only the levels the engine takes.
11. use/phone-and-voice.mdx:49, :94 (#262): answers are now read by themselves when the tick is on.
12. Not caused by this batch, seen while checking:
    - use/home.mdx:169, :226-227 and use/agent-needs-something.mdx:30 name "Your account › Email inbox". That label has 0 hits on master; it is "Mail and calendars".
    - not-yet.mdx:17 says a second administrator is not possible. Master has several administrators (P/company_os_home.py:676, T109), and #227/#217 speak of "the owner and the administrators".
    - use/ask-truchsess.mdx:109 names the panel "Truchsess · Help". On master its title is "Ask Truchsess" (P/company-os-portal.html:5775).

# DOCS9 step 1, batch 2: merged PRs mapped to the user docs

Docs: /home/user/truchsess-docs/src/content/docs at e49c8d3. Code: master b0465b2.
`html` = apps/installer/nixos-image/payload/company-os-portal.html, `py` = same folder company-os-portal.py.
Later PRs win: where a later PR (batch 3/4) changed what a PR here built, the block says what master does.

### #288 Truchsess does not answer: one fix button | truchsess-operator | MISSING
- pages: agents/truchsess.mdx (If it does not work), use/ask-truchsess.mdx, settings/advanced/support.mdx
- what the docs must say:
  - When Truchsess could not answer, his reply carries one button: Restart the box (administrators; asks "Restart the box now? Truchsess and the agents stop for a few minutes; your conversations stay."), Try again (sends the same message once more), Show why (opens Settings > Advanced > For support, when an earlier restart did not help), or Raise the limit (AI budget).
  - A member gets no button but the line "Ask an administrator: <step>."
  - For support shows the engine's own output ("What OpenCode said").
- master check: py:10790-10818 (operator_fix), html:7662-7688 (truchsessFixButton), html:5256 (For support)

### #280 Truchsess the gatekeeper: the morning line | truchsess-operator | NEW PAGE
- pages: use/home.mdx (new section "What Truchsess found"); agents/truchsess.mdx
- what the docs must say:
  - The box checks itself every hour in plain code (agents, stopped routines, mailboxes and calendars, memory, disk, safety copies, AI budget, updates, Truchsess himself). Truchsess's summary is the first line of Home every morning at 07:30 box time and after every update, e.g. "Truchsess checked the box at 07:30: all 6 agents work."
  - A problem line is red and has its own button (Retry, Connect again, Open the card, Show why); without one, administrators get Let Truchsess fix it; Ask Truchsess is always there. Members see only their own agents and connections, plus "Truchsess and <administrator> know."
  - The box never removes a failed agent by itself; removing it is always a person's tap.
- master check: company_os_gatekeeper.py:1-36 (hourly, MORNING 07:30); html:33301-33370 (renderHomeMorning)

### #285 Master guard | updates-releases | internal
CI only.

### #300 Second AI reviews every pull request (advisory) | updates-releases | internal
CI only. (See #335 for building-truchsess.mdx.)

### #298 Truchsess's tools reach the model | truchsess-operator | MISSING
- pages: agents/truchsess.mdx (If it does not work), use/home.mdx, settings/advanced/support.mdx
- what the docs must say:
  - "Truchsess could not use his tools": a reply without tools is never shown; the reply has Restart the box, or Show why after a restart that did not help; members see who can fix it.
  - Home shows the same line with the same button.
  - For support shows which side lost the tools and "Truchsess's last requests to the AI service".
- master check: py:10786 (OPERATOR_TOOLS_LINE), html:5256 (supportEngineRequests)

### #286 Browser service: refused caller reads "Not allowed." | privacy | internal
Box-internal service answer (company_os_browser.py:1399); nothing a person reads in the portal.

### #305 RD1: top bar, phone tab bar, morning line, Rooms | home | WRONG
- pages: use/home.mdx, start/member.mdx, start/roles.mdx, setup/members.mdx, use/start-a-task.mdx, use/your-account.mdx, settings/account.mdx, settings/index.mdx, settings/advanced/index.mdx, admin/remote-access.mdx, use/ask-truchsess.mdx, start/glossary.mdx, index.mdx
- what the docs must say (master, after RD8 #393 and RM1 #436):
  - Computer: one bar across the top. The logo opens Home; then Customers, Team, Connections, Settings (administrators only), Ask Truchsess, and your picture. My follow-ups is a tab inside Customers. Rooms is hidden for now (rooms come later).
  - Picture menu: Your account, Store, Help (opens the docs), Dark/Light mode.
  - Phone: top: logo, Ask Truchsess, your picture; bottom tabs Home, Customers, Team, More. More holds Connections, Settings (administrators), Your account, Store, Help, Dark/Light mode.
  - There is no Chat entry and no Agents entry: the agents page is called Team; a chat opens from a room, an agent or Talk to Truchsess.
  - Home: the morning line, box warnings, Needs you, Today, Overdue, the Customers card (and each product lead's card), Talk to Truchsess.
- wrong today:
  - start/member.mdx:35 "Open Chat in the menu on the left ... You see Home, Chat and Agents."
  - start/roles.mdx:16 "Members see Home, Chat and Agents."; setup/members.mdx:58 same; admin/remote-access.mdx:40 "you see Home, Chat and Agents"
  - use/start-a-task.mdx:20 "Open Chat in the menu."
  - use/home.mdx:7 "first entry in the menu ... logo at the top of the menu"
  - use/your-account.mdx:6 "on a computer at the bottom of the menu on the left"; settings/account.mdx:8 "at the bottom of the menu"
  - settings/index.mdx:25 and settings/advanced/index.mdx:18 "the left menu"
  - use/ask-truchsess.mdx:26 "the question mark in the left menu"
- master check: html:3594-3650 (bar, Rooms menu, avatar menu, More); html:3516-3519 and 5798-5803 (ROOMS_SHOWN = false); html:3604-3605 (My follow-ups inside Customers); html:31750-31800 (renderHome order)

### #307 Went-back field smoke control | updates-releases | internal
Test only.

### #306 H18f follow-ups | truchsess-operator | internal
No user-docs section; the visible parts are covered under #298.

### #294 Microsoft: Truchsess app, approval link, Microsoft 365 calendars | mail-penn | WRONG
- pages: use/email.mdx, use/calendars.mdx, use/private-mailbox.mdx, admin/company-mail.mdx, not-yet.mdx (via docs/content-inventory.md)
- what the docs must say: see #362 (same feature, user bullets there). Connect with Microsoft works for Microsoft 365 mail and calendars; Outlook.com and Hotmail connect with Microsoft as a private mailbox.
- wrong today: use/email.mdx:56 "Connect with Microsoft, which is coming soon"; use/email.mdx:121 "is coming soon. Outlook.com and Hotmail addresses cannot be connected yet."; use/calendars.mdx:71 "Microsoft 365 calendars: coming soon"; use/private-mailbox.mdx:69 and :81 "Outlook.com and Hotmail: not yet"; admin/company-mail.mdx:96 "is coming soon"; not-yet.mdx:72 "Connect with Microsoft ... Coming soon."
- master check: html:25695-25760 (Connect with Microsoft, approval link), html:26338 "Outlook.com and Hotmail work as a private mailbox.", py:8345

### #310 G1c: Home reads the memory's backup as Memory health does | memory | internal
Bug fix (no false "No backup holds the memory yet"); the docs never quoted that line.

### #309 AT1: Ask Truchsess, one conversation at a time | truchsess-operator | WRONG
- pages: use/ask-truchsess.mdx, agents/truchsess.mdx
- what the docs must say:
  - The panel is called Ask Truchsess; it opens at the newest message. A new day starts a new conversation; New conversation in the panel's head starts one any time.
  - Earlier ones are under Earlier conversations (with a count); one tap reopens one.
  - Delete this conversation: "Only you see it; it cannot be brought back after 30 seconds." Undo until then.
  - "Have Truchsess do it" no longer exists (TR2b #451): Truchsess offers a change himself as a card in his conversation ("Shall I do it?" Yes / No) and does it after your yes.
- wrong today: use/ask-truchsess.mdx:27 and :62 panel "Truchsess · Help"; :96 "Clear the conversation ... No" (now Delete, with Undo 30 s); :7 and :100 "Truchsess does not change anything on the box for you"; agents/truchsess.mdx:43 "keeps its last 40 messages ... Clear the conversation"; agents/truchsess.mdx:74 "Truchsess changes nothing on the box."
- master check: html:5773-5784 (panel head, New conversation, Earlier conversations), html:19851-19871 (Delete, 30 s Undo), html:19967 (new day), html:19672 (no Have Truchsess do it), html:7681-7720 (Shall I do it? card), html:7652-7653 (greeting "have me change a setting")

### #312 GH2: Connect (organisation) on GitHub | agents-store | MISSING
- pages: admin/connections.mdx (Several GitHub organizations), use/home.mdx
- what the docs must say:
  - When Home or an agent says "<agent> cannot reach the repository <repo>: <org> is not connected on GitHub.", press Connect <org> on GitHub, create the App on GitHub, choose the repositories, press Install; waiting agents use it at once.
  - Only an owner of that GitHub organisation (or an App manager there) can create the App.
- master check: company_os_agent_updates.py:136-140; html:24441

### #317 AT1b: administrator turns only in administrator sessions | truchsess-operator | MISSING
- pages: use/ask-truchsess.mdx, admin/remote-access.mdx
- what the docs must say:
  - Ask Truchsess answers given while signed in as administrator show only in administrator sessions (in the office, or remotely after the box password).
  - Delete and Clear outside such a session remove only what you asked as a member.

### #321 Debrief test any weekday | - | internal
Test only.

### #316 G1d: Home and Memory health count what waits for a person | memory | NEW PAGE
- pages: NEW PAGE settings/memory-health.mdx "Memory health" (or a section of settings/company.mdx); use/home.mdx
- what the docs must say:
  - Settings > Your company > What the box knows > Memory health: records, search, what waits for a check, this week.
  - Waiting for a person counts the company's checks and your own, the same numbers as Home's memory lines.
  - After a V1 import: "N records imported from V1; M checks about them wait for a person", same words on Home and Memory health.
- master check: html:4820 (Memory health link), html:4883-4886 (page)

### #314 CI1 | - | internal
CI only.

### #324 Train 14: per-message company memory | memory | WRONG
- pages: use/start-a-task.mdx (What Truchsess remembers), privacy
- what the docs must say:
  - Remember this for the company is unticked for every new message; you tick it per message. A voice transcript or prefilled text is never ticked.
  - Recovering a failed message clears the tick; signing out clears saved failed drafts from the browser.
- wrong today: use/start-a-task.mdx:63 "For the company, by default: what you write or paste in Chat ... are remembered for the company"; :64 "untick Remember this for the company ... to keep a message ... to yourself"
- master check: html:4108 ("unticked every time"), html:8074, html:11015, html:11551

### #335 CX0: Codex the coder, cross-company review | updates-releases | WRONG
- pages: building-truchsess.mdx
- what the docs must say: the coder of each pull request is Codex or Claude (named per pull request); the other company's AI reviews it; the supervisor coordinates; a person merges. (Developer process; nothing changes on a customer box.)
- wrong today: building-truchsess.mdx:6 "Claude Code on GitHub writes the code."; :13 "Claude Code on GitHub builds each one."
- master check: AGENTS.md:4-7 ("coding-tool: codex", "coder-per-pull-request: required")

### #340 Box 1 handoffs with blank optional fields | plans-handoffs | internal
Bug fix: a hand-off to the assigned agent no longer fails when no website or plan step applies. Nothing new to describe.

### #345 CI3 | - | internal
CI only.

### #341 Train 15: coder per pull request, outage-proof CI | agents-store | WRONG
- pages: admin/product-rules.mdx (Reviews by another AI company), agents/software-delivery.mdx
- what the docs must say:
  - The tick's label names the product's own coding tool, from its entry file: "Reviews by another AI company than the coding tool (<tool>)".
  - For a product whose entry file says `coder-per-pull-request: required`, Truchsess takes the coder (Codex or Claude) from a matching branch and Owner line and counts only the other company's reviews; Kimi may review either. Unclear authorship holds the review. Other products keep their product policy.
  - The release-check bullets are CI only.
- wrong today: admin/product-rules.mdx:29 and :127 "(Claude Code)"; :50 "only on an AI model from another company than Anthropic"
- master check: html:12855 (label uses rules.codingTool)

### #332 TR1: Truchsess always finishes; box questions from the box | truchsess-operator | MISSING
- pages: agents/truchsess.mdx, use/ask-truchsess.mdx, settings/advanced/support.mdx, admin/remote-access.mdx
- what the docs must say:
  - Asked about reaching the box from home, Truchsess says whether it is off, connecting or connected, and the next step; switching it on stays in Settings > People and access > Reach the box from home, in the office, with the code from Old School.
  - When Truchsess could not finish an answer, its last line says why.
  - For support: "Truchsess's last 20 answers: model, tools, time and how each ended" (no message text).
- master check: html:5256, html:13791

### #329 Bob's inherited GitHub checks; V1 import completion | agents-store | MISSING
- pages: settings/advanced/older.mdx (Import), admin/packages.mdx (A second Bob)
- what the docs must say:
  - Import from V1 reports done only after its uploaded zip and working files are removed; a cleanup problem shows as a failed import.
  - Reapplying a role's rules checks the repositories of its own team's product; other repositories stay restricted.

### #343 MEM2: company memory deletion, sources, scope | memory | WRONG
- pages: settings/company.mdx (What the box knows), use/knowledge.mdx, use/start-a-task.mdx (Forget this), use/email.mdx / use/agent-needs-something.mdx (mailbox consent), not-yet.mdx
- what the docs must say:
  - Settings > Your company > What the box knows > Find a fact or page; delete a fact on its line, Undo brings it back. Ask the memory searches company facts, pages and lessons; personal chats stay out. Approved facts name who approved them and when.
  - Forget this removes the task's approved company facts; its Undo restores only what it removed, never an administrator's deletion.
  - Your own memory (facts, lessons, earlier conversations) is used even without a mailbox. Mail tasks wait for your own yes and a connected mailbox; other requests still run without mail reading and drafts.
- wrong today: use/knowledge.mdx:58 "the administrator searches the whole memory under Settings › Advanced › Box, panel Memory, Ask the memory"; not-yet.mdx:34 "See, search or edit the company knowledge in the portal" listed as not possible; settings/company.mdx:62 lists Find/Ask only, "Nothing changes" (delete with Undo is missing)
- master check: html:4815-4822 (What the box knows, Find a fact or page, Memory health), html:8001 (FORGET_TEXT)

### #354 Train 16: Customers room, Settings, Fix, Day one, account | customers-crm | NEW PAGE + WRONG
- pages: NEW PAGE use/customers.mdx "Customers"; NEW PAGE settings/fix.mdx "Let Truchsess fix it"; setup/first-run.mdx (Day one); settings/index.mdx; settings/advanced/index.mdx; settings/account.mdx; use/phone-and-voice.mdx; admin/connections.mdx; not-yet.mdx
- what the docs must say:
  - Customers (led by Penn, her state next to her name): tabs Talk, Companies, Pipeline, My follow-ups; search at the top; Newest contact or A-Z. Which one is ...?: choose one, Save my choice. Tell Penn how it went: on Home after a calendar meeting; Not now hides it; Cancel stops the microphone. My follow-ups: Due today, This week, Later, Done (7 days, Undo). Memory proposal card: what Penn wants to keep and why, Approve or Refuse.
  - Voice: tap to talk, tap to stop (or Space outside a text field); at most one minute per clip.
  - Settings: four pages; Advanced has six expert topics; Show expert fields (only on Advanced) shows own AI key and app credentials, leaving hides them. Let Truchsess fix it: cause, steps, approve only the named step; Show the commands starts closed.
  - Day one: company name, own mailbox and calendar now or later, then say or type the work for the agents (Repeat day one on Your account, administrators). Your account: Language follows your account; theme follows the device; Truchsess on your phone explains the home-screen icon.
  - Only for administrators page: Ask an administrator, Undo while open; Back to Home. A change that could cut access via the office address needs "Yes, I am at the box"; the remote administrator password does not allow it.
  - GitHub: Add it to the GitHub connection (opens the App's installation settings; add the repository, save, press Check again); product mismatch names roles and products, Check again reapplies the saved rules.
- wrong today: settings/advanced/index.mdx:22-31 lists eight topics (master has six: Your own AI, Agents from files, Your own apps, Older data, Activity, For support); use/phone-and-voice.mdx:30 "Hold Hold to talk and speak. The button shows "Release to stop""; not-yet.mdx:49 "A language other than English in the portal. | None."
- master check: html settingsPlaces (5824-) 6 Advanced topics; html:4964 (Show expert fields); html:4925-4930 (Fix page); html:4934 (Day one), html:4687 (Repeat day one); html:4100 ("Tap to talk"); html:4953-4956 (Only for administrators); html:7549-7565 (at the box); company_os_agent_updates.py:125,161,169

### #355 QC1: the quiet chat | home | WRONG
- pages: use/follow-a-run.mdx, use/start-a-task.mdx, use/approvals-and-checks.mdx, use/what-truchsess-learned.mdx
- what the docs must say:
  - Under each answer, More holds who answered, the model, cost, time, files, the report, Teach the agent and Details. A result file you asked for opens under the answer; otherwise it is in More.
  - A fact an agent proposes: "Waiting for your approval: <words>", why in one sentence; Approve, Edit, Refuse; members see "Waiting for an administrator's approval".
  - Show everything on a card that asks for your yes; open at once for publishing, a message out, a deployment or a credential.
  - "Kept for the company · Undo"; a lesson is changed in What the company has learned. Ask the memory answers in plain text.
- wrong today: use/what-truchsess-learned.mdx:7, :13 and :24-28 "Remember this ... on every run card" (the button is Teach the agent, in More)
- master check: html:7302-7306, html:7999 (TEACH_LABEL), html:10153-10200, html:9434

### #358 C10: Brief me before a customer follow-up | customers-crm | NEW PAGE
- pages: NEW PAGE use/customers.mdx (section Brief me)
- what the docs must say:
  - Brief me on a customer or follow-up (Customers or Home): latest conversations, promises on both sides, talking points, register facts, each with source and day.
  - Download PDF or Download Markdown ("Briefing <Company> <YYYY-MM-DD>"). Only you can open it; it expires after 24 hours or a portal restart; never added to company memory.
  - Follows your German/English setting; says when AI is off, a section could not be confirmed, or notes were left out as AI instructions; a name-only customer or used-up AI budget gives one line.
- master check: html:29887, html:29926

### #359 RD3: Connections | people-accounts | WRONG
- pages: NEW PAGE use/connections.mdx "Connections"; use/email.mdx; use/calendars.mdx; use/private-mailbox.mdx; use/your-account.mdx; settings/account.mdx; start/member.mdx; admin/connections.mdx; setup/connections.mdx
- what the docs must say:
  - Connections in the top bar (phone: More). My connections: only you see them (Mailboxes: Add a mailbox; Calendars: Add a calendar; Disconnect with Undo; My WhatsApp "Not available yet").
  - Company connections (administrators only): GitHub per organisation with its products, the Swiss company register (public, no key), company WhatsApp (not available yet); Set up GitHub and company mail opens Settings > Advanced > Your own apps.
  - Your account has one line on how many mailboxes and calendars are connected, and Open Connections.
- wrong today: use/email.mdx:23, use/calendars.mdx:29-30, use/private-mailbox.mdx:42 "Press your initials ... Your account opens" then Your connections; use/your-account.mdx:15 "Your connections ... Email inbox and Calendars"; settings/account.mdx:33-59 (Mail and calendars on Your account); start/member.mdx:52; setup/connections.mdx:16-17 "Your account › Email inbox"; admin/connections.mdx:5 and setup/connections.mdx:10,34 "Settings › Advanced › Connections, panel GitHub"; admin/connections.mdx:87
- master check: html:5706-5760 (Connections page), html:5635-5640 (Your account line + Open Connections)

### #362 Train 17b: MS1 + BX1 | mail-penn | WRONG
- pages: use/email.mdx, use/calendars.mdx, use/private-mailbox.mdx, admin/company-mail.mdx, not-yet.mdx; admin/packages.mdx (Bob); admin/agent-ai.mdx (AI and payment)
- what the docs must say:
  - Connect with Microsoft: Connections > My connections; type your company mail address (even if Microsoft's sign-in name is onmicrosoft.com); accept, or send the approval link to IT ("needed once for the whole company"); after IT approves, press Connect with Microsoft again.
  - Inbox includes Focused and Other; shared mailboxes and the online archive are not read; unchecked calendar time is never called free. Drafts land in Outlook Drafts. Disconnect stops the box; also remove the permission in Microsoft My Apps or ask IT.
  - Bob passes repository-reading work to his own Issue Writer; each copy keeps its own conversations.
  - The agent's header shows its effective AI; each run card keeps the model and payment route of that run; ChatGPT usage is included in the plan, a plan failure stops the task.
- wrong today: same lines as #294 (use/email.mdx:56,121; use/calendars.mdx:71; use/private-mailbox.mdx:69,81; admin/company-mail.mdx:96; not-yet.mdx:72)
- master check: html:25731-25741, html:25758-25761

### #360 WR1: one room per workflow | rooms-team | NEW PAGE (mostly hidden on master)
- pages: NEW PAGE use/team.mdx "Team" (rooms part)
- what the docs must say (master, after RM1 #436):
  - Rooms are switched off: no Rooms menu, no Find a room, no New room. Customers is its own top-bar item.
  - Home shows the Customers card and, for each product room the person may see, its lead's card; a product room opens only from its lead's Open link on Team.
  - Do not document Rooms menu, Find a room or New room as available.
- master check: html:5798-5803, html:33463-33475

### #296 ZX1: Zefix for every box via the store | customers-crm | NEW PAGE
- pages: NEW PAGE use/customers.mdx (Found online)
- what the docs must say: every box looks up Swiss companies in the commercial register; no own Zefix access needed; each fact names its source and the day it was read ("Looked on <day>"). Connections > Company connections lists "Swiss company register (public, no key)".
- master check: html:30424-30432

### #363 RD4a: agent settings page; Store and Help in the picture menu | agents-store | WRONG
- pages: admin/packages.mdx (Open an agent's settings), admin/store.mdx, start/member.mdx, start/roles.mdx
- what the docs must say:
  - Team > an agent > Settings for this agent (administrators): its own page with Version and update, What it may do, Owner rules, Allowed without asking, Subscription and AI, Who may use it, Websites, Connections it uses, Its install answers, Name, Another copy, Uninstall.
  - The agent's panel (everyone): Start a chat, Recent tasks, what it may do (members: Ask), your connections it uses, how it works with you, Remove from my agents.
  - Store and Help are in the picture menu (phone: More); for members Store is "More agents on this box"; Help opens the docs.
- wrong today: admin/packages.mdx:47-66 "Click a card to open the agent's settings ... An administrator also sees the part For administrators"; admin/packages.mdx:68 "On the page Agents an administrator also has the button Store."
- master check: html:17425-17476, html:27739-27760

### #366 C3: What is overdue? | customers-crm | NEW PAGE
- pages: NEW PAGE use/customers.mdx (My follow-ups, Overdue); use/home.mdx
- what the docs must say:
  - From your first Home visit each ISO week, one Overdue card when you have late customer follow-ups; Hide keeps it hidden until next Monday. Yours and Waiting for them, days late, source; first ten rows, then Show all.
  - Any time: My follow-ups > What is overdue?, or ask in chat ("What's overdue?"). Done, New date, Open; nothing is drafted or sent. Each person sees only their own list, administrators included.
- master check: company_os_home.py:2015; html:30040; html:31789 (Overdue block on Home)

### #369 X1: export customer data | customers-crm | NEW PAGE
- pages: settings/company.mdx (new part Your data); use/your-account.mdx / settings/account.mdx; NEW PAGE use/customers.mdx
- what the docs must say:
  - Settings > Your company > Your data > Export customer data (administrators): one ZIP with customers, people, deals, follow-ups, contacts and notes as CSV files, a README for every column, one page per customer; only what is shared with the company; made on the box, deleted after 24 hours.
  - Your account > My private customer records > Export my private records: your private records only, same format, only you; deleted after 24 hours.
- master check: html:4863-4870, Your account section (accountCustomerData)

### #373 Mail-domain saves wait behind member cleanup | people-accounts | MISSING
- pages: admin/company-mail.mdx, admin/users.mdx (remove a member)
- what the docs must say: after removing a member you can save a domain change while their connections are being removed; it waits and applies by itself. Other incompatible changes still have to finish first.

### #370 C8: Brief me before a meeting | calendar | NEW PAGE
- pages: use/home.mdx (Today, meetings); NEW PAGE use/customers.mdx (Brief me)
- what the docs must say:
  - Brief me on Home's meeting or in Meeting details; with several matching customers choose one first; without a match there is no button.
  - It uses the customer's readable CRM records; from the invite only title, time and participants (description never goes to the AI). A shared mail provider or internal domain alone does not identify a customer.
  - Same AI budget as C10; others' private records stay private, administrators too. PDF and Markdown with the calendar header; expire after 24 hours or restart. No calendar event is created or changed.
- master check: html:31751-31757 (meeting briefs kept on Home)

## Pages wrong today (worst first)

1. use/email.mdx:23,56,121; use/calendars.mdx:29-30,71; use/private-mailbox.mdx:42,69,81; use/your-account.mdx:15; settings/account.mdx:33-59; start/member.mdx:52; setup/connections.mdx:16-17. The steps send people to Your account for mail and calendars, which are now under Connections > My connections (#359). They also say Microsoft 365, Outlook.com and Hotmail are "coming soon", but they work (#294, #362). A first-week administrator on Microsoft 365 is told it cannot be done.
2. start/member.mdx:35; start/roles.mdx:16; setup/members.mdx:58; use/start-a-task.mdx:20; admin/remote-access.mdx:40. They name a left menu with Home, Chat and Agents. Master has a top bar with Customers, Team, Connections and Settings, and no Chat entry (#305, RD8, RM1). The very first task step fails.
3. use/start-a-task.mdx:63-64. It says messages are remembered for the company by default. Master is the reverse: each message is unticked until you tick it (#324). This misleads people about what the company can see.
4. admin/connections.mdx:5,87; setup/connections.mdx:10,34. They send GitHub setup to "Settings › Advanced › Connections, panel GitHub". Master shows GitHub under Connections > Company connections and sets it up in Settings > Advanced > Your own apps (#359).
5. not-yet.mdx:72 (Microsoft "coming soon"), :49 (no language but English; master has German), :34 (company knowledge cannot be searched; master has Find a fact or page). The fix goes into docs/content-inventory.md, then the sync script.
6. use/home.mdx:7,13-16,27-39,65-105 and agents/truchsess.mdx:39. They describe the old Home: greeting, Your agents, Recent results and Box tiles. Master Home has the morning line, Needs you, Today, Overdue, the Customers card and Talk to Truchsess. Agents and results are on Team, and the box tiles are in Settings (#305, RD7c).
7. use/ask-truchsess.mdx:7,27,62,96,100 and agents/truchsess.mdx:43,74. They give the panel's title as "Truchsess · Help" and describe Clear the conversation with no undo. They say Truchsess changes nothing. Master: the panel is Ask Truchsess; Delete has Undo for 30 seconds; there are Earlier conversations; and Truchsess makes a change after your Yes (#309, TR2b).
8. settings/advanced/index.mdx:22-31. It lists eight Advanced topics; master has six (#354).
9. admin/packages.mdx:47-68. It says agent settings are a card panel and that Agents has a Store button. Master gives each agent its own settings page, and Store is in the picture menu (#363).
10. use/phone-and-voice.mdx:30. It says "Hold to talk" and "Release to stop"; master uses Tap to talk / Tap to stop, at most 1 minute (#354).
11. use/what-truchsess-learned.mdx:7,13,24-28. It names a **Remember this** button; on master it is Teach the agent, under More (#355).
12. use/knowledge.mdx:58. It says memory search is under Advanced › Box; master has it in Settings > Your company > What the box knows (#343).
13. admin/product-rules.mdx:29,50,127. It fixes the coding tool as Claude Code / Anthropic. On master the label names the product's own coding tool (#341).
14. building-truchsess.mdx:6,13. It says "Claude Code on GitHub writes the code"; Codex or Claude now code, per pull request (#335).

# DOCS9 step 1, batch 3: merged PRs mapped to the user docs

Docs: /home/user/truchsess-docs at main e49c8d3 (4 Nov 2026). Code: master b0465b2.
Paths of pages are relative to src/content/docs. "html" = apps/installer/nixos-image/payload/company-os-portal.html,
"py" = the same folder's company-os-portal.py, "ui.py" = the same folder's company-os-onboarding-ui.py.
Line numbers in docs pages are per file.

Common finding: the docs know nothing of Customers, Pipeline, My follow-ups, rooms, Team or Day one (grep finds none),
and every page still describes a left menu with Home, Chat and Agents. On master the bar is Customers, Team,
Connections, Settings (html:3602-3613). Rooms is hidden (`ROOMS_SHOWN = false`, html:5803, CSS html:3519).

---

### #376 A customer's timeline with channel chips, and Ask Penn | customers-crm | NEW PAGE
- pages: NEW PAGE: use/customers.mdx "Customers: companies, pipeline and your follow-ups"
- what the docs must say:
  - A customer's page has the bar "Ask Penn about <customer>". The question is sent as your own message in your own conversation with Penn, and that conversation opens. People without a Penn see no bar.
  - **Timeline** lists what the box keeps about the customer, newest first: day, channel, what, who. Chips filter by channel (E-mail, Meetings and calls, WhatsApp, LinkedIn, Messages, Notes, Follow-ups, deals, Commercial register). A chip shows only for a channel that has an event. **All** shows everything again; **Show older** loads more.
  - The PR has no "For the user docs" section. Facts are from the PR body.

### #374 My follow-ups (RD7a) | customers-crm | NEW PAGE
- pages: NEW PAGE use/customers.mdx (section "My follow-ups")
- what the docs must say:
  - **Customers** › **My follow-ups**: "Everything you promised customers. Only you see this list."
  - Buttons: **Tell Penn about a meeting** (only when the Customers room has an owner), **Add a follow-up** (what, **Find a customer**, a day or only the month), **What is overdue?**.
  - Each promise: what, the customer (opens it), the due day, then **Done** (with **Undo**), **Ask Penn to draft** (into your Drafts, nothing is sent) and **Brief me**. Grouped Due today, This week, Later. An empty list says "No open promises."
  - The Microsoft mailbox check and the phone top-bar guard changed nothing people see.
- master check: html:30055 (What is overdue?), html:30073 ("No open promises."), html:30252 (Add a follow-up)

### #380 Day one as its own flow | first-start-signin | MISSING
- pages: setup/first-run.mdx (new section after "Your box is ready"), settings/company.mdx, use/your-account.mdx
- what the docs must say:
  - Day one is for administrators only. It has four steps: Welcome, Your company, My connections, Your work ("Day one · 1 of 4"). Each step has **Later** and **Continue**.
  - Step 3: **Add a mailbox**, **Add a calendar** or **My connections**. You can come back to Day one after you connect, or go on and connect later. Step 4: "What work should your agents take off your hands?" and **Ask Penn**.
  - Voice in Day one: tap **Tap to talk**, tap again to stop (at most one minute), check your words, then press **Ask Penn**. You can also type.
  - Run it again with **Repeat day one** on **Settings** › **Your company**, and on **Your account**.
- master check: html:4931-4952 (Day one section), html:6778 (administrators only), html:4687 and html:5635 (Repeat day one), html:27964 (the voice hint)

### #381 Home as designed (RD7c) | home | WRONG
- pages: use/home.mdx, use/follow-a-run.mdx (section "Your recent tasks"), settings/index.mdx
- what the docs must say:
  - Home, from top to bottom: the date and greeting, the morning line, the box's warnings and notices (AI key, routines, mailbox, updates, pipeline changes with Undo), **Needs you**, **Today**, overdue follow-ups, the room cards and Talk to Truchsess. A short question can be answered on its row, or opened in its conversation. **Show all** lists the rest.
  - **Recent results**, **Waiting for others** and **Answers to your requests** are now on **Team**. There is no **Your agents** section on Home.
  - The administrator's **Box** tiles (safety copy, update, AI costs, reach from home) are no longer on Home; these items are in **Settings**. Home keeps only warnings about the box and the AI budget.
- wrong today: use/home.mdx:7 ("It shows what waits for you, what your agents found for today, your agents and your recent results. Administrators also see the box."); :13-14 (table rows for **Your agents**, **Recent results**, **Waiting for others**, **Answers to your requests**); :34-39 (list items 6, 7, 9, 10, 11); :65-105 (sections "Your agents", "Recent results", "Box (administrators)"); use/follow-a-run.mdx:29 ("**Home**, section **Recent results**")
- master check: html:31750-31800 (renderHome: the sections and their order), html:31818-31826 (renderTeamActivity: Waiting for others, Answers to your requests and Recent results are drawn on Team)

### #349 PS1: prepare client boxes in office mode | first-start-signin | MISSING
- pages: setup/first-run.mdx (a prepared box), setup/unbox-and-connect.mdx (the card's IT list); for sellers: NEW PAGE outside the customer manual (operator guide), e.g. building-truchsess.mdx or a seller page
- what the docs must say:
  - A box prepared by a seller says "Your box was prepared by <seller>." The first page is **Create your account**, and the company name is already filled in. You scan the card, set your own password, keep your recovery sheet, meet Truchsess, connect your mailbox (**Connect my mailbox**, Continue or **Skip for now**; "your seller never receives" your sign-in) and invite your team. The steps are numbered for the prepared box.
  - The last button is **Open your agents**: Team and Store open. The next ordinary sign-in opens Day one. Use **Next** or **Later** to skip company and mailbox questions you have already answered.
  - For IT: the card has a list of what the box must reach. Entries with a star apply only when the client connects that service.
  - Support maintenance: the policy self-test pauses agents for a while. Announce it and allow it before you start. This is operator-only.
  - Seller steps (root factory session, activate the order, the first update, install agents, watch for 24 hours, Prepare for shipping) are for the operator, not for clients. Later PRs #460 (the box's own AI key in office mode) and #497 (Prepare for shipping refuses a test image) change this flow.
- master check: html:34769-34782 ("Your box was prepared by", "Create your account"), html:3924 ("Your mailbox" step), html:34266 ("Open your agents")

### #383 Bob hand-offs use the Truchsess team membership | plans-handoffs | COVERED
- pages: admin/packages.mdx:108, use/follow-a-run.mdx (Hand-offs)
- what the docs must say: nothing new. This bug fix makes the documented behaviour work: a lead hands work to the roles of its own team, which share its product. A role cannot be reached by going around its lead or from another copy. The PR has no user-docs section.

### #384 UX rules | internal
### #385 UX audit | internal

### #387 UX1 batch 1: answers and results read straight | getting-help | WRONG
- pages: use/ask-truchsess.mdx, use/follow-a-run.mdx, use/home.mdx (Recent results), settings/updates.mdx
- what the docs must say:
  - Ask Truchsess puts the answer first. When the box cannot do something yet, the answer offers **Ask for it to be built**: you edit the request, save it, and find it under **My requests**. On master the request is only kept on the box: "Nothing leaves the box until TR3's store part."
  - A long result opens with **Read the full report** and has one **Download** with **PDF**, **Web page** or **Plain text**. A short answer has no download.
  - A result with one thing missing ends with one line, "Not done: ...", and the button that fixes it.
  - The switches **Install updates automatically** and SSH look on or off clearly in both themes. This is a visual change only.
- wrong today: use/follow-a-run.mdx:63 ("A finished run offers "Download the report:" with **PDF**, **Markdown** and **HTML**."); use/home.mdx:90 ("**Download** saves the report as a PDF.")
- master check: html:9574 (PDF / Web page / Plain text), html:8597 ("Read the full report"), html:19726-19750 (Ask for it to be built, My requests, nothing leaves the box), html:5784 (My requests)

### #338 RUN1 test machine | internal
### #391 RUN1b runner token | internal

### #389 UX1 batch 2: Allow only where it grants, one manual line | agents-store | MISSING
- pages: use/agent-needs-something.mdx, use/home.mdx (Needs you), use/ask-truchsess.mdx, admin/store.mdx (install questions)
- what the docs must say:
  - **Allow** on a task card gives the agent exactly what the card names. When Allow cannot give it, the card says why and links to the agent's page or the Store.
  - If you skipped a repository question at install, answer it later on the agent's page, or with **Allow** on the task that needed it.
  - An answer from Ask Truchsess ends with at most one link to the manual.
  - When an agent's package does not offer something, the task card offers **Ask for it to be built**. The request is kept in **My requests**.

### #393 RD8: top bar, Team page, a room's sub-menu | rooms-team | WRONG
- pages: index.mdx, start/member.mdx, use/start-a-task.mdx, use/phone-and-voice.mdx, use/ask-truchsess.mdx, start/glossary.mdx, admin/packages.mdx; about 46 pages name the page **Agents**
- what the docs must say:
  - On a computer the bar has **Customers**, **Team**, **Connections** and, for administrators, **Settings**. The logo opens Home. The avatar menu holds Your account, Store, Help and Dark mode.
  - On a phone the tabs are **Home**, **Customers**, **Team** and **More**. More holds Connections, Settings (administrators), Your account, Store, Help and Light/Dark.
  - **Customers** has the tabs Talk with Penn, Companies, Pipeline and My follow-ups. Old links to My follow-ups open that tab.
  - The page that was **Agents** is now **Team**. **Rooms** in the bar is hidden on master (see #436). There is no **Chat** entry in the bar; an agent's chat opens from Team or a room.
- wrong today: index.mdx:30 ("The portal has a menu on the left: **Home**, **Chat** and **Agents** for everyone"); start/member.mdx:35 ("**Open Chat** in the menu on the left ... You see **Home**, **Chat** and **Agents**."); use/start-a-task.mdx:20 ("Open **Chat** in the menu."); use/phone-and-voice.mdx:25 ("Tap **Chat** in the tabs under the top bar."); admin/packages.mdx:7 and :29 ("The page **Agents** shows cards in two rows")
- master check: html:3602-3613 (bar), html:3636-3649 (avatar menu and More menu), html:5803 and html:3519 (Rooms hidden)

### #396 Penn updates the pipeline from mail, with Undo | customers-crm | NEW PAGE
- pages: NEW PAGE use/customers.mdx (Pipeline), settings/company.mdx (Company mail: the switch), agents/company-mail.mdx
- what the docs must say:
  - Penn moves only your own open engagements, and only when all of these hold: a recent mail in your company mailbox says so itself and names the offer, order, contract or project (German, English, French or Italian); your mail provider verified the sender; the mail is not in a mailbox marked private and is not meeting or calendar mail. Home shows the change with **Undo** for 30 days.
  - Otherwise Penn asks one Yes/No question. This happens for a colleague's engagement (the question names the colleague), an unclear mail, a mail older than 14 days or already used, or a sender the provider could not verify. After Yes, the colleague sees only the change.
  - The switch "Penn may update the pipeline from mail" is in **Settings** › **Your company**, Company mail. It is on unless an administrator turns it off. When it is off, Penn asks first.
- master check: html:4739-4744 (the switch, aria-checked true)

### #397 RUN1c | internal
### #402 RUN1e | internal
### #405 RUN1f | internal
### #408 RUN1g | internal
### #409 RUN1h | internal
### #411 RB2 smoke legs | internal
### #419 RUN2 Hetzner test machine | internal

### #424 Train 18: RD9a look, WB1 web research, MEM3 company rules | privacy + memory | WRONG
- pages: settings/ai.mdx (Web search), use/websites.mdx, admin/agent-rules.mdx, admin/packages.mdx (the agent's page), use/phone-and-voice.mdx (home-screen icon), use/what-truchsess-learned.mdx, use/start-a-task.mdx, settings/company.mdx
- what the docs must say:
  - Look: the pages look different, but nothing moved. The phone icon is the crowned key; add Truchsess to the home screen again to get the new icon.
  - Web search: off by default and separate from the data rule. An administrator switches on **Allow web search on this box** and saves a **Brave Search API key** (typed only there, never in a chat) under **Settings** › **The AI and costs**, **Web search**. Then the administrator switches on "Search the web and read the pages it finds (read only)" on each agent's page. Disclosure: "Search queries go to Brave Search, which keeps them up to 90 days". Estimated cost is USD 0.005 per search. The run's More shows the queries, the pages and the cost.
  - Web pages are outside information. They cannot approve changes, outside drafts, write-capable hand-offs or company-memory saves, and their approval need carries into later turns. Mail summaries, attached mail and later turns stay out of web research. After web content, an agent may read a connected API, but changes it has not inspected are blocked.
  - MEM3: **Remember this for the company** is unticked by default and resets after each message. Tick it, write the instruction and approve it as **Rule for every agent**, or as **Fact** for a statement about the world. Find it in **Settings** › **Your company** › **What the company has learned**. Use **Change**, **Delete** or **Undo** there, or Undo beside the kept line. Later PRs #454, #462 and #496 (batch 4) change this flow.
- wrong today: use/start-a-task.mdx:63-64 ("**For the company, by default:** what you write or paste in Chat ... are remembered for the company"; "untick **Remember this for the company** ... to keep a message ... to yourself")
- master check: html:4109 (the box has no `checked`), html:11556-11559 (resetRememberTick), html:10180 (Fact / Rule for every agent), html:4523-4535 (Web search, Brave), html:17724-17730 (the switch on the agent's page)

### #426 Train 19: RD9b-e look, On the table, follow-ups URL, padlock | rooms-team | MISSING
- pages: use/start-a-task.mdx, use/follow-a-run.mdx, use/phone-and-voice.mdx, NEW PAGE use/customers.mdx
- what the docs must say:
  - On a computer, what an agent made sits in a panel on the right, one card per request; a chip in the chat shows where. #437 renamed this panel from "On the table" to **Documents**, and the panel can close and open again.
  - My follow-ups has its own address, /rooms/customers/follow-ups.
  - On a phone, the padlock beside the agent's name opens what the agent may do (replacing the link "... permissions · show" in use/start-a-task.mdx:22).
- master check: html:3031-3036 and html:3503 (Documents, was "On the table"), html:6862 (/rooms/customers/follow-ups), html:3327-3333 (padlock)

### #427 UXW1: the chat's run lines in people's words | settings-other (Chat) | MISSING
- pages: use/follow-a-run.mdx, NEW PAGE use/customers.mdx
- what the docs must say:
  - A task open for more than a day shows how many days it has run, beside when it started.
  - A task's files show by name. A file that cannot be opened here is not listed.
  - On My follow-ups, the chosen button (**Add a follow-up**, **What is overdue?**) stays filled while its part is open. Tap it again to close it.

### #428 CP1: Another copy says why, and the Store opens it | agents-store | WRONG
- pages: admin/packages.mdx (Add another copy), admin/store.mdx, admin/second-product.mdx, not-yet.mdx
- what the docs must say:
  - Add a second copy from **Store** › the function's card › **Add another copy**, or from **Team** › the agent › Settings for this agent › **Another copy**.
  - When the store does not sell a second copy yet, **Another copy** says so: "The store does not sell a second <function> yet." A member sees the reason too.
- wrong today: admin/packages.mdx:262 ("When the store does not, you do not see **Add another copy** at all."); admin/packages.mdx:458 (troubleshooting row "No **Add another copy** in the agent's settings")
- master check: html:18126-18128 (the reason line), html:22490-22494 (Store card link), html:17547 (a member sees why)

### #417 TK2: one model call for a short chat answer; the box's own starter note | agents-store | MISSING
- pages: use/follow-a-run.mdx (What you see afterwards), admin/agent-rules.mdx
- what the docs must say:
  - A one-line answer comes back in one step and shows no result file. Longer work still comes as a file.
  - Every agent works under one short note from the box: ask before any change, and never send, publish or push on its own. OpenClaw's own starter notes are no longer used.

### #430 RD10: the Team page | rooms-team | WRONG
- pages: NEW PAGE use/team.mdx "Team: your agents and who works with whom" (or rewrite admin/packages.mdx "Your agents")
- what the docs must say:
  - **Team** shows Truchsess at the top, then each room's lead with the agents the lead hands work to, each with its state. Tap an agent to open it.
  - **Your agents** lists the agents that are in no room. **More agents on this box** follows. With rooms off, there is no **New room**.
  - Team also shows Waiting for others, Answers to your requests and Recent results (see #381).
- wrong today: admin/packages.mdx:29-32 ("The page **Agents** shows cards in two rows: **Your agents** ... **More agents on this box**")
- master check: html:4150-4200 (Team, Rooms, Your agents, More agents on this box), html:16125-16131 (New room only while rooms are on)

### #436 RM1: hide the rooms; Customers stays | rooms-team | WRONG
- pages: index.mdx, start/member.mdx, NEW PAGE use/customers.mdx
- what the docs must say: the bar has **Customers**, **Team**, **Connections** and **Settings** (administrators). There is no **Rooms** entry and no **New room**. Rooms for other workflows come later; do not document them as available. Home still shows a card for Customers and for each product room the person may see (RM2 in #444).
- wrong today: index.mdx:30 (as under #393)
- master check: html:5803 (`let ROOMS_SHOWN = false`), html:3516-3519, html:33463-33475

### #437 UXW2: one true state, dates with their day, Documents | home | MISSING
- pages: use/home.mdx (Needs you), use/follow-a-run.mdx ("Needs something"), settings/company.mdx (Language and dates)
- what the docs must say:
  - A task that ended needing something is in **Needs you** ("<agent> needs something to go on · Your task: ..."). Use **Open the task** to give what it needs, or **Dismiss**.
  - Dates are written the way the box's region sets them (**Settings** › **Your company**, Language and dates; settings/company.mdx:19 already covers that setting).
  - The panel for what agents made is called **Documents** (see #426).

### #439 RUN4 three runners | internal

### #433 IN1a: the installer never serves or logs the one-time administrator code | installer | WRONG
- pages: setup/unbox-and-connect.mdx, use/report-a-problem.mdx
- what the docs must say:
  - For a USB install, keep a screen on the box until the install finishes. The one-time administrator code is shown only on the box's own screen, never on the installer page.
  - The install log no longer contains the code, so it can be sent to support as it is.
  - The matching docs change is truchsess-docs#16 (branch claude/in1a-bootstrap-code). It is not merged into docs main.
- wrong today: setup/unbox-and-connect.mdx:57 ("Write down the **CEO bootstrap code** shown on the page."); :127 ("The log contains your bootstrap code; do not share it with anyone else."); :23-25 (a screen is "optional" / "recommended"); use/report-a-problem.mdx:35 ("The installer log contains the one-time bootstrap code")
- master check: ui.py:1210 ("shown on the box's own screen (it is never on this page)")

### #434 IN1b: the installer page opens with a code; setup Wi-Fi password; type ERASE | installer | WRONG
- pages: setup/unbox-and-connect.mdx
- what the docs must say:
  - Before the installer page shows anything, type the code from the box's screen. A wrong code reads "That is not the code on the box's screen."; too many wrong codes make you wait.
  - Type **ERASE** to confirm the erase. The tick box is gone.
  - The setup Wi-Fi has a password, or a QR code, shown on the box's screen.
  - The matching docs change is truchsess-docs#17 (branch claude/in1b-installer-page-code, stacked on #16). It is not merged.
- wrong today: setup/unbox-and-connect.mdx:48 ("Without a screen, find the box in your router's list ... and open its address"); :53 ("Tick **I understand this will erase every partition and file on the selected disk.**"); :63 ("It has no password.")
- master check: ui.py:959-978 (ERASE), ui.py:1289 (the label), ui.py:734 ("The password is on the box's screen."), ui.py:168 and :184, ui.py:1763 ("Type the code shown on the box's screen first.")

### #429 SUP1: Truchsess finds out why, and repairs from a fixed list | getting-help | WRONG
- pages: agents/truchsess.mdx, use/ask-truchsess.mdx, agents/company-mail.mdx, admin/packages.mdx, admin/agent-ai.mdx, admin/ai-providers-and-lanes.mdx
- what the docs must say:
  - Asked "why", Truchsess reads the box's routines, connections, services and logs, names the cause, and can offer one repair card. The repairs come from a fixed list: resume a routine, run a routine now, clear a stuck run, reconnect a mailbox, restart a service, retry an install, self-check. Truchsess never runs a repair himself; the person taps Yes or No, and every tap is recorded in Activity. There is also a page **Let Truchsess fix it**: "One cause, one step at a time. You approve steps that need administrator rights."
  - The mail permission now reads "Read your mailboxes (company and private) when you give <agent> a task".
  - An agent's own AI wins over the box's level. **Test** and **Save** run the same check.
  - With the data rule "never kept", the box refuses to run (fails closed) when it cannot read the provider list.
  - Service logs: Truchsess reads only the box's own events in a service's log. Free text is left out and counted.
- wrong today: agents/truchsess.mdx:9 ("Truchsess answers from four sources only"); agents/truchsess.mdx:74 ("Truchsess changes nothing on the box."); use/ask-truchsess.mdx:100 ("Truchsess does not change anything on the box for you."); agents/company-mail.mdx:84 and admin/packages.mdx:180 ("Read the company mailbox of the person who gives the task")
- master check: company_os_operator_tools.py:1051-1053 (repair kinds), company_os_packages.py:127 and :985 (mail wording), html:4925-4929 (Let Truchsess fix it)

### #432 MIC1: the microphone starts only on a tap of the talk key | privacy | WRONG
- pages: use/phone-and-voice.mdx, not-yet.mdx, admin/remote-access.mdx, use/start-a-task.mdx
- what the docs must say:
  - Tap **Tap to talk** to record (or press Space while the key is selected). The key then reads "Tap to stop · 0:12 of 1:00". Tap again to stop. A clip is at most one minute. The meeting buttons open the chat ready, but nothing records until you tap the key.
  - On master, in Chat, the spoken words are sent at once, marked as spoken. When an agent waits for your answer, or a message is still being sent, the words go into the message box and you tap **Send**. A spoken message never approves, refuses or answers anything that waits for a yes. Only in Day one do you check the words before **Ask Penn**.
  - The admin switch text: "Voice input is off: nobody on this box sees "Tap to talk"."
- wrong today: use/phone-and-voice.mdx:30-34 ("Hold **Hold to talk** and speak ... Let go ... "Check the text, then tap Send." ... Tap **Send**"); :38 ("slide your finger off the button before you let go"); :40 ("Voice only writes into the message box ... Nothing happens until you tap **Send**."); not-yet.mdx:66 ("Use "Hold to talk""); admin/remote-access.mdx:88 ("**Hold to talk**")
- master check: html:10847-10852 (Tap to talk / Tap to stop), html:11005 and html:35053-35075 (sendSpoken sends at once), html:5552 (the panel's text: "sends it at once, marked as spoken"), html:11053

### #441 T142: OpenClaw 2026.10.33, no fallback model, ChatGPT plan only | updates-releases | MISSING
- pages: admin/chatgpt-subscription.mdx, use/follow-a-run.mdx (When a task fails), releases.mdx
- what the docs must say:
  - The box's AI engine is OpenClaw 2026.10.33; there is nothing to do after the update. If ChatGPT runs say "this model is not in your plan" right after it, press **Refresh** once in the ChatGPT section (**Settings** › **Advanced** › **AI**, the AI provider page).
  - A run that cannot continue on its model ends with a plain line. It never moves to another model.
  - With the ChatGPT sign-in on, ChatGPT models use only the plan, never the box's OpenAI key.
- master check: html:5020 (Refresh in the ChatGPT section)

### #449 SEC1 | internal (security, nothing changes for people)

### #444 Train U2: card state, room chips, every room on Home, Customers cards, drag in Pipeline | rooms-team | NEW PAGE
- pages: NEW PAGE use/customers.mdx, NEW PAGE use/team.mdx, use/home.mdx
- what the docs must say:
  - An agent's card and its page show the same state: what is wrong now, with the button that fixes it (for example **Turn it on again** for a routine that stopped). Each copy of an agent shows only its own tasks and its own cost.
  - In a room, chips beside the name show the services its agent uses (Email, Calendar, Company research) and whether yours are connected. On a phone: "2 of 3 connected".
  - Home lists every room you may see, Customers first, each lead with its state.
  - Customers shows each company as a small card. Drag a deal to move it in the Pipeline.
- master check: html:33459-33475 (renderHomeRooms: every room the person may see, Customers first)

---

## Pages wrong today (worst first)

1. **setup/unbox-and-connect.mdx:48, :53, :57, :63, :127** (#433, #434). An administrator installing from USB opens the page without the screen's code, looks for a tick box that is gone, expects an open setup Wi-Fi, and looks for the code on the page, where it never appears. The install cannot be finished by following the page. The fixes are in docs PRs #16 and #17, which are not merged.
2. **index.mdx:30, start/member.mdx:35-36, use/start-a-task.mdx:20, use/phone-and-voice.mdx:25** (#393, #436). Every first-week path starts with "Open **Chat** in the menu on the left" and **Agents**. Master has no left menu with Chat or Agents: the bar is Customers, Team, Connections, Settings. About 46 pages name **Agents**.
3. **use/home.mdx:7, :13-14, :34-39, :65-105, :90** (#381, #387). Home is described with Your agents, Recent results, Waiting for others, Answers to your requests and the administrator's Box tiles. On master these are on Team or in Settings, and Home has Needs you, Today, follow-ups and room cards.
4. **use/phone-and-voice.mdx:30-40** (#432). The page says to hold the button, check the text and tap Send. On master you tap to talk, and in Chat the words are sent at once. A person who expects to check first sends unchecked words.
5. **use/start-a-task.mdx:63-64** (#424 MEM3). The page says messages are remembered for the company by default. On master the tick is off by default and resets after each message, so the page misleads about what is shared.
6. **agents/truchsess.mdx:9, :74 and use/ask-truchsess.mdx:100** (#429). These say Truchsess changes nothing and reads four sources. He now reads logs and routines and offers repair cards. Also use/ask-truchsess.mdx:26-27: the panel is now titled "Ask Truchsess", not "Truchsess · Help" behind a question mark (html:5775).
7. **admin/packages.mdx:7, :29-32, :262, :458** (#393, #430, #428). Describes the Agents page and says Add another copy is hidden when not sold. Master shows a reason line and a Store link.
8. **use/report-a-problem.mdx:35** (#433). Says the install log contains the code. It no longer does.
9. **use/follow-a-run.mdx:63** (#387). Download formats are PDF, Web page and Plain text, not PDF, Markdown and HTML.
10. **agents/company-mail.mdx:84, admin/packages.mdx:180** (#429). The mail permission wording changed to "Read your mailboxes (company and private) when you give <agent> a task".
11. **not-yet.mdx:66, admin/remote-access.mdx:88** (#432). Both still say "Hold to talk".

Seen while checking, not caused by this batch: use/agent-needs-something.mdx:30 and many pages send people to **Your account** › **Email inbox**. Master has no "Email inbox"; mailboxes are under **Connections** › **My connections** (html:3610, html:4702).

# DOCS9 step 1, batch 4: merged PRs mapped to the user docs

Docs checked at docs main e49c8d3 (paths relative to src/content/docs). Product code checked on master b0465b2
(the master checkout in the scratchpad). "html" = apps/installer/nixos-image/payload/company-os-portal.html,
"py" = apps/installer/nixos-image/payload/company-os-portal.py, other payload modules by file name,
"spine" = services/workflow-spine/app/.

Counts: WRONG 6, MISSING 16, internal 13, COVERED 0, NEW PAGE 0 (35 PRs).

### #448 Train U1: abilities, rules file, install questions, repositories, Refresh, Updates, pictures, data rule | agents-store | WRONG
- pages: use/agent-needs-something.mdx, admin/packages.mdx, admin/product-rules.mdx, admin/connections.mdx, settings/updates.mdx, use/attach-files.mdx, use/start-a-task.mdx, troubleshooting.mdx, settings/ai.mdx, admin/ai-providers-and-lanes.mdx
- what the docs must say:
  - Abilities: when a task stops for a missing ability, one card in the same chat. Administrator: **Yes, for this task**, **Yes, from now on**, **No**, and **Give this part to <agent>** when another agent can; member: **Ask <administrator>** (lands in the administrators' Needs you) or the hand-off; nothing grantable: find an agent in the Store / ask an administrator for one. A from-now-on Yes is taken back under Agents > the agent > What it may do. After a Yes the task goes on where it stopped. "Yes, for this task" exists only for permissions the spine checks; repositories, websites and web research get "from now on" only.
  - Rules file: a person's own Chat question (not a review role) starts without the product's rules when they cannot be read, with one note on its card; plan steps, hand-offs, routines and every review still do not start without them. The box keeps the last copy it read; when GitHub does not answer, a task starts from that kept copy and is read-only (nothing that writes runs).
  - Install questions: a product question offers **New product…** and (when required) **None for now**; a required repository question offers **None for now**. With None for now the install goes ahead and waits for that answer, given later under Change. No products or no GitHub no longer block an install.
  - Product and repositories on the agent's settings: each repository with a role and an access (read, or write on its own branches), **Change**, applied only after the Yes card. A repository another product's copy works on needs an administrator's Yes.
  - Refresh: on Connections > Company connections (each GitHub organisation row) and next to every repository question (install, Install all, Add another copy, Change).
  - Updates: the line says what the store answered; **Connect to the store again** with a support code appears only when the store refused the box (401/403); an outage or no answer says the box tries again by itself.
  - Pictures: .png, .jpg, .webp up to 20 MB are cleaned on the box (turned upright, shrunk to 2048 px, redrawn without EXIF/GPS) and go to the agent's AI as pictures when that AI sees pictures; otherwise one card "<name> is a picture, and <agent>'s AI cannot see pictures. Paste the text you need instead." (administrators: plus "You can give this agent an AI that sees pictures."). Settings > The AI and costs lists per agent whether its AI reads pictures. The box does not check text shown in a picture for passwords or keys (IMG2, not built).
  - Data rule (Settings > Advanced, "Which AI providers may see your data"): one rule for everything an agent sends: text, pictures and files.
- wrong today:
  - use/attach-files.mdx:56 "... is a picture; the agent's model reads text only, so it did not see it."; :92 "An agent cannot see pictures yet: today's models on the box read text only."; :7 "No file goes to an outside service to be read." (a cleaned picture now goes to the agent's AI)
  - use/start-a-task.mdx:87 "An agent cannot see pictures yet: it reads text only."; troubleshooting.mdx:80 same quote as attach-files:56
  - admin/product-rules.mdx:89 "Every task for the product starts with the rules"; :100-101 "Tasks for ... do not start until they can be read again." (a plain question starts; GitHub-down tasks run read-only from the kept copy)
  - admin/product-rules.mdx:118 and admin/connections.mdx:73 "the blocks are on the card of each agent that uses them" (Refresh now on Connections > Company connections and at each repository question)
  - admin/packages.mdx:195 "If GitHub is not connected, the box says so and offers Open Connections"; :196 "If the list is empty, add a product first"; :199 "The Install button stays greyed out until every required question is answered" (None for now / New product now answer it)
  - settings/updates.mdx:31 "Shown only while the box cannot reach the store" (now only when the store refused the box)
- master check: company_os_abilities.py:43 (TAKE_BACK "Agents > {agent} > What it may do"), :254-293 (button labels); NOTE the menu now says **Team**, not Agents (html:3609), so the take-back path in the card names a page label that no longer exists in the menu. company_os_chat_files.py:592-613 (picture card), :70 (20 MB); html:4453 (per-agent picture list), html:5116 (data rule text); html:20937-20939, :21028 (None for now, New product…); spine company_os_playbooks.py:501-506 (kept-copy line), :530 (read-only line), :606 (unread note); company_os_settings_updates.py:652-688 (store answer, code only on "refused"). Old School agents' default reads (named websites, own product repositories) are wired to OLD_SCHOOL_KEY_IDS, which is empty on master (services/faivr-marketplace/app/company_os_activator.py:546): do not document them as on.

### #451 Train U3: SEC1b and TR2b (Ask Truchsess goes to Truchsess; his Yes cards) | truchsess-operator | WRONG
- pages: use/ask-truchsess.mdx, agents/truchsess.mdx
- what the docs must say:
  - Every question in the Ask Truchsess panel goes to Truchsess himself, who reads the box with his own read-only tools (hardware, memory, disks, version, uptime, services, agents, connections); the manual is one of his sources. A member asks in the member lane and gets version, uptime and their own agents and connections; questions about another person's run or an administrator's area are refused before Truchsess.
  - Switched off, budget used up or no answer: one plain line ("Truchsess is switched off on this box, so he cannot answer. An administrator switches him on under Settings > Advanced > Box (Ask Truchsess)."), never a manual search in his place. The button stays **Ask**.
  - Truchsess offers changes as Yes/No cards: an agent's AI and reasoning (or back to the box's level), the box's models for each level, a routine on or off (the person's own), rename an agent, Add another copy up to its price screen; each card shows exactly what changes and the monthly cost difference ("about"). Your tap on Yes runs the same action as the page, with the same checks; a refusal is the box's line and nothing changes; every Yes/No goes to Activity. He also proposes where to save (agents on an expensive own AI the box level would cover) and never switches by himself. The old "Have Truchsess do it" button is gone.
  - SEC1b: no change for people.
- wrong today:
  - use/ask-truchsess.mdx:7 "Truchsess answers from the manual of this release, the box's own pages and settings ... It changes nothing itself: you decide and press the button."; :20 "Without it, Truchsess searches the manual and the settings on the box instead."; :58 Off text; :68 "Found on the box without AI."; :69 "The button reads **Search** instead of **Ask**."; :81-87 rows that say "answers from the manual only"; :100 "Truchsess does not change anything on the box for you."; :26-27 panel name "Truchsess · Help" and line "For questions about this box. Work for agents goes in Chat." (master: title "Ask Truchsess", line "Questions about this box, its settings and its tasks. Truchsess answers from what the box knows and changes nothing by itself.")
  - agents/truchsess.mdx:9 "answers from four sources only"; :18 and :49 "answers from the manual only"; :57-61 manual-only rows; :74 "Truchsess changes nothing on the box. It says where to go and what to press, and you do it yourself."
- master check: py:9625-9635 (one answer path, HELP_OFF_TEXT), py:9759-9830 (help_ask: off = one line, no manual); html:5775 (panel title and line), html:19934 (button always "Ask"). Inconsistency on master: the admin setting's own text still reads "Off: Ask Truchsess searches the manual and the settings only, without AI, and costs nothing." (html:20060), which no longer matches what happens.

### #452 MB1b: every set-aside state after new hardware | safety-copies-restore | MISSING
- pages: admin/backup-and-restore.mdx (new section "After the box moves to new hardware"), use/home.mdx (one-line notices, :30)
- what the docs must say:
  - After the box's disk moves to new hardware, secrets sealed to the old chip are set aside; Home lists what to enter again, one link per place.
  - Each person enters their own sign-ins (mailbox, calendar, LinkedIn) again on their own Home / Connections > My connections; rows say "Enter again (this box's hardware changed)".
  - Administrator places: GitHub App key and own sign-in app under Settings > Advanced > Your own apps at Microsoft, Google and GitHub; an installed agent's API key under Settings > Advanced > Your own AI > Keys for installed agents; the remote-access code under Settings > People and access ("Enter the code again"). An agent whose key was set aside shows "Needs the <title> key entered again", not Ready.
  - The copy outside the box pauses ("The copy outside the box is paused ... Copies on the box continue every night. Old School sets the storage up again."); nobody on the box can enter it.
- master check: company_os_connections.py:723-730 (places), :854-878 (words), :893-904 (links). Note: the restore table on master still sends API keys and GitHub to "Settings > Advanced > Connections" (company_os_backup.py:1268, :1274), the place MB1b calls outdated; the backup page's table (admin/backup-and-restore.mdx:95-96) matches that code, so leave it until the code agrees.

### #454 MEM5: "Remember this for the company" ends in a true state | memory | MISSING
- pages: use/start-a-task.mdx ("What Truchsess remembers", :58-66), use/what-truchsess-learned.mdx
- what the docs must say:
  - A date without a year is kept as written; its source says "no year given".
  - The line under your message shows what really happened: "Kept for the company", "Kept for everyone on this product", "Waits for an administrator's approval.", "Kept only for you.", "Not kept for the company.", and so on; never "Kept" unless it is.
  - When the box cannot keep the sentence for the company, it asks you once on Home: **Keep it for the company** (where it can hold), **Keep it only for me**, **Do not keep it**; no answer in 7 days: "Not kept: the question had no answer."
- master check: spine company_os_memory_statement.py:35-75 (buttons, lines, 7 days), spine company_os_memory.py:849 ("no year given").

### #460 PS1: the box's own AI key in office mode | installer | internal
- Old School's office page (preparing a client box before shipping), not in the customer manual. The only client-side effect: the client's administrators can replace that key on the AI provider page and never read it, which the existing key pages already allow.

### #461 CH2: Chat's "Prepared at" line | mail-penn | WRONG
- pages: agents/company-mail.mdx
- what the docs must say: the line reads like "Prepared at 10:15: 1 new mail · 2 of the latest mails need you" (the first count is this check, the second is across Penn's latest mails) and disappears 4 hours after the preparation.
- wrong today: agents/company-mail.mdx:76 "Prepared at 10:15: 3 new mails, 1 needs you"
- master check: company_os_routines_view.py:331-368.

### #462 MEM6: own words never outside content; known fact makes no card; unticked fact kept for you | memory | MISSING
- pages: use/what-truchsess-learned.mdx (:63-68 "Decide what an agent proposed"), use/start-a-task.mdx (:58-66)
- what the docs must say:
  - Each waiting memory card says why it waits, in plain words (for example that the task read mail, a web page, the calendar); your own typed sentence is never treated as outside content.
  - A fact the company already knows is not proposed again: "Already known for the company." (or "...for everyone on this product", "Already in your own memory.").
  - A plain fact of your own typed with the tick off is kept in your own memory at once, with Undo.
- master check: html:18464 (the reason words; the old "from a task that read mail or web pages: check it" remains only as the fallback when no reason is stored, so :67 is not wrong, just incomplete); spine company_os_memory_statement.py:70-72.

### #465 TC1: Terms and Conditions and Privacy note before first use | first-start-signin | MISSING
- pages: setup/first-run.mdx (Step 1), start/member.mdx (:18, :31 "Home opens"), use/your-account.mdx and settings/account.mdx, settings/company.mdx, admin/users.mdx
- what the docs must say:
  - Before first use every person sees "Before you start": both texts in full, one tick, **Accept and continue**. **Not now** signs you out ("You can use the box once you accept. Questions? Ask your administrator."). The first administrator accepts on the setup page before her account is made.
  - A new version of either text is shown at the next sign-in with a line on what changed.
  - Your account > Terms and privacy: the current texts and each version you accepted, with the date, to read or download.
  - Settings > Your company > Terms and privacy: who accepted which version and when, and who has not yet.
  - The company export (Settings > Your company > Your data, Export customer data) holds terms-acceptances.csv; the record does not leave the box otherwise.
  - The texts shipped on master are drafts (version "2026-12-01-draft"): do not present them as final.
- master check: html:3754-3755 (Not now line), html:3826 (Before you start), html:4872-4874, html:5689-5691; apps/installer/nixos-image/terms/*-2026-12-01-draft.*.md; company_os_customer_export.py:45.

### #473 TC1: an acceptance is bound to the exact text shown | first-start-signin | MISSING
- pages: same as #465
- what the docs must say: if a text changes while "Before you start" is open, the page shows it again before you can accept.

### #472 CI5: push runs quick checks | n/a | internal

### #470 Tests: customers page follow-up dates from Zurich's today | n/a | internal

### #447 Train U1b ZIP1: zips in Chat to a builder with a Yes | plans-handoffs | WRONG
- pages: use/attach-files.mdx, use/start-a-task.mdx (:25, :82), troubleshooting.mdx:77, use/approvals-and-checks.mdx (held hand-off)
- what the docs must say:
  - Chat takes .zip. The zip file itself is still at most 25 MB (the upload limit for every file); unpacked at most 500 files and folders and 200 MB. Every file's bytes and every file and folder name are checked for keys and passwords; `.github/` and `.git/` are left out; archives inside the zip are left out ("Archives inside the zip were left out: the box cannot check the files in them for keys or passwords.").
  - The agent gets the file list and the text of the text files. Handing the files to a builder (an agent that may write a repository) always waits for the owner's Yes; the card names the repository, one branch folder under the builder's prefix, the number of files and their size, "This change touches build settings: ..." for each build settings file, how many pictures and PDFs were not checked inside, and that nothing goes live.
  - The files are deleted when the hand-off ends (a No deletes them too; leftovers after a day).
- wrong today: use/attach-files.mdx:73 and troubleshooting.mdx:77 quote the old type line without zips; use/attach-files.mdx:16-25 and use/start-a-task.mdx:82 list the formats without .zip.
- master check: html:10639-10640 (types line now ends "and zips of files (.zip)"), html:10703 (25 MB per file, zips included); company_os_chat_sets.py:48-49, :78; company_os_chat_files.py:40.

### #477 TC1c: Accept and continue keeps the account button | first-start-signin | MISSING
- pages: none of its own (fold into #465)
- what the docs must say: nothing beyond #465 (after Accept and continue the box opens with your name in the account button; a bug fix).

### #463 KEY1 part 1: AI key sealed to the chip | settings-other | MISSING
- pages: settings/ai.mdx ("Your AI"), admin/ai-providers-and-lanes.mdx, admin/backup-and-restore.mdx
- what the docs must say:
  - The box keeps the AI key encrypted and locked to its security chip (or, without one, to a key only the system account holds). Enter or change it as before.
  - If the box cannot lock it, one line says so on Settings > The AI and costs, part "Your AI", and the box keeps working ("The AI key could not be sealed to this computer's security chip. It stays in its old file and the box keeps working; the box tries again at its next start.").
  - After a move to other hardware: "The AI key no longer opens on this computer (its security chip changed). Enter the AI key again under Settings > Advanced > AI."
  - A safety copy lists the AI key under "enter again" unless it is sealed on this box. (Prepare for shipping removing the key is Old School's office step: not for the customer manual.)
- master check: company_os_ai_key.py:211-212, :425-431; html:4452 (the line sits under "Your AI" on The AI and costs, not on Advanced > AI); py:8943-8952.

### #475 CN1: choose where a calendar is; Google calendars with the box's own Google app | calendar | WRONG
- pages: use/calendars.mdx, settings/advanced/apps.mdx
- what the docs must say:
  - Add a calendar starts from the address and guesses the provider; **Not here? Choose where this calendar is** offers Google, Microsoft 365, Apple iCloud and CalDAV (Hostpoint and other hosters). The choice is for this calendar only; mail still follows the domain's mail servers.
  - Google calendars (with or without Google Workspace) need the box's Google app saved once under Settings > Advanced > Your own apps at Microsoft, Google and GitHub > Google, and the redirect address shown there (with **Copy**) entered in the Google app. An app in Testing ends each sign-in after 7 days: publish it, or add each person as a test user.
  - A Google calendar connects only through the Google account of your own sign-in address; another address is refused before any sign-in.
  - When Google refuses, the dialog names the cause and the one step that fixes it.
- wrong today:
  - use/calendars.mdx:71 "Microsoft 365 calendars: coming soon ... Google calendars work only when your administrator has set up the Google sign-in for the company once" (master: Microsoft 365 works through the Truchsess app; Google needs the box's own Google app, no company Google domain)
  - use/calendars.mdx:59 "Google is not set up on this box yet. Your administrator sets it up once." (the line now names where the app is saved)
  - settings/advanced/apps.mdx:25 "Google Workspace needs your own app: your IT makes it once in the Google admin console."; :30 redirect address only inside "How to set this up" (now in sight with Copy)
  - also stale, from before this batch: use/calendars.mdx:29-33 (Your account > Your connections, Add calendar, Apple iCloud / Another calendar); master has Connections > My connections, **Add a calendar**, address first (html:5636, :5741, :24898)
- master check: company_os_mail_connections.py:181-191 (calendar_ready: Microsoft via the Truchsess app), html:5212 (Google hint), html:5217-5218 (redirect with Copy), html:25680, html:25705-25707 (own-address rule), html:26324 (Testing, 7 days).

### #478 RUN2: striped layout and udev | n/a | internal

### #459 CH1: an answer shows once | settings-other (Chat) | MISSING
- pages: use/follow-a-run.mdx (:56), use/start-a-task.mdx (:42)
- what the docs must say: an answer shows once; a result file that only repeats it is not shown again; a report or list that says more than the answer shows under it (as does a result waiting for its owner's check).

### #467 AI1c-1: AI month on the store's ledger, carried top-up, top-up card | ai-allowance-topups | MISSING
- pages: settings/ai.mdx (:29-59), admin/budget.mdx
- what the docs must say:
  - Only once Old School turns the ledger on for a box (off by default on master): the AI page shows the month from the store's numbers, any top-up left from earlier months, and the offered top-ups. Buying needs the card's **Yes, top up**; the card shows the price, that it comes on the next invoice, and the lapse rule.
  - A top-up stays until used; when the contract ends an unused top-up lapses and is not refunded. This wording is a draft until the lawyer checks the terms: mark it so or wait.
  - No answer from the store: "The box got no answer from the store, so the top-up may already have gone through. Press Yes, top up again in a few minutes: it is not bought twice."
  - Until the ledger is on, the existing "Ask for more credit" / "Request top-up" pages stay as they are.
- master check: services/faivr-marketplace/nixos/company-os-marketplace.nix:449 (COMPANY_OS_AI_LEDGER=false); services/faivr-marketplace/app/company_os_store.py:1035; html:4510, html:14097.

### #481 RUN5: fourth runner | n/a | internal

### #469 EGR1: no shared internet list; GitHub only through the box's gate | privacy | WRONG
- pages: admin/agent-rules.mdx, admin/packages.mdx (:172 label), admin/connections.mdx
- what the docs must say:
  - An agent reaches only the websites approved for it at install (its own answers and named hosts); the old list of addresses every agent could reach is gone.
  - Agents reach GitHub only through the box's GitHub connection (Settings > Advanced > Connections), for the repositories they were given; a GitHub address is never accepted as an agent's own website (refused at install).
- wrong today: admin/agent-rules.mdx:43 "on a short fixed list of hosts (the AI providers, GitHub and a few software package sites), plus the exact hosts it was given"
- master check: the permission label is unchanged, "Reach the internet addresses your company allows" (company_os_packages.py:107); its meaning is now "its own approved domains only".

### #482 WA1b: WhatsApp relay for Embedded Signup v5 | mail-penn | internal
- Relay and runbook work at Old School; WhatsApp is not available to users (Connections shows "My WhatsApp: Not available yet", html:5745). If anything, not-yet.mdx could list WhatsApp; do not document it as available.

### #476 DIS1: a disabled person's routines and tasks stop | people-accounts | MISSING
- pages: admin/users.mdx (:68-73 Enable, :60-66 Remove, :98 Disabled state), settings/people.mdx (:43-44)
- what the docs must say:
  - A disabled person's routines pause ("Paused: access turned off on <date>.") and their waiting and running tasks stop with one line. **Enable** (Let the person sign in again) lets them sign in again; their routines stay paused until someone turns them on. Removing a person stops their work the same way.
  - A person who has not accepted the Terms (or a newer version) has their routines and waiting tasks wait until they accept; nothing is lost.
  - There is still no Disable button in the portal (only Enable for a person disabled earlier), so describe the paused routines from the Enable side.
- master check: company_os_routines_view.py:159; html:26644-26648 (only enable in the page; no disable action); py:15370 (the disable route exists on the server only).

### #486 RUN6: local smoke in three legs | n/a | internal

### #487 WA1 runbook | mail-penn | internal
- Old School's one-day WhatsApp test runbook; nothing for users.

### #490 RUN7: spine test limit | n/a | internal

### #491 EGR1b: gate test waits for the relay | n/a | internal

### #458 AI1a: answer-size caps, true OpenRouter error lines, safety retention | privacy | MISSING
- pages: admin/ai-providers-and-lanes.mdx (:76-77 data rule table), admin/agent-ai.mdx (:55), admin/budget.mdx (:80-85)
- what the docs must say:
  - "Never kept, never trained on": an AI endpoint that keeps data for abuse checks (for example Google's Vertex for Gemini) does not meet this rule.
  - Every AI call asks for at most 16,000 tokens of answer (32,000 for the strongest, long-work lane), so the provider does not reserve credit for answers nobody needs.
  - Error lines are now true: "refused" only for a refused key; a key with no credit says "no credit left"; a too-large answer request pauses nothing.

### #493 WA2a: WhatsApp relay keys and the fetcher | mail-penn | internal
- WhatsApp is not available to users yet. "Removing a person disconnects their WhatsApp numbers" and the relay keys belong in the docs only once WhatsApp ships.

### #466 MEM7: a Chat question stops after 12 steps | memory | MISSING
- pages: use/start-a-task.mdx, use/follow-a-run.mdx
- what the docs must say: a question asked in Chat takes at most 12 steps; then the answer ends "I stopped looking after 12 steps. Say 'go on' and I continue as a task." Saying "go on" right after continues it as a task. Chat answers from memory first, answers in the language of your message, and says "I don't know" when nothing answers a plain question.
- master check: spine company_os_agent_tools.py:228.

### #495 CN1b: a connect's return finishes in the same sign-in | calendar | MISSING
- pages: use/calendars.mdx, use/email.mdx (If it does not work)
- what the docs must say: if the box says "This sign-in was started by someone else or in another session. Start again with Connect.", sign in again on the box and press Connect once more.
- master check: company_os_mail_connections.py:620.

### #494 WA2a2: WhatsApp relay findings and Cloudflare User-Agent | mail-penn | internal
- Relay and test tool only; WhatsApp not available to users.

### #496 MEM10: memory card shows one state and names the approver | memory | MISSING
- pages: use/what-truchsess-learned.mdx
- what the docs must say (minor): a decided memory card names the person who decided (not their address); "Remember for the company: ...", "Please remember that ...", "Merke dir: ..." are taken as something to remember; a title or name in other words than yours is left out of the proposal instead of refusing it.

### #497 KEEP1: test ISO download; Prepare for shipping refuses a test image | installer | internal
- Old School's preparation and CI only; not in the customer manual.

### #471 TRF1: Truchsess asks before a web read once outside text is in the conversation | truchsess-operator | MISSING
- pages: agents/truchsess.mdx, use/ask-truchsess.mdx (needs a section on what Truchsess does with the web and commands; neither page covers it)
- what the docs must say:
  - Once a conversation with Truchsess contains outside text (a mail, a web page, an agent's result, a document), he asks before each web read: the card shows the exact address or search words. The person in the conversation answers, a member too; tap Yes or No (a spoken yes does not count). One Yes allows exactly that one read; a new address needs a new Yes.
  - His commands then run without the network unless someone says Yes to that exact command, even when Ask first is off. A new conversation starts without the outside text.
- master check: html:7574 ("Because this conversation contains text from outside ..., Truchsess asks before every change. A new conversation starts without it."), html:7535-7536 (Ask first on/off notes), company_os_operator_tools.py:201-208.

### #464 HO2: an approved hand-off comes back into the conversation | plans-handoffs | MISSING
- pages: use/approvals-and-checks.mdx (:53-58 "Decide a held hand-off"), use/follow-a-run.mdx (:105-117)
- what the docs must say:
  - When you approve a held hand-off after the agent has answered, the agent waits ("Ivy is working on it since 15:52"), then gives one new answer with the result; the earlier answer is folded as replaced. On a No it says once what it can do without that agent. After 7 days without a result it says the other agent did not finish.
  - Each decided approval on a task card names the person and the time ("Approved by Bernd · 15:52"); members see the name, never the address.

## Pages wrong today

Worst first (worst = a first-week administrator follows it and fails or is misled).

1. use/calendars.mdx:71 and :59, settings/advanced/apps.mdx:25 and :30. They tell the administrator that Google calendars need a company Google sign-in made in the Google admin console, and that Microsoft 365 calendars are "coming soon". On master any Google calendar (with or without Workspace) works once the box's own Google app is saved with the redirect address shown there, and Microsoft 365 calendars work through the Truchsess app. use/calendars.mdx:29-33 also describes the old Your account flow. (#475)
2. use/ask-truchsess.mdx:7, :20, :58, :68-69, :81-87, :100 and agents/truchsess.mdx:9, :18, :49, :57-61, :74. They say that with the AI off or out of budget, Truchsess searches the manual (a **Search** button, "Found on the box without AI"), and that he changes nothing. On master he gives one plain line and no answer when switched off, and he offers Yes cards that make the change. An administrator who switches him off to save money expecting free answers from the manual gets none. The master setting text html:20060 repeats the old claim. (#451, #471)
3. admin/packages.mdx:195, :196, :199. They say to add a product first and to connect GitHub before installing, and that Install stays greyed until every question is answered. On master **New product…** and **None for now** let the install go ahead and wait for the answer. (#448)
4. settings/updates.mdx:31. It says **Connect to the store again** with a support code shows whenever the store cannot be reached. On master it shows only when the store refused the box. In an outage the box tries again by itself, and asking support for a new code would not help: it gives the box a new identity at the store. (#448)
5. admin/agent-rules.mdx:43. It says every agent with "Reach the internet addresses your company allows" also reaches the AI providers, GitHub and software package sites. That shared list is gone. GitHub works only through the box's connection for the agent's own repositories, so an agent expected to reach GitHub or a package site this way is refused. (#469)
6. admin/product-rules.mdx:89, :100-101, :118 and admin/connections.mdx:73. They say every task needs the rules (a plain question now starts without them; a task while GitHub is down runs read-only from the kept copy) and put Refresh only on the agent's card (now also on Connections > Company connections and at every repository question). (#448)
7. use/attach-files.mdx:7, :56, :73, :92; use/start-a-task.mdx:82, :87; troubleshooting.mdx:77, :80. They say agents cannot see pictures, quote an old line about pictures, and list the accepted formats without .zip. (#448, #447)
8. agents/company-mail.mdx:76. The "Prepared at" line has the old wording, and the page does not say the line disappears after 4 hours. (#461)

Also seen while checking (outside the wrong lines above, from earlier releases): the menu entry the docs call **Agents** is labelled **Team** on master (html:3609, html:4157), and the ability card's take-back text still says "Agents > {agent} > What it may do" (company_os_abilities.py:43).

