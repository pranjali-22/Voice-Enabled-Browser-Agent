"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, Download, Power } from "lucide-react";

export default function Home() {
    const [sessionActive, setSessionActive] = useState(false);
    const [sessionEnded, setSessionEnded] = useState(false);

    const startSession = () => {
        setSessionActive(true);
        setSessionEnded(false);
    };

    const endSession = () => {
        setSessionActive(false);
        setSessionEnded(true);
    };

    const downloadItems = () => {
        // For now just mock a file download
        const data = new Blob(
            [JSON.stringify({ results: ["Item 1", "Item 2"] }, null, 2)],
            { type: "application/json" }
        );
        const url = URL.createObjectURL(data);
        const a = document.createElement("a");
        a.href = url;
        a.download = "session-results.json";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex flex-col items-center justify-center px-6">
            <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            >
                Voice Browser Agent
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-4 max-w-2xl text-center text-gray-300"
            >
                A voice-enabled browser automation agent powered by speech-to-text,
                intent parsing, and Browserbase. Speak naturally, and let the browser
                do the work for you.
            </motion.p>

            <div className="mt-10">
                {!sessionActive && !sessionEnded && (
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px #06b6d4" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startSession}
                        className="px-8 py-3 rounded-2xl bg-cyan-500 font-semibold text-lg shadow-lg hover:bg-cyan-400 transition"
                    >
                        Start Session
                    </motion.button>
                )}

                {sessionActive && (
                    <div className="flex flex-col items-center space-y-6">
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="p-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 shadow-2xl"
                        >
                            <Mic size={48} />
                        </motion.div>
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: "0 0 20px #ef4444" }}
                            whileTap={{ scale: 0.95 }}
                            onClick={endSession}
                            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-red-500 font-semibold text-lg shadow-lg hover:bg-red-400 transition"
                        >
                            <Power size={20} /> End Session
                        </motion.button>
                    </div>
                )}

                {sessionEnded && (
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px #a855f7" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={downloadItems}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 font-semibold text-lg shadow-lg hover:bg-purple-500 transition"
                    >
                        <Download size={20} /> Download Results
                    </motion.button>
                )}
            </div>
        </div>
    );
}
