export const studioJournal = [
  {
    slug: "why-we-built-solvyn7",
    title: "Why We Built SOLVYN7",
    format: "Blog",
    category: "Studio Notes",
    categories: ["Brand & Culture", "Products"],
    artwork: "column",
    published: "2026-11-25",
    topics: ["Workup", "Studio Practice", "Client Partnerships"],
    excerpt: "Why we build our own products alongside client work, and what we want both kinds of software to do well.",
    body: `SOLVYN7 is an independent software product studio. We build software we plan to operate ourselves, and we help founders and small teams ship their own. Both kinds of work start with the same question: what is someone trying to do, and where does their current workflow slow them down?

## Build around a decision people already make

Workup starts with a decision freelancers face repeatedly: which opportunities are worth pursuing? A promising listing can still be the wrong fit once you look at the budget, the skills the client needs, or the contract terms. Workup is designed to gather opportunities in one place and show the reasons behind a match, so freelancers can decide where to spend their time. Check the [Workup portfolio entry](/products#workup) for current availability.

That example also explains how we choose product ideas. We look for a decision someone makes often enough that making it a little clearer will matter. A narrow first release gives us something specific to evaluate and improve.

## Make client work easy to follow and own

On client projects, we agree on scope, price, and milestones in writing. We share working software along the way so a team can react while changes are still manageable. At handoff, the client should have the code, designs, accounts, and documentation they need to keep going with their own team.

## Why we chose to build and operate our own software

The decisions a product team makes look different after release. During design, a field may seem optional because it rarely comes up in a walkthrough. Once people use the product, an empty field might prevent them from deciding what to do. During development, a deployment may feel straightforward because one person knows the entire setup. When someone else needs to ship a fix, the missing steps become obvious. Operating our own products keeps us close to those consequences.

That matters because feedback is easy to misread from a distance. A person who asks for an extra filter might be telling us that the default results are cluttered. Someone who requests a daily email might be trying to avoid opening a tool at the wrong time. In each case, building the requested feature immediately can leave the underlying problem in place. When we can see how work actually happens, we have a better chance of deciding whether to add a control, change a default, or leave the workflow alone.

There’s also a discipline in owning what we release. A new feature adds work every time someone needs help using it, every time we explain it, and every time we change the code around it. That cost is easy to accept when the feature addresses something people repeatedly struggle with. It’s harder to justify when the benefit fits only one scenario no one has seen outside a demo. We want the portfolio to grow at a pace that lets us stay accountable to the people using it.

## The moment Workup is designed around

Picture a freelancer opening a listing for a project that sounds promising. The title mentions a skill they have. The description reveals an unfamiliar framework, the start date overlaps with another contract, and the budget is stated as a range without much context. Which facts belong at the top of the page? Which should a match explanation call out? What can the freelancer reasonably conclude without opening three more tabs?

Those are the questions behind Workup. Collecting opportunities in one place is useful on its own, but the harder part is helping someone make sense of what they’re seeing. We want the inbox to make it easier to find the details that matter and to see why a lead matched. A match reason should be concrete enough to check against the listing or the person’s preferences. If the available information is incomplete, the design should show that uncertainty so the freelancer can decide what to do next.

People also have different ideas of a good fit. A client’s industry may matter a lot to one freelancer and very little to another. One person might take a short engagement between longer contracts, while another needs something ongoing. A useful inbox has to leave room for those preferences. The person deciding whether to pursue the work has context the software may never have.

That’s the sort of product problem we like. We can look at a particular moment, make an explicit design choice, and ask whether the result helps. If a freelancer can skim a lead, understand the match, and decide whether to investigate, we have a meaningful starting point. More listings, more settings, or a more elaborate dashboard should earn their place by improving that experience.

## How we know an idea is ready for a closer look

We look for signs that a problem is already costing someone time or attention. They might have a spreadsheet they update every Monday, a set of saved searches they visit in the same order, or a checklist they’ve learned to keep beside the app. These habits tell us what the work demands, including details an interview response might leave out. They also help us see what people already do successfully and should be able to keep doing.

From there, we describe a useful outcome in terms someone could observe. A person finds a saved item after returning to the inbox. A teammate understands why a record needs attention without asking the person who entered it. A client can review a build and tell which changes are included. These outcomes give a team something practical to discuss before drawing screens or estimating a feature.

We also look for the trade-off that would make a product unhelpful. An inbox that requires too much setup before showing anything useful can feel like work in its own right. A recommendation that sounds precise without showing its reasoning asks for more trust than it’s earned. A shortcut that creates confusion for the next person in the process can simply move the work to a different desk. Identifying one or two of these risks early makes the first version more realistic.

A narrow release gives us a way to learn. We can observe a single workflow, fix points of confusion, and decide what to improve next. If the first version tries to serve every adjacent use case, every review produces a different kind of feedback. It becomes harder to explain what the product is for and which change would make it more useful.

## What a client should be able to see during a build

The habits we rely on for our own work show up in the way we work with clients. A written scope should explain what someone will be able to do, what the team will deliver, and when decisions need to be made. A fixed price is most helpful when everyone has the same understanding of the work it covers. If a new request changes the scope, we can look at the effect on effort, price, and timing together.

A working review is where vague agreement becomes concrete. A founder might be comfortable with a prototype until they try it on a phone while walking between meetings. An internal team might ask for a bulk action only after seeing how records accumulate. It’s easier to have those conversations around a build people can use than around a long list of requirements. We try to make reviews small enough that a client can give specific feedback and see what happened to it in the next build.

We also want a client to be able to tell what’s settled and what still needs a decision. After a review, the useful record is short: what changed, what we agreed on, what remains open, and who owns the next step. That gives everyone a common place to look when priorities change or someone new joins the conversation.

There will still be surprises. An integration may expose less data than expected. A workflow may depend on a manual step no one thought to mention. The studio’s job in those moments is to describe what we found, show which parts of the plan it affects, and give the client a decision they can actually make. Raising a constraint early leaves more room to respond to it.

## What ownership should feel like after handoff

Ownership is easy to promise and easy to make impractical. Receiving source code helps only if the team can access the repository, run the application, and understand where the live deployment comes from. Being told an account belongs to the business helps only if someone at the business has the access needed to manage it. The people taking over should know which services the project depends on and what they need to do when something changes.

We plan for these questions while building. Access can be verified before launch. Documentation can explain a process the team already ran instead of describing an idealized version months later. Where practical, the person receiving the project can run a task while the delivery team is available to answer questions. That’s a good way to discover hidden assumptions in a set of instructions.

There’s a product benefit here, too. A client with clear ownership can make sensible improvements as they learn. They can fix a broken link, update an integration, or brief a new developer without needing to reconstruct every choice from scratch. The handoff should make improvements easier to start, even if the studio remains involved.

## What we’ll make useful in the Journal

The easiest updates to write are often the least useful to read. A message that says we’re excited about a new feature tells readers very little about who needs it or how to use it. When we share a product update, we want to explain the problem it addresses, what changed, and what someone should expect when they try it. When we write about a process, we want a reader to come away with something they can use on their own project.

That’s also how we want to talk about Workup. Its current availability belongs in the portfolio, where readers can check it directly. In the Journal, we can spend more time on questions that stay useful as the product evolves: what a match explanation needs to say, how freelancers tell a promising listing from a poor fit, and where a tool can make that decision easier. The distinction lets readers find the current status quickly and gives us room to explain the thinking in more depth.

If a reader is considering working with SOLVYN7, we want the Journal to help them decide whether our approach makes sense for their team. A team that needs a clearly scoped first release may want to know how we handle requirements, feedback, and ownership. A team still exploring an idea may benefit more from clarifying the workflow before asking for an estimate. Both are useful things to learn early.

## Share what we learn along the way

The Journal is where we’ll explain decisions behind the work, describe what’s available, and share practices other teams can apply. If you’re deciding how much to put in a first release, start with our [guide to scoping one](/journal/how-to-scope-a-first-release).`,
  },
  {
    slug: "how-to-scope-a-first-release",
    title: "How To Scope a First Software Release",
    format: "Article",
    category: "Product Development",
    categories: ["Delivery & Operations"],
    artwork: "compass",
    published: "2026-11-25",
    topics: ["Scope Planning", "Product Design", "Handoff"],
    excerpt: "A practical guide to choosing the first workflow, defining what counts as done, and planning a handoff your team can use.",
    body: `A first release should help a specific person finish a specific job. At SOLVYN7, we use the steps below to turn an idea into a written scope a founder and a delivery team can review together.

## Write down one complete workflow

Describe who starts the workflow, what they already know, and what they need to accomplish. For a freelance lead inbox, the workflow might be: open the inbox, inspect a suggested opportunity and its match reasons, then save or dismiss it. Walk through the empty inbox, missing information, and failed requests as well. Those moments often determine whether someone can actually finish the job.

## Make “done” observable

Turn the workflow into checks a reviewer can run. For example: a user can see why a lead matched, distinguish missing information from a mismatch, and find a saved lead again after signing back in. Put these checks next to the deliverables, owners, and review dates. Keep later ideas in a separate list so everyone can see which decisions belong to the first release.

## Start with the evidence you already have

A first-release conversation usually begins with a list of features. Take ten minutes to ask where the list came from. Which items came from a person doing the work today? Which came from a sales conversation? Which are guesses about what a mature product will eventually need? Write down the source of each important assumption. The source gives the team a way to decide what can be built with confidence and what needs a short investigation.

Existing workarounds can be more informative than a requirements document. If people have a spreadsheet, ask them to walk through the last time they entered a row. Watch what they copy from other tools, what they ignore, and which fields they need to ask someone else about. If they use a manual checklist, ask which steps they skip when they’re busy and why. Keep the useful parts of the current process visible while considering what the new software should change.

Capture evidence in a form that can be reviewed. For example, “people want better filtering” is an interpretation. “When reviewing a listing, the freelancer checks whether the required stack and start date fit before looking at the rate” describes something a teammate can investigate further. If you can’t verify a statement yet, record it as an assumption and give someone a specific question to answer.

## Choose the user and the boundaries

A product can eventually serve more than one role. For the first release, decide whose workflow gives you the best chance to learn. In an example lead inbox, the primary user might be an independent freelancer choosing which contracts to review. A studio owner assigning deals to teammates may have related needs, but the second workflow adds collaboration, assignment, and permissions. Treating both roles as the same audience makes scope difficult to defend when requests start arriving.

Then decide where the workflow starts and ends. For the freelancer, it could start when they open a shortlist and end when they’ve saved or dismissed a lead they understand. Applying, tracking replies, and preparing proposals could be useful follow-up work. Each can have a specific reason for being deferred. Write those reasons down so that reopened scope discussions can start from the actual trade-off.

Describe the experience at the handoff points, too. If the software depends on data an outside source provides, find out which fields can be absent. If the user moves from the inbox to an external listing, decide what context needs to stay visible when they come back. Boundaries are part of the journey, and uncertainty about them can cause more work than the central screen.

## Decide what can make the release unusable

Once the happy path is visible, walk through it again with awkward inputs. What does a new user see if there are no leads? What happens when a listing disappears, the budget is unknown, or one data source is temporarily unavailable? How will users tell whether a save succeeded? You don’t need an elaborate handling strategy for every edge case. You do need an explicit decision about the ones that stop people from finishing the work.

Permissions and basic safeguards belong in this conversation. Note which actions are public, which need a signed-in user, and what needs to be kept private. Decide what information is necessary for the workflow and how a person can correct or remove it. Where losing data would disrupt work, identify how the team would spot and recover from the problem. A first release is small enough that these questions can often be answered simply, especially if they come up before implementation.

Take the same approach to dependencies. A paid service, approval for a platform account, data access, or a client review can all affect the release date. Record what you need, who owns it, and when it must be available. If the uncertainty is significant, plan a short check early. Discovering that an integration lacks a required capability after design and development have already assumed it will often mean reworking more than the integration.

## Write a scope someone can review quickly

Open the scope with the intended user and outcome. Follow with the workflow, acceptance checks, and a list of exclusions or assumptions. Use the project’s own language. A founder should be able to read the document and see what their customer will get. A designer or developer should be able to read it and identify the questions they still need answered.

Give each acceptance check a clear setup, action, and result. A useful check might be: when a lead has no published budget, opening it shows that the budget is unavailable and still lets the freelancer review the other match reasons. Another might be: after saving a lead and signing back in, the person can find it in the saved list. A review session can run those checks and use the outcomes to decide whether the release is ready.

Record trade-offs where they matter. Suppose a team can either support two lead sources with predictable fields or attempt a wider feed with inconsistent detail. Describe which option you’re choosing, why it serves the first workflow, and what evidence would justify revisiting it. Good notes save time when someone asks later why a feature or source was left out.

Keep the document small enough to maintain. A scope that becomes stale after the first review stops helping the team. Give someone the job of updating it when decisions change. If you have separate design files and a task tracker, link to the relevant work and keep the release decision in one place that everyone knows to check.

## Use reviews to test decisions

Show the workflow before polishing every screen. A rough version can reveal whether people understand where to start, whether they see the information they need, and whether the steps fit their existing work. Give the reviewer a task and observe what they do. Sometimes the most useful insight comes from what the person overlooks or expects to happen automatically.

Review feedback against the release outcome. A comment such as “I want more lead sources” may come from a person who saw too few relevant results. Ask which kinds of leads they expected and how they would tell whether the feed improved. An answer about quality or freshness may point toward an improvement in the current data instead of another integration. If the suggestion affects a different audience or workflow, write it down for a later decision.

Agree how changes will be approved. If feedback uncovers a missing requirement that belongs in the original outcome, the team can revise the build and its checks. If a request expands the release, discuss the timing and budget impact before committing. A short written decision gives the people doing the work something they can reference when priorities start competing.

## Make a small launch plan before the work is finished

Choose who will use the release first and what you need to learn from them. In an internal tool, that could be the people who handle the workflow most often. In a customer product, it might be a group whose needs match the workflow you scoped. Give them an obvious way to report a problem and a clear expectation of how quickly someone will look at it.

Decide how you’ll evaluate the first release using observations that relate to the outcome. For an inbox, you might ask whether people could understand a match, whether they found a promising lead, and what additional information they needed before deciding what to do. A small number of detailed conversations can explain issues early metrics might only hint at.

Work through what happens if the release goes wrong. Who can pause an integration? Where are errors visible? Which changes can be reversed without losing user data? The plan can be short, but it should be specific enough that the person responsible can act. Test the pieces most likely to matter while the team that built them is still available.

## Verify that someone else can take over

A handoff is easiest to judge when the receiving person tries using it. Ask a teammate to open the repository, run the app, and follow the instructions for a routine change or deployment. If they need to message the original developer for a missing step, fix the instructions while everyone is there. This exercise can surface account access, undocumented environment settings, or dependencies that exist only on one machine.

Make a simple inventory of the assets the team needs to own. Include the code and design files, hosting or deployment account, relevant domains, integrations, and a way to find the documentation and decisions. Identify the person or team responsible for each account. Keep sensitive credentials in the agreed password or secrets manager and document where access is requested.

End the handoff with a short backlog of known limitations and possible improvements. Describe why each item was deferred and under what conditions you’d reconsider it. This gives the next team a starting point while leaving room for what they learn after release. Over time, their evidence should change the backlog. The first release should give them enough of a working product to collect that evidence.

## Review working software and plan the handoff

Review a working build before all the screens are finished. Ask someone to complete the workflow and watch where they hesitate or need clarification. Then set aside time to verify the handoff: repository access, deployment and account ownership, and instructions for running and updating the software.

A useful first brief can fit on one page. Include the user, the workflow, three to five acceptance checks, and any deadline or integration the team needs to plan around. See the [SOLVYN7 process](/process) or [share a project brief](/start) if you’d like to scope the work together.`,
  },
] as const;
