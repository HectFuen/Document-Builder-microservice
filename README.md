# 📄 Document Builder Microservice

**Turn Ideas Into Documents.**

![Node.js](https://img.shields.io/badge/Node.js-111111?style=for-the-badge&logo=nodedotjs&logoColor=39FF14)
![Express.js](https://img.shields.io/badge/Express.js-111111?style=for-the-badge&logo=express&logoColor=39FF14)
![JavaScript](https://img.shields.io/badge/JavaScript-111111?style=for-the-badge&logo=javascript&logoColor=39FF14)
![REST API](https://img.shields.io/badge/REST_API-111111?style=for-the-badge&logoColor=39FF14)

## Overview

The Document Builder Microservice is a lightweight REST API designed to transform raw ideas and notes into structured documents.

Originally developed for LightBulb!, the service operates independently from the main application and communicates through HTTP requests and JSON responses.

## Features

- Converts note titles and descriptions into structured document objects.
- Validates incoming request data.
- Removes unnecessary surrounding whitespace.
- Automatically generates document creation timestamps.
- Generates sanitized text filenames.
- Returns document data in JSON format.
- Independent microservice architecture.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- CORS
- REST API
- JSON

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/HectFuen/Document-Builder-microservice.git
cd Document-Builder-microservice
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the microservice

```bash
node server.js
```

The service runs locally at:

`http://127.0.0.1:3003`

## API Documentation

### POST /build-document

Generates a structured document from a provided title and description.

### Request Parameters
| Parameter | Type | Required | Description |
|---|---|---|---|
| title | String | Yes | Title of the document |
| description | String | Yes | Content of the document |

Both parameters must contain non-empty strings.

### Example Request

```json
{
  "title": "Game Design",
  "description": "Develop an open-world survival adventure."
}
```

### Example Response

HTTP Status: 200 OK

```json
{
  "message": "Document created successfully.",
  "document": {
    "title": "Game Design",
    "content": "Develop an open-world survival adventure.",
    "createdAt": "2026-12-04T12:00:00.000Z",
    "filename": "Game_Design.txt"
  }
}
```

The creation timestamp is generated automatically when the request is processed.

### Invalid Request

HTTP Status: 400 Bad Request

```json
{
  "error": "Title and description are required."
}
```

Requests containing missing, empty, whitespace-only, or non-string title and description values are rejected.

## Testing

The service can be tested independently using Postman, curl, or another HTTP client.

```bash
curl -X POST http://127.0.0.1:3003/build-document \
  -H "Content-Type: application/json" \
  -d '{"title":"Game Design","description":"Develop a survival adventure."}'
```

## LightBulb! Integration

The LightBulb! application sends a selected note's title and description to the Document Builder Microservice.

The service generates and returns a structured document object, which the main application uses to populate an editable document workspace.

Document editing and downloading are handled by the main application.

[View LightBulb!](https://github.com/HectFuen/LightBulb)

## Future Improvements

- Custom document templates.
- Additional document export formats.
- Advanced document formatting.
- Support for combining multiple notes.
- Automated API testing.

## Credits
**Developer:** Hector Fuentes

Developed as part of CS361: Software Engineering I at Oregon State University.

---

*Part of the LightBulb! microservice ecosystem.*
