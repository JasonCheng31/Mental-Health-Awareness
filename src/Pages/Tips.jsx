import React, {useState, useEffect} from 'react';
export function Tips(){
    const [tip, setTip] = useState();
    const tips =[
        "Take a 5-minute meditation break",
        "Write down three things you're grateful for",
        "Go for a short walk outside",
        "Practice deep breathing for 2 minutes",
        "Listen to your favorite calming music",
        "Drink a glass of water and stay hydrated",
        "Limit your social media time today",
        "Write in a journal about your feelings",
        "Do a short stretch or yoga session",
        "Call or text a friend you trust",
        "Take a break from screens for an hour",
        "Spend time in nature and notice your surroundings",
        "Do one small act of kindness for yourself",
        "Try progressive muscle relaxation",
        "Visualize a peaceful place for 2 minutes",
        "Set a small achievable goal for today",
        "Declutter a small area in your room",
        "Practice mindful eating for one meal",
        "Read a chapter of a book you enjoy",
        "Give yourself permission to rest and relax"
    ];
    const [challenge, setChallenge] = useState();
    const dailyChallenges = [
        "Write down 3 things you’re grateful for today.",
        "Take a 10-minute walk outside and focus on your surroundings.",
        "Send a kind message to a friend or family member.",
        "Spend 5 minutes doing deep breathing exercises.",
        "Drink a full glass of water right now.",
        "Take a break from your phone or social media for 1 hour.",
        "Write a short journal entry about how you’re feeling.",
        "Listen to your favorite calming song or playlist.",
        "Do one small act of kindness today.",
        "Stretch for 5 minutes and relax your shoulders.",
        "Say one nice thing to yourself in the mirror.",
        "Go to bed 30 minutes earlier tonight.",
        "Read something inspiring or uplifting.",
        "Practice mindfulness: focus on your breathing for 3 minutes.",
        "Declutter one small area of your room or workspace.",
        "Spend a few minutes appreciating something you normally overlook.",
        "Eat one healthy meal or snack today.",
        "Smile at a stranger or wave to someone passing by.",
        "Write down one goal you want to achieve this week.",
        "Take a moment to simply breathe and be present."
    ];
    function generateTip(){
        const randomIndex = Math.floor(Math.random() * tips.length)
        setTip(tips[randomIndex]);
    }
    function generateChallenge(){
        const randomIndex = Math.floor(Math.random() * dailyChallenges.length)
        setChallenge(dailyChallenges[randomIndex]);
    }


    return (
        <>
        <div className="tipsBanner">
            <h1>Tips</h1>
        </div>
        <div className= "tipGenerator-container">
            <div className="tipGenerator">
                <h1>Random Self-Care Tip</h1>
                <button onClick={generateTip}>Generate</button>
                <h2>{tip}</h2>
            </div>
            <div className="challengeGenerator">
                <h1>Challenge Generator</h1>
                <button onClick={generateChallenge}>Generate</button>
                <h2>{challenge}</h2>
            </div>
        </div>
        </>
    );
}