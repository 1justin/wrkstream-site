# LinkedIn posts for the WRKSTREAM company page, one per Insights article,
# dated to the article's publish day. build.py renders each post's visual into
# public/social/linkedin/ and writes posts.json and a review page.
#
# Voice: "we" and "us". No em dashes, no hashtags, no emoji. Each post ends
# with the article link, which build.py adds from the slug.
#
# visual types: None (text only), poll, list, table, bars, quote, stat,
# versus, doc, carousel. Themes: paper, white, ink, blue.

POSTS = [
    dict(date='2026-12-18', time='09:10', slug='crm-vs-ams-insurance-agency',
         text="""Do you need a CRM if you already have an agency management system?

We ask agency owners three questions. If you can answer all three from one screen in under a minute, your AMS is doing the job and you can keep your money.

If answering means opening a spreadsheet, searching an inbox or walking over to a producer’s desk, that gap is what a CRM is for.

The three questions are in the image. The article covers who should own which piece of information, and what running two systems costs.""",
         visual=dict(type='list', theme='paper', kicker='Insurance agencies', title='Three questions that tell you whether you need a CRM',
                     items=[('Which prospects did you quote in the last 30 days that haven’t answered?', ''),
                            ('Which commercial accounts renew in the next 90 days, and who has started on each?', ''),
                            ('Who are you supposed to call today?', '')],
                     foot='One screen, under a minute: your AMS is enough.')),

    dict(date='2026-12-21', time='08:40', slug='best-crm-independent-insurance-agencies',
         text="""Most CRM comparisons for insurance agencies start with the monthly price. We think that’s the last thing to compare.

Look first at what the CRM does all day, what it connects to and who owns the company that makes it. An owner who was just acquired has different plans for the product than a founder who still answers support email.

We build one of the CRMs on our list, HarborIQ, so read it knowing that. We’ve also said which agencies we’d send to AgencyZoom or GoHighLevel instead of to us, and why.

Seven options, with the owner of each company named.""",
         visual=None),

    dict(date='2026-12-23', time='10:05', slug='hawksoft-vs-ezlynx-vs-applied-epic',
         text="""A demo shows you what the vendor wants you to see. A scorecard shows you what you need to know.

When an agency compares HawkSoft, EZLynx and Applied Epic, we suggest running the same six tests in every demo, with a sample account of your own, and then running them in the system you have today. Sometimes the system you have wins.

The chart shows how we’d weight the six. Quoting with your own carriers counts most, because that’s where your team spends its day.

The full comparison, with what each vendor publishes about itself, is in the article.""",
         visual=dict(type='bars', theme='white', kicker='AMS demos', title='Six tests to run in every demo, and how much each should count',
                     unit='%', bars=[('Quote a new household with your carriers', 25), ('Process a commercial change', 20),
                                     ('Work a renewal', 15), ('Connect your CRM and website', 15),
                                     ('Move your existing data', 15), ('Compare total cost', 10)],
                     note='Weights are our suggestion. Change them to fit your book.')),

    dict(date='2026-12-25', time='09:30', slug='seo-ai-search-insurance-agencies',
         text="""If your agency writes contractors, food trucks and flood, does your website have a page for each?

Search engines and AI assistants both answer a question by finding the page that matches it most closely. A single “Commercial Insurance” page can’t match forty different questions.

So the first step in getting found is plain: one page for each thing you want to be found for, written in the words a customer would use.

The article also covers how to make sure Google, Bing and OpenAI’s crawler can read the site, and a one-hour check you can run yourself.""",
         visual=dict(type='quote', theme='blue', text='Write one page for each thing you want to be found for.',
                     sub='In the words a customer would use.')),

    dict(date='2026-12-28', time='08:50', slug='insurance-agency-website-leads',
         text="""Try this before the year ends.

Open your agency’s website on your phone. Fill in the quote form as if you were a stranger. Then start a timer and see how long it takes for someone at your agency to notice.

When an agency tells us its website doesn’t generate leads, the site usually looks fine. The request is the problem. It lands in a shared inbox, or in spam, or with a producer who left in March.

We wrote up the five things to check, in order, and how to tell when the website isn’t the problem at all.""",
         visual=None),

    dict(date='2026-12-30', time='09:45', slug='build-vs-buy-software',
         text="""AI has made it cheap to build your own software. That makes the old build-or-buy question harder, because “we can” is now true much more often.

The question we’d ask first: what happens if it’s down for a week?

If you lose revenue or break a promise to a customer, buy it and let a vendor carry the pager. If it’s only annoying, building may be the better call.

Five questions that sort most projects are in the image. The article adds a middle path, where your team prototypes and a partner builds the version that has to hold up.""",
         visual=dict(type='versus', theme='ink', title='Build it or buy it?',
                     left=('Buy it when', ['It exists and does 80% of what you need', 'A week of downtime costs you revenue', 'It holds customer or financial records', 'It connects to three or more systems']),
                     right=('Build it when', ['Nothing on the market fits what makes you different', 'A week of downtime is only annoying', 'It holds notes, drafts and reports', 'A named person has time set aside to fix it']))),

    dict(date='2027-01-01', time='10:15', slug='outside-ai-advisor-mid-market',
         text="""If AI is on your company’s list for 2027, expect four departments to want four different things from it.

All four are reasonable. That’s why the decision stalls. Nobody inside the company can rank the projects without also ranking their colleagues.

An outside advisor has no department to protect. The useful question we bring is how each project grows the business, and we can ask it without anyone wondering whose budget we’re after.

The article includes a real example, and the cases where a company doesn’t need us.""",
         visual=dict(type='list', theme='white', kicker='AI projects', title='What each department is protecting',
                     items=[('IT', 'Control over what runs on the network'), ('Finance', 'A number it can budget'),
                            ('Operations', 'Its own problem solved first'), ('Leadership', 'An AI strategy to show the board')],
                     foot='All four are reasonable. That’s why the decision stalls.')),

    dict(date='2027-01-04', time='08:35', slug='ams-migration-timeline-data',
         text="""How long does it take to change agency management systems? We went looking for published answers, and they run from a few weeks to a year.

The spread makes sense once you see what’s being counted. Moving the data is the short part. Getting a team back to full speed, with notes, attachments and history where they expect them, is the long part.

Before you cancel the old system, open ten long-standing accounts in both and compare the notes. Notes and activity history are where gaps tend to show up first.

Sources for every figure are in the article.""",
         visual=dict(type='table', theme='paper', kicker='Changing your AMS', title='Published timelines run from a few weeks to a year',
                     cols=['Source', 'What it says'],
                     rows=[['EZLynx', 'Most teams up and running within a few weeks'], ['HawkSoft', 'Four to six weeks on average'],
                           ['Vertafore', 'About three months on average'], ['Kite Technology Group', 'Six to twelve months for Applied Epic']],
                     foot='Vendor and consultancy statements, quoted in the article.')),

    dict(date='2027-01-06', time='09:20', slug='insurance-agency-website-2027',
         text="""What does an insurance agency website need this year? We’d put five things ahead of a redesign.

None of them is a new look. An agency site can be plain and still bring in business, as long as a real person is visible on it, it loads fast on a phone and a form submission reaches somebody.

Swipe through for the five. The article ends with a 30-minute check you can run on your own site.""",
         visual=dict(type='carousel', theme='white', title='What an insurance agency website needs in 2027', sub='Five things that matter more than a redesign',
                     slides=[('Put real people on video', 'A 60-second clip of a producer explaining who they help, shot on a phone, does more than a stock photo.'),
                             ('Make it fast on a phone', 'Many visitors arrive on one. Test your own site on cellular data, away from the office Wi-Fi.'),
                             ('Connect the forms to your systems', 'A quote request should arrive in your CRM as a record with an owner. An email to a shared inbox gets lost.'),
                             ('Count leads', 'Set up analytics that tell you how many inquiries came in and from which page.'),
                             ('Write for AI assistants too', 'Short, direct answers to real questions are what search engines and assistants quote.')],
                     closing='Run the 30-minute check on your own site.')),

    dict(date='2027-01-08', time='09:55', slug='ai-insurance-agency-daily-work',
         text="""A question for agency owners and staff: where is your agency with AI right now?

We’re asking because a common answer is “a few people use it and nobody has talked about it.” That’s the riskiest spot to be in, and it’s the easiest one to fix.

Our view is that AI is good for drafts, summaries and lookups, and that a licensed person stays responsible for anything that describes coverage or goes to a client.

Vote below. The article lists ten daily tasks and what a person still checks on each.""",
         visual=dict(type='poll', question='Where is your agency with AI right now?',
                     options=['Not using it', 'A few people, informally', 'Approved tools, no policy', 'Tools and a written policy'])),

    dict(date='2027-01-11', time='08:45', slug='business-video-types',
         text="""If your business hasn’t made a video yet, the first one should cost nothing.

Hold up your phone and answer one question a customer asked you this week. That’s the whole production. People want to see who they’d be dealing with, and a polished brand film tells them less about that than thirty seconds of you talking.

From there you can add the other kinds as you get comfortable. We’ve listed five, in the order we’d try them, with what each is good for.""",
         visual=dict(type='list', theme='ink', kicker='Business video', title='Five kinds of video, in the order we’d try them',
                     items=[('The selfie video', 'You, your phone, one customer question'), ('The customer story', 'Ask a happy customer to talk'),
                            ('The screen recording', 'Show the product or the process'), ('The video essay', 'A bigger idea, written first'),
                            ('The crew shoot', 'For the one video that has to last')])),

    dict(date='2027-01-13', time='10:20', slug='video-equipment-small-business',
         text="""Viewers will forgive a shaky picture. They won’t sit through bad sound.

So if you have a small budget for video, we’d spend it on a microphone before a camera, a light or software. The phone in your pocket already shoots better video than most people need.

A window in front of you handles the lighting. A tripod at eye level handles the rest.

The article covers three levels of kit, which microphone suits how you shoot, and a short checklist to run before you press record.""",
         visual=None),

    dict(date='2027-01-15', time='09:05', slug='carrier-appetite-tracking',
         text="""Carrier appetite changes by email, by bulletin and in a passing comment from a marketing rep. Most agencies keep track of it in people’s heads.

We’d keep one shared record instead, and the two columns that matter most are the ones people skip: where the information came from, and the date somebody last checked it.

An appetite note without a source and a date is a rumor. With them, a new producer can trust it, and anyone can see when it’s gone stale.

The image shows the columns we’d use. The article covers the free lookup tools and a routine that keeps the record current.""",
         visual=dict(type='table', theme='white', kicker='Carrier appetite', title='Eight columns for an appetite record your team can trust',
                     cols=['Column', 'Example'],
                     rows=[['Carrier', 'Carrier A'], ['Line and class', 'BOP, restaurants without a bar'], ['States', 'IL, IN, WI'],
                           ['Position', 'Target, acceptable, restricted or closed'], ['Conditions', 'Minimum premium, years in business'],
                           ['Source', '2027 small commercial guide, page 14'], ['Date checked', 'January 12, 2027'], ['Owner', 'The person responsible for this carrier']],
                     foot='Source and date are the two most people skip.')),

    dict(date='2027-01-18', time='08:55', slug='modernize-agency-technology-without-replacing',
         text="""“We need to replace everything” is usually wrong, and it’s expensive to find that out afterward.

When we look at an agency’s technology, we sort every system into one of three groups. Most land in the first two. The gain tends to come from connecting what the agency already owns, so data is typed once and shows up where it’s needed.

Replacing is for the short list where the answer is clearly yes.

The article walks through how to sort your own systems in a week, starting with a list and some time watching how the work gets done.""",
         visual=dict(type='list', theme='paper', kicker='Agency technology', title='Sort every system into one of three groups',
                     items=[('Keep', 'It works and the team uses it. Leave it alone.'), ('Connect', 'It works, but someone re-types its data elsewhere. Fix the handoff.'),
                            ('Replace', 'It can’t do the job at any setting. This list should be short.')],
                     foot='Replace the fewest you can.')),

    dict(date='2027-01-20', time='09:40', slug='insurance-agency-technology-stack',
         text="""A two-person agency doesn’t need the technology a twenty-person agency runs, and vendors won’t tell you that.

We’d buy for the size you are today. A solo agent needs about six things and can keep prospects in a simple list. A shared pipeline, reporting and automation start to earn their cost once several people need to see the same information.

The table compares the two smallest sizes. The article goes up to nine people and more, and lists what you can leave for later.""",
         visual=dict(type='table', theme='ink', kicker='Independent agencies', title='What you need at two sizes',
                     cols=['Need', 'Solo or two people', 'Three to eight'],
                     rows=[['Phone and text', 'A business line that texts', 'Shared lines, texts logged to the account'],
                           ['Website and forms', 'A simple site with one tested form', 'Forms that create a lead with an owner'],
                           ['Pipeline or CRM', 'A list of prospects and expiration dates', 'A shared pipeline everyone can see'],
                           ['Email and files', 'Business email with two-step sign-in', 'Shared storage with access by role'],
                           ['Carrier information', 'Bookmarks and a contact list', 'A shared directory with appetite notes']],
                     foot='Buy for the size you are.')),

    dict(date='2027-01-22', time='10:10', slug='switch-ams-or-fix-current-setup',
         text="""Before you switch agency management systems, write down every complaint your team has about the current one. Then sort them into three piles.

The first two piles are often bigger than owners expect, and neither one is fixed by switching. You’d carry them into the new system and pay for a migration on top.

The third pile is the real case for a move.

Swipe through for the three piles and a 30-day fix to try first. The article lists five reasons that do justify switching.""",
         visual=dict(type='carousel', theme='paper', title='Switch your AMS, or fix the one you have?', sub='Sort the complaints into three piles first',
                     slides=[('Pile 1: Setup and training', '“I didn’t know it could do that.” “We each enter it a different way.” Fixed by standard procedures, a few hours of training and cleaner data.'),
                             ('Pile 2: A missing connection', '“I type the same client into three places.” Fixed by an integration, an import routine or a second tool beside the AMS.'),
                             ('Pile 3: The system itself', '“It can’t handle commercial lines the way we write them.” This pile is the case for a switch.'),
                             ('Then run a 30-day fix', 'Week 1: call support about your top three complaints. Week 2: agree on one way to do each job. Week 3: everyone follows it. Week 4: rewrite the complaint list.')],
                     closing='If pile 3 is still full after 30 days, switch.')),

    dict(date='2027-01-25', time='08:40', slug='waste-company-technology-assessment',
         text="""A load crosses the scale at a transfer station. How many times does someone type its details before the customer gets an invoice?

Often nobody knows the number, because each re-entry happens at a different desk. The scale house, dispatch, billing and compliance each run their own software, and people fill the gaps between them by hand.

That’s what we look for in a technology assessment. Over three weeks we follow real work from gate to invoice with the people who do it, then hand back a ranked plan: what to connect, what to cancel and what to leave alone.

The article lays out what we look at and what you get at the end.""",
         visual=None),

    dict(date='2027-01-27', time='09:25', slug='insurance-renewal-follow-up-tracking',
         text="""When a renewal gets missed, the expiration date was almost always in the system. Nobody owned it, and nothing prompted anyone to look.

We’d track five things for every renewal. The fourth is the one that changes behavior. “Request loss runs by the 5th” is a step someone can do. “Work on renewal” can sit on a list for six weeks.

The article has a simple calendar to work from and three rules for follow-ups, which are the same problem at a smaller size.""",
         visual=dict(type='list', theme='blue', kicker='Insurance renewals', title='Five fields that keep a renewal from being missed',
                     items=[('Expiration date', 'The clock everything counts back from'), ('Owner', 'One named person'),
                            ('Days out', 'So the nearest dates sort to the top'), ('Next step and due date', 'A step someone can do, with a date'),
                            ('Last contact', 'When someone last spoke with the client')])),

    dict(date='2027-01-29', time='10:00', slug='insurance-agency-ai-policy',
         text="""Your staff are already using AI tools. A long policy won’t be read, so we’d write a short one.

Ours fits on one page and answers five questions: which tools are approved, what information may go into them, who reviews the output, what clients are told and who owns the policy.

A draft you can adapt is in the image. Have your attorney and your E&O carrier read your version before you adopt it. It isn’t legal advice.

The article explains each section and why now is the time to write one.""",
         visual=dict(type='doc', title='Agency AI policy', sub='A one-page starting point',
                     lines=[('Purpose', 'We use AI tools to save time on drafting, summarizing and research.'),
                            ('Approved tools', '[Tool and plan]. Ask [owner] before using anything else for agency work.'),
                            ('Client information', 'Never enter Social Security numbers, license numbers, dates of birth, health or financial details.'),
                            ('Review', 'A licensed staff member reviews anything about coverage, pricing or eligibility.'),
                            ('Honesty', 'If a client asks whether AI was used, tell them.'),
                            ('Problems', 'If information goes somewhere it shouldn’t, tell [owner] the same day.'),
                            ('Owner and review date', '[Name]. Next review: [date].')])),

    dict(date='2027-02-01', time='09:15', slug='senior-living-seo',
         text="""A family looking for senior living rarely searches for a company name. They search for a kind of care in a place: memory care near a parent’s town, assisted living close to a daughter’s house.

So a community gets found when it has a page that matches that search. One page for each community, and one for each level of care it offers, with plain answers to what families ask about cost, visiting and what a day looks like.

A complete Google Business Profile for each location and replies to your reviews do the rest.

We wrote up the five things we’d work on, and how to tell whether they’re working.""",
         visual=dict(type='quote', theme='ink', text='Families search for a level of care in a place. Give each one its own page.',
                     sub='Senior living communities')),

    dict(date='2027-02-03', time='08:50', slug='insurance-pipeline-out-of-spreadsheets',
         text="""Moving an insurance pipeline out of spreadsheets takes about an hour of importing and a lot more of cleaning up first.

Agencies that skip the cleanup end up with a new tool full of the old mess: the same prospect under two producers, three spellings of one carrier, dates in four formats.

We’d do it in five steps. The last is the one people leave out. On the day you move, the spreadsheet becomes read-only and gets renamed ARCHIVE. If people can still edit it, some will, and you’ll have two pipelines within a month.

Swipe through for the steps. The column list is in the article.""",
         visual=dict(type='carousel', theme='ink', title='Move your insurance pipeline out of spreadsheets', sub='Five steps, in order',
                     slides=[('1. Gather every list', 'The prospect spreadsheet, the X-date list, the old export, the contacts in a phone. Count the sources.'),
                             ('2. Agree on the columns', 'One layout for everyone. Keep it short. Every extra column is one more thing nobody fills in.'),
                             ('3. Remove the duplicates', 'Sort by name, phone and email. Keep one row and settle who owns it.'),
                             ('4. Import a small sample', 'Twenty rows that include your messiest cases. Check the dates, the premium and the owner.'),
                             ('5. Retire the spreadsheet', 'Set a date. Make it read-only and rename it ARCHIVE.')],
                     closing='Start with step 1 this week.')),

    dict(date='2027-02-05', time='09:50', slug='hire-csr-or-automate-insurance-agency',
         text="""Your service team is buried. What do you do first?

We’d spend two weeks finding out where the hours go before deciding. A new CSR inherits the process as it is. If the team re-types every client into three systems, the new hire will too.

The opposite mistake is as common: an owner buys automation to avoid a hire, nobody has time to set it up, and the team has one more login.

Tell us which way you’d go. The article has the two-week tally and a worksheet for comparing the costs with your own numbers.""",
         visual=dict(type='poll', question='Your service team is buried. What do you do first?',
                     options=['Hire another CSR', 'Automate the repetitive work', 'Both at the same time', 'Measure for two weeks first'])),

    dict(date='2027-02-08', time='08:35', slug='website-inquiry-to-quoted-account',
         text="""Between a website form and a quote there are five handoffs, and an inquiry can die at any of them.

The third is the easiest to miss. The form works, the alert arrives, and three producers each assume one of the others picked it up.

The fix is dull and it works: every inquiry gets one named owner within minutes, and someone can see the list of inquiries that have no owner.

The table shows where each handoff tends to break. The article adds a response standard to set and four numbers to count each month.""",
         visual=dict(type='table', theme='white', kicker='Website inquiries', title='Five handoffs, and how each one fails',
                     cols=['Step', 'How it fails'],
                     rows=[['1. The form', 'Too many fields, or it breaks on a phone'], ['2. Delivery', 'A shared inbox nobody watches, or spam'],
                           ['3. Assignment', 'Everyone assumes someone else took it'], ['4. First response', 'An automatic reply, then nothing'],
                           ['5. Follow-up', 'One attempt, no answer, forgotten']],
                     foot='Submit your own form and watch where it goes.')),

    dict(date='2027-02-10', time='09:35', slug='insurance-agency-technology-budget',
         text="""How much should an insurance agency spend on technology?

The most recent published benchmark we found puts high-performing agencies at about 3% to 3.6% of net revenue. That figure comes from a state association’s summary of the 2026 Best Practices Study, and it describes the best-run agencies, which isn’t the same as what yours should spend.

Two agencies can both spend 3%. One runs a connected set of tools the team uses fully. The other pays for three products that each send email and for seats that belong to people who left.

So we’d start with your own number. The article has a worksheet that gets you there in an afternoon.""",
         visual=dict(type='stat', theme='blue', big='3% to 3.6%', caption='of net revenue: what high-performing insurance agencies are reported to spend on technology',
                     note='Ohio Insurance Agents, summarizing the 2026 Best Practices Study Update')),

    dict(date='2027-02-12', time='10:10', slug='free-crm-insurance-agency',
         text="""Four free CRMs are worth a look for a small insurance agency. They differ most in how many people can use them and how many records they hold.

We make one of the four, HarborIQ, so weigh this accordingly. Its free plan covers the whole agency and is built around renewals and carriers. HubSpot is more polished, and if your marketing already runs there you should stay. Zoho bends to almost any process if you’ll set it up. Bigin suits a solo agent.

Whichever you pick, ask one thing in the first week: can you get your data back out?

Limits are from each vendor’s pricing page. The article has the full table.""",
         visual=dict(type='bars', theme='paper', kicker='Free CRM plans', title='How many records each free plan holds',
                     unit='', bars=[('HarborIQ', 3000), ('HubSpot', 1000), ('Bigin by Zoho', 500)],
                     note='Vendor pricing pages. Zoho CRM’s free plan doesn’t state a record limit. We build HarborIQ.')),

    dict(date='2027-02-15', time='08:55', slug='chatgpt-claude-copilot-insurance-agencies',
         text="""ChatGPT, Claude or Copilot for an insurance agency? We’d decide the plan before the product.

On a business plan, all three vendors say they don’t train on your content by default. Personal plans have different terms. A free personal account used for client work is where agencies get into trouble.

After that, choose by where your team already works. If the agency runs on Outlook and Word, Copilot sits inside them. If it doesn’t, ChatGPT and Claude list the same price, and the fair test is to give both the same three tasks from your own week.

List prices are from the vendors’ pages and change often. The article has the one-hour test.""",
         visual=dict(type='table', theme='paper', kicker='AI assistants', title='Three business plans for a small team',
                     cols=['', 'ChatGPT Business', 'Claude Team', 'Copilot Business'],
                     rows=[['Smallest team', '1 seat', '2 people', 'Needs Microsoft 365'],
                           ['Trains on your content by default?', 'No', 'No', 'No'],
                           ['Works inside', 'Its own app, plus extensions', 'Its own app, plus connections', 'Outlook, Word, Excel, Teams']],
                     foot='Each vendor’s own pages, December 2026. Check current terms.')),

    dict(date='2027-02-17', time='09:25', slug='insurance-agency-website-cost',
         text="""What does an insurance agency website cost? We went through the published prices: about $20 a month to build it yourself, $150 to $350 a month from an insurance website vendor, or a project fee from a studio like ours.

Monthly fees look small beside a project fee, so compare over three years. The three-year totals tell you more than the monthly fee does.

Price also matters less than two other things: who writes the pages, and what you keep if you leave. The questions in the image are worth asking any vendor before you sign, including us.

The article has the three-year table and our own starting prices.""",
         visual=dict(type='list', theme='white', kicker='Agency websites', title='Six questions to ask before you sign',
                     items=[('Is the domain registered in my agency’s name?', ''), ('If I cancel, can I take the content with me?', ''),
                            ('Is the text on my pages also on other agencies’ sites?', ''), ('Where does a form submission go?', ''),
                            ('What’s the contract length, and what does leaving early cost?', ''), ('Who makes changes, and how long does one take?', '')])),

    dict(date='2027-02-19', time='08:45', slug='insurance-agency-workflows-to-automate',
         text="""Which insurance agency workflows should you automate first? We’d start with the ones that happen daily, follow the same steps every time and need no coverage judgment.

That puts inquiry routing, renewal reminders and follow-up tasks at the top. They protect revenue you’ve already paid to attract.

Certificates sit lower than their volume suggests. They’re frequent and repetitive, and a wrong one is an E&O problem. Let software prepare them and keep the approval with a licensed person.

Swipe through for all ten, in the order we’d take them.""",
         visual=dict(type='carousel', theme='blue', title='Ten insurance agency workflows to automate first', sub='In the order we’d take them',
                     slides=[('1 and 2', 'Website inquiry routing: create the prospect, assign an owner, alert them.\n\nRenewal reminders: put each renewal on its owner’s list with a due date.'),
                             ('3 and 4', 'Follow-up after a quote: schedule the next touch so it can’t be forgotten.\n\nDocument requests: send the request and the reminder, and file what comes back.'),
                             ('5 and 6', 'New client welcome: the message, the contacts and how to get a certificate.\n\nStatus updates: tell the client where a request stands.'),
                             ('7 and 8', 'Data entry between systems: copy the record by a connection or a scheduled import.\n\nCertificates: software prepares, a licensed person approves.'),
                             ('9 and 10', 'Review and referral requests: ask at the right moment.\n\nThe owner’s weekly numbers: renewals, follow-ups and pipeline in one view.')],
                     closing='Leave coverage advice, remarketing and claims with a person.')),

    dict(date='2027-02-22', time='10:00', slug='insurance-leads-without-buying-them',
         text="""One lead source that gets overlooked is showing up in person.

Bring lunch to a client’s office and spend twenty minutes on one topic their team cares about. Take a table at the home show or a trade association meeting. Run a drawing so people have a reason to stop and leave a name.

The part that turns an event into leads is the list. Collect names with a sign-up sheet or a QR code, enter everyone into your CRM the same day and follow up within the week. Business cards in a desk drawer are where most event leads end.

Events are one of six sources we’d work before buying a single lead. The other five are in the article.""",
         visual=None),

    dict(date='2027-02-24', time='08:40', slug='insurance-agency-owner-weekly-review',
         text="""Fifteen minutes on a Monday can save an agency owner a bad Thursday.

We’d look at five things, in the same order every week. The third list is the shortest and the most useful. Every item on it is a promise someone at your agency made and hasn’t kept yet.

If the review takes an hour, the information is spread across too many places. Fixing that is worth more than any single week’s review.

The article covers how to read each of the five and where the numbers come from.""",
         visual=dict(type='list', theme='ink', kicker='Monday, 15 minutes', title='Five things an agency owner should look at every week',
                     items=[('Renewals due in 30 to 45 days', 'Does each have an owner and a next step?'), ('New business in progress', 'What moved, and what didn’t?'),
                            ('Overdue follow-ups', 'Which promises are past their date?'), ('Accounts at risk', 'Who had an increase, a claim or a complaint?'),
                            ('Workload by person', 'Is anyone carrying far more than the rest?')])),

    dict(date='2027-02-26', time='09:30', slug='how-wrkstream-is-different',
         text="""People ask whether we’re a marketing agency, a consultancy or a software company. It’s a fair question, and the answer is that we sit between them.

A marketing agency is the right call when your systems work and you need more people to find you. A consultancy suits a company with a team ready to carry out the plan. A software vendor fits once you’ve chosen the product.

We’re for the business that isn’t sure which of those it needs, or has tried one and still has the problem. We start with what has to improve, and then we do the work.

The article also lists the cases where we’re the wrong choice.""",
         visual=dict(type='quote', theme='paper', text='We start with what the business needs to improve. Then we do the work ourselves.',
                     sub='How we work')),
]
