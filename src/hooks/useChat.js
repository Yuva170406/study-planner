import { useState, useCallback, useEffect } from 'react';

// Simulated Knowledge Base
const AI_BRAIN = {
    greetings: ["hi", "hello", "hey", "hola"],
    schedule: ["schedule", "plan", "calendar", "time", "organize"],
    math: ["math", "calculus", "algebra", "geometry", "problem", "solve"],
    motivation: ["tired", "bored", "motivate", "hard", "stuck"],
    help: ["help", "what can you do", "features"]
};

// Helper to pick random response
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const useChat = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your enhanced Study Assistant. Try asking me to 'help with math' or 'plan my day'.", sender: 'ai' }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    // Time-aware greeting
    const getTimeGreeting = () => {
        const hours = new Date().getHours();
        if (hours < 12) return "Good morning!";
        if (hours < 18) return "Good afternoon!";
        return "Good evening!";
    };

    const getResponse = (text) => {
        const lower = text.toLowerCase();

        // 1. Greetings
        if (AI_BRAIN.greetings.some(w => lower.includes(w))) {
            return `${getTimeGreeting()} Ready to boost your productivity?`;
        }

        // 2. Scheduling / Planning
        if (AI_BRAIN.schedule.some(w => lower.includes(w))) {
            return pick([
                "I can help with that. Should we set a timer for a 25-minute Deep Work session?",
                "Checking your calendar... You have 'Math Algebra' due tomorrow. Should we break that down?",
                "Let's organize your day. What's your top priority right now?"
            ]);
        }

        // 3. Math / Homework
        if (AI_BRAIN.math.some(w => lower.includes(w))) {
            return pick([
                "Math can be tricky. Have you tried breaking the problem into variable definitions first?",
                "I can help with formulas. For calculus, remember the Chain Rule: d/dx[f(g(x))] = f'(g(x))g'(x).",
                "If you're stuck on a specific problem, try visualizing it or drawing a graph. It often helps!"
            ]);
        }

        // 4. Motivation
        if (AI_BRAIN.motivation.some(w => lower.includes(w))) {
            return pick([
                "\"The only way to do great work is to love what you do.\" - Steve Jobs. You got this!",
                "Take a deep breath. Maybe it's time for a 5-minute stretch break?",
                "Progress is progress, no matter how small. Keep going!"
            ]);
        }

        // 5. Help / Capabilities
        if (AI_BRAIN.help.some(w => lower.includes(w))) {
            return "I can help you with:\n- 📅 Scheduling your day\n- 🧮 Math concepts\n- 💪 Motivation & Focus tips\n\nJust ask!";
        }

        // Default Fallback
        return pick([
            "That's interesting. Tell me more so I can help better.",
            "I'm still learning about that topic. Could you rephrase your question?",
            "I'm your Study Planner assistant. Is there a specific task you want to work on?"
        ]);
    };

    const sendMessage = useCallback((text) => {
        // Add User Message
        const userMsg = { id: Date.now(), text, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        // Simulate Network Delay (Variable)
        const delay = Math.random() * 1000 + 1000; // 1-2 seconds

        setTimeout(() => {
            const responseText = getResponse(text);
            const aiMsg = { id: Date.now() + 1, text: responseText, sender: 'ai' };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, delay);
    }, []);

    return { messages, sendMessage, isTyping };
};

export default useChat;
