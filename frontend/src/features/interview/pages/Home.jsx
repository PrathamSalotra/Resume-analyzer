import React, { useState, useRef } from 'react'
import "../style/home.scss"
import { useinterview } from '../hooks/useinterview'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const { generatereport, loading } = useinterview();

    const [jobdescription, setjobdescription] = useState("");
    const [selfdescription, setselfdescription] = useState("");
    const resumeinputref = useRef();
    const navigate = useNavigate();

    async function preventreload() {
        const resume = resumeinputref.current.files[0]
        if (!jobdescription) {
            alert("Job description is required")
            return
        }
        if (!resume && !selfdescription) {
            alert("Please provide resume or self description")
            return
        }
        const response = await generatereport({ jobdescription, resume, selfdescription })
        if (response) {
            navigate(`/interview/${response._id}`)
        }
    }
    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Loading interview plan...</h1>
            </main>
        )
    }

    return (
        <main className='home'>
            <div className="interview-container">
                <div className='left-section'>
                    <label className='section-label' htmlFor="jobdescription">Job Description</label>
                    <textarea
                        value={jobdescription}
                        onChange={(e) => setjobdescription(e.target.value)}
                        name="jobdescription"
                        id="jobdescription"
                        placeholder="Paste the job description here for analysis..."
                    ></textarea>
                </div>

                <div className='right-section'>
                    <div className='resume-section'>
                        <h2>Resume & Self Description</h2>
                        <label className='file-upload-area' htmlFor="resume">
                            <div className='upload-content'>
                                <p>Drag and drop your resume, or click to upload.</p>
                                <p className='subtitle'>Use alongside self description for best results.</p>
                            </div>
                            <input ref={resumeinputref} hidden type="file" name="resume" id='resume' accept='.pdf' />
                        </label>
                    </div>

                    <div className='self-description-section'>
                        <label className='section-label' htmlFor="selfdescription">Self Description</label>
                        <textarea
                            value={selfdescription}
                            onChange={(e) => setselfdescription(e.target.value)}
                            name="selfdescription"
                            id="selfdescription"
                            placeholder="Briefly describe yourself, your goals, and your strengths..."
                        ></textarea>
                    </div>

                    <button onClick={preventreload} className='button primary-button'>Generate Interview Report</button>
                </div>
            </div>
        </main>
    )
}

export default Home