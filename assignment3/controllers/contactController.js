const fs = require('fs');
const path = require('path');

const messagesPath = path.join(__dirname, '..', 'data', 'messages.json');

exports.getContact = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
};

exports.submitContactForm = (req, res) => {
    const { name, email, message } = req.body || {};

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof email !== 'string' ||
        !email.trim() ||
        typeof message !== 'string' ||
        !message.trim()
    ) {
        return res.status(400).send('All fields (name, email, message) are required.');
    }

    const newMessage = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
    };

    fs.readFile(messagesPath, 'utf8', (err, data) => {
        let messages = [];
        if (!err && data) {
            try {
                messages = JSON.parse(data);
            } catch (parseErr) {
                messages = [];
            }
        }

        messages.push(newMessage);

        fs.mkdir(path.dirname(messagesPath), { recursive: true }, (mkdirErr) => {
            if (mkdirErr) {
                console.error('Error saving message:', mkdirErr);
                return res.status(500).send('Failed to save message.');
            }

            fs.writeFile(messagesPath, JSON.stringify(messages, null, 2), (writeErr) => {
                if (writeErr) {
                    console.error('Error saving message:', writeErr);
                    return res.status(500).send('Failed to save message.');
                }

                res.status(201).send('Thank you! Your message has been saved.');
            });
        });
    });
};