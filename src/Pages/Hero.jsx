import { Link } from "react-router-dom";
export function Hero(){
    return(
        <>
           
            <div className="hero">
                
                <h1 className="title">Let's talk about Mental Health</h1>
                <h2 className="description">You are not alone. Awareness starts with a conversation</h2>
                <Link to="/About"><button className="cta">Learn more</button></Link>
                
            </div>
            <div className= "stats-container">
                <div className="stats">
                    <h1>Mental Health in Numbers</h1>
                    <h2>These statistics highlight how common and treatable mental health struggles are</h2>
                    
                </div>
                <div className="stats-boxes">
                    <div className="box">
                        <h3>1 in 5</h3>
                        <p>adults experience anxiety disorders each year. </p>
                        <p>Anxiety is one of the most common mental health conditions worldwide. Many people don’t recognize the symptoms until they become overwhelming.</p>
                    </div>
                    <div className="box">
                        <h3>50%</h3>
                        <p>of teens report feeling persistent sadness.</p>
                        <p>Emotional struggles often begin early, especially during high-stress school and social years. Early support can prevent long-term mental health issues.</p>
                    </div>
                    <div className="box">
                        <h3>75%</h3>
                        <p>of people with mental illness do not receive treatment.</p>
                        <p>Stigma, cost, and lack of access are common barriers to care. Increasing awareness can help more people seek support.</p>
                    </div>
                    <div className="box">
                        <h3>Suicide</h3>
                        <p>is the 2nd leading cause of death for ages 15–24.</p>
                        <p>Many cases are preventable with early intervention and open conversations. Reaching out can save a life.</p>
                    </div>
                    <div className="box">
                        <h3>Therapy and lifestyle</h3>
                        <p>changes can improve symptoms by 80% or more.</p>
                        <p>Mental health conditions are treatable, not permanent. The right combination of care can make recovery possible.</p>
                    </div>
                    <div className="box">
                        <h3>65%</h3>
                        <p>of people see improvement when they have a strong support system.</p>
                        <p>Healing is often easier when someone feels heard and understood. Even simple check-ins can make a difference.</p>
                    </div>
                </div>
            </div>
        </>
    );
        
    
}

