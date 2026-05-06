const express = require('express');
const app = express();
app.use(express.json());

let students = [];
let nextId = 1;

app.post('/students', (req, res) => {
    const { name, marks } = req.body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'Name is required and must be a non-empty string.' });
    }

    if (marks === undefined || typeof marks !== 'number' || marks < 0) {
        return res.status(400).json({ error: 'Marks are required and must be a number >= 0.' });
    }

    const newStudent = {
        id: nextId++,
        name: name.trim(),
        marks: marks
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.get('/students', (req, res) => {
    res.status(200).json(students);
});

app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, marks } = req.body;

    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ error: 'Student not found.' });
    }

    if (name !== undefined) {
        if (typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ error: 'Name must be a non-empty string.' });
        }
        student.name = name.trim();
    }

    if (marks !== undefined) {
        if (typeof marks !== 'number' || marks < 0) {
            return res.status(400).json({ error: 'Marks must be a number >= 0.' });
        }
        student.marks = marks;
    }

    res.status(200).json(student);
});

app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({ error: 'Student not found.' });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];
    res.status(200).json(deletedStudent);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
