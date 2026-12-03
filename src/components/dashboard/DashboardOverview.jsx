import React from 'react';
import { TrendingUp, AlertTriangle, Package } from 'lucide-react';
import RiskAlert from './RiskAlert';
import RevenueMetrics from './RevenueMetrics';
import ProductPerformance from './ProductPerformance';

const DashboardOverview = ({ user }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 mt-1">Real-time insights and performance metrics</p>
        </div>
        <div className="text-sm text-slate-500">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-green-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-50 text-green-600">
              0%
            </span>
          </div>
          <h4 className="text-sm font-medium text-slate-500 mb-1">Total Revenue</h4>
          <p className="text-2xl font-bold text-slate-900">$0</p>
          <p className="text-xs text-slate-400 mt-2">vs last month: $0</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xs font-bold px-2 py-1 rounded-full bg-blue-50 text-blue-600">
              0%
            </span>
          </div>
          <h4 className="text-sm font-medium text-slate-500 mb-1">Monthly Growth %</h4>
          <p className="text-2xl font-bold text-slate-900">0%</p>
          <p className="text-xs text-slate-400 mt-2">No performance data yet</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-xs font-bold px-2 py-1 rounded-full bg-purple-50 text-purple-600">
              0 products
            </span>
          </div>
          <h4 className="text-sm font-medium text-slate-500 mb-1">Best Performing Product</h4>
          <p className="text-2xl font-bold text-slate-900">—</p>
          <p className="text-xs text-slate-400 mt-2">Revenue: $0</p>
        </div>

        <RiskAlert />
      </div>

      {/* AI Quick Insights */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-white rounded-lg">
            <AlertTriangle className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">AI Quick Insights</h3>
        </div>
        <div className="space-y-3">
          <p className="text-slate-700">No insights yet. Upload data to generate personalized performance insights.</p>
        </div>
      </div>

      {/* Product Performance Chart */}
      <ProductPerformance />

      {/* Revenue Metrics Over Time */}
      <RevenueMetrics />
    </div>
  );
};

export default DashboardOverview;
