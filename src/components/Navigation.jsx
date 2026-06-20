import React from 'react'  
  
  export default function Navigation({ activeTab, setActiveTab, styles }) {  
    const tabs = [  
        { id: 'dashboard',         label: 'Dashboard' },  
            { id: 'planner',           label: 'Daily Planner' },  
                { id: 'weekly',            label: 'Weekly Planner' },  
                    { id: 'sunday-workflow',   label: 'Sunday Workflow' },  
                        { id: 'ministers',         label: 'Ministers' },  
                            { id: 'birthdays',         label: 'Birthdays' },  
                                { id: 'prayer',            label: 'Prayer Engine' },  
                                    { id: 'sermon',            label: 'Sermon Engine' },  
                                        { id: 'queue',             label: 'Queue' },  
                                            { id: 'publishing',        label: 'Publishing' },  
                                                { id: 'monetization',      label: 'Monetization' },  
                                                    { id: 'analytics',         label: 'Analytics' },  
                                                        { id: 'growth-tracker',    label: 'Growth Tracker' },  
                                                            { id: 'content-calendar',  label: 'Content Calendar' },  
                                                                { id: 'campaign-planner',  label: 'Campaign Planner' },  
                                                                    { id: 'minister-updates',  label: 'Minister Updates' },  
                                                                      ]  
                                                                        
                                                                          return (  
                                                                              <div style={styles.nav}>  
                                                                                    {tabs.map(t => (  
                                                                                            <button  
                                                                                                      key={t.id}  
                                                                                                                style={styles.button}  
                                                                                                                          onClick={() => setActiveTab(t.id)}  
                                                                                                                                  >  
                                                                                                                                            {t.label}  
                                                                                                                                                    </button>  
                                                                                                                                                          ))}  
                                                                                                                                                              </div>  
                                                                                                                                                                )  
                                                                                                                                                                }