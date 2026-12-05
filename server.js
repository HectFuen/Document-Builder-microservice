const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3003;

app.use(cors());
app.use(express.json());

// Convert a sticky note into a document
app.post("/build-document", (req, res) => {
    const { title, description } = req.body;

    // Validate the incoming data
    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        !title.trim() ||
        !description.trim()
    ) {
        return res.status(400).json({
            error: "Title and description are required."
        });
    }

    // Build the document
    const document = {
        title: title.trim(),
        content: description.trim(),
        createdAt: new Date().toISOString(),
        filename: title.trim()
            .replace(/[^a-zA-Z0-9]/g, "_") + ".txt"
    };

    // Return the generated document
    res.status(200).json({
        message: "Document created successfully.",
        document: document
    });
});

// Start the microservice
app.listen(PORT, "127.0.0.1", () => {
    console.log("Document Builder microservice running on port " + PORT);
});
