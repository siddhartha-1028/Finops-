import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, TrendingUp, DollarSign, Server, Zap, Activity } from 'lucide-react';

// Dummy Data
const dailyCostData = [
  { date: '2024-11-15', cost: 1020 },
  { date: '2024-11-16', cost: 1035 },
  { date: '2024-11-17', cost: 1018 },
  { date: '2024-11-18', cost: 1042 },
  { date: '2024-11-19', cost: 1028 },
  { date: '2024-11-20', cost: 1055 },
  { date: '2024-11-21', cost: 1038 },
  { date: '2024-11-22', cost: 1062 },
  { date: '2024-11-23', cost: 1045 },
  { date: '2024-11-24', cost: 1070 },
  { date: '2024-11-25', cost: 3580 },
  { date: '2024-11-26', cost: 3720 },
  { date: '2024-11-27', cost: 3650 },
  { date: '2024-11-28', cost: 3810 },
  { date: '2024-11-29', cost: 3690 }
];

const costByService = [
  { name: 'prod-payment-api', cost: 3810, color: '#ef4444' },
  { name: 'prod-recsys-gpu', cost: 820, color: '#3b82f6' },
  { name: 'dev-test-server', cost: 22, color: '#10b981' }
];

const anomalyTimeline = [
  { date: '2024-11-25', service: 'prod-payment-api', severity: 'CRITICAL', type: 'Cost Spike' },
  { date: '2024-11-26', service: 'prod-payment-api', severity: 'CRITICAL', type: 'Cost Spike' },
  { date: '2024-11-27', service: 'prod-payment-api', severity: 'CRITICAL', type: 'Cost Spike' }
];

const activeAnomalies = [
  {
    id: 1,
    service: 'prod-payment-api',
    date: '2024-11-29',
    cost: 3690,
    diagnosis: '[CRITICAL] Pattern: Infinite Retry Loop identified in v2.0-beta',
    severity: 'CRITICAL',
    cpu: 96.5
  },
  {
    id: 2,
    service: 'prod-payment-api',
    date: '2024-11-28',
    cost: 3810,
    diagnosis: '[CRITICAL] Pattern: Infinite Retry Loop identified in v2.0-beta',
    severity: 'CRITICAL',
    cpu: 95.2
  }
];

const rightsizeRecommendations = [
  {
    id: 1,
    service: 'prod-recsys-gpu',
    currentType: 'p3.2xlarge',
    recommendedType: 'c5.xlarge',
    avgCpu: 22.3,
    currentCost: 820,
    projectedSavings: 328,
    reason: 'Consistent low CPU'
  },
  {
    id: 2,
    service: 'dev-test-server',
    currentType: 't3.medium',
    recommendedType: 't3.small',
    avgCpu: 0.8,
    currentCost: 22,
    projectedSavings: 8.8,
    reason: 'Non-prod + low usage'
  }
];

const zombieResources = [
  {
    id: 1,
    service: 'dev-test-server',
    cost: 22,
    cpu: 0.8,
    reason: 'Idle Resource + Compliance Violation',
    tags: { env: 'dev' }
  }
];

const roiSummary = [
  { category: 'Anomaly Remediation', savings: 77490, impact: 'Mitigated recurring burn (Projected Mth)' },
  { category: 'Zombie Quarantine', savings: 660, impact: 'Immediate resource reclamation (Mth)' },
  { category: 'Total Monthly ROI', savings: 78150, impact: 'Composite FinOps Impact' }
];

