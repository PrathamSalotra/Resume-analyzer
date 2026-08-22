import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useinterview } from '../hooks/useinterview';
import { DashboardLayout } from '../../../components/DashboardLayout';

const Interview = () => {
    const { report, loading, generatepdffromhtml } = useinterview();
    const { interviewid } = useParams();

    if (loading || !report) {
        return (
            <DashboardLayout>
                <main className="pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-center min-h-[50vh]">
                    <h2 className="text-on-surface font-headline-sm">Loading...</h2>
                </main>
            </DashboardLayout>
        );
    }

    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (report.matchscore / 100) * circumference;

    const getSeverityStyles = (severity) => {
        switch (severity?.toLowerCase()) {
            case 'high':
                return 'bg-red-900/30 text-red-400 border border-red-900/50';
            case 'medium':
                return 'bg-yellow-900/30 text-yellow-500 border border-yellow-900/50';
            case 'low':
                return 'bg-green-900/30 text-green-400 border border-green-900/50';
            default:
                return 'bg-surface-container-high text-on-surface-variant border border-border-subtle';
        }
    };

    return (
        <DashboardLayout>
            <main className="pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto w-full">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-brand-red font-label-caps uppercase tracking-widest mb-2">Interview Report</p>
                        <h1 className="font-headline-lg text-headline-lg font-bold text-on-background">Candidate Evaluation</h1>
                    </div>
                    <div className="flex items-center gap-6 w-full md:w-auto">
                        {/* Match Score Card */}
                        <div className="bg-surface-card border border-border-subtle rounded-xl p-6 flex items-center justify-between gap-8 flex-grow md:flex-grow-0 shadow-lg">
                            <div>
                                <h3 className="text-on-surface-variant text-sm uppercase tracking-wider font-semibold mb-1">Match Score</h3>
                                <p className="text-text-muted text-xs font-mono">ID: {interviewid}</p>
                            </div>
                            <div className="relative w-20 h-20">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle className="text-[#333333] stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeWidth="8"></circle>
                                    <circle
                                        className="text-brand-red progress-ring__circle stroke-current"
                                        cx="50" cy="50" fill="transparent" r="40"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={strokeDashoffset}
                                        strokeLinecap="round" strokeWidth="8"
                                    ></circle>
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-xl font-bold text-brand-red">{report.matchscore}%</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => generatepdffromhtml(interviewid)}
                            className="hidden md:flex border border-brand-red text-on-background hover:bg-brand-red hover:text-white hover:border-transparent px-6 py-3 rounded-lg font-semibold transition-colors items-center gap-2 whitespace-nowrap h-fit"
                        >
                            <span className="material-symbols-outlined">download</span>
                            Download PDF
                        </button>
                    </div>
                </div>
                
                <hr className="border-border-subtle mb-12" />

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Questions (8 columns) */}
                    <div className="lg:col-span-8 flex flex-col gap-10">
                        {/* Technical Questions */}
                        <div>
                            <h2 className="font-headline-md text-headline-md font-semibold border-b border-border-subtle pb-4 mb-6">Technical Questions</h2>
                            <div className="flex flex-col gap-6">
                                {report.technicalquestions.map((item, index) => (
                                    <div key={index} className="bg-surface-card border border-border-subtle rounded-xl p-8 hover:border-[#444] transition-colors">
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="text-brand-red font-bold text-lg border-b-2 border-brand-red pb-1">Q{index + 1}</span>
                                        </div>
                                        <h3 className="font-headline-sm text-headline-sm mb-6 text-on-surface">{item.question}</h3>
                                        <div className="space-y-6">
                                            <div className="border-t border-border-subtle pt-4">
                                                <p className="text-text-muted text-xs uppercase tracking-widest font-semibold mb-2">Intention</p>
                                                <p className="text-on-surface-variant text-body-md">{item.intention}</p>
                                            </div>
                                            <div className="border-t border-border-subtle pt-4">
                                                <p className="text-text-muted text-xs uppercase tracking-widest font-semibold mb-2">Answer</p>
                                                <p className="text-on-surface-variant text-body-md leading-relaxed">{item.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Behavioral Questions */}
                        {report.behaviourquestions && report.behaviourquestions.length > 0 && (
                            <div>
                                <h2 className="font-headline-md text-headline-md font-semibold border-b border-border-subtle pb-4 mb-6 mt-4">Behavioral Questions</h2>
                                <div className="flex flex-col gap-6">
                                    {report.behaviourquestions.map((item, index) => (
                                        <div key={index} className="bg-surface-card border border-border-subtle rounded-xl p-8 hover:border-[#444] transition-colors">
                                            <div className="flex items-center gap-3 mb-4">
                                                <span className="text-brand-red font-bold text-lg border-b-2 border-brand-red pb-1">B{index + 1}</span>
                                            </div>
                                            <h3 className="font-headline-sm text-headline-sm mb-6 text-on-surface">{item.question}</h3>
                                            <div className="space-y-6">
                                                <div className="border-t border-border-subtle pt-4">
                                                    <p className="text-text-muted text-xs uppercase tracking-widest font-semibold mb-2">Intention</p>
                                                    <p className="text-on-surface-variant text-body-md">{item.intention}</p>
                                                </div>
                                                <div className="border-t border-border-subtle pt-4">
                                                    <p className="text-text-muted text-xs uppercase tracking-widest font-semibold mb-2">Answer</p>
                                                    <p className="text-on-surface-variant text-body-md leading-relaxed">{item.answer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Skill Gaps & Plan (4 columns) */}
                    <div className="lg:col-span-4 flex flex-col gap-10">
                        {/* Skill Gaps Section */}
                        <div>
                            <h2 className="font-headline-md text-headline-md font-semibold border-b border-border-subtle pb-4 mb-6">Skill Gaps</h2>
                            <div className="flex flex-col gap-4">
                                {report.skillgap.map((skill, index) => (
                                    <div key={index} className="bg-surface-card border border-border-subtle rounded-lg p-4 flex items-center justify-between">
                                        <span className="font-body-md font-semibold text-on-surface">{skill.skill}</span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getSeverityStyles(skill.severity)}`}>
                                            {skill.severity}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Preparation Plan Section */}
                        <div>
                            <h2 className="font-headline-md text-headline-md font-semibold border-b border-border-subtle pb-4 mb-6">Preparation Plan</h2>
                            <div className="flex flex-col gap-6">
                                {report.preparationplan.map((plan, index) => (
                                    <div key={index} className="bg-surface-card border border-border-subtle rounded-xl p-6 relative overflow-hidden group hover:border-brand-red transition-colors">
                                        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <h4 className="font-semibold mb-2 flex items-center gap-2 text-on-surface">
                                            <span className="material-symbols-outlined text-brand-red text-sm">auto_awesome</span>
                                            Day {plan.day}: {plan.focus}
                                        </h4>
                                        <ul className="text-sm text-on-surface-variant leading-relaxed mb-4 list-disc list-inside">
                                            {plan.task.map((task, idx) => (
                                                <li key={idx} className="mb-1">{task}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </DashboardLayout>
    );
};

export default Interview;