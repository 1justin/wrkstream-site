import {
  blank,
  catalog,
  profileFor,
  normalizedWebsite,
  systemFit,
  evaluate,
} from './model';
/**
 * Isolated DOM engine migrated from the reviewed ATI prototype.
 * React owns the outer boundary; this engine owns only its descendants.
 * Event listeners are scoped and aborted on unmount. No raw answer enters analytics.
 * @param {HTMLElement} root
 * @param {{preview:boolean, track:(name:string, properties?:Record<string,string>)=>void}} config
 */
export function mountAti(root, config) {
  const controller = new AbortController();
  const on = (type, handler, capture = false) =>
    root.addEventListener(type, handler, {
      capture,
      signal: controller.signal,
    });
  const recorded = new Set();
  function emit(name, properties = {}) {
    if (!config.preview && !answer.demo)
      try {
        config.track(name, properties);
      } catch {}
  }
  function recordMove(from, to) {
    if (answer.demo) return;
    if (from === 'welcome' && to !== 'welcome' && !recorded.has('start')) {
      recorded.add('start');
      emit('ATI started');
    }
    const fromGroup = questionById(from)?.group,
      toGroup = questionById(to)?.group;
    if (
      fromGroup &&
      fromGroup !== toGroup &&
      to !== 'welcome' &&
      !recorded.has(fromGroup)
    ) {
      const complete = activeQuestions()
        .filter((q) => q.group === fromGroup)
        .every((q) => !Object.keys(validate(q.id)).length);
      if (complete) {
        recorded.add(fromGroup);
        emit('ATI section completed', { section: fromGroup });
      }
    }
    if (to === 'report' && !recorded.has('findings')) {
      recorded.add('findings');
      emit('ATI findings viewed');
    }
  }
  // BEGIN ATI ENGINE
  const VERSION = 'ati-1.0-preview',
    STORAGE = 'wrkstream-ati-v1';
  const $ = (id) => root.querySelector('[id="' + id + '"]');
  const esc = (v) =>
    String(v ?? '').replace(
      /[&<>"']/g,
      (c) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[c],
    );

  let answer = blank(),
    current = 'welcome',
    visited = [],
    reportLens = 'growth';
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE));
    if (
      stored?.version === VERSION &&
      stored.answer &&
      typeof stored.answer === 'object'
    ) {
      const saved = stored.answer,
        clean = blank();
      for (const key of Object.keys(clean)) {
        if (Array.isArray(clean[key]))
          clean[key] = Array.isArray(saved[key])
            ? saved[key].filter((x) => typeof x === 'string').slice(0, 30)
            : [];
        else if (typeof clean[key] === 'string')
          clean[key] =
            typeof saved[key] === 'string' ? saved[key].slice(0, 2000) : '';
        else if (typeof clean[key] === 'boolean')
          clean[key] = saved[key] === true;
      }
      if (saved.tools && typeof saved.tools === 'object')
        for (const [key, value] of Object.entries(saved.tools).slice(0, 30)) {
          if (
            ['__proto__', 'constructor', 'prototype'].includes(key) ||
            !value ||
            typeof value !== 'object'
          )
            continue;
          clean.tools[key] = {
            name:
              typeof value.name === 'string' ? value.name.slice(0, 300) : '',
            status:
              typeof value.status === 'string' ? value.status.slice(0, 40) : '',
          };
        }
      answer = clean;
      current = typeof stored.current === 'string' ? stored.current : 'welcome';
      visited = Array.isArray(stored.visited)
        ? stored.visited.filter((x) => typeof x === 'string').slice(0, 50)
        : [];
    }
  } catch {}

  const labels = {
      agency: 'Your agency',
      systems: 'Core systems',
      growth: 'Customer growth',
      operations: 'Internal operations',
      carriers: 'Carrier relationships',
      ai: 'AI in practice',
      priorities: 'Your priorities',
      report: 'Your findings',
    },
    groups = Object.keys(labels);
  const goals = [
    [
      'attract',
      'Attract the right new clients',
      'Strengthen how suitable people find and choose your agency.',
    ],
    [
      'convert',
      'Win more of the opportunities we already have',
      'Improve inquiry handling, quoting and follow-through.',
    ],
    [
      'retain',
      'Grow and retain existing accounts',
      'Make reviews, renewals and relevant outreach more effective.',
    ],
    [
      'operations',
      'Make the agency easier to run',
      'Reduce repeated work, interruptions and dependence on individual people.',
    ],
    [
      'carriers',
      'Get more from carrier relationships',
      'Improve market access, carrier knowledge or coordinated growth.',
    ],
    [
      'tools',
      'Make better technology decisions',
      'Understand what to keep, connect, improve or replace.',
    ],
  ];
  const priorityGroups = {
    growth: [
      ['visibility', 'Attract more suitable prospects'],
      ['message', 'Make our website and message more relevant'],
      ['followup', 'Improve inquiry handling and follow-up'],
      ['measurement', 'Connect marketing to bound business'],
      ['retention', 'Improve renewals and client growth'],
    ],
    operations: [
      ['rework', 'Reduce repeated entry and manual handoffs'],
      ['adoption', 'Get staff using our systems effectively'],
      ['knowledge', 'Make answers and training easier to find'],
      ['ce', 'Keep licenses and CE requirements visible'],
    ],
    carriers: [
      ['appetite', 'Make carrier appetite easier to navigate'],
      ['campaigns', 'Put relevant carrier opportunities to work'],
      ['carrierResults', 'Understand carrier results and commitments'],
    ],
  };
  const recordChoices = [
    ['clients', 'Client and contact records'],
    ['policies', 'Policy-level coverage and account records'],
    ['documents', 'Policy documents and service history'],
    ['renewals', 'Renewal dates and tasks'],
    ['downloads', 'Carrier downloads or policy updates'],
    ['unknown', 'I’m not sure which features we use'],
  ];

  function options(
    name,
    list,
    { multi = false, max = 0, columns = 2, chips = false } = {},
  ) {
    const values = multi ? answer[name] || [] : [answer[name]];
    return (
      '<fieldset><legend class="sr-only">' +
      (multi
        ? 'Select all that apply' + (max ? ', up to ' + max : '')
        : 'Choose one answer') +
      '</legend><div class="' +
      (chips ? 'chips' : 'choice-grid' + (columns === 1 ? ' one' : '')) +
      '">' +
      list
        .map(
          ([v, t, d, x, tag]) =>
            '<label class="' +
            (chips ? 'chip' : 'choice') +
            '"><input type="' +
            (multi ? 'checkbox' : 'radio') +
            '" name="' +
            name +
            '" value="' +
            v +
            '" ' +
            (values.includes(v) ? 'checked' : '') +
            ' data-max="' +
            max +
            '">' +
            (tag ? '<span class="choice-tag">' + esc(tag) + '</span>' : '') +
            '<span class="' +
            (chips ? '' : 'choice-title') +
            '">' +
            esc(t) +
            '</span>' +
            (d
              ? '<span class="choice-description">' + esc(d) + '</span>'
              : '') +
            (x ? '<span class="choice-example">' + esc(x) + '</span>' : '') +
            '</label>',
        )
        .join('') +
      '</div></fieldset>'
    );
  }
  function field(
    key,
    label,
    placeholder = '',
    { required = false, area = false, list = '' } = {},
  ) {
    return (
      '<div class="field" id="wrap-' +
      key +
      '"><label for="f-' +
      key +
      '">' +
      esc(label) +
      (required ? ' <span aria-hidden="true">*</span>' : '') +
      '</label><' +
      (area ? 'textarea' : 'input type="text"') +
      ' id="f-' +
      key +
      '" name="' +
      key +
      '" placeholder="' +
      esc(placeholder) +
      '" ' +
      (required ? 'aria-required="true"' : '') +
      ' ' +
      (list ? 'list="' + list + '"' : '') +
      ' ' +
      (!area ? 'value="' + esc(answer[key]) + '"' : '') +
      '>' +
      (area ? esc(answer[key]) + '</textarea>' : '') +
      '<p class="field-error" id="error-' +
      key +
      '"></p></div>'
    );
  }
  function select(key, label, list) {
    return (
      '<div class="field"><label for="f-' +
      key +
      '">' +
      esc(label) +
      '</label><select name="' +
      key +
      '" id="f-' +
      key +
      '"><option value="">Choose an answer</option>' +
      list
        .map(
          ([v, t]) =>
            '<option value="' +
            v +
            '" ' +
            (answer[key] === v ? 'selected' : '') +
            '>' +
            esc(t) +
            '</option>',
        )
        .join('') +
      '</select></div>'
    );
  }
  function hasCaps(key) {
    return answer[key].some((k) => catalog[k]);
  }
  function toolRows(key) {
    return answer[key]
      .filter((k) => catalog[k])
      .map((k) => {
        const t = answer.tools[k] || {};
        return (
          '<section class="tool-block"><h3>' +
          esc(catalog[k][0]) +
          '</h3><p class="hint">' +
          esc(catalog[k][1]) +
          '</p><div class="two-fields"><div class="field"><label for="tool-' +
          k +
          '">Tool, system or provider</label><input id="tool-' +
          k +
          '" data-tool="' +
          k +
          '" value="' +
          esc(t.name) +
          '" placeholder="Name it, or use your existing system"></div><div class="field"><label for="status-' +
          k +
          '">How is it working?</label><select id="status-' +
          k +
          '" data-status="' +
          k +
          '"><option value="">Choose if you know</option>' +
          [
            ['well', 'Working well'],
            ['friction', 'We run into friction'],
            ['unused', 'Available but not really used'],
            ['unknown', 'Not sure'],
          ]
            .map(
              ([v, l]) =>
                '<option value="' +
                v +
                '" ' +
                (t.status === v ? 'selected' : '') +
                '>' +
                l +
                '</option>',
            )
            .join('') +
          '</select></div></div></section>'
        );
      })
      .join('');
  }
  const actionLabels = {
    quote: 'Request a quote',
    book: 'Book a conversation',
    call: 'Call or email',
    review: 'Request a coverage review',
    portal: 'Use client services',
    unsure: 'Not yet decided',
  };
  const questions = [
    {
      id: 'agency',
      group: 'agency',
      title: 'Let’s put your agency in the picture.',
      intro:
        'We’ll use your agency name and website to make the findings specific. No client records or account logins needed.',
      body: () =>
        '<div class="fields">' +
        field('agency', 'Agency name', 'Your agency’s name', {
          required: true,
        }) +
        field('website', 'Agency website', 'youragency.com', {
          required: !answer.noWebsite,
        }) +
        '<label class="chip"><input type="checkbox" name="noWebsite" ' +
        (answer.noWebsite ? 'checked' : '') +
        '><span>Our agency does not have a website</span></label><p class="hint">A website address is required if you have one. We record your website address for context. No live website scan is performed.</p></div>',
    },
    {
      id: 'goal',
      group: 'agency',
      title: 'What should your technology help you achieve?',
      intro:
        'Choose the business outcome that matters most over the next 90 days. We’ll still look across the whole agency.',
      body: () => options('goal', goals),
    },
    {
      id: 'context',
      group: 'agency',
      title: 'Which clients are you building the agency around?',
      intro:
        'Your audience and team size help distinguish a useful capability from unnecessary complexity.',
      body: () =>
        options('audience', [
          ['commercial', 'Businesses', 'Commercial lines and business owners.'],
          ['personal', 'Individuals and families', 'Personal insurance needs.'],
          [
            'benefits',
            'Employee benefits clients',
            'Employer groups and benefits.',
          ],
          ['mixed', 'A mix', 'More than one of these audiences.'],
        ]) +
        '<div class="fields" style="margin-top:24px">' +
        field(
          'target',
          'Specific industries, locations or coverage needs',
          'For example: contractors in northern Illinois',
        ) +
        select('size', 'People in your agency', [
          ['1', 'Just me'],
          ['2-5', '2–5'],
          ['6-15', '6–15'],
          ['16-50', '16–50'],
          ['51+', '51+'],
          ['unknown', 'Not sure / prefer not to say'],
        ]) +
        '</div>',
    },
    {
      id: 'records',
      group: 'systems',
      title: 'Where does your team manage insurance policies?',
      intro:
        'Name the main system staff open to look up a client’s coverage, policy documents, service history or renewal dates.',
      body: () =>
        '<div class="system-explainer"><div><strong>Managing policies</strong><p>The insurance record: coverage, documents, renewals and service. Often handled in an AMS.</p></div><div><strong>Managing a sale</strong><p>The opportunity: who might buy, who follows up and what happens next. Often handled in a CRM or AMS sales features.</p></div></div>' +
        field(
          'system',
          'Main policy and client-record system',
          'Name the product, or describe what you use instead',
          { required: true, list: 'system-names' },
        ) +
        '<datalist id="system-names"><option value="Applied Epic"><option value="HawkSoft"><option value="EZLynx"><option value="AMS360"><option value="AgencyBloc"><option value="HubSpot"><option value="Spreadsheets and email"></datalist><p class="hint">Type a product name or choose a suggestion. Any name is accepted. If there is no dedicated system, describe what you use instead.</p><p class="name-profile" id="system-profile"></p><h2 class="mini-title">What does your team actually use it for?</h2><p class="selection-hint">Select all that apply.</p>' +
        options('recordFunctions', recordChoices, { multi: true, chips: true }),
    },
    {
      id: 'sales',
      group: 'systems',
      title: 'Where do you track a prospect before they become a client?',
      intro:
        'Think about open opportunities, the person responsible and the next follow-up. This may be the same system you just named.',
      body: () =>
        options('salesHome', [
          [
            'same',
            'In ' + (answer.system || 'our policy system'),
            'We also use it to track prospects and sales follow-up.',
          ],
          [
            'separate',
            'In a separate sales or CRM tool',
            'Another product tracks opportunities before they become clients.',
          ],
          [
            'manual',
            'In shared spreadsheets or inboxes',
            'A shared method, without a dedicated sales platform.',
          ],
          [
            'individual',
            'Each person manages their own',
            'There isn’t one consistent place to see sales activity.',
          ],
          [
            'unknown',
            'I’m not sure',
            'Someone else on the team may manage this.',
          ],
        ]),
    },
    {
      id: 'crm',
      group: 'systems',
      when: () => answer.salesHome === 'separate',
      title: 'Which tool tracks those sales opportunities?',
      intro:
        'The product name helps us check its role, possible connections and overlap with your policy system.',
      body: () =>
        field(
          'crm',
          'Sales / CRM system name',
          'Name the product your team uses',
          { required: true, list: 'crm-names' },
        ) +
        '<datalist id="crm-names"><option value="HubSpot"><option value="Salesforce"><option value="InsuredMine"><option value="AgencyZoom"><option value="Zoho CRM"></datalist>',
    },
    {
      id: 'websiteIntent',
      group: 'growth',
      title: 'What do you hope the right visitor finds on your website?',
      intro:
        'Choose up to two things you want people to understand or feel. We’ll later compare that intent with what the site actually communicates.',
      body: () =>
        options(
          'websiteIntent',
          [
            [
              'specialist',
              '“They understand clients like me.”',
              'Relevance to the people or businesses you want to serve.',
            ],
            [
              'trust',
              '“I can trust this agency.”',
              'Credibility, people, experience and useful evidence.',
            ],
            [
              'guidance',
              '“They can help me make a good decision.”',
              'Clear explanations of coverage needs and your value.',
            ],
            [
              'difference',
              '“There’s a reason to choose them.”',
              'A meaningful distinction from other options.',
            ],
            [
              'service',
              '“It’s easy to get help.”',
              'Clear access to existing-client assistance.',
            ],
            [
              'unsure',
              'We haven’t defined this yet',
              'A starting point for positioning and site direction.',
            ],
          ],
          { multi: true, max: 2 },
        ),
    },
    {
      id: 'action',
      group: 'growth',
      title: 'What is the number one thing you want a visitor to do next?',
      intro:
        'Pick the main action for the audience you want to grow. A clear priority helps us evaluate the journey.',
      body: () =>
        options('action', [
          [
            'quote',
            'Request a quote',
            'Start an application or tell us what they need.',
          ],
          [
            'book',
            'Book a conversation',
            'Schedule time with the right person.',
          ],
          [
            'call',
            'Call or email us',
            'Start a direct conversation with the agency.',
          ],
          [
            'review',
            'Request a coverage review',
            'Discuss existing coverage or changing needs.',
          ],
          [
            'portal',
            'Use our client services',
            'Get documents, request assistance or use a portal.',
          ],
          [
            'unsure',
            'We haven’t chosen a main action',
            'Help us establish the most useful next step.',
          ],
        ]),
    },
    {
      id: 'handoff',
      group: 'growth',
      title: 'After they take that step, how does someone take ownership?',
      intro:
        'Follow the inquiry into your agency. We’re looking at the handoff, not just whether a form exists.',
      body: () =>
        phase(1) +
        options('handoff', [
          [
            'assigned',
            'It enters a system with an owner',
            'The inquiry is recorded and responsibility is clear.',
          ],
          [
            'shared',
            'A shared inbox or queue has an owner',
            'Someone monitors and assigns or handles inquiries.',
          ],
          [
            'manual',
            'Someone passes it along manually',
            'An email, message or re-entry moves it to the next person.',
          ],
          [
            'variable',
            'It depends on the person or channel',
            'There isn’t a dependable assignment process.',
          ],
          [
            'unknown',
            'I’m not sure',
            'We would need to trace an actual inquiry.',
          ],
        ]),
    },
    {
      id: 'followup',
      group: 'growth',
      title: 'What keeps the next follow-up from being missed?',
      intro:
        'A reliable manual process can work. Automation helps only if someone handles replies and exceptions.',
      body: () =>
        phase(2) +
        options('followup', [
          [
            'tracked',
            'A shared process tracks the next action',
            'An owner and due date stay visible to the team.',
          ],
          [
            'automated',
            'Automated follow-up, with human oversight',
            'Someone checks replies, failed delivery and exceptions.',
          ],
          [
            'personal',
            'Each person uses their own reminders',
            'Follow-through depends on individual habits.',
          ],
          [
            'inconsistent',
            'Follow-up is inconsistent',
            'Some opportunities wait or fall out of view.',
          ],
          ['unknown', 'I’m not sure', 'We haven’t checked this end to end.'],
        ]),
    },
    {
      id: 'measurement',
      group: 'growth',
      title: 'Can you see which activity brings in the business you want?',
      intro:
        'Traffic is one clue. We’re asking whether you can connect the source to inquiries, quotes and bound business.',
      body: () =>
        options('measurement', [
          [
            'measured',
            'Yes, and we review it regularly',
            'We connect sources to useful business outcomes.',
          ],
          [
            'retrievable',
            'Yes, but someone has to assemble it',
            'Information exists across reports or systems.',
          ],
          [
            'activity',
            'We mainly see traffic or inquiry counts',
            'We don’t reliably connect them to the clients they become.',
          ],
          [
            'none',
            'We don’t currently track this',
            'We mostly rely on impressions or individual knowledge.',
          ],
          [
            'unknown',
            'Someone else would know',
            'The result needs confirmation with that person.',
          ],
        ]),
    },
    {
      id: 'growthCaps',
      group: 'growth',
      title: 'What helps you create and deliver your marketing?',
      intro:
        'Select activities supported by software, built-in features or an outside provider. One system can support several activities.',
      body: () => caps('growth', 'growthCaps'),
    },
    {
      id: 'growthTools',
      group: 'growth',
      when: () => hasCaps('growthCaps'),
      title: 'What do you use for that marketing work?',
      intro:
        'Name the tools or providers you know. The same product can appear more than once. These details help us prepare a useful review.',
      body: () => toolRows('growthCaps'),
    },
    {
      id: 'opsProcess',
      group: 'operations',
      title: 'How dependable are your everyday internal workflows?',
      intro:
        'Think about service tasks, handoffs and what happens when the usual person is away.',
      body: () =>
        options('opsProcess', [
          [
            'measured',
            'Shared, documented and reviewed',
            'Owners, exceptions and useful results are visible.',
          ],
          [
            'repeatable',
            'Shared and repeatable',
            'People can pick up the work, but we don’t consistently measure it.',
          ],
          [
            'person',
            'It depends on the person',
            'Important steps or knowledge live in individual heads or inboxes.',
          ],
          [
            'reactive',
            'Mostly reactive',
            'We reconstruct work, chase answers or catch things late.',
          ],
          [
            'unknown',
            'I’m not sure',
            'We need to examine a real workflow together.',
          ],
        ]),
    },
    {
      id: 'opsCaps',
      group: 'operations',
      title: 'Which parts of running your agency have tools or shared support?',
      intro:
        'Include the work behind the scenes: staff requirements, meetings, knowledge, finances and everyday coordination.',
      body: () => caps('operations', 'opsCaps'),
    },
    {
      id: 'opsTools',
      group: 'operations',
      when: () => hasCaps('opsCaps'),
      title: 'What supports that internal work?',
      intro:
        'Your named tools and experience help distinguish missing capability from setup, training or adoption issues.',
      body: () => toolRows('opsCaps'),
    },
    {
      id: 'carrierContext',
      group: 'carriers',
      title: 'What does your carrier landscape look like?',
      intro:
        'A rough estimate is enough. Relationship count gives context; more carriers does not mean better technology.',
      body: () =>
        select(
          'carrierCount',
          'Carriers you placed business with directly in the past 12 months',
          [
            ['none', 'None directly'],
            ['1-5', '1–5'],
            ['6-15', '6–15'],
            ['16-30', '16–30'],
            ['31+', '31+'],
            ['unknown', 'Not sure'],
          ],
        ) +
        '<p class="hint">Don’t count every market available through a wholesaler.</p><h2 class="mini-title">Do you also place business through wholesalers or MGAs?</h2>' +
        options('wholesale', [
          ['yes', 'Yes', 'Some business goes through wholesalers or MGAs.'],
          ['no', 'No', 'Our placements use direct relationships.'],
          [
            'unknown',
            'Not sure / not relevant',
            'We’ll leave this unconfirmed.',
          ],
        ]),
    },
    {
      id: 'carrierProcess',
      group: 'carriers',
      title:
        'When someone needs carrier guidance, how do they find the current answer?',
      intro:
        'Think about appetite, product changes, portal access and relevant programs. This is about making relationships usable in daily work.',
      body: () =>
        options('carrierProcess', [
          [
            'reviewed',
            'A shared resource with someone maintaining it',
            'The team knows where guidance lives and how updates are handled.',
          ],
          [
            'shared',
            'Shared resources, updated when needed',
            'Information is accessible, but keeping it current is inconsistent.',
          ],
          [
            'person',
            'Ask the person who knows',
            'Answers depend on individual experience or relationships.',
          ],
          [
            'scattered',
            'Search portals, emails and old files',
            'We spend time piecing together the right answer.',
          ],
          [
            'na',
            'This is not a meaningful issue for us',
            'Our agency’s model makes this less relevant.',
          ],
          ['unknown', 'I’m not sure', 'This needs a closer look.'],
        ]),
    },
    {
      id: 'carrierCaps',
      group: 'carriers',
      title:
        'Which carrier activities have tools or shared resources behind them?',
      intro:
        'These capabilities support revenue, service or relationship management. Select what you actually use.',
      body: () => caps('carriers', 'carrierCaps'),
    },
    {
      id: 'carrierTools',
      group: 'carriers',
      when: () => hasCaps('carrierCaps'),
      title: 'What supports those carrier activities?',
      intro:
        'This may be your AMS, a shared resource, a dedicated tool or a service provider.',
      body: () => toolRows('carrierCaps'),
    },
    {
      id: 'aiState',
      group: 'ai',
      title: 'How is your agency putting AI to work?',
      intro:
        'Include specialist tools, built-in features and providers. Choose the description that best matches the agency overall.',
      body: () =>
        options(
          'aiState',
          [
            [
              'process',
              'Part of an agreed workflow',
              'The team knows the purpose, who owns it and how outputs are reviewed.',
              'For example: repeatable meeting summaries with a review step.',
              'Established use',
            ],
            [
              'experiment',
              'Running a deliberate trial',
              'We’re testing a specific use case and deciding whether it earns a place in the workflow.',
              'For example: trialing proposal videos before adopting the process.',
              'Testing',
            ],
            [
              'informal',
              'Individual people use it on their own',
              'People choose their own tools or methods; there isn’t a shared agency approach.',
              'For example: staff use different assistants without a common process.',
              'Informal use',
            ],
            [
              'none',
              'Not using it currently',
              'We haven’t found or adopted a use case that fits.',
              'This does not lower your capability assessment.',
              'Not adopted',
            ],
            [
              'unknown',
              'We don’t have a clear picture',
              'AI may be in use, but we haven’t mapped where or how.',
              'Start by understanding existing use.',
              'Unconfirmed',
            ],
          ],
          { columns: 1 },
        ),
    },
    {
      id: 'aiTasks',
      group: 'ai',
      when: () =>
        ['process', 'experiment', 'informal'].includes(answer.aiState),
      title: 'Where does AI actually help today?',
      intro:
        'Select uses you know about. General assistants and specialist tools both count.',
      body: () =>
        options(
          'aiTasks',
          [
            [
              'content',
              'Marketing content',
              'Writing, graphics or campaign material.',
            ],
            [
              'media',
              'Video, audio or voice',
              'Creation, editing or voice-based experiences.',
            ],
            [
              'meetings',
              'Meetings and conversations',
              'Recording, transcription, summaries or action items.',
            ],
            [
              'knowledge',
              'Research and internal answers',
              'Finding information or using a knowledge resource.',
            ],
            [
              'customers',
              'Customer communication',
              'Assistance with responses, chat or call handling.',
            ],
            [
              'documents',
              'Intake, quoting or document work',
              'Extracting, organizing or reviewing information.',
            ],
            [
              'unknown',
              'Not sure about the use cases',
              'We need to map this more clearly.',
            ],
          ],
          { multi: true },
        ) +
        '<div style="margin-top:24px">' +
        field(
          'aiTools',
          'Which tools, built-in features or providers?',
          'Name the ones you know',
        ) +
        '</div>',
    },
    {
      id: 'priorities',
      group: 'priorities',
      title: 'Where would an improvement matter most?',
      intro:
        'Choose up to two priorities across all three areas. You don’t need to choose one from each.',
      body: () =>
        '<div class="selection-count"><span>Focus the next step</span><strong id="priority-count">' +
        answer.priorities.length +
        ' / 2 selected</strong></div>' +
        Object.entries(priorityGroups)
          .map(
            ([g, list]) =>
              '<div class="group-heading"><h2>' +
              labels[g] +
              '</h2><span>' +
              {
                growth: 'Find, win and retain clients',
                operations: 'Run the agency',
                carriers: 'Use relationships effectively',
              }[g] +
              '</span></div>' +
              options('priorities', list, { multi: true, max: 2 }),
          )
          .join('') +
        '<div style="margin-top:20px">' +
        options(
          'priorities',
          [
            ['none', 'No specific gap; I want an outside perspective'],
            ['unknown', 'Help me identify the right priority'],
          ],
          { multi: true, max: 2, columns: 1 },
        ) +
        '</div><div class="fields" style="margin-top:25px">' +
        field(
          'example',
          'One recent example of the problem',
          'No client names or private policy details',
          { area: true },
        ) +
        field(
          'tried',
          'What have you already tried?',
          'A change, training, a tool or outside help',
        ) +
        '</div>',
    },
    {
      id: 'timing',
      group: 'priorities',
      title: 'When would you want to act on a worthwhile improvement?',
      intro:
        'This is readiness to act, separate from the strength of your technology.',
      body: () =>
        options('timing', [
          [
            'month',
            'Within the next month',
            'An active priority we could start soon.',
          ],
          [
            'quarter',
            'Within the next three months',
            'Relevant to our near-term plan.',
          ],
          ['later', 'Later', 'Useful findings now; delivery is further out.'],
          ['ideas', 'I’m exploring', 'No timeline yet.'],
        ]) +
        '<h2 class="mini-title">Who would approve the next step?</h2>' +
        options('authority', [
          ['me', 'I would', 'I can sponsor a decision.'],
          [
            'joint',
            'I would decide with someone else',
            'We would review the recommendation together.',
          ],
          [
            'recommend',
            'I would recommend it internally',
            'Someone else makes the final decision.',
          ],
          [
            'unknown',
            'We haven’t established that',
            'The approval path needs clarification.',
          ],
        ]),
    },
    {
      id: 'support',
      group: 'priorities',
      title: 'What kind of help would be most useful?',
      intro:
        'The right engagement depends on the work and your team’s ability to carry it through.',
      body: () =>
        options(
          'support',
          [
            [
              'advisory',
              'A focused plan and expert guidance',
              'Our team can do the work. Help us check the opportunity, choose the changes and make a plan.',
            ],
            [
              'implementation',
              'Help implementing a defined improvement',
              'We need someone to set up, build or connect the agreed solution and help us use it.',
            ],
            [
              'mix',
              'A mix of guidance and implementation',
              'Our team can do some of the work. We need help making decisions or getting the rest done.',
            ],
            [
              'decide',
              'Help deciding what is worth doing',
              'We want an independent view before committing people, money or a new tool.',
            ],
            [
              'findings',
              'The findings only, for now',
              'Give us the useful observations. We’ll decide when and whether to take another step.',
            ],
          ],
          { columns: 1 },
        ),
    },
    {
      id: 'review',
      group: 'priorities',
      title: 'Your assessment is ready.',
      intro:
        'Check the facts behind the recommendation. Your intended website experience stays separate from a verified website review.',
      body: () => reviewHTML(),
    },
  ];
  // Question copy and targeted sections for the comprehension pass.
  const patchQuestion = (id, values) =>
    Object.assign(
      questions.find((q) => q.id === id),
      values,
    );
  patchQuestion('context', {
    title: 'Which clients are your main focus?',
    intro:
      'You can serve other clients too. For your next stage of growth, who do you most want to reach?',
    body: () =>
      options('audience', [
        [
          'commercial',
          'Businesses',
          'Business owners and commercial insurance clients.',
        ],
        [
          'personal',
          'Individuals and families',
          'People buying personal insurance.',
        ],
        [
          'benefits',
          'Employee benefits clients',
          'Employers and their benefits needs.',
        ],
        [
          'mixed',
          'We haven’t chosen a main focus',
          'We serve several groups and need to decide who to lead with.',
        ],
      ]) +
      '<div class="fields" style="margin-top:24px">' +
      field(
        'target',
        'Any specific clients, locations or coverage needs?',
        'For example: contractors in northern Illinois',
      ) +
      field(
        'audienceWhy',
        'Why is this your main focus? (optional)',
        'What makes these clients a good fit for your agency?',
        { area: true },
      ) +
      select('size', 'People in your agency', [
        ['1', 'Just me'],
        ['2-5', '2–5'],
        ['6-15', '6–15'],
        ['16-50', '16–50'],
        ['51+', '51+'],
        ['unknown', 'Not sure / prefer not to say'],
      ]) +
      '</div>',
  });
  patchQuestion('action', {
    title: 'After visiting your website, what should someone do next?',
    intro:
      'Choose the number one action you want your target client to take on your website.',
  });
  patchQuestion('handoff', {
    title: 'Who in your agency picks up that prospect?',
    intro:
      'After someone contacts you through your website, how does a person on your team become responsible for helping them?',
    body: () =>
      phase(1) +
      options('handoff', [
        [
          'assigned',
          'The system assigns a person',
          'The inquiry is saved, and a team member is responsible for it.',
        ],
        [
          'shared',
          'Someone watches a shared inbox or list',
          'That person handles new inquiries or gives them to a teammate.',
        ],
        [
          'manual',
          'Someone sends it to a teammate',
          'An email, message or copied record passes the inquiry along.',
        ],
        [
          'variable',
          'It depends on who sees it',
          'We don’t have one clear way to assign new inquiries.',
        ],
        [
          'unknown',
          'I’m not sure',
          'We would need to follow an actual inquiry to find out.',
        ],
      ]),
  });
  patchQuestion('measurement', {
    title: 'Do you know which marketing and sales efforts bring in clients?',
    intro:
      'Think about referrals, Google, ads, emails or producer outreach. Can you follow those efforts from the first inquiry to a policy being sold?',
    body: () =>
      options('measurement', [
        [
          'measured',
          'Yes. We know where clients came from',
          'We connect the source to quotes and policies sold, and review the results.',
        ],
        [
          'retrievable',
          'We can find out, but it takes work',
          'Someone needs to combine information from different places.',
        ],
        [
          'activity',
          'We see visits or inquiries, but not the sales',
          'We don’t reliably know which efforts turn into clients.',
        ],
        [
          'none',
          'We don’t track that yet',
          'We mostly rely on what people remember or tell us.',
        ],
        [
          'unknown',
          'Someone else would know',
          'We would check with that person before drawing conclusions.',
        ],
      ]),
  });
  patchQuestion('growthCaps', {
    title: 'Where do you use tools or outside help to find and reach clients?',
    intro:
      'Select all that apply. Include tools inside your current systems and work done by a service provider.',
  });
  patchQuestion('growthTools', {
    title: 'What helps you do that work?',
    intro:
      'Name the tools, systems or providers you use. One product may handle more than one activity.',
  });
  patchQuestion('opsCaps', {
    title: 'Which day-to-day tasks use software or outside help?',
    intro:
      'Take a moment to check each group. Select all that apply, including features inside your current systems.',
  });
  patchQuestion('opsTools', {
    title: 'What supports that internal work?',
    intro:
      'Name the tools, systems or providers you use, and tell us how well they work for your team.',
  });
  patchQuestion('carrierProcess', {
    title: 'When staff have a carrier question, where do they get the answer?',
    intro:
      'For example: which risks a carrier wants, what a product covers, or how to use the carrier’s portal.',
    body: () =>
      options('carrierProcess', [
        [
          'reviewed',
          'One place the team can check',
          'A named person keeps our carrier guide or notes up to date.',
        ],
        [
          'shared',
          'Shared notes or files',
          'People add information when they can, but no one regularly checks it.',
        ],
        [
          'person',
          'Ask someone who knows',
          'An experienced coworker or our carrier contact helps us.',
        ],
        [
          'scattered',
          'Search portals, emails or old files',
          'Each person finds the information they need.',
        ],
        [
          'na',
          'This is not a meaningful issue for us',
          'Our current approach works for our agency.',
        ],
        [
          'unknown',
          'I’m not sure',
          'We need to look at how the team handles this.',
        ],
      ]),
  });
  patchQuestion('carrierCaps', {
    title: 'Which carrier tasks use tools or shared information?',
    intro:
      'Select all that apply. Include your policy system, shared files and outside help.',
  });
  patchQuestion('review', {
    title: 'Your assessment is ready.',
    intro:
      'Here’s the picture you’ve given us. Check the details, then see what they suggest for your agency.',
  });
  // Help preference is asked after the diagnosis, not used as a prerequisite for seeing it.
  questions.splice(
    questions.findIndex((q) => q.id === 'support'),
    1,
  );
  const spendQuestion = {
    id: 'techSpend',
    group: 'systems',
    title: 'About how much do you spend on software each month?',
    intro:
      'A rough estimate is fine. Include software subscriptions and licenses. Leave out advertising budgets and consulting fees. No need to look up invoices.',
    body: () =>
      options('techSpendBasis', [
        [
          'total',
          'I know the total for the agency',
          'A monthly estimate across the whole agency.',
        ],
        [
          'person',
          'I know the cost per person',
          'A monthly estimate for each team member.',
        ],
        ['unknown', 'I’m not sure', 'We don’t have a clear number at hand.'],
      ]) +
      (['total', 'person'].includes(answer.techSpendBasis)
        ? '<div style="margin-top:25px">' +
          field(
            'techSpend',
            answer.techSpendBasis === 'person'
              ? 'Monthly software cost per person (USD)'
              : 'Monthly software cost for the agency (USD)',
            'For example: 1400',
            { required: true },
          ) +
          '</div>'
        : ''),
  };
  questions.splice(
    questions.findIndex((q) => q.id === 'websiteIntent'),
    0,
    spendQuestion,
  );
  const newsQuestion = {
    id: 'carrierNews',
    group: 'carriers',
    title: 'How does your team hear about carrier news and changes?',
    intro:
      'Think about product changes, underwriting updates, new programs and important announcements. Select all the ways you hear about them.',
    body: () =>
      options(
        'carrierNews',
        [
          ['email', 'Carrier emails or newsletters'],
          ['rep', 'Calls or meetings with our carrier reps'],
          ['portal', 'Checking carrier portals'],
          ['events', 'Webinars, events or association updates'],
          ['coworkers', 'Updates from coworkers'],
          ['na', 'Not relevant to our agency'],
          ['unknown', 'I’m not sure'],
        ],
        { multi: true },
      ) +
      '<h2 class="mini-title">How do important updates reach the people who need them?</h2>' +
      options('newsSharing', [
        [
          'shared',
          'Someone shares them in a place the team uses',
          'The right staff can find the current information.',
        ],
        [
          'forwarded',
          'We forward emails or mention them in meetings',
          'It depends on someone passing the update along.',
        ],
        [
          'individual',
          'Each person keeps up on their own',
          'There isn’t a team-wide sharing process.',
        ],
        [
          'missed',
          'Important updates sometimes get missed',
          'The right people don’t always hear about changes.',
        ],
        [
          'unknown',
          'I’m not sure / not relevant',
          'We haven’t mapped this, or it does not apply.',
        ],
      ]),
  };
  questions.splice(
    questions.findIndex((q) => q.id === 'carrierCaps'),
    0,
    newsQuestion,
  );
  function phase(n) {
    return (
      '<div class="journey-context"><span>Website action</span><strong>' +
      esc(actionLabels[answer.action] || 'Your chosen next step') +
      '</strong><span class="journey-current">Now looking at: ' +
      (n === 1 ? 'who picks up the inquiry' : 'what keeps follow-up moving') +
      '</span></div>'
    );
  }
  function caps(lens, key) {
    const headings = {
      growth: [
        ['Find people to reach', ['prospecting', 'enrichment']],
        ['Create useful material', ['content', 'video']],
        [
          'Reach and hear from clients',
          ['social', 'email', 'reviews', 'intake'],
        ],
      ],
      operations: [
        ['Staff requirements and know-how', ['ce', 'knowledge', 'tasks']],
        ['Meetings and follow-through', ['meetings', 'transcripts']],
        ['Agency administration', ['certificates', 'accounting', 'automation']],
      ],
      carriers: [
        ['Keep the team informed', ['appetite', 'news', 'portals']],
        [
          'Manage the relationship',
          ['campaigns', 'production', 'downloads', 'commissions'],
        ],
      ],
    };
    return (
      '<p class="selection-hint">Select all that apply.</p>' +
      headings[lens]
        .map(
          ([title, keys]) =>
            '<section class="capability-group"><h2>' +
            esc(title) +
            '</h2>' +
            options(
              key,
              keys.map((k) => [k, ...catalog[k]]),
              { multi: true },
            ) +
            '</section>',
        )
        .join('') +
      '<div style="margin-top:22px">' +
      options(
        key,
        [
          ['none', 'We handle these tasks without software or outside help'],
          ['na', 'These tasks are not relevant to us'],
          ['unknown', 'I’m not sure'],
        ],
        { multi: true, columns: 1 },
      ) +
      '</div>'
    );
  }
  const explainers = {
    context: {
      title: 'Why choose a main client?',
      text: 'You can serve more than one type of client. A main focus gives your website, examples and outreach a clear starting point. It helps us judge whether your message fits the people you want to reach. If you have not chosen one, tell us that.',
    },
    records: {
      title: 'Policy records or sales tracking?',
      text: 'Imagine a client asks about their current coverage or renewal date. The system your team opens is the policy-record system we mean here. Now imagine someone who has not bought yet. Where do you track their quote and the next call? That is the sales-tracking job. One product can do both.',
    },
    handoff: {
      title: 'What does taking responsibility mean?',
      text: 'Someone fills out your website form or calls after visiting the site. Who sees that inquiry? Who knows they need to respond? How can another person tell whether it has been handled? We are asking how the agency assigns that job, not who owns the business.',
    },
    measurement: {
      title: 'From a marketing effort to a client',
      text: 'Suppose a prospect finds you through Google, asks for a quote and buys a policy. Can your team connect those steps? Knowing only that Google sent website visits is different from knowing it helped bring in the clients you want.',
    },
    opsCaps: {
      title: 'What counts as a tool or outside help?',
      text: 'It could be a feature in your policy system, a spreadsheet the team shares, a dedicated app or a service provider. Check each group, including staff licenses and CE, meetings and notes, and the work that keeps the agency running. You do not need separate software for each task.',
    },
    carrierProcess: {
      title: 'What kind of carrier question?',
      text: 'A producer may need to know whether a carrier wants a certain type of business. A new staff member may need portal guidance. We want to know where your team goes for the current answer, and whether the information depends on one person.',
    },
    carrierNews: {
      title: 'Receiving news and sharing it are different',
      text: 'Carrier emails and meetings with reps can both work well. The question is what happens next: does the useful update reach everyone who needs it, or stay in one inbox? You do not need to add another channel if your current approach works.',
    },
    aiState: {
      title: 'A trial versus individual use',
      text: 'A deliberate trial has a question to answer: will this tool help with a specific job? Someone is testing it before deciding what comes next. Informal use means people choose their own tools and methods without a shared plan. An agency can have both; choose the closest description overall.',
    },
    techSpend: {
      title: 'What should I include?',
      text: 'Include recurring software costs such as your policy system, CRM, meeting apps, marketing software and automation subscriptions. Use a monthly equivalent if you know it. An estimate is useful, and “I’m not sure” is a valid answer. This is not a test of whether you spend a lot or a little.',
    },
  };
  function helpButton(id) {
    return explainers[id]
      ? '<button type="button" class="help-trigger" data-help="' +
          id +
          '">A quick example</button>'
      : '';
  }
  function openHelp(id) {
    const h = explainers[id];
    if (!h) return;
    $('modal-content').innerHTML =
      '<p class="eyebrow">A quick example</p><h2>' +
      esc(h.title) +
      '</h2><p>' +
      esc(h.text) +
      '</p><button class="primary" id="help-close">Back to the question</button>';
    $('modal').showModal();
    $('help-close').onclick = () => $('modal').close();
  }

  function activeQuestions() {
    return questions.filter((q) => !q.when || q.when());
  }
  function questionById(id) {
    return questions.find((q) => q.id === id);
  }
  function validate(id, a = answer) {
    const e = {};
    const need = (k, msg) => {
      if (!String(a[k] ?? '').trim()) e[k] = msg;
    };
    switch (id) {
      case 'agency':
        need('agency', 'Enter your agency name.');
        if (!a.noWebsite && !normalizedWebsite(a.website))
          e.website =
            'Enter a valid agency website, such as youragency.com, or confirm there is no website.';
        break;
      case 'techSpend':
        need(
          'techSpendBasis',
          'Choose a total, a per-person estimate or “I’m not sure.”',
        );
        if (
          a.techSpendBasis &&
          a.techSpendBasis !== 'unknown' &&
          (!String(a.techSpend).trim() || parseMoney(a.techSpend) === null)
        )
          e.techSpend =
            'Enter a monthly amount of zero or more, or choose “I’m not sure.”';
        break;
      case 'carrierNews':
        if (!a.carrierNews.length)
          e.carrierNews =
            'Choose the ways you hear about updates, or “I’m not sure.”';
        need('newsSharing', 'Choose how important updates reach the team.');
        break;
      case 'vision':
        need(
          'vision',
          'Choose a long-term direction, including “I’m still deciding” if that fits.',
        );
        break;
      case 'goal':
        need('goal', 'Choose your main business goal.');
        break;
      case 'context':
        need('audience', 'Choose the audience that best fits your agency.');
        break;
      case 'records':
        need(
          'system',
          'Name the main system or describe what you use instead.',
        );
        if (!a.recordFunctions.length)
          e.recordFunctions =
            'Select the functions you use, or “I’m not sure.”';
        break;
      case 'sales':
        need('salesHome', 'Choose where sales opportunities are tracked.');
        break;
      case 'crm':
        if (a.salesHome === 'separate')
          need('crm', 'Enter your separate sales / CRM system name.');
        break;
      case 'websiteIntent':
        if (!a.websiteIntent.length)
          e.websiteIntent =
            'Choose up to two intended impressions, or say this is not defined.';
        break;
      case 'action':
        need(
          'action',
          'Choose the main next action, or say it has not been chosen.',
        );
        break;
      case 'handoff':
      case 'followup':
      case 'measurement':
      case 'opsProcess':
      case 'carrierProcess':
      case 'aiState':
        need(
          id,
          'Choose the closest description, including an unconfirmed option if needed.',
        );
        break;
      case 'growthCaps':
      case 'opsCaps':
      case 'carrierCaps':
        if (!a[id].length)
          e[id] = 'Select activities you use, or one of the final two options.';
        break;
      case 'carrierContext':
        need(
          'carrierCount',
          'Choose a carrier range, including “Not sure” if needed.',
        );
        need('wholesale', 'Choose your wholesaler / MGA context.');
        break;
      case 'aiTasks':
        if (!a.aiTasks.length) e.aiTasks = 'Select known uses, or “Not sure.”';
        break;
      case 'priorities':
        if (!a.priorities.length)
          e.priorities =
            'Choose up to two priorities, or an outside-perspective option.';
        break;
      case 'timing':
        need('timing', 'Choose your timing.');
        need('authority', 'Choose the approval path.');
        break;
      case 'support':
        need('support', 'Choose the kind of help you prefer.');
        break;
    }
    return e;
  }
  function save() {
    try {
      localStorage.setItem(
        STORAGE,
        JSON.stringify({ version: VERSION, answer, current, visited }),
      );
    } catch {}
  }
  function move(id, { remember = true } = {}) {
    recordMove(current, id);
    current = id;
    if (remember && !visited.includes(id)) visited.push(id);
    save();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
    $('heading')?.focus({ preventScroll: true });
  }
  function navHTML() {
    const currentGroup =
      current === 'report' ? 'report' : questionById(current)?.group;
    return groups
      .map((g) => {
        const qs = activeQuestions().filter((q) => q.group === g),
          done =
            qs.length &&
            qs.every(
              (q) =>
                !Object.keys(validate(q.id)).length && visited.includes(q.id),
            );
        const reachable =
          g === 'report'
            ? visited.includes('report')
            : qs.some((q) => visited.includes(q.id));
        return (
          '<li class="' +
          (g === currentGroup ? 'active' : done ? 'done' : '') +
          '"><button data-group="' +
          g +
          '" ' +
          (!reachable ? 'disabled' : '') +
          ' ' +
          (g === currentGroup ? 'aria-current="step"' : '') +
          '>' +
          labels[g] +
          (g === 'growth'
            ? '<small>Find, win and retain clients</small>'
            : g === 'operations'
              ? '<small>Run the agency</small>'
              : g === 'carriers'
                ? '<small>Use relationships effectively</small>'
                : '') +
          '</button></li>'
        );
      })
      .join('');
  }
  function mapHTML() {
    return (
      '<p class="map-title">Your assessment map</p>' +
      ['growth', 'operations', 'carriers']
        .map((g) => {
          const qs = activeQuestions().filter((q) => q.group === g),
            n = qs.filter(
              (q) =>
                visited.includes(q.id) && !Object.keys(validate(q.id)).length,
            ).length;
          return (
            '<div class="map-track"><strong>' +
            labels[g] +
            '</strong><span>' +
            n +
            ' of ' +
            qs.length +
            ' steps reviewed</span><div class="map-line">' +
            qs
              .map((q, i) => '<i class="' + (i < n ? 'filled' : '') + '"></i>')
              .join('') +
            '</div></div>'
          );
        })
        .join('') +
      '<p class="map-foot">These bars show assessment progress, not a grade. Findings separate reported capability from what still needs verification.</p>'
    );
  }
  function render() {
    if (
      current !== 'welcome' &&
      current !== 'report' &&
      !activeQuestions().some((q) => q.id === current)
    )
      current = 'agency';
    $('section-nav').innerHTML = navHTML();
    $('map').innerHTML = mapHTML();
    $('workspace').classList.toggle(
      'wide',
      ['welcome', 'report'].includes(current),
    );
    $('map').style.display = ['welcome', 'report'].includes(current)
      ? 'none'
      : '';
    if (current === 'welcome') {
      renderWelcome();
      return;
    }
    if (current === 'report') {
      renderReport();
      return;
    }
    const q = questionById(current),
      list = activeQuestions(),
      idx = list.findIndex((x) => x.id === current);
    $('app').innerHTML =
      '<section class="question"><div class="meta"><span>' +
      labels[q.group] +
      '</span><span>Section ' +
      (groups.indexOf(q.group) + 1) +
      ' of 7</span></div><div class="progress" role="progressbar" aria-label="Assessment progress" aria-valuemin="0" aria-valuemax="' +
      list.length +
      '" aria-valuenow="' +
      (idx + 1) +
      '"><i style="width:' +
      ((idx + 1) / list.length) * 100 +
      '%"></i></div><h1 id="heading" tabindex="-1">' +
      esc(q.title) +
      '</h1><p class="intro">' +
      esc(q.intro) +
      '</p>' +
      helpButton(current) +
      (answer.demo
        ? '<div class="demo-banner"><strong>Example answers are loaded.</strong> You are reviewing a fictional agency. <button class="quiet" type="button" data-fresh>Start with my own agency</button></div>'
        : '') +
      '<form id="assessment-form" novalidate>' +
      q.body() +
      '<p class="error" id="error" role="alert"></p><div class="actions"><button type="button" id="back" class="back">Back</button><button type="submit" class="primary">' +
      (current === 'review' ? 'See my findings' : 'Continue') +
      '</button></div></form></section>';
    $('assessment-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (current === 'review') {
        const bad = activeQuestions().find(
          (x) => x.id !== 'review' && Object.keys(validate(x.id)).length,
        );
        if (bad) {
          move(bad.id);
          showErrors(validate(bad.id));
          return;
        }
        if (!answer.noWebsite)
          answer.website = normalizedWebsite(answer.website);
        move('report');
        return;
      }
      const errors = validate(current);
      if (Object.keys(errors).length) {
        showErrors(errors);
        return;
      }
      if (current === 'agency' && !answer.noWebsite)
        answer.website = normalizedWebsite(answer.website);
      const qs = activeQuestions(),
        i = qs.findIndex((x) => x.id === current);
      move(qs[i + 1]?.id || 'review');
    });
    $('back').onclick = () => move(list[idx - 1]?.id || 'welcome');
    if (current === 'records') updateProfile();
    refreshDrawerButton();
  }
  function showErrors(errors) {
    root
      .querySelectorAll('.field.invalid')
      .forEach((e) => e.classList.remove('invalid'));
    root.querySelectorAll('.field-error').forEach((e) => (e.textContent = ''));
    for (const [k, msg] of Object.entries(errors)) {
      if ($('error-' + k)) {
        $('error-' + k).textContent = msg;
        $('wrap-' + k)?.classList.add('invalid');
        $('f-' + k)?.setAttribute('aria-invalid', 'true');
      }
    }
    $('error').textContent = Object.keys(errors).every((k) => $('error-' + k))
      ? 'Complete the highlighted details to continue.'
      : Object.values(errors).join(' ');
    const k = Object.keys(errors)[0];
    ($('f-' + k) || root.querySelector('input[name="' + k + '"]'))?.focus();
  }
  function updateProfile() {
    const p = profileFor(answer.system);
    if ($('system-profile'))
      $('system-profile').textContent = p
        ? p.name +
          ' is documented as a ' +
          (p.policy
            ? 'policy-management platform. We’ll check the functions you actually use.'
            : 'CRM/customer platform. We’ll verify where policy administration happens.')
        : 'The name and your reported functions inform system fit. Unlisted products aren’t assumed to be weak.';
  }
  function selectedNames(key) {
    return (
      answer[key]
        .filter((x) => catalog[x])
        .map((x) => catalog[x][0])
        .join(', ') || 'No software activities established'
    );
  }
  function priorityNames(a = answer) {
    return a.priorities
      .map(
        (k) =>
          Object.values(priorityGroups)
            .flat()
            .find((x) => x[0] === k)?.[1] ||
          {
            none: 'Outside perspective',
            unknown: 'Help identifying a priority',
          }[k],
      )
      .filter(Boolean);
  }
  function aiLabel(v) {
    return (
      {
        process: 'Agreed workflow',
        experiment: 'Deliberate trial',
        informal: 'Individual informal use',
        none: 'Not currently used',
        unknown: 'Use not mapped',
      }[v] || 'Not established'
    );
  }
  function supportLabel(v) {
    return (
      {
        advisory: 'Focused plan and expert guidance',
        implementation: 'Outside implementation',
        mix: 'Guidance and implementation',
        decide: 'Help deciding what is worthwhile',
        findings: 'Findings only',
      }[v] || 'Not established'
    );
  }
  function reviewHTML() {
    const fit = systemFit(answer),
      list = [
        [
          'Agency and direction',
          'agency',
          [
            ['Agency', answer.agency],
            [
              'Website',
              answer.noWebsite ? 'No agency website' : answer.website,
            ],
            ['Goal', goals.find((x) => x[0] === answer.goal)?.[1]],
            ['Target', answer.target || answer.audience],
          ],
        ],
        [
          'Policy records and sales',
          'records',
          [
            ['Main system', answer.system],
            [
              'Sales tracking',
              answer.salesHome === 'separate'
                ? answer.crm
                : answer.salesHome === 'same'
                  ? 'Same policy system'
                  : answer.salesHome,
            ],
            ['Preliminary system fit', fit.title],
          ],
        ],
        [
          'Scope of the assessment',
          'growthCaps',
          [
            ['Customer-growth activities', selectedNames('growthCaps')],
            ['Internal-operation activities', selectedNames('opsCaps')],
            ['Carrier activities', selectedNames('carrierCaps')],
          ],
        ],
        [
          'Your next step',
          'timing',
          [
            ['Priorities', priorityNames().join('; ')],
            ['AI use', aiLabel(answer.aiState)],
            [
              'Next-step preference',
              answer.support
                ? supportLabel(answer.support)
                : 'Choose after seeing the findings',
            ],
          ],
        ],
      ];
    return (
      '<div class="helper"><strong>Website intent is recorded, not graded.</strong> A live review will check whether the actual site supports what you want visitors to understand and do.</div>' +
      list
        .map(
          ([title, id, rows]) =>
            '<section class="review-group"><h3>' +
            title +
            '</h3>' +
            rows
              .map(
                ([k, v]) =>
                  '<div class="review-row"><span>' +
                  esc(k) +
                  '</span><strong>' +
                  esc(v || 'Not established') +
                  '</strong></div>',
              )
              .join('') +
            '<button type="button" data-edit="' +
            id +
            '">Edit this section</button></section>',
        )
        .join('')
    );
  }
  function intentText() {
    const m = {
      specialist: 'Relevant to clients like us',
      trust: 'Credible people and experience',
      guidance: 'Useful guidance and clear value',
      difference: 'A meaningful reason to choose the agency',
      service: 'Easy access to help',
      unsure: 'Not yet defined',
    };
    return (
      answer.websiteIntent.map((x) => m[x]).join('; ') || 'Not yet defined'
    );
  }
  function sampleBar() {
    return '<div class="sample-bar"><span>Compare fictional examples:</span><button data-demo="advisory">Capable team</button><button data-demo="implementation">Execution help</button><button data-demo="healthy">Dependable workflows</button></div>';
  }
  function download() {
    emit('ATI findings downloaded');
    const url = URL.createObjectURL(
      new Blob([exportReport()], { type: 'text/markdown;charset=utf-8' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wrkstream-ati-findings.md';
    root.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Your assessment has been downloaded.');
  }
  function loadDemo(kind) {
    answer = {
      ...blank(),
      agency: 'Northfield Example Agency',
      website: 'https://example.com/',
      audience: 'commercial',
      target: 'contractors in northern Illinois',
      size: '6-15',
      goal: 'attract',
      vision: 'grow',
      visionTiming: 'five',
      system: 'HawkSoft',
      techSpendBasis: 'total',
      techSpend: '1400',
      carrierNews: ['email', 'rep'],
      newsSharing: 'forwarded',
      recordFunctions: [
        'clients',
        'policies',
        'documents',
        'renewals',
        'downloads',
      ],
      salesHome: 'same',
      websiteIntent: ['specialist', 'trust'],
      action: 'quote',
      handoff: 'shared',
      followup: 'tracked',
      measurement: 'activity',
      growthCaps: ['content', 'email', 'intake'],
      opsProcess: 'repeatable',
      opsCaps: ['tasks', 'ce', 'meetings', 'transcripts', 'knowledge'],
      carrierCount: '6-15',
      wholesale: 'yes',
      carrierProcess: 'person',
      carrierCaps: ['appetite', 'campaigns', 'downloads'],
      tools: {
        content: { name: 'Marketing provider', status: 'well' },
        intake: { name: 'Website forms', status: 'friction' },
        meetings: { name: 'Google Meet', status: 'well' },
        transcripts: { name: 'Meeting assistant', status: 'well' },
        appetite: {
          name: 'Shared files and experienced staff',
          status: 'friction',
        },
      },
      aiState: 'experiment',
      aiTasks: ['content', 'meetings'],
      aiTools: 'Writing and meeting assistants',
      priorities: ['message', 'measurement'],
      example:
        'We see inquiries but not which activity creates contractor accounts.',
      timing: 'quarter',
      authority: 'me',
      support: 'advisory',
      demo: 'Capable internal team',
    };
    if (kind === 'implementation')
      Object.assign(answer, {
        demo: 'Outside execution needed',
        goal: 'convert',
        handoff: 'variable',
        followup: 'inconsistent',
        opsProcess: 'person',
        priorities: ['followup', 'rework'],
        support: 'implementation',
      });
    if (kind === 'healthy')
      Object.assign(answer, {
        demo: 'Dependable workflows',
        vision: 'steady',
        handoff: 'assigned',
        followup: 'tracked',
        measurement: 'measured',
        opsProcess: 'measured',
        carrierProcess: 'reviewed',
        priorities: ['none'],
        newsSharing: 'shared',
        tools: {
          meetings: { name: 'Google Meet', status: 'well' },
          appetite: { name: 'Maintained carrier guide', status: 'well' },
        },
        aiState: 'none',
        aiTasks: [],
        aiTools: '',
        support: 'findings',
      });
    reportLens = 'growth';
    visited = activeQuestions().map((q) => q.id);
    move('report');
  }
  function spendText(a = answer) {
    if (a.techSpendBasis === 'unknown' || !a.techSpendBasis)
      return 'Monthly software spend is not known yet.';
    const dollars = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseMoney(a.techSpend));
    return (
      dollars +
      ' per month ' +
      (a.techSpendBasis === 'person' ? 'per person' : 'for the agency') +
      ' (your estimate).'
    );
  }
  function areaStory(a, lens, r = evaluate(a)) {
    const f = r.findings.find((x) => x.lens === lens);
    let status = '',
      said = '';
    if (lens === 'growth') {
      if (
        ['personal', 'inconsistent'].includes(a.followup) ||
        a.handoff === 'variable'
      ) {
        status = 'Follow-up needs a clearer path';
        said =
          'You said that assigning inquiries or following up depends on the person, or does not happen consistently.';
      } else if (['activity', 'none'].includes(a.measurement)) {
        status = 'Results are hard to trace';
        said =
          a.measurement === 'activity'
            ? 'You can see visits or inquiries, but cannot reliably connect them to the clients they become.'
            : 'You said the agency does not yet track which marketing and sales efforts bring in clients.';
      } else if (a.measurement === 'retrievable') {
        status = 'The answer takes manual work';
        said =
          'You can find which efforts bring in business, but someone needs to put the information together.';
      } else if (
        a.measurement === 'measured' &&
        ['tracked', 'automated'].includes(a.followup)
      ) {
        status = 'A clear path from inquiry to result';
        said =
          'You described shared follow-up and regular tracking of useful business results.';
      } else {
        status = 'A closer look is needed';
        said =
          'Your answers do not yet show a full picture of how inquiries turn into clients.';
      }
    } else if (lens === 'operations') {
      const map = {
        measured: [
          'Shared and regularly checked',
          'You said important workflows are shared, documented and reviewed.',
        ],
        repeatable: [
          'Shared, but not regularly measured',
          'You said teammates can pick up the work, but results are not consistently measured.',
        ],
        person: [
          'Work depends on individual people',
          'You said important steps or knowledge live in individual heads or inboxes.',
        ],
        reactive: [
          'The team often has to chase the work',
          'You said the agency often reconstructs work, searches for answers or catches things late.',
        ],
      };
      [status, said] = map[a.opsProcess] || [
        'A closer look is needed',
        'We need to check how a real task moves through the agency.',
      ];
    } else {
      const map = {
        reviewed: [
          'The team has a current place to check',
          'You said a named person keeps shared carrier guidance up to date.',
        ],
        shared: [
          'Notes are shared, but updates vary',
          'You said the team shares carrier notes or files without a regular check.',
        ],
        person: [
          'Answers live with people',
          'You said staff ask an experienced coworker or carrier contact for guidance.',
        ],
        scattered: [
          'Answers take some searching',
          'You said people search carrier portals, emails or older files.',
        ],
        na: [
          'No current problem reported',
          'You said the current approach works for your agency.',
        ],
      };
      [status, said] = map[a.carrierProcess] || [
        'A closer look is needed',
        'We have not established where staff get current carrier guidance.',
      ];
      if (a.newsSharing === 'missed') {
        status = 'Important updates can be missed';
        said += ' You also said updates do not always reach the right people.';
      }
    }
    if (f) {
      const focused = {
        'G-WEBSITE': [
          'Website goals need a live check',
          'You chose website relevance or visibility as a priority. You told us what visitors should understand and do; the actual site has not been checked.',
        ],
        'G-RETENTION': ['Existing-client growth is a priority', f.basis],
        'O-ADOPTION': ['Some tools need attention', f.basis],
        'O-SPEND': ['Software costs need a clear view', f.basis],
        'O-CE': ['Staff requirements need a closer look', f.basis],
        'S-FIT': ['Policy records need a closer look', f.basis],
        'C-CAMPAIGN': ['A carrier opportunity is worth checking', f.basis],
        'C-RESULTS': ['Carrier results are a priority', f.basis],
      };
      if (focused[f.id]) [status, said] = focused[f.id];
    }
    return {
      status,
      said,
      meaning:
        f?.implication ||
        'No specific business problem is established by these answers. Keep what works and verify any change against a real need.',
      check:
        f?.check ||
        'Choose one real example and confirm that the process works as described before changing it.',
      finding: f,
    };
  }
  function renderFindingsContent() {
    const r = evaluate(answer),
      primary = r.findings[0],
      stories = Object.fromEntries(
        ['growth', 'operations', 'carriers'].map((l) => [
          l,
          areaStory(answer, l, r),
        ]),
      );
    if (!stories[reportLens]) reportLens = 'growth';
    const story = stories[reportLens];
    $('app').innerHTML =
      (answer.demo
        ? '<div class="demo-banner"><strong>Fictional example: ' +
          esc(answer.demo) +
          '.</strong> These answers were filled in to show the experience. <button class="quiet" data-fresh>Start with my own agency</button></div>'
        : '') +
      '<div class="report-head"><p class="eyebrow">Your Agency Technology Index findings</p><h1 id="heading" tabindex="-1">' +
      esc(answer.agency) +
      '</h1><p>' +
      esc(answer.target ? 'Your client focus: ' + answer.target + '. ' : '') +
      'Your goal: ' +
      esc(
        goals.find((x) => x[0] === answer.goal)?.[1] ||
          'find the next useful improvement',
      ) +
      '.</p><span class="report-source">Based on your answers. Website and system checks still need to be done.</span></div>' +
      '<section class="first-priority"><p class="eyebrow">Start here</p><h2>' +
      esc(
        primary?.title ||
          'Keep the parts that work. Check one decision at a time.',
      ) +
      '</h2><p>' +
      esc(
        primary?.check ||
          'Your answers have not established a specific technology problem. Choose a real business decision before adding work or software.',
      ) +
      '</p><div class="business-note"><strong>Why this comes first</strong><span>' +
      esc(
        primary?.implication ||
          'A change should solve a real problem or help the agency reach a clear goal. More tools are not an outcome by themselves.',
      ) +
      '</span></div></section>' +
      '<section class="agency-story"><div class="story-heading"><h2>What your answers tell us</h2><p>Select a card to see its findings below. Choosing a different card changes the details underneath.</p></div><div class="lens-tabs" role="tablist" aria-label="Explore findings by business area">' +
      ['growth', 'operations', 'carriers']
        .map(
          (l) =>
            '<button role="tab" id="tab-' +
            l +
            '" aria-selected="' +
            (reportLens === l) +
            '" aria-controls="lens-detail" tabindex="' +
            (reportLens === l ? '0' : '-1') +
            '" data-report-lens="' +
            l +
            '"><span>' +
            labels[l] +
            '</span><strong>' +
            esc(stories[l].status) +
            '</strong><small>' +
            (reportLens === l
              ? 'Showing these findings below'
              : 'View these findings') +
            '</small></button>',
        )
        .join('') +
      '</div><div class="lens-detail" role="tabpanel" id="lens-detail" aria-labelledby="tab-' +
      reportLens +
      '" tabindex="-1"><h3 class="selected-area-title">' +
      esc(labels[reportLens]) +
      ' findings</h3><div class="insight-row"><span>You told us</span><p>' +
      esc(story.said) +
      '</p></div><div class="insight-row"><span>What that could mean</span><p>' +
      esc(story.meaning) +
      '</p></div><div class="insight-row next-check"><span>One thing to check</span><p>' +
      esc(story.check) +
      '</p></div></div></section>' +
      '<section class="next-decision"><p class="eyebrow">Your next decision</p><h2>What would help your team act on this?</h2><p>Now that you’ve seen the findings, choose the kind of help that fits your team. The findings stay the same whichever path you choose.</p><button class="primary" id="support-button">' +
      (answer.support
        ? 'Review my next-step options'
        : 'Choose the help that fits') +
      '</button>' +
      (answer.support
        ? '<p class="hint">Current preference: ' +
          esc(supportLabel(answer.support)) +
          '.</p>'
        : '') +
      '</section>' +
      '<section class="report-detail report-evidence"><h2>Your systems, website goals and software spend</h2><div class="detail-grid"><section><h3>Main policy system</h3><p><strong>' +
      esc(answer.system) +
      '</strong></p><p>' +
      esc(r.fit.title) +
      '. ' +
      esc(r.fit.note) +
      '</p>' +
      (r.fit.profile
        ? '<a href="' +
          esc(r.fit.profile.source) +
          '" target="_blank" rel="noopener noreferrer">Product-role source</a>'
        : '') +
      '</section><section><h3>Website intent</h3><p>' +
      esc(intentText()) +
      '</p><p>Main action: ' +
      esc(actionLabels[answer.action] || 'Not yet chosen') +
      '.</p><p>' +
      esc(answer.noWebsite ? 'No agency website' : answer.website) +
      '</p><p class="hint">This is the intended experience. No website scan has been performed.</p></section><section><h3>Software spend</h3><p>' +
      esc(spendText()) +
      '</p><p>No savings or return has been estimated. Cost needs to be compared with use and business value.</p></section><section><h3>Carrier news</h3><p>' +
      esc(carrierNewsText()) +
      '</p><p>' +
      esc(
        {
          shared: 'Someone shares updates in a place the team uses.',
          forwarded: 'Updates are forwarded or discussed in meetings.',
          individual: 'Each person keeps up on their own.',
          missed: 'Important updates sometimes get missed.',
          unknown: 'Team sharing is not yet established.',
        }[answer.newsSharing] || 'Not yet established',
      ) +
      '</p></section></div></section>' +
      '<section class="report-detail report-checks"><h2>Checks to carry forward</h2><div class="methods"><ol>' +
      r.findings
        .map(
          (f) =>
            '<li><strong>' +
            esc(f.title) +
            '</strong> ' +
            esc(f.check) +
            '</li>',
        )
        .join('') +
      '</ol><p>These are answer-based observations, not a grade or a comparison with other agencies. Unknown answers are not treated as failures. Product names do not prove available features or good performance.</p><p>No live website, system or peer-data checks are performed. AI use and software spend do not earn or lose points by themselves.</p></div></section>' +
      '<div class="report-toolbar"><button class="secondary" id="download">Save my assessment</button><button class="secondary" id="edit-answers">Review my answers</button><button class="quiet" id="print-report">Print / save as PDF</button></div>' +
      sampleBar() +
      '<p class="local-note">Your answers stay in this browser until you choose to share them. Downloading findings does not send a message or book a meeting.</p>';
    $('support-button').onclick = () => scope();
    $('download').onclick = download;
    $('edit-answers').onclick = () => move('review');
    $('print-report').onclick = () => window.print();
  }
  function carrierNewsText(a = answer) {
    const names = {
      email: 'Carrier emails or newsletters',
      rep: 'Carrier-rep calls or meetings',
      portal: 'Carrier portals',
      events: 'Webinars, events or association updates',
      coworkers: 'Coworkers',
      na: 'Not relevant',
      unknown: 'Not sure',
    };
    return (
      (a.carrierNews || [])
        .map((x) => names[x])
        .filter(Boolean)
        .join('; ') || 'Sources not yet established.'
    );
  }
  function exportReport() {
    const r = evaluate(answer);
    return (
      '# WRKSTREAM Agency Technology Index\n\n' +
      (answer.demo ? 'FICTIONAL EXAMPLE: ' + answer.demo + '\n\n' : '') +
      'Agency: ' +
      answer.agency +
      '\nWebsite: ' +
      (answer.noWebsite ? 'No website' : answer.website) +
      '\n\n## Start here\n' +
      (r.findings[0]?.title ||
        'Keep what works; check a real decision before changing it.') +
      '\n\n' +
      ['growth', 'operations', 'carriers']
        .map((l) => {
          const a = areaStory(answer, l, r);
          return (
            '## ' +
            labels[l] +
            '\n' +
            a.status +
            '\n\nYou told us: ' +
            a.said +
            '\n\nWhat that could mean: ' +
            a.meaning +
            '\n\nNext check: ' +
            a.check +
            '\n'
          );
        })
        .join('\n') +
      '\n## Software spend\n' +
      spendText() +
      '\n\n## Next step\n' +
      (answer.support
        ? r.routeTitle + '\n' + r.routeText
        : 'Support preference has not been chosen. The findings are available without choosing an engagement.') +
      '\n\n## Assessment limits\nSelf-reported answers. No website inspection, system access, peer benchmark or savings estimate has been performed.\nRules: ' +
      r.rules.join(', ') +
      '\nVersion: ' +
      VERSION +
      '\n\n## Answer record\n```json\n' +
      JSON.stringify(answer, null, 2) +
      '\n```\n'
    );
  }

  const CONTACT = { email: 'justin@wrkstream.com', bookingUrl: '' };
  const systemDirectory = [
    ['Agency Advantage', 'The Agency Advantage'],
    ['AgencyBloc AMS+', 'AgencyBloc AMS plus'],
    ['Agency Matrix', 'AgencyMatrix'],
    ['AgencyPro', 'Agency Software'],
    ['AMS360', 'Vertafore AMS 360'],
    ['Applied CanaryAMS', 'Canary AMS'],
    ['Applied DORIS', 'Doris'],
    ['Applied Epic', 'Epic'],
    ['Applied TAM', 'TAM The Agency Manager'],
    ['Applied Vision', 'Vision'],
    ['Better Agency', ''],
    ['EbixASP', 'Ebix ASP'],
    ['AgentDesk', 'eBridge'],
    ['eVo', 'Evolution'],
    ['EZLynx', 'EZ Lynx'],
    ['HawkSoft', 'Hawk Soft'],
    ['InsurancePro', 'ITC Insurance Pro'],
    ['JenesisClassic', 'Jenesis Classic'],
    ['JenesisNow', 'Jenesis Now'],
    ['NASA Eclipse', 'Eclipse'],
    ['Nexsure', 'Dyad XDTI'],
    ['Newton', 'Agency Systems'],
    ['NextAgency', 'Next Agency'],
    ['Novidea', ''],
    ['NowCerts', 'Now Certs'],
    ['Partner Platform', 'SIS Partner XE'],
    ['PowerManage', 'Quomation'],
    ['QQCatalyst', 'Vertafore QQ Catalyst'],
    ['Record Guardian', ''],
    ['Sagitta', 'Vertafore'],
    ['Special Agent', ''],
    ['Veruna', ''],
    ['Xanatek', ''],
    ['Spreadsheets and email', 'Excel Google Sheets'],
    ['Another system', 'Custom internal system'],
  ]
    .map(([name, aliases]) => ({ name, aliases }))
    .sort((a, b) => a.name.localeCompare(b.name));
  function matchingSystems(query = '') {
    const q = query.trim().toLowerCase();
    return systemDirectory.filter((s) =>
      (s.name + ' ' + s.aliases).toLowerCase().includes(q),
    );
  }
  function systemPicker() {
    return (
      '<div class="field system-picker" id="wrap-system"><label for="f-system">Main policy and client-record system <span aria-hidden="true">*</span></label><div class="system-search"><input type="text" id="f-system" name="system" role="combobox" aria-required="true" aria-autocomplete="list" aria-expanded="false" aria-controls="system-options" autocomplete="off" value="' +
      esc(answer.system) +
      '" placeholder="Search systems or enter your own"><button type="button" id="browse-systems" data-browse-picker="system" aria-label="Browse all systems"><svg viewBox="0 0 18 12" width="16" height="12" aria-hidden="true"><path d="m2 2 7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></div><div class="system-options" id="system-options" role="listbox" aria-label="Policy-system suggestions" hidden></div><p class="field-error" id="error-system"></p><p class="hint">Search ' +
      systemDirectory.length +
      ' entries, choose a suggestion, or type a system that is not listed.</p></div>'
    );
  }
  let systemActive = -1,
    activePicker = 'system';
  function openSystems({ all = false, kind = activePicker } = {}) {
    activePicker = kind;
    const box = $(kind + '-options'),
      input = $('f-' + kind);
    if (!box || !input) return;
    const matches =
      kind === 'crm'
        ? matchingCRM(all ? '' : input.value)
        : matchingSystems(all ? '' : input.value);
    systemActive = -1;
    input.removeAttribute('aria-activedescendant');
    box.innerHTML = matches.length
      ? matches
          .map(
            (item, i) =>
              '<button type="button" role="option" aria-selected="false" id="' +
              kind +
              '-option-' +
              i +
              '" data-system-name="' +
              esc(item.name) +
              '" data-system-kind="' +
              kind +
              '">' +
              esc(item.name) +
              '</button>',
          )
          .join('')
      : '<p>No listed match. Keep the name you entered.</p>';
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }
  function closeSystems() {
    for (const kind of ['system', 'crm']) {
      const box = $(kind + '-options'),
        input = $('f-' + kind);
      if (box) box.hidden = true;
      if (input) {
        input.setAttribute('aria-expanded', 'false');
        input.removeAttribute('aria-activedescendant');
      }
    }
    systemActive = -1;
  }
  function chooseSystem(name, kind = activePicker) {
    const input = $('f-' + kind);
    if (['Another system', 'Another CRM or sales tool'].includes(name)) {
      answer[kind] = '';
      input.value = '';
      input.placeholder =
        'Type the name of your ' +
        (kind === 'crm' ? 'CRM or sales tool' : 'system');
      closeSystems();
      input.focus({ preventScroll: true });
      closeSystems();
      save();
      return;
    }
    answer[kind] = name;
    input.value = name;
    closeSystems();
    if (kind === 'system') updateProfile();
    save();
    input.focus({ preventScroll: true });
    closeSystems();
  }

  const visionOptions = [
    [
      'steady',
      'Keep the agency steady and profitable',
      'Maintain a healthy business without adding unnecessary work.',
    ],
    [
      'grow',
      'Grow the book of business',
      'Build a larger agency or expand the team.',
    ],
    [
      'sell',
      'Prepare to sell the book or agency',
      'Get the business ready for a sale when the time is right.',
    ],
    [
      'retire',
      'Prepare for retirement',
      'Reduce reliance on me and plan who takes over the work.',
    ],
    [
      'family',
      'Pass it to family or a successor',
      'Help the next owner or leader take over smoothly.',
    ],
    [
      'explore',
      'I’m still deciding',
      'I want to think through the long-term direction.',
    ],
  ];
  function visionLabel(a = answer) {
    return (
      visionOptions.find((x) => x[0] === a.vision)?.[1] ||
      'Long-term direction not specified'
    );
  }
  function visionContext(a = answer) {
    return (
      {
        steady:
          'Favor changes that reduce repeated work and keep the agency manageable.',
        grow: 'Favor repeatable work and clear results that can support a larger book.',
        sell: 'Clear records and repeatable work may help a future transition. This does not estimate sale value or readiness.',
        retire:
          'Check which daily tasks or relationships depend on you and how someone else could take them over.',
        family:
          'Make key knowledge, roles and routines easier for the next leader to use.',
        explore:
          'Use the near-term findings to inform the bigger direction without committing to a new stack.',
      }[a.vision] || ''
    );
  }
  function parseMoney(value) {
    const raw = String(value ?? '').replace(/[$,\s]/g, '');
    if (!/^\d+(?:\.\d{0,2})?$/.test(raw)) return null;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? Math.round(n) : null;
  }
  function money(value) {
    const n = parseMoney(value);
    return n === null
      ? ''
      : new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(n);
  }
  function editingMoney(value) {
    const raw = String(value ?? '').replace(/[$,\s]/g, '');
    if (!raw) return '';
    const n = parseMoney(raw);
    return n === null ? value : money(n);
  }
  function currencyField() {
    return (
      '<div class="field currency-field" id="wrap-techSpend"><label for="f-techSpend">' +
      (answer.techSpendBasis === 'person'
        ? 'Monthly software cost per person'
        : 'Monthly software cost for the agency') +
      ' (USD) <span aria-hidden="true">*</span></label><input type="text" inputmode="decimal" autocomplete="off" aria-required="true" aria-describedby="spend-confirmation" name="techSpend" id="f-techSpend" value="' +
      esc(money(answer.techSpend)) +
      '" placeholder="$12,000"><p class="currency-confirmation" id="spend-confirmation">' +
      esc(
        money(answer.techSpend)
          ? money(answer.techSpend) +
              ' per month ' +
              (answer.techSpendBasis === 'person'
                ? 'per person'
                : 'for the agency')
          : 'Use a rough monthly estimate. Commas and dollar signs are accepted.',
      ) +
      '</p><p class="field-error" id="error-techSpend"></p></div>'
    );
  }
  patchQuestion('goal', {
    title: 'What should your technology help your business achieve next?',
  });
  const visionQuestion = {
    id: 'vision',
    group: 'agency',
    title: 'Where do you want to take the agency over the next few years?',
    intro:
      'Your longer-term direction helps put the next 90 days in context. Choose the closest answer, including “I’m still deciding” if that fits.',
    body: () =>
      options('vision', visionOptions) +
      '<div class="fields" style="margin-top:25px">' +
      select('visionTiming', 'Any timing in mind? (optional)', [
        ['year', 'Within the next year'],
        ['two', 'In one to two years'],
        ['five', 'In three to five years'],
        ['longer', 'Further out'],
        ['unsure', 'No date yet'],
      ]) +
      field(
        'visionNote',
        'Anything else about that direction? (optional)',
        'For example: a family member will take over day-to-day work',
        { area: true },
      ) +
      '</div>',
  };
  questions.splice(
    questions.findIndex((q) => q.id === 'context'),
    0,
    visionQuestion,
  );
  const originalContextBody = questions.find((q) => q.id === 'context').body;
  patchQuestion('context', {
    body: () =>
      originalContextBody().replace(
        'People in your agency',
        'Number of people working in your agency',
      ),
  });
  patchQuestion('records', {
    body: () =>
      '<div class="system-explainer"><div><strong>Policy records</strong><p>Where staff find coverage, policy documents, renewals and service history.</p></div><div><strong>The sales cycle</strong><p>Where staff track a potential client, the quote, the next call and the sale.</p></div></div>' +
      systemPicker() +
      '<p class="name-profile" id="system-profile"></p><h2 class="mini-title">What does your team actually use it for?</h2><p class="selection-hint">Select all that apply.</p>' +
      options('recordFunctions', recordChoices, { multi: true, chips: true }),
  });
  patchQuestion('sales', {
    title: 'Where do you track the sales cycle for a potential client?',
    intro:
      'Think about the first conversation, a quote, follow-up calls and whether they buy. Where can your team see those steps?',
    body: () =>
      options('salesHome', [
        [
          'same',
          'In ' + (answer.system || 'our policy system'),
          'We also use it to track potential clients, quotes and sales follow-up.',
        ],
        [
          'separate',
          'In a separate sales or CRM tool',
          'Another product tracks the steps from a new opportunity to a sale.',
        ],
        [
          'manual',
          'In shared spreadsheets or inboxes',
          'We use a shared list or inbox to keep track of sales steps.',
        ],
        [
          'individual',
          'Each person keeps their own records',
          'There isn’t one place to see sales activity across the team.',
        ],
        [
          'unknown',
          'I’m not sure',
          'Someone else on the team may manage this.',
        ],
      ]),
  });
  patchQuestion('techSpend', {
    body: () =>
      options('techSpendBasis', [
        [
          'total',
          'I know the total for the agency',
          'Our software monthly costs across the business.',
        ],
        [
          'person',
          'I know the monthly cost per person',
          'A software-cost estimate for each team member.',
        ],
        ['unknown', 'I’m not sure', 'We do not have a clear number at hand.'],
      ]) +
      (['total', 'person'].includes(answer.techSpendBasis)
        ? '<div style="margin-top:25px">' + currencyField() + '</div>'
        : ''),
  });
  function suggestedSupport(a = answer) {
    const r = evaluate(a);
    if (!r.findings.length || ['later', 'ideas'].includes(a.timing))
      return {
        value: 'findings',
        why: !r.findings.length
          ? 'These answers have not established a paid project. Keep the findings and verify one real decision.'
          : 'You are exploring or planning for later. Keep the findings without forcing a project now.',
      };
    if (
      a.priorities.includes('rework') &&
      ['person', 'reactive'].includes(a.opsProcess)
    )
      return {
        value: 'mix',
        why: 'You described hands-on workflow issues and work that depends on individuals. A shared plan can establish which changes your team can handle and where delivery help is useful.',
      };
    if (['repeatable', 'measured'].includes(a.opsProcess))
      return {
        value: 'advisory',
        why: 'You described a team with repeatable ways of working. A focused plan can help you make better use of that base before adding outside delivery.',
      };
    return {
      value: 'decide',
      why: 'There are useful things to check, but the scope is not clear yet. Validate the priority before committing to implementation.',
    };
  }
  const supportChoices = [
    [
      'advisory',
      'A focused plan and expert guidance',
      'Our team can do the work. Help us check the opportunity, choose changes and make a plan.',
    ],
    [
      'implementation',
      'Help implementing a defined improvement',
      'We need someone to set up, build or connect the agreed solution and help us use it.',
    ],
    [
      'mix',
      'A mix of guidance and implementation',
      'Our team can do some of the work. We need help making decisions or getting the rest done.',
    ],
    [
      'decide',
      'Help deciding what is worth doing',
      'We want an independent view before committing people, money or a new tool.',
    ],
    [
      'findings',
      'The findings only, for now',
      'Give us the useful observations. We will decide when and whether to take another step.',
    ],
  ];
  function guidedSupportBody() {
    const suggestion = suggestedSupport();
    return options(
      'support',
      supportChoices.map(([v, t, d]) => [
        v,
        t,
        d,
        v === suggestion.value ? suggestion.why : '',
        v === suggestion.value ? 'Suggested for your agency' : '',
      ]),
      { columns: 1 },
    );
  }
  function scope() {
    $('modal-content').innerHTML =
      '<p class="eyebrow">After your findings</p><h2>What would help your team put this into practice?</h2><p>Choose the help that fits. One starting point is suggested from your answers. ' +
      (answer.support
        ? 'Your earlier choice is selected, and you can change it.'
        : 'Nothing is selected for you.') +
      '</p>' +
      guidedSupportBody() +
      '<p class="error" id="support-error" role="alert"></p><div class="report-toolbar"><button class="primary" id="show-route">Show my next step</button><button class="quiet" id="keep-findings">Back to my findings</button></div>';
    $('modal').showModal();
    $('keep-findings').onclick = () => $('modal').close();
    $('show-route').onclick = () => {
      if (!answer.support) {
        $('support-error').textContent =
          'Choose the option that fits, including findings only.';
        return;
      }
      save();
      showSupportRoute();
    };
  }
  function showSupportRoute() {
    const r = evaluate(answer),
      canDiscuss = ['advisory', 'implementation'].includes(r.route);
    $('modal-content').innerHTML =
      '<p class="eyebrow">A next step that fits</p><h2>' +
      esc(r.routeTitle) +
      '</h2><p>' +
      esc(r.routeText) +
      '</p><p><strong>What you would leave with</strong></p><p>' +
      (r.route === 'advisory'
        ? 'A checked priority and a clear plan: what to change, who will do it and how to tell whether it helped.'
        : r.route === 'implementation'
          ? 'One agreed improvement, put into use and tested, with a person responsible and a way to measure the result.'
          : 'Your findings and one useful check. You can return to the decision when it is worthwhile for the agency.') +
      '</p><div class="route-actions">' +
      (canDiscuss
        ? '<button class="primary" id="discuss-route">Discuss this next step</button>'
        : '') +
      '<button class="' +
      (canDiscuss ? 'secondary' : 'primary') +
      '" id="share-route">Share findings with my team</button><button class="quiet" id="route-done">Return to my findings</button></div><p class="hint">No meeting or purchase is created here. You choose whether to contact WRKSTREAM.</p>';
    $('route-done').onclick = () => {
      $('modal').close();
      renderReport();
    };
    $('share-route').onclick = () => openShare();
    if ($('discuss-route')) $('discuss-route').onclick = () => openBooking();
  }
  function shareSummary(a = answer) {
    const r = evaluate(a);
    return (
      a.agency +
      ': Agency Technology Index findings\n\nGoal: ' +
      (goals.find((x) => x[0] === a.goal)?.[1] ||
        'Find the next useful improvement') +
      '\nWebsite: ' +
      (a.noWebsite ? 'No website' : a.website) +
      '\n\nFirst step: ' +
      (r.findings[0]?.title ||
        'Keep what works and check a specific decision.') +
      '\n' +
      (r.findings[0]?.check || 'No material bottleneck was established.') +
      '\n\n' +
      ['growth', 'operations', 'carriers']
        .map((l) => labels[l] + ': ' + areaStory(a, l, r).status)
        .join('\n') +
      '\n\nThese are answer-based findings, not a live website or system audit.\nPrepared with WRKSTREAM Agency Technology Index.'
    );
  }
  function validEmail(value) {
    return (
      /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(String(value).trim()) &&
      !/[\r\n]/.test(value)
    );
  }
  function emailHref(to, subject, body) {
    return (
      'mailto:' +
      encodeURIComponent(to.trim()) +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
    );
  }
  function meetingEmail() {
    const r = evaluate(answer);
    return emailHref(
      CONTACT.email,
      'ATI findings review: ' + answer.agency,
      'Hi Justin,\n\nI would like to discuss the ATI findings for ' +
        answer.agency +
        '.\n\nWebsite: ' +
        (answer.noWebsite ? 'No website' : answer.website) +
        '\nSuggested focus: ' +
        (r.findings[0]?.title || 'Review a specific technology decision') +
        '\nHelp I am considering: ' +
        supportLabel(answer.support) +
        '\n\nPlease send me a time or your TidyCal link.\n\nThanks',
    );
  }
  function openBooking() {
    emit('ATI consultation opened');
    const focus =
      evaluate(answer).findings[0]?.title || 'Your next technology decision';
    $('modal-content').innerHTML =
      '<p class="eyebrow">Discuss your ATI findings</p><h2>Turn the priority into a useful conversation.</h2><div class="meeting-focus"><span>Agency</span><strong>' +
      esc(answer.agency) +
      '</strong><span>Focus</span><strong>' +
      esc(focus) +
      '</strong></div><p>Send Justin your findings and answers so he can prepare for a conversation. You can complete and download the index without sending anything.</p>' +
      (config.preview
        ? '<p class="helper"><strong>Review preview.</strong> This form will show a test confirmation. No email will be sent.</p>'
        : answer.demo
          ? '<p class="helper">This fictional example can be explored, but cannot be sent as a real inquiry. Start with your own agency to request a conversation.</p>'
          : '') +
      '<form id="ati-inquiry" class="inquiry-form"><div class="two-fields"><div class="field"><label for="inquiry-name">Your name</label><input id="inquiry-name" name="contactName" autocomplete="name" maxlength="120" required></div><div class="field"><label for="inquiry-email">Work email</label><input id="inquiry-email" name="contactEmail" type="email" autocomplete="email" maxlength="200" required></div></div><div class="inquiry-trap" aria-hidden="true"><label>Leave empty<input name="company_url" tabindex="-1" autocomplete="off"></label></div><label class="inquiry-consent"><input type="checkbox" name="consent" required><span>Share my ATI findings and answers with WRKSTREAM, including software spend and any transition plans I entered, to discuss possible help.</span></label><p class="hint">Use agency-level information only. Do not enter client records, policyholder details or passwords. Your details are used to respond to this request; this does not subscribe you to marketing.</p><p class="error" id="inquiry-error" role="alert"></p><div class="report-toolbar"><button class="primary" type="submit" id="inquiry-submit" ' +
      (!config.preview && answer.demo ? 'disabled' : '') +
      '>' +
      (config.preview
        ? 'Test the request flow'
        : 'Send my findings to Justin') +
      '</button><button class="quiet" type="button" id="booking-back">Back to my findings</button></div><div id="inquiry-result" tabindex="-1" role="status"></div></form><p class="hint">Sending a request does not book a meeting or commit you to a purchase. We’ll arrange a time by email; online booking is not connected yet.</p>';
    $('modal').showModal();
    $('booking-back').onclick = () => {
      $('modal').close();
      renderReport();
    };
    $('ati-inquiry').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget,
        button = $('inquiry-submit'),
        result = $('inquiry-result');
      if (button.disabled) return;
      const fields = new FormData(form),
        name = String(fields.get('contactName') || '').trim(),
        email = String(fields.get('contactEmail') || '').trim();
      if (!name || !validEmail(email) || !fields.get('consent')) {
        $('inquiry-error').textContent =
          'Enter your name, a valid work email, and confirm what you want to share.';
        return;
      }
      $('inquiry-error').textContent = '';
      button.disabled = true;
      button.textContent = 'Preparing request…';
      const campaign = {};
      for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
        const value = new URLSearchParams(location.search).get(key);
        if (value && /^[a-z0-9_\- .]{1,80}$/i.test(value))
          campaign[key] = value;
      }
      try {
        const response = await fetch('/api/ati/inquiry', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            name,
            email,
            consent: true,
            company_url: String(fields.get('company_url') || ''),
            answers: answer,
            campaign,
          }),
        });
        if (!response.ok) throw new Error('Delivery unavailable');
        const data = await response.json();
        form
          .querySelectorAll('input')
          .forEach((input) => (input.disabled = true));
        result.innerHTML = data.preview
          ? '<h3>Preview complete. Nothing was sent.</h3><p>On the live site, Justin would receive your contact details, ATI answers and findings for this conversation.</p>'
          : '<h3>Your findings reached WRKSTREAM.</h3><p>Justin can now review your answers and follow up at ' +
            esc(email) +
            '. No meeting has been booked yet.</p>';
        button.textContent = data.preview
          ? 'Preview complete'
          : 'Request received';
        emit('ATI consultation requested');
      } catch {
        if (controller.signal.aborted) return;
        button.disabled = false;
        button.textContent = config.preview
          ? 'Try the preview again'
          : 'Try sending again';
        result.innerHTML =
          '<div class="inquiry-fallback"><h3>Your request could not be delivered.</h3><p>Your answers are still saved in this browser. You can retry, or open an email draft to Justin. Download and attach your full findings if you want to share the complete answer record.</p><div class="report-toolbar"><a class="primary" href="' +
          esc(meetingEmail()) +
          '">Open email draft</a><button type="button" class="secondary" id="fallback-download">Download full findings</button><button type="button" class="quiet" id="fallback-copy">Copy request summary</button></div></div>';
        $('fallback-download').onclick = download;
        $('fallback-copy').onclick = () =>
          copyText(decodeURIComponent(meetingEmail().split('&body=')[1]));
        emit('ATI consultation fallback');
      }
      result.focus();
    });
  }

  function openShare() {
    emit('ATI share opened');
    $('modal-content').innerHTML =
      '<p class="eyebrow">Share your index findings</p><h2>Bring the right person into the decision.</h2><p>Email a short summary to a colleague, your manager or yourself. Download the full findings if you want to attach them.</p><div class="field"><label for="share-to">Recipient email</label><input id="share-to" type="email" autocomplete="email" placeholder="colleague@youragency.com"><p class="field-error" id="share-error" role="alert"></p></div><details class="email-preview"><summary>Preview the email summary</summary><pre>' +
      esc(shareSummary()) +
      '</pre></details><div class="report-toolbar"><button class="primary" id="prepare-share">Prepare email draft</button><button class="secondary" id="download-share">Download full findings</button><button class="quiet" id="copy-share">Copy summary</button></div><div id="share-ready"></div><p class="hint">No email is sent automatically. The email summary excludes software-spend amounts and the full answer record.</p>';
    $('modal').showModal();
    $('prepare-share').onclick = () => {
      const recipient = $('share-to').value.trim();
      if (!validEmail(recipient)) {
        $('share-error').textContent = 'Enter a valid recipient email address.';
        $('share-to').focus();
        return;
      }
      $('share-error').textContent = '';
      $('share-ready').innerHTML =
        '<a class="primary" href="' +
        esc(
          emailHref(
            recipient,
            answer.agency + ': ATI findings',
            shareSummary(),
          ),
        ) +
        '">Open the email draft</a><p class="hint">Send it from your email app. If you downloaded the full findings, attach the file yourself.</p>';
    };
    $('download-share').onclick = download;
    $('copy-share').onclick = () => copyText(shareSummary());
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied. You can paste it into an email or message.');
    } catch {
      $('modal-content').insertAdjacentHTML(
        'beforeend',
        '<div class="field"><label for="copy-fallback">Select and copy this text</label><textarea id="copy-fallback">' +
          esc(text) +
          '</textarea></div>',
      );
      $('copy-fallback').focus();
      $('copy-fallback').select();
    }
  }
  function renderReport() {
    renderFindingsContent();
    const root = $('app');
    if (answer.vision) {
      root
        .querySelector('.report-head')
        .insertAdjacentHTML(
          'beforeend',
          '<div class="vision-context"><strong>Your longer-term direction: ' +
            esc(visionLabel()) +
            '</strong><span>' +
            esc(visionContext()) +
            '</span></div>',
        );
    }
    const toolbar = root.querySelector('.report-toolbar');
    if (toolbar) {
      toolbar.insertAdjacentHTML(
        'afterbegin',
        '<button class="primary" id="share-findings">Email findings</button>',
      );
      $('share-findings').onclick = () => openShare();
    }
    if ($('download')) $('download').textContent = 'Download findings';
    const next = root.querySelector('.next-decision');
    if (next && !next.querySelector('[data-booking]')) {
      next.insertAdjacentHTML(
        'beforeend',
        '<button class="quiet meeting-link" data-booking>Discuss my findings with WRKSTREAM</button>',
      );
    }
    refreshDrawerButton();
  }
  function renderHeroContent() {
    $('app').innerHTML =
      '<section class="product-hero"><div class="hero-copy"><p class="eyebrow">WRKSTREAM Agency Technology Index</p><h1 id="heading" tabindex="-1">Build the agency<br>you want to run.</h1><p class="hero-lead">See where your technology helps, where work gets stuck, and what to improve next.</p><div class="hero-actions"><button class="primary" id="start">' +
      (answer.agency ? 'Continue my saved index' : 'Start with my agency') +
      '</button><button class="quiet" data-demo="advisory">See an example</button></div><p class="hero-note">Free assessment. No reports or account logins needed.<br>' +
      (answer.agency && answer.demo
        ? 'Saved example answers are loaded.'
        : 'A new assessment starts with blank answers.') +
      '</p></div><div class="hero-preview" aria-label="Illustration of the kind of finding the index can produce"><div class="preview-top"><span>Inside your index findings</span><span>Illustrative example</span></div><p class="preview-lens">Customer growth</p><h2>The lead came in.<br>Who follows up?</h2><div class="preview-path"><div><span>Website inquiry</span><strong>Received</strong></div><div><span>Team responsibility</span><strong>Depends on who sees it</strong></div></div><p class="preview-insight">One useful next step: give every new inquiry a clear person and next action.</p><button class="preview-button" data-demo="implementation">Explore these example findings</button></div></section><section class="hero-coverage"><div><p class="eyebrow">One agency. Three connected views.</p><h2>Look beyond the software list.</h2></div><div class="three-lenses">' +
      ['growth', 'operations', 'carriers']
        .map(
          (g) =>
            '<div class="lens-summary"><h3>' +
            labels[g] +
            '</h3><p>' +
            {
              growth:
                'Find the right clients, make your website useful and follow inquiries through to a sale.',
              operations:
                'Keep policy records, staff requirements, meetings and daily work moving.',
              carriers:
                'Make current information and carrier relationships useful to the whole team.',
            }[g] +
            '</p></div>',
        )
        .join('') +
      '</div></section><section class="example-entry"><h2>Want to look around first?</h2><p>Examples use fictional answers. They are separate from starting your own index.</p><div class="sample-bar"><button data-demo="advisory">View a capable-team example</button><button data-demo="implementation">View an execution-help example</button><button data-demo="healthy">View a dependable-workflow example</button></div></section><p class="local-note">Findings use your answers. No live website inspection or system access is performed. Your answers stay in this browser unless you choose to send them to WRKSTREAM.</p>';
    $('start').onclick = () =>
      move(
        visited
          .filter((id) => activeQuestions().some((q) => q.id === id))
          .at(-1) || 'agency',
      );
    refreshDrawerButton();
  }
  function refreshDrawerButton() {
    if ($('progress-open')) $('progress-open').hidden = current === 'welcome';
  }
  function openDrawer() {
    $('progress-drawer').showModal();
  }
  function closeDrawer() {
    $('progress-drawer').close();
  }
  const crmDirectory = [
    ['AgencyZoom', 'Vertafore Agency Zoom'],
    ['InsuredMine', 'Insured Mine'],
    ['Better Agency', ''],
    ['HubSpot', 'Hub Spot'],
    ['Salesforce', 'Salesforce Sales Cloud'],
    ['Zoho CRM', 'Zoho'],
    ['Pipedrive', 'Pipe Drive'],
    ['Microsoft Dynamics 365', 'Dynamics Dynamics CRM'],
    ['ActiveCampaign', 'Active Campaign'],
    ['Keap', 'Infusionsoft'],
    ['HighLevel', 'GoHighLevel Go High Level'],
    ['monday CRM', 'Monday monday.com'],
    ['Freshsales', 'Freshworks'],
    ['Close', 'Close CRM'],
    ['Copper', 'Copper CRM'],
    ['Salesmate', 'Sales Mate'],
    ['Less Annoying CRM', 'LACRM'],
    ['AgencyBloc AMS+', 'AgencyBloc'],
    ['NextAgency', 'Next Agency'],
    ['Another CRM or sales tool', 'Custom internal system'],
  ]
    .map(([name, aliases]) => ({ name, aliases }))
    .sort((a, b) => a.name.localeCompare(b.name));
  function matchingCRM(query = '') {
    const q = query.trim().toLowerCase();
    return crmDirectory.filter((item) =>
      (item.name + ' ' + item.aliases).toLowerCase().includes(q),
    );
  }
  function crmPicker() {
    return (
      '<div class="field system-picker" id="wrap-crm"><label for="f-crm">Sales / CRM system name <span aria-hidden="true">*</span></label><div class="system-search"><input type="text" id="f-crm" name="crm" role="combobox" aria-required="true" aria-autocomplete="list" aria-expanded="false" aria-controls="crm-options" autocomplete="off" value="' +
      esc(answer.crm) +
      '" placeholder="Search sales tools or enter your own"><button type="button" id="browse-crm" data-browse-picker="crm" aria-label="Browse all CRM and sales tools"><svg viewBox="0 0 18 12" width="16" height="12" aria-hidden="true"><path d="m2 2 7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></div><div class="system-options" id="crm-options" role="listbox" aria-label="CRM and sales-tool suggestions" hidden></div><p class="field-error" id="error-crm"></p><p class="hint">Search ' +
      crmDirectory.length +
      ' entries, choose a suggestion, or type the name of another tool. Tell us what you use, not what you plan to buy.</p></div>'
    );
  }
  patchQuestion('crm', { body: () => crmPicker() });
  function videoPlaceholder() {
    return '<section class="video-guide" aria-labelledby="video-guide-title"><button class="video-stage" data-video-outline aria-label="Video placeholder: preview the planned demo chapters"><span class="video-placeholder-tag">Demo video placeholder</span><span class="video-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="25" height="25"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><strong>See how the ATI works</strong><span class="video-stage-note">Recording will go here. Select to view the planned chapters.</span></button><div class="video-guide-copy"><p class="eyebrow">Before you start</p><h2 id="video-guide-title">Know what to expect.</h2><p>A short walkthrough will explain why to complete the index, how to answer, and what you can do with the findings.</p><ol><li>Why this is worth your time</li><li>A look through the questions</li><li>From your findings to a useful next step</li></ol><p class="hint">Watching will be optional. You can start the index whenever you are ready.</p></div></section>';
  }
  function renderWelcome() {
    renderHeroContent();
    const coverage = $('app').querySelector('.hero-coverage');
    if (coverage) coverage.insertAdjacentHTML('afterend', videoPlaceholder());
  }
  function showVideoOutline() {
    $('modal-content').innerHTML =
      '<p class="eyebrow">Planned demo video</p><h2>A short introduction, in three chapters.</h2><p>This is a placeholder for a walkthrough or a short video series. No video recording is connected yet.</p><ol class="video-outline"><li><strong>Why complete the index?</strong><span>Show how agency goals, current tools and everyday work connect, and the kind of useful priority the owner should expect.</span></li><li><strong>How do I answer?</strong><span>Walk through a few screens. Show single choices, multi-select cards, tool search and “not sure” answers. No reports or logins are needed.</span></li><li><strong>What do I get?</strong><span>Open example findings, switch between the three areas, and show how to share the findings or discuss the next step.</span></li></ol><button class="primary" id="video-outline-close">Back to the page</button>';
    $('modal').showModal();
    $('video-outline-close').onclick = () => $('modal').close();
  }

  // Capture currency edits before the general text-field handler, keeping the stored amount numeric.
  on(
    'input',
    (e) => {
      const el = e.target;
      if (el.name === 'techSpend') {
        const old = el.value,
          caret = el.selectionStart ?? old.length,
          atEnd = caret === old.length;
        const meaningful = old.slice(0, caret).replace(/[$,\s]/g, '').length;
        const formatted = editingMoney(old);
        el.value = formatted;
        const parsed = parseMoney(formatted);
        answer.techSpend = parsed === null ? old : String(parsed);
        let pos = formatted.length;
        if (!atEnd) {
          let n = 0;
          for (let i = 0; i < formatted.length; i++) {
            if (/[\d.]/.test(formatted[i])) n++;
            if (n >= meaningful) {
              pos = i + 1;
              break;
            }
          }
        }
        el.setSelectionRange(pos, pos);
        if ($('spend-confirmation'))
          $('spend-confirmation').textContent =
            parsed === null
              ? 'Enter a monthly amount, or choose “I’m not sure.”'
              : money(parsed) +
                ' per month ' +
                (answer.techSpendBasis === 'person'
                  ? 'per person'
                  : 'for the agency');
        save();
        e.stopImmediatePropagation();
        return;
      }
      if (['system', 'crm'].includes(el.name)) openSystems({ kind: el.name });
    },
    true,
  );
  on('focusout', (e) => {
    if (e.target.name === 'techSpend' && parseMoney(e.target.value) !== null)
      e.target.value = money(e.target.value);
  });
  on('focusin', (e) => {
    if (['f-system', 'f-crm'].includes(e.target.id))
      openSystems({ kind: e.target.name });
  });
  on('keydown', (e) => {
    if (!['f-system', 'f-crm'].includes(e.target.id)) return;
    const kind = e.target.name,
      box = $(kind + '-options');
    if (!box || box.hidden) return;
    const opts = [...box.querySelectorAll('[data-system-name]')];
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSystems();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      systemActive =
        (systemActive +
          (e.key === 'ArrowDown' ? 1 : opts.length - 1) +
          opts.length) %
        opts.length;
      if (opts[systemActive]) {
        opts.forEach((o, i) =>
          o.setAttribute(
            'aria-selected',
            i === systemActive ? 'true' : 'false',
          ),
        );
        e.target.setAttribute('aria-activedescendant', opts[systemActive].id);
        opts[systemActive].scrollIntoView({ block: 'nearest' });
      }
      return;
    }
    if (e.key === 'Enter' && systemActive >= 0 && opts[systemActive]) {
      e.preventDefault();
      chooseSystem(opts[systemActive].dataset.systemName, kind);
    }
  });
  on('click', (e) => {
    const option = e.target.closest('[data-system-name]');
    if (option) {
      chooseSystem(option.dataset.systemName, option.dataset.systemKind);
      return;
    }
    const browse = e.target.closest('[data-browse-picker]');
    if (browse) {
      openSystems({ all: true, kind: browse.dataset.browsePicker });
      return;
    }
    if (!e.target.closest('.system-picker')) closeSystems();
    if (e.target.closest('[data-booking]')) openBooking();
    const nav = e.target.closest('[data-group]');
    if (nav && !nav.disabled) closeDrawer();
  });

  let toastTimer;
  function toast(message) {
    root.querySelector('.toast')?.remove();
    const e = document.createElement('div');
    e.className = 'toast';
    e.setAttribute('role', 'status');
    e.textContent = message;
    root.append(e);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => e.remove(), 4000);
  }
  function updateChecks(key, value, checked, max) {
    const exclusive = ['none', 'unknown', 'unsure', 'na'];
    let values = [...(answer[key] || [])];
    if (checked) {
      if (exclusive.includes(value)) values = [value];
      else {
        values = values.filter((x) => !exclusive.includes(x));
        if (max && values.length >= max) return false;
        values.push(value);
      }
    } else values = values.filter((x) => x !== value);
    answer[key] = values;
    return true;
  }
  on('input', (e) => {
    const el = e.target;
    if (el.dataset.tool) {
      answer.tools[el.dataset.tool] = {
        ...answer.tools[el.dataset.tool],
        name: el.value,
      };
      save();
      return;
    }
    if (
      el.name &&
      !['radio', 'checkbox'].includes(el.type) &&
      el.tagName !== 'SELECT'
    ) {
      answer[el.name] = el.value;
      el.removeAttribute('aria-invalid');
      if ($('error-' + el.name)) $('error-' + el.name).textContent = '';
      $('wrap-' + el.name)?.classList.remove('invalid');
      if (el.name === 'system') updateProfile();
      save();
    }
  });
  on('change', (e) => {
    const el = e.target;
    if (el.dataset.status) {
      answer.tools[el.dataset.status] = {
        ...answer.tools[el.dataset.status],
        status: el.value,
      };
      save();
      return;
    }
    const key = el.name;
    if (!key) return;
    if (el.type === 'checkbox' && key === 'noWebsite') {
      answer.noWebsite = el.checked;
      if (el.checked) answer.website = '';
      save();
      render();
      return;
    }
    if (el.type === 'checkbox') {
      if (!updateChecks(key, el.value, el.checked, Number(el.dataset.max))) {
        el.checked = false;
        toast(
          'Choose up to ' +
            el.dataset.max +
            ' priorities. Deselect one to change it.',
        );
        return;
      }
      root
        .querySelectorAll('input[name="' + key + '"]')
        .forEach((x) => (x.checked = answer[key].includes(x.value)));
      if (key === 'priorities')
        $('priority-count').textContent =
          answer.priorities.length + ' / 2 selected';
    } else {
      answer[key] = el.value;
      if (key === 'vision' && current === 'vision') {
        const submit = $('assessment-form')?.querySelector('[type=submit]');
        if (submit) submit.textContent = 'Continue';
      }
      if (key === 'techSpendBasis') {
        if (el.value === 'unknown') answer.techSpend = '';
        save();
        render();
        return;
      }
      if (key === 'salesHome' && el.value !== 'separate') answer.crm = '';
      if (key === 'aiState' && ['none', 'unknown'].includes(el.value)) {
        answer.aiTasks = [];
        answer.aiTools = '';
      }
    }
    save();
  });
  on('click', (e) => {
    const video = e.target.closest('[data-video-outline]');
    if (video) {
      showVideoOutline();
      return;
    }
    const help = e.target.closest('[data-help]');
    if (help) {
      openHelp(help.dataset.help);
      return;
    }
    const lens = e.target.closest('[data-report-lens]');
    if (lens) {
      reportLens = lens.dataset.reportLens;
      renderReport();
      root
        .querySelector('[data-report-lens="' + reportLens + '"]')
        ?.focus({ preventScroll: true });
      return;
    }
    const fresh = e.target.closest('[data-fresh]');
    if (fresh) {
      $('reset').click();
      return;
    }
    const demo = e.target.closest('[data-demo]');
    if (demo) {
      loadDemo(demo.dataset.demo);
      return;
    }
    const edit = e.target.closest('[data-edit]');
    if (edit) {
      move(edit.dataset.edit);
      return;
    }
    const g = e.target.closest('[data-group]');
    if (g && !g.disabled) {
      if (g.dataset.group === 'report') {
        const invalid = activeQuestions().find(
          (q) => Object.keys(validate(q.id)).length,
        );
        if (invalid) {
          move(invalid.id);
          showErrors(validate(invalid.id));
          return;
        }
        move('report');
      } else
        move(activeQuestions().find((q) => q.group === g.dataset.group).id);
    }
  });
  on('keydown', (e) => {
    const t = e.target.closest('[data-report-lens]');
    if (!t || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key))
      return;
    e.preventDefault();
    const names = ['growth', 'operations', 'carriers'];
    let i = names.indexOf(t.dataset.reportLens);
    i =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? 2
          : (i + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
    reportLens = names[i];
    renderReport();
    root
      .querySelector('[data-report-lens="' + reportLens + '"]')
      .focus({ preventScroll: true });
  });
  $('progress-open').onclick = openDrawer;
  $('progress-close').onclick = closeDrawer;
  $('close-dialog').onclick = () => $('modal').close();
  $('reset').onclick = () => {
    if (!answer.agency && !answer.goal) {
      answer = blank();
      visited = [];
      move('welcome', { remember: false });
      return;
    }
    $('modal-content').innerHTML =
      '<p class="eyebrow">Fresh assessment</p><h2>Clear your saved answers?</h2><p>This removes your ATI answers saved in this browser.</p><div class="report-toolbar"><button class="primary" id="confirm-reset">Start fresh</button><button class="secondary" id="cancel-reset">Keep my answers</button></div>';
    $('modal').showModal();
    $('cancel-reset').onclick = () => $('modal').close();
    $('confirm-reset').onclick = () => {
      answer = blank();
      visited = [];
      $('modal').close();
      move('welcome', { remember: false });
    };
  };
  render();
  if (config.preview) {
    const note = document.createElement('div');
    note.className = 'ati-preview-note';
    note.textContent =
      'Review preview: inquiry submissions are simulated. Nothing is emailed.';
    root.prepend(note);
  }
  return () => {
    controller.abort();
    clearTimeout(toastTimer);
    root.querySelectorAll('dialog[open]').forEach((d) => d.close());
    root.querySelector('.ati-preview-note')?.remove();
  };
}