const idleHeatmapData = [
  { service: 'prod-payment-api', idle: 5, active: 95 },
  { service: 'prod-recsys-gpu', idle: 78, active: 22 },
  { service: 'dev-test-server', idle: 99, active: 1 }
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    color: string;
    trend?: string;
  }

  const MetricCard = ({ title, value, subtitle, icon: Icon, color, trend }: MetricCardProps) => (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <h3 className="text-3xl font-bold" style={{ color }}>{value}</h3>
          {subtitle && <p className="text-xs text-gray-500 mt-2">{subtitle}</p>}
          {trend && <p className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" /> {trend}
          </p>}
        </div>
        <Icon className="w-12 h-12 opacity-20" style={{ color }} />
      </div>
    </div>
  );

  const SeverityBadge = ({ severity }: { severity: string }) => {
    const colors: Record<string, string> = {
      CRITICAL: 'bg-red-100 text-red-800 border-red-300',
      HIGH: 'bg-orange-100 text-orange-800 border-orange-300',
      MEDIUM: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      LOW: 'bg-blue-100 text-blue-800 border-blue-300'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${colors[severity]}`}>
        {severity}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold flex items-center">
            <Activity className="w-8 h-8 mr-3" />
            Autonomous FinOps Dashboard
          </h1>
          <p className="text-blue-100 mt-2">Real-time Cloud Cost Intelligence & Optimization</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {['overview', 'anomalies', 'recommendations', 'reports'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <>
            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Current Daily Cost"
                value="$3,690"
                subtitle="As of Nov 29, 2024"
                icon={DollarSign}
                color="#3b82f6"
              />
              <MetricCard
                title="Monthly Projected"
                value="$110,700"
                subtitle="Based on current trend"
                icon={TrendingUp}
                color="#8b5cf6"
              />
              <MetricCard
                title="Active Anomalies"
                value="2"
                subtitle="Requires immediate attention"
                icon={AlertTriangle}
                color="#ef4444"
              />
              <MetricCard
                title="Potential Savings"
                value="$78,150"
                subtitle="Monthly optimization ROI"
                icon={Zap}
                color="#10b981"
                trend="+336% vs baseline"
              />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Daily Cost Trend */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Daily Cloud Cost Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={dailyCostData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value: number) => `$${value}`}
                    />
                    <Line type="monotone" dataKey="cost" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Cost by Service */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Cost by Service</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={costByService}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={100} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value: number) => `$${value}`}
                    />
                    <Bar dataKey="cost" radius={[8, 8, 0, 0]}>
                      {costByService.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Idle Resource Heatmap */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Resource Utilization</h3>
                <div className="space-y-4">
                  {idleHeatmapData.map((item, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-gray-700">{item.service}</span>
                        <span className="text-gray-500">{item.active}% active</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div 
                          className="h-4 rounded-full transition-all"
                          style={{ 
                            width: `${item.active}%`,
                            backgroundColor: item.active > 50 ? '#10b981' : item.active > 20 ? '#f59e0b' : '#ef4444'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projected Savings Gauge */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">Monthly ROI Summary</h3>
                <div className="space-y-4">
                  {roiSummary.map((item, idx) => (
                    <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-700">{item.category}</span>
                        <span className="text-xl font-bold text-green-600">${item.savings.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{item.impact}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'anomalies' && (
          <>
            {/* Anomaly Timeline */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Anomaly Timeline</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Severity</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {anomalyTimeline.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.type}</td>
                        <td className="px-6 py-4 whitespace-nowrap"><SeverityBadge severity={item.severity} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Active Anomalies */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Active Anomalies - Detailed View</h3>
              <div className="space-y-4">
                {activeAnomalies.map(anomaly => (
                  <div key={anomaly.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{anomaly.service}</h4>
                        <p className="text-sm text-gray-600">{anomaly.date}</p>
                      </div>
                      <SeverityBadge severity={anomaly.severity} />
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3 text-sm">
                      <div>
                        <span className="text-gray-600">Cost:</span>
                        <span className="ml-2 font-semibold text-red-600">${anomaly.cost}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">CPU:</span>
                        <span className="ml-2 font-semibold">{anomaly.cpu}%</span>
                      </div>
                    </div>
                    <div className="bg-white rounded p-3 text-sm">
                      <p className="text-gray-700">{anomaly.diagnosis}</p>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button className="px-4 py-2 bg-red-600 text-white rounded text-sm font-medium hover:bg-red-700">
                        Rollback
                      </button>
                      <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded text-sm font-medium hover:bg-gray-300">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'recommendations' && (
          <>
            {/* Right-sizing Recommendations */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Right-sizing Recommendations</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recommended</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg CPU</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Cost</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Savings</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {rightsizeRecommendations.map(rec => (
                      <tr key={rec.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{rec.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{rec.currentType}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">{rec.recommendedType}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{rec.avgCpu}%</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${rec.currentCost}/mo</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">${rec.projectedSavings}/mo</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700">
                            Apply
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Zombie Resources */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Zombie Resources</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Daily Cost</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPU Usage</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {zombieResources.map(zombie => (
                      <tr key={zombie.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{zombie.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${zombie.cost}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600 font-semibold">{zombie.cpu}%</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{zombie.reason}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button className="px-3 py-1 bg-red-600 text-white rounded text-xs font-medium hover:bg-red-700">
                            Terminate
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === 'reports' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Monthly ROI Report</h3>
            <div className="space-y-6">
              {roiSummary.map((item, idx) => (
                <div key={idx} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900">{item.category}</h4>
                      <p className="text-sm text-gray-600 mt-1">{item.impact}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-600">${item.savings.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">per month</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-2 bg-green-500 rounded-full"
                      style={{ width: `${(item.savings / roiSummary[2].savings) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;