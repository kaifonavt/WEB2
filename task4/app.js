const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/form', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Contact Form</title>
        </head>
        <body>
            <h1>Submit Form</h1>
            <form action="/submit" method="POST">
                <div>
                    <label for="name">Name:</label><br>
                    <input type="text" id="name" name="name" required>
                </div>
                <br>
                <div>
                    <label for="email">Email:</label><br>
                    <input type="email" id="email" name="email" required>
                </div>
                <br>
                <div>
                    <label for="message">Message:</label><br>
                    <textarea id="message" name="message" rows="4" required></textarea>
                </div>
                <br>
                <button type="submit">Submit</button>
            </form>
        </body>
        </html>
    `);
});

app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;
    res.send(`Name: ${name}, Email: ${email}, Message: ${message}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
