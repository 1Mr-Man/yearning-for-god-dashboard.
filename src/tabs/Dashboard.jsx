export default function Dashboard({
  loading,
  ministers,
  queue,
  todayPrayerPackExists,
  todayPrayerPostCount,
  nextScheduledPost,
  birthdayOpportunities,
  busy,
  setActiveTab,
  generateAllUpcomingCampaigns,
  generateBirthdayCampaign,
  getMinisterName,
  getBirthdayColor,
  campaignAlreadyGenerated,
  styles,
}) {
  return (
    <div>
      <h2>Dashboard</h2>

      <div style={styles.card}>
        <h3 style={{ marginTop: 0, marginBottom: 16, color: '#f1f5f9' }}>🚀 Launch Status</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          {[
            { label: 'Core System', status: '✅ Stable' },
            { label: 'Weekly Planner', status: '✅ Ready' },
            { label: 'Birthday Campaigns', status: '✅ Ready' },
            { label: 'Prayer Engine', status: '✅ Ready' },
            { label: 'Queue System', status: '✅ Ready' },
            { label: 'Publishing Center', status: '✅ Ready' },
            { label: '24/7 Cloud Automation', status: '✅ Enabled' },
          ].map((item) => (
            <div key={item.label} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 10, padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#cbd5e1', fontSize: 14 }}>{item.label}</span>
              <span style={{ fontWeight: 'bold', fontSize: 14, color: item.status.startsWith('✅') ? '#22c55e' : '#eab308' }}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={{ marginTop: 0, marginBottom: 14, color: '#f1f5f9' }}>📋 How to Use This Dashboard</h3>
        <ol style={{ paddingLeft: 20, margin: 0, color: '#cbd5e1', fontSize: 14, lineHeight: 2 }}>
          <li>Add or review ministers in the <strong>Ministers</strong> tab.</li>
          <li>Prepare weekly sermons in the <strong>Weekly Planner</strong>.</li>
          <li>Generate your <strong>Smart Weekly Plan</strong> from the Weekly Planner or Sunday Workflow.</li>
          <li>Check the <strong>Weekly Load Balancer</strong> in Sunday Workflow to keep daily caps healthy.</li>
          <li>Generate birthday and prayer campaigns from <strong>Birthdays</strong> and <strong>Prayer Engine</strong>.</li>
          <li>Monitor and manage posts in the <strong>Queue</strong>.</li>
          <li>Enable Auto Publishing in the <strong>Publishing Center</strong> to go live.</li>
        </ol>
      </div>

      <div style={styles.card} onClick={() => setActiveTab('ministers')}><h3>📖 Ministers</h3><p>{loading ? 'Loading...' : `${ministers.length} ministers loaded`}</p></div>
      <div style={styles.card} onClick={() => setActiveTab('queue')}><h3>📝 Content Queue</h3><p>{queue.length} saved posts</p></div>
      <div style={styles.card}><h3>🙏 Prayer Pack Today</h3><p>{todayPrayerPackExists ? '✅ Scheduled' : '⚠️ Not scheduled yet'}</p></div>
      <div style={styles.card}><h3>📊 Prayer Posts Today</h3><p>{todayPrayerPostCount} posts scheduled today</p></div>
      <div style={styles.card}>
        <h3>⏰ Next Scheduled Post</h3>
        {nextScheduledPost ? (<><p><strong>{nextScheduledPost.platform}</strong> — {nextScheduledPost.content_type}</p><p>{new Date(nextScheduledPost.scheduled_at).toLocaleString()}</p></>) : (<p>No upcoming scheduled post.</p>)}
      </div>
      <div style={styles.card}>
        <h3>🎂 Birthday Opportunities</h3>
        {birthdayOpportunities.length === 0 && <p>No upcoming birthdays detected.</p>}
        {birthdayOpportunities.length > 0 && <button style={styles.actionButton} disabled={busy} onClick={generateAllUpcomingCampaigns}>{busy ? 'Working...' : '🗓️ Generate All Upcoming Campaigns'}</button>}
        {[...birthdayOpportunities].sort((a, b) => a.daysRemaining - b.daysRemaining).map((item, index) => (
          <div key={index} style={{ marginTop: 10, padding: 10, border: '1px solid #334155', borderRadius: 8 }}>
            <strong>{getMinisterName(item.minister)}</strong>
            <p style={{ color: getBirthdayColor(item.daysRemaining), fontWeight: 'bold' }}>{item.daysRemaining === 0 ? '🎉 Birthday Today' : `⏰ ${item.daysRemaining} Days Remaining`}</p>
            {campaignAlreadyGenerated(item.minister, item.daysRemaining) ? (<p style={{ color: '#22c55e', fontWeight: 'bold' }}>✅ Campaign Generated & Scheduled</p>) : (<button style={styles.actionButton} disabled={busy} onClick={() => generateBirthdayCampaign(item.minister)}>{busy ? 'Working...' : '🗓️ Auto Schedule Campaign'}</button>)}
          </div>
        ))}
      </div>
      <div style={styles.card} onClick={() => setActiveTab('birthdays')}><h3>🎂 Birthday Campaign Center</h3><p>Manage and generate birthday campaigns</p></div>
      <div style={styles.card} onClick={() => setActiveTab('publishing')}><h3>📡 Publishing Center</h3><p>Automation controls ready</p></div>
      <div style={styles.card} onClick={() => setActiveTab('monetization')}><h3>💰 Monetization Dashboard</h3><p>View growth channels and next actions</p></div>
    </div>
  )
}