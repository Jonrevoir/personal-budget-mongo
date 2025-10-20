const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

const Budget = require('./budget_schema');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const mongoUrl = 'mongodb://localhost:27017/personal_budget';

mongoose.connect(mongoUrl)
    .then(() => {
        console.log('Connected to MongoDB successfully');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });

app.get('/budget', async (req, res) => {
    try {
        const budgetData = await Budget.find({});
        res.json({ myBudget: budgetData });
    } catch (error) {
        console.error('Error fetching budget data:', error);
        res.status(500).json({ error: 'Failed to fetch budget data' });
    }
});

app.post('/budget', async (req, res) => {
    try {
        const { title, budget, color } = req.body;
        
        const newBudget = new Budget({
            title,
            budget,
            color
        });
        
        const savedBudget = await newBudget.save();
        
        res.status(201).json({
            message: 'Budget entry created successfully',
            data: savedBudget
        });
    } catch (error) {
        console.error('Error creating budget entry:', error);
        
        if (error.name === 'ValidationError') {
            return res.status(400).json({ 
                error: 'Validation error',
                details: error.message 
            });
        }
        
        res.status(500).json({ error: 'Failed to create budget entry' });
    }
});

app.listen(port, () => {
    console.log(`API served at http://localhost:${port}`);
});