import React, { useState } from 'react';
import { ShieldCheck, Flag, Package, Trash2, CheckCircle, AlertOctagon } from 'lucide-react';

const AdminDashboard = () => {
    const [reports, setReports] = useState([
        { id: 1, type: 'PRODUCT', target: 'Mini Fridge', reporter: 'User_12', reason: 'Misleading description', status: 'Pending' },
        { id: 2, type: 'USER', target: 'Alex Johnson', reporter: 'User_45', reason: 'Unreliable meetup', status: 'Pending' },
    ]);

    const stats = [
        { label: 'Total Listings', value: '1,245', icon: Package, color: 'text-brand-600' },
        { label: 'Open Reports', value: '8', icon: Flag, color: 'text-red-500' },
        { label: 'Verified Students', value: '850', icon: ShieldCheck, color: 'text-green-600' }
    ];

    return (
        <div className="animate-fade-in py-12 space-y-12 max-w-6xl mx-auto">
            <h1 className="text-3xl font-extrabold text-slate-900">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map(stat => (
                    <div key={stat.label} className="glass-panel p-6 flex items-center justify-between border-b-4 border-b-slate-100">
                         <div>
                             <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                             <p className="text-3xl font-extrabold text-slate-900 mt-1">{stat.value}</p>
                         </div>
                         <stat.icon className={`w-12 h-12 ${stat.color} opacity-20`} />
                    </div>
                ))}
            </div>

            {/* Reports Section */}
            <div className="glass-panel overflow-hidden border border-red-100">
                <div className="bg-red-50/50 p-6 border-b border-red-100 flex items-center gap-3">
                    <Flag className="w-6 h-6 text-red-500" />
                    <h2 className="text-xl font-bold text-red-900 uppercase tracking-wide">Pending Moderation Reports</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                                <th className="p-4 border-b border-slate-100">Type</th>
                                <th className="p-4 border-b border-slate-100">Target</th>
                                <th className="p-4 border-b border-slate-100">Reason</th>
                                <th className="p-4 border-b border-slate-100">Reporter</th>
                                <th className="p-4 border-b border-slate-100 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {reports.map(report => (
                                <tr key={report.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="p-4">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                            report.type === 'PRODUCT' ? 'text-blue-600 border-blue-200 bg-blue-50' : 'text-purple-600 border-purple-200 bg-purple-50'
                                        }`}>
                                            {report.type}
                                        </span>
                                    </td>
                                    <td className="p-4 font-bold text-slate-900 text-sm whitespace-nowrap">{report.target}</td>
                                    <td className="p-4 text-slate-600 text-sm max-w-xs truncate">{report.reason}</td>
                                    <td className="p-4 text-slate-500 text-xs font-mono">{report.reporter}</td>
                                    <td className="p-4 text-right space-x-2 shrink-0">
                                        <button className="p-2 text-slate-400 hover:text-green-600 transition-colors" title="Dismiss">
                                            <CheckCircle className="w-5 h-5" />
                                        </button>
                                        <button className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete Target">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
                 <div className="glass-panel p-6 bg-brand-50/20 border-brand-100 flex items-center justify-between group cursor-pointer hover:shadow-lg transition-all">
                      <div className="flex items-center gap-4">
                          <AlertOctagon className="w-8 h-8 text-brand-600" />
                          <div>
                              <p className="font-bold text-slate-900">Broadcast Message</p>
                              <p className="text-sm text-slate-500">Send an alert to all active campus users</p>
                          </div>
                      </div>
                      <CheckCircle className="w-6 h-6 text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <div className="glass-panel p-6 hover:shadow-lg cursor-pointer transition-all">
                      <div className="flex items-center gap-4">
                          <Package className="w-8 h-8 text-slate-600" />
                          <div>
                              <p className="font-bold text-slate-900">Download Stats</p>
                              <p className="text-sm text-slate-500">Export transaction and report CSV</p>
                          </div>
                      </div>
                 </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
