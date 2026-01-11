// Sample metrics data (can be replaced with database queries)
const metricsData = [
  { id: 1, client: 'Pocket FM', channel: 'Meta', spend: 45000, ctr: 3.2, cpl: 12, cvr: 4.8, roi: 280 },
  { id: 2, client: 'Packt', channel: 'Meta', spend: 1800, ctr: 2.4, cpl: 14, cvr: 6.1, roi: 830 },
  { id: 3, client: 'Intertek', channel: 'Google Ads', spend: 62000, ctr: 2.1, cpl: 85, cvr: 8.2, roi: 340 },
  { id: 4, client: 'Jones Road Beauty', channel: 'Direct', spend: 0, ctr: 0, cpl: 0, cvr: 3.4, roi: 0 },
  { id: 5, client: 'Pocket FM', channel: 'Google Ads', spend: 28000, ctr: 2.8, cpl: 15, cvr: 5.2, roi: 245 },
  { id: 6, client: 'B2B SaaS', channel: 'LinkedIn', spend: 38000, ctr: 1.8, cpl: 95, cvr: 12.1, roi: 420 },
  { id: 7, client: 'E-commerce', channel: 'Meta', spend: 52000, ctr: 4.1, cpl: 8, cvr: 3.2, roi: 190 },
  { id: 8, client: 'B2B SaaS', channel: 'Meta', spend: 41000, ctr: 2.9, cpl: 42, cvr: 9.8, roi: 380 },
];

export const getMetrics = (req, res) => {
  try {
    // Calculate summary statistics
    const sum = (arr) => arr.reduce((a, b) => a + b, 0);
    const avg = (arr) => (arr.length ? sum(arr) / arr.length : 0);

    const totalSpend = sum(metricsData.map((m) => m.spend));
    const avgCTR = avg(metricsData.map((m) => m.ctr));
    const avgCVR = avg(metricsData.map((m) => m.cvr));
    const avgROI = avg(metricsData.map((m) => m.roi));

    res.json({
      metrics: metricsData,
      summary: {
        totalSpend,
        avgCTR: parseFloat(avgCTR.toFixed(2)),
        avgCVR: parseFloat(avgCVR.toFixed(2)),
        avgROI: parseFloat(avgROI.toFixed(2)),
        totalCampaigns: metricsData.length,
      },
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
};

export const getMetricsByChannel = (req, res) => {
  try {
    const { channel } = req.params;
    const filteredMetrics = metricsData.filter(
      (m) => m.channel.toLowerCase() === channel.toLowerCase()
    );

    if (filteredMetrics.length === 0) {
      return res.status(404).json({ error: 'No metrics found for this channel' });
    }

    const sum = (arr) => arr.reduce((a, b) => a + b, 0);
    const avg = (arr) => (arr.length ? sum(arr) / arr.length : 0);

    const totalSpend = sum(filteredMetrics.map((m) => m.spend));
    const avgCTR = avg(filteredMetrics.map((m) => m.ctr));
    const avgCVR = avg(filteredMetrics.map((m) => m.cvr));
    const avgROI = avg(filteredMetrics.map((m) => m.roi));

    res.json({
      channel,
      metrics: filteredMetrics,
      summary: {
        totalSpend,
        avgCTR: parseFloat(avgCTR.toFixed(2)),
        avgCVR: parseFloat(avgCVR.toFixed(2)),
        avgROI: parseFloat(avgROI.toFixed(2)),
        totalCampaigns: filteredMetrics.length,
      },
    });
  } catch (error) {
    console.error('Error fetching metrics by channel:', error);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
};
