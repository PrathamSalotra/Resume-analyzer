import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useinterview } from '../hooks/useinterview';
import { DashboardLayout } from '../../../components/DashboardLayout';

const Home = () => {
    const { generatereport, loading, reports, generatepdffromhtml } = useinterview();
    const [jobdescription, setjobdescription] = useState("");
    const [selfdescription, setselfdescription] = useState("");
    const resumeinputref = useRef();
    const navigate = useNavigate();

    async function preventreload() {
        const resume = resumeinputref.current.files[0];
        if (!jobdescription) {
            alert("Job description is required");
            return;
        }
        if (!resume && !selfdescription) {
            alert("Please provide resume or self description");
            return;
        }
        const response = await generatereport({ jobdescription, resume, selfdescription });
        if (response) {
            navigate(`/interview/${response._id}`);
        }
    }

    if (loading) {
        return (
            <DashboardLayout>
                <main className="flex-1 mt-16 p-container-padding flex justify-center items-center w-full">
                    <h2 className="text-on-surface font-headline-sm">Loading...</h2>
                </main>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <main className="flex-1 mt-16 p-container-padding flex flex-col items-center w-full">
                <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Left Column: Job Description */}
                    <div className="lg:col-span-7 flex flex-col h-full">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="font-headline-sm text-headline-sm text-on-background">Job Description</h2>
                        </div>
                        <div className="flex-1 bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden flex flex-col focus-within:border-brand-red transition-colors">
                            <textarea
                                value={jobdescription}
                                onChange={(e) => setjobdescription(e.target.value)}
                                className="w-full h-full min-h-[500px] bg-transparent border-none p-6 text-on-background font-body-md text-body-md placeholder:text-[#666666] resize-none focus:ring-0 outline-none"
                                placeholder="Paste the job description here for analysis..."
                            ></textarea>
                        </div>
                    </div>
                    {/* Right Column: Resume & Self Description */}
                    <div className="lg:col-span-5 flex flex-col gap-8 h-full">
                        {/* File Upload */}
                        <div className="flex flex-col">
                            <h2 className="font-headline-sm text-headline-sm text-on-background mb-4">Resume & Self Description</h2>
                            <div className="relative group cursor-pointer border-2 border-dashed border-[#E62E2E] rounded-xl bg-[#1A1A1A] hover:bg-surface-container-high transition-colors p-8 flex flex-col items-center justify-center text-center min-h-[160px]">
                                <input
                                    ref={resumeinputref}
                                    accept=".pdf,.doc,.docx"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    type="file"
                                />
                                <span className="material-symbols-outlined text-4xl text-primary mb-3 group-hover:-translate-y-1 transition-transform">
                                    upload_file
                                </span>
                                <p className="font-body-md text-body-md text-on-background font-semibold">Drag and drop your resume, or click to upload.</p>
                                <p className="font-body-md text-sm text-[#666666] mt-1">Use alongside self description for best results.</p>
                            </div>
                        </div>
                        {/* Self Description */}
                        <div className="flex flex-col flex-1">
                            <h2 className="font-headline-sm text-headline-sm text-on-background mb-4">Self Description</h2>
                            <div className="flex-1 bg-[#1A1A1A] border border-[#333333] rounded-xl overflow-hidden flex flex-col focus-within:border-brand-red transition-colors">
                                <textarea
                                    value={selfdescription}
                                    onChange={(e) => setselfdescription(e.target.value)}
                                    className="w-full h-full min-h-[200px] bg-transparent border-none p-6 text-on-background font-body-md text-body-md placeholder:text-[#666666] resize-none focus:ring-0 outline-none"
                                    placeholder="Briefly describe yourself, your goals, and your strengths..."
                                ></textarea>
                            </div>
                        </div>
                        {/* Primary Action */}
                        <div className="mt-auto pt-4">
                            <button
                                onClick={preventreload}
                                className="w-full btn-primary py-4 rounded-xl font-headline-sm text-lg font-bold shadow-[0_4px_14px_0_rgba(230,46,46,0.39)] hover:shadow-[0_6px_20px_rgba(230,46,46,0.23)] transition-all"
                            >
                                Generate Interview Report
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </DashboardLayout>
    );
};

export default Home;