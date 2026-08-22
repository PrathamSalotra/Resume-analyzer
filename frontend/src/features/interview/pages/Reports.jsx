import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useinterview } from '../hooks/useinterview';
import { DashboardLayout } from '../../../components/DashboardLayout';

const Reports = () => {
    const { loading, reports, generatepdffromhtml, deletereport } = useinterview();
    const navigate = useNavigate();

    if (loading) {
        return (
            <DashboardLayout>
                <main className="flex-1 mt-16 p-container-padding flex justify-center items-center w-full min-h-[50vh]">
                    <h2 className="text-on-surface font-headline-sm">Loading...</h2>
                </main>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <main className="flex-1 mt-16 p-container-padding flex flex-col items-center w-full">
                <div className="w-full max-w-7xl">
                    <div className="mb-8 flex items-center justify-between">
                        <h1 className="font-headline-lg text-headline-lg font-bold text-on-background">Your Reports</h1>
                    </div>

                    {(!reports || reports.length === 0) ? (
                        <div className="bg-surface-card border border-border-subtle rounded-xl p-12 flex flex-col items-center justify-center text-center mt-8">
                            <span className="material-symbols-outlined text-6xl text-text-muted mb-4">analytics</span>
                            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">No Report Saved</h2>
                            <p className="text-text-muted text-body-md mb-6 max-w-md">You haven't generated any interview reports yet. Go to the Evaluate tab to get started.</p>
                            <button
                                onClick={() => navigate('/')}
                                className="btn-primary py-2.5 px-6 rounded-lg font-semibold flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined text-sm">add</span>
                                New Evaluation
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {reports.map((report) => (
                                <div key={report._id} className="bg-surface-card border border-border-subtle rounded-xl p-6 flex flex-col h-full hover:border-brand-red transition-colors shadow-lg">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-headline-sm text-headline-sm text-on-surface truncate flex-1" title={report.title || 'Untitled Position'}>
                                            {report.title || 'Untitled Position'}
                                        </h3>
                                        <button
                                            onClick={() => {
                                                if(window.confirm('Are you sure you want to delete this report?')) {
                                                    deletereport(report._id);
                                                }
                                            }}
                                            className="text-text-muted hover:text-brand-red transition-colors ml-2"
                                            title="Delete Report"
                                        >
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                    <p className="text-sm text-text-muted mb-6 flex-grow">
                                        Generated on {new Date(report.createdAt).toDateString()}
                                    </p>
                                    <div className="flex gap-3 mt-auto pt-4 border-t border-border-subtle">
                                        <button
                                            onClick={() => navigate(`/interview/${report._id}`)}
                                            className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-on-surface py-2 rounded-lg text-sm font-semibold transition-colors border border-border-subtle flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined text-sm">visibility</span>
                                            View Report
                                        </button>
                                        <button
                                            onClick={() => generatepdffromhtml(report._id)}
                                            className="flex-1 border border-brand-red text-brand-red hover:bg-brand-red/10 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined text-sm">download</span>
                                            Download
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </DashboardLayout>
    );
};

export default Reports;
