# Todo API

A simple RESTful Todo API built with **Node.js** and **Express.js**. It allows clients to create, view, update, and delete todo items using HTTP requests.

## Features

- Get all todo items
- Create a new todo
- Update a todo by its ID
- Delete a todo by its ID
- Request logging middleware
- API-key protection for the delete route
- JSON request and response handling
- Basic validation and error responses

## Project Structure

```text
todo-api/
├── src/
│   ├── app.js
│   ├── middleware/
│   │   ├── logger.js
│   │   └── requireKey.js
│   └── routes/
│       └── todos.js
├── .gitignore
├── package.json
└── package-lock.json
```

## Requirements

- Node.js
- npm

Check that they are installed:

```bash
node --version
npm --version
```

## Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
```

2. Open the project directory:

```bash
cd todo-api
```

3. Install dependencies:

```bash
npm install
```

## Run the API

Start the server using the command configured for your project. For example, if you use Node's watch mode:

```bash
node --watch src/app.js
```

The API runs at:

```text
http://localhost:3000
```

If your `app.js` uses a different port, use that port instead.

## API Endpoints

The examples below assume the server runs on port `3000`.

| Method | Endpoint     | Purpose                          |
| ------ | ------------ | -------------------------------- |
| GET    | `/todos`     | Get all todos                    |
| POST   | `/todos`     | Create a todo                    |
| PATCH  | `/todos/:id` | Update a todo                    |
| DELETE | `/todos/:id` | Delete a todo (requires API key) |

### 1. Get all todos

```bash
curl http://localhost:3000/todos
```

### 2. Create a todo

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Prepare presentation"}'
```

### 3. Update a todo

For example, mark todo with ID `1` as completed:

```bash
curl -X PATCH http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'
```

You can also update its title if supported by the route validation.

### 4. Delete a todo

The delete route uses the `requireKey` middleware. Include the API-key header and value configured in `src/middleware/requireKey.js`.

```bash
curl -X DELETE http://localhost:3000/todos/1 \
  -H "<YOUR_API_KEY_HEADER>: <YOUR_API_KEY>"
```

Replace the placeholder with the exact header name and key expected by your middleware.

## Middleware

### Logger middleware

`src/middleware/logger.js` logs incoming requests. This helps monitor requests received by the API.

### API-key middleware

`src/middleware/requireKey.js` checks for the required API key before allowing access to the protected delete route.

## Example Todo

A todo item has this general structure:

```json
{
  "id": 1,
  "title": "Learn Express",
  "done": false
}
```

## Notes

- The current todo data may be stored in memory, depending on the implementation. If so, it resets when the server restarts.
- Do not upload real API keys or passwords to GitHub.
- Keep `package-lock.json` in the repository.
- Run `npm install` after cloning to install the dependencies.

## Author

Add your name and course/group information here.
