import React, { useMemo, useState } from "react"
import "../styling/chatbot.css"

const quickReplies = [
    "Show me jerseys",
    "I need football boots",
    "How do I pay?",
]

function getBotReply(message) {
    const text = message.toLowerCase()

    if (text.includes("jersey")) {
        return "Great choice! Open Jerseys from the menu to see all available kits."
    }
    if (text.includes("boot")) {
        return "Nice! Go to Boots to browse speed and control-focused pairs."
    }
    if (text.includes("ball")) {
        return "You can check Balls for training and match-day options."
    }
    if (text.includes("glove") || text.includes("keeper")) {
        return "Goalkeeper Gloves are under Gloves in the menu."
    }
    if (text.includes("pay") || text.includes("payment")) {
        return "After selecting a product, tap Purchase Now and continue to payment."
    }
    if (text.includes("delivery") || text.includes("shipping")) {
        return "Delivery details are confirmed during checkout."
    }

    return "I can help with products, categories, and payment steps. Try: jerseys, boots, balls, or gloves."
}

const Chatbot = () => {
    const [open, setOpen] = useState(false)
    const [input, setInput] = useState("")
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: "bot",
            text: "Hi, I am AKCHATBOT. Ask me about products, categories, or payment.",
        },
    ])

    const canSend = useMemo(() => input.trim().length > 0, [input])

    const sendMessage = (text) => {
        const clean = text.trim()
        if (!clean) return

        const userMessage = {
            id: Date.now(),
            sender: "user",
            text: clean,
        }

        const botMessage = {
            id: Date.now() + 1,
            sender: "bot",
            text: getBotReply(clean),
        }

        setMessages((prev) => [...prev, userMessage, botMessage])
        setInput("")
    }

    return (
        <div className="ak-chatbot">
            {open && (
                <div className="ak-chatbot-window shadow-lg">
                    <div className="ak-chatbot-header">
                        <div className="ak-chatbot-brand">
                            <img src="images/chatbot.png" alt="AKCHATBOT" />
                            <strong>AKCHATBOT</strong>
                        </div>
                        <button type="button" onClick={() => setOpen(false)} aria-label="Close chatbot">
                            x
                        </button>
                    </div>

                    <div className="ak-chatbot-messages">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`ak-chatbot-bubble ${msg.sender === "user" ? "user" : "bot"}`}>
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    <div className="ak-chatbot-quick">
                        {quickReplies.map((reply) => (
                            <button key={reply} type="button" onClick={() => sendMessage(reply)}>
                                {reply}
                            </button>
                        ))}
                    </div>

                    <form
                        className="ak-chatbot-input"
                        onSubmit={(e) => {
                            e.preventDefault()
                            sendMessage(input)
                        }}
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message..."
                        />
                        <button type="submit" disabled={!canSend}>
                            Send
                        </button>
                    </form>
                </div>
            )}

            <button type="button" className="ak-chatbot-toggle shadow" onClick={() => setOpen((v) => !v)}>
                <img src="images/chatbot.png" alt="AKCHATBOT" />
                <span>{open ? "Close AKCHATBOT" : "Chat with AKCHATBOT"}</span>
            </button>
        </div>
    )
}

export default Chatbot
