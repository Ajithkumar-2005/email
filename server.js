const express = require('express');
const bodyParser = require('body-parser');
const nodejsmailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(__dirname)); // To serve index.html

// Email POST handler
app.post('/send-mail', (req, res) => {
    const toEmail = req.body.to;
    const message = req.body.message;

    const mailOptions = {
        from: 'eswinrameshbabu@gmail.com',
        to: toEmail,
        subject: "Message from Eswin",
        text: message,
        html: `<h1>Hello</h1><p>${message}</p>`
    };

    const transporter = nodejsmailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'eswinrameshbabu@gmail.com',
            pass: 'eqqbotkkvlxteayc'
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    transporter.sendMail(mailOptions, function(error, info){
        if (error) {
            console.log(error);
            res.send('error');
        } else {
            console.log('Email sent: ' + info.response);
            res.send('success');
        }
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});