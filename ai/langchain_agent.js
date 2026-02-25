const fs = require('fs');
const path = require('path');

// --- TOOLKIT CLASS ---
class FileSystemToolkit {
    constructor(folder) {
        this.root = folder;
        if (!fs.existsSync(this.root)) fs.mkdirSync(this.root);
    }

    // Tool: Write data
    saveFile(name, data) {
        const filePath = path.join(this.root, name);
        fs.writeFileSync(filePath, data);
        return `File '${name}' created.`;
    }

    // Tool: Read data
    openFile(name) {
        const filePath = path.join(this.root, name);
        return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : "File not found.";
    }
}

// --- AGENT CLASS ---
class LangChainAgent {
    constructor(toolkit) {
        this.tools = toolkit;
    }

    // Logic: Decide which tool to use
    async run(input) {
        console.log(`\nAgent Thinking: "${input}"`);

        if (input.includes("create") || input.includes("write")) {
            // Action: Use Save Tool
            const res = this.tools.saveFile("ai_notes.txt", "Agent Task Done.");
            console.log(`Action: write_file | Observation: ${res}`);
        } 
        else if (input.includes("read") || input.includes("show")) {
            // Action: Use Read Tool
            const res = this.tools.openFile("ai_notes.txt");
            console.log(`Action: read_file | Observation: ${res}`);
        }
    }
}

// --- EXECUTION ---
const myToolkit = new FileSystemToolkit("./workspace");
const agent = new LangChainAgent(myToolkit);

// Simulation
async function main() {
    await agent.run("Please create a file");
    await agent.run("Show me the file content");
}

main();