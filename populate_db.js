const mongoose = require('mongoose');
const Budget = require('./budget_schema');

const mongoUrl = 'mongodb://localhost:27017/personal_budget';

const initialData = [
    { title: 'Eat out', budget: 25, color: '#ffcd56' },
    { title: 'Rent', budget: 275, color: '#ff6384' },
    { title: 'Groceries', budget: 110, color: '#36a2eb' },
    { title: 'Gas', budget: 30, color: '#fd6b19' },
    { title: 'Insurance', budget: 115, color: '#4bc0c0' },
    { title: 'Shopping', budget: 75, color: '#9966ff' },
    { title: 'Misc', budget: 50, color: '#c9cbcf' }
];

async function populateDatabase() {
    try {
        await mongoose.connect(mongoUrl);
        console.log('Connected to MongoDB');

        await Budget.deleteMany({});
        console.log('Cleared existing data');

        const result = await Budget.insertMany(initialData);
        console.log(`Successfully added ${result.length} budget entries`);

        console.log('\nAdded entries:');
        result.forEach(item => {
            console.log(`- ${item.title}: $${item.budget} (${item.color})`);
        });

        await mongoose.connection.close();
        console.log('\nDatabase connection closed');
    } catch (error) {
        console.error('Error populating database:', error);
        process.exit(1);
    }
}

populateDatabase();
