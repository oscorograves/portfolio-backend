// Sample case studies data (can be replaced with database queries)
const caseStudiesData = [
  {
    id: 1,
    title: 'Shipping a Paid GTM Engine for Packt Events',
    category: 'Growth & GTM',
    client: 'Packt',
    problem:
      'Packt needed to launch a new paid events + newsletter vertical and reach 150+ paid attendees while keeping at least 80 percent of registrations net-new.',
    actions: [
      'Designed a 30-day GTM plan with creator affiliates, technical communities, and Meta Ads',
      'Built UTM taxonomy and daily tracking dashboards to measure net-new acquisition',
      'Created a partner rev-share model and micro-affiliate testing system',
      'Sequenced pilot tests, kill-switches, and scale decisions across four growth sprints',
    ],
    results: [
      { metric: 'Paid Attendees Target', value: '150' },
      { metric: 'Net-New Audience', value: '95%' },
      { metric: 'Blended CAC', value: '£12' },
      { metric: 'Projected ROAS', value: '8.3×' },
    ],
  },
  {
    id: 2,
    title: '30-Day CRO Strategy for JonesRoadBeauty.com',
    category: 'Conversion Rate Optimization',
    client: 'Jones Road Beauty',
    problem:
      'The brand was leaking revenue across product pages, shade selection, checkout, and post-purchase flows with no internal analytics access at the start.',
    actions: [
      'Mapped the full funnel from PDP to post-purchase using outside-in UX and competitive research',
      'Built hypothesis-driven test clusters for clarity, shade anxiety, first-time buyers, and checkout confidence',
      'Sequenced tests to prioritize conversion rate before AOV or urgency',
      'Defined guardrails and decision rules to prevent noisy or conflicting experiments',
    ],
    results: [
      { metric: 'Test Clusters', value: '5' },
      { metric: 'Funnel Zones', value: '4' },
      { metric: 'Month-1 Focus', value: 'Revenue efficiency' },
      { metric: 'Outcome', value: 'Scalable CRO backlog' },
    ],
  },
  {
    id: 3,
    title: 'Scaling User Acquisition for an Audio Platform',
    category: 'Performance Marketing',
    client: 'Audio Streaming Platform',
    problem:
      'The platform needed to scale user acquisition while maintaining cost efficiency across highly competitive digital channels.',
    actions: [
      'Conducted extensive audience testing across demographics and interest segments',
      'Optimized creative formats specifically for mobile-first consumption patterns',
      'Ran multiple creative and placement A/B tests to isolate winners',
      "Used Meta's learning phase and bidding controls to scale efficiently",
    ],
    results: [
      { metric: 'CTR', value: '+16%' },
      { metric: 'CPA', value: '−14%' },
      { metric: 'Creative Variants Tested', value: '12+' },
      { metric: 'Scale Phase', value: 'Stable' },
    ],
  },
];

export const getCaseStudies = (req, res) => {
  try {
    res.json({
      caseStudies: caseStudiesData,
      count: caseStudiesData.length,
    });
  } catch (error) {
    console.error('Error fetching case studies:', error);
    res.status(500).json({ error: 'Failed to fetch case studies' });
  }
};

export const getCaseStudyById = (req, res) => {
  try {
    const { id } = req.params;
    const caseStudy = caseStudiesData.find((cs) => cs.id === parseInt(id));

    if (!caseStudy) {
      return res.status(404).json({ error: 'Case study not found' });
    }

    res.json({ caseStudy });
  } catch (error) {
    console.error('Error fetching case study:', error);
    res.status(500).json({ error: 'Failed to fetch case study' });
  }
};
