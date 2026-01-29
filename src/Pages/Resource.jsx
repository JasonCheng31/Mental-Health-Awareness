export function Resource(){
    return(
        <>
            <div className="resource-banner">
                <h1>Resources</h1>
            </div>
            <div className="resource">
                
                <div className="emergency">
                    
                    <div className="emergency-title">
                        <h1>Emergency / Crisis Resources</h1>
                        <h2>If you’re in crisis, please reach out immediately.</h2>
                    </div>
                    <div className="crisis-line">
                        <p><b>988 Suicide & Crisis Lifeline - </b><span>Call or text 988 (US)</span></p>
                        <p><b>Crisis Text Line - </b><span>Text HOME to 741741</span></p>
                        <p><b>Emergency Services - </b><span>If you’re in immediate danger, call 911</span></p>
                    </div>
                </div>
                <div className="row-col">
                    <div className="professional-support">
                        <h1>Professional Support</h1>
                        <h2>Therapy & Counseling</h2>
                        <ul>
                            <li>Psychology Today</li>
                            <li>BetterHelp / Talkspace</li>
                            <li>Local community counseling centers</li>
                        </ul>

                    </div>
                    <div className="educational">
                        <h1>Educational Resource</h1>
                        <ul>
                            <li>NAMi(National Alliance on Mental Illness)</li>
                            <li>Mental Health America</li>
                            <li>Mayo Clinic mental healthtopics</li>
                            <li>CDC mental health information</li>
                        </ul>
                    </div>
                    <div className="support-community">
                        <h1>Support Communities</h1>
                        <ul>
                            <li>NAMi support groups</li>
                            <li>7 cups</li>
                            <li>Local in-person support groups</li>
                            <li>Online peer support forums</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}