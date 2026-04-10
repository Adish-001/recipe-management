const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'db.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        db.run(`CREATE TABLE IF NOT EXISTS recipes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            ingredients TEXT,
            instructions TEXT,
            prep_time INTEGER,
            cook_time INTEGER,
            image_url TEXT
        )`, (err) => {
            if (err) {
                console.error("Error creating table", err);
            } else {
                // Check if we need to seed the databse
                db.get(`SELECT COUNT(*) as count FROM recipes`, (err, row) => {
                    if (err) return console.error(err.message);
                    if (row.count === 0) {
                        seedDatabase();
                    }
                });
            }
        });
    }
});

function seedDatabase() {
    const insert = `INSERT INTO recipes (title, description, ingredients, instructions, prep_time, cook_time, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const stmt = db.prepare(insert);
    
    const recipes = [
        ["Spaghetti Bolognese", "A classic Italian pasta dish", "Spaghetti, beef mince, tomatoes, onions, garlic", "1. Brown beef. 2. Add onions and garlic. 3. Add tomatoes. 4. Simmer for 30 mins. 5. Serve with pasta.", 15, 30, "https://images.unsplash.com/photo-1622973536968-3ead9e780960?auto=format&fit=crop&q=80&w=400"],
        ["Chicken Tikka Masala", "Creamy, spiced curry", "Chicken, yogurt, tikka paste, cream, tomatoes", "1. Marinate chicken. 2. Grill. 3. Make sauce. 4. Combine and simmer.", 20, 25, "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=400"],
        ["Vegan Chili", "Hearty plant-based chili", "Kidney beans, black beans, tomatoes, corn, chili powder", "1. Sauté onions. 2. Add spices. 3. Add beans and tomatoes. 4. Simmer for 45 mins.", 10, 45, "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=400"],
        ["Chicken Caesar Salad", "Classic salad with creamy dressing", "Romaine lettuce, chicken breast, croutons, parmesan, Caesar dressing", "1. Grill chicken. 2. Toss lettuce with dressing. 3. Top with chicken, croutons, and cheese.", 15, 15, "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=400"],
        ["Beef Stir Fry", "Quick and easy Asian stir fry", "Beef strips, broccoli, bell peppers, soy sauce, ginger, garlic", "1. Stir fry beef. 2. Add veggies. 3. Add sauce. 4. Serve over rice.", 15, 10, "https://images.unsplash.com/photo-1512058564366-18510be2db20?auto=format&fit=crop&q=80&w=400"],
        ["Pancakes", "Fluffy breakfast pancakes", "Flour, milk, eggs, baking powder, sugar, butter", "1. Mix dry ingredients. 2. Mix wet ingredients. 3. Combine. 4. Cook on griddle.", 10, 15, "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=400"],
        ["Margarita Pizza", "Simple, classic Italian pizza", "Pizza dough, tomato sauce, fresh mozzarella, basil", "1. Stretch dough. 2. Spread sauce. 3. Add cheese. 4. Bake at high heat. 5. Top with basil.", 20, 10, "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=400"],
        ["Fish Tacos", "Crispy fish with fresh slaw", "White fish, tortillas, cabbage, lime, cilantro, mayo", "1. Fry fish. 2. Make slaw. 3. Assemble tacos.", 20, 15, "https://images.unsplash.com/photo-1512838243191-e81e8c148bb0?auto=format&fit=crop&q=80&w=400"],
        ["Lentil Soup", "Warm, comforting soup", "Lentils, carrots, celery, onions, vegetable broth", "1. Sauté veggies. 2. Add lentils and broth. 3. Simmer until tender.", 15, 30, "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400"],
        ["Grilled Cheese", "The ultimate comfort sandwich", "Bread, cheddar cheese, butter", "1. Butter bread. 2. Add cheese. 3. Grill until golden and melted.", 5, 10, "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400"],
        ["Avocado Toast", "Trendy and delicious breakfast", "Bread, avocado, lemon juice, salt, red pepper flakes", "1. Toast bread. 2. Mash avocado with lemon. 3. Spread on toast. 4. Season.", 5, 5, "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=400"],
        ["Shrimp Fried Rice", "Better than takeout", "Rice, shrimp, peas, carrots, soy sauce, eggs", "1. Scramble eggs. 2. Cook shrimp. 3. Stir fry veg and rice. 4. Combine all.", 15, 15, "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=400"],
        ["Caprese Salad", "Fresh and light", "Tomatoes, fresh mozzarella, basil, balsamic glaze", "1. Slice tomatoes and cheese. 2. Layer with basil. 3. Drizzle with balsamic.", 10, 0, "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&q=80&w=400"],
        ["Mushroom Risotto", "Creamy, earthy Italian rice dish", "Arborio rice, mushrooms, parmesan, chicken broth, onion, white wine", "1. Sauté mushrooms and onions. 2. Toast rice. 3. Slowly add warm broth while stirring. 4. Stir in cheese.", 10, 40, "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=400"],
        ["Greek Salad", "Crunchy, tangy, and refreshing", "Cucumbers, tomatoes, red onion, kalamata olives, feta cheese, olive oil", "1. Chop vegetables. 2. Toss with olives and feta. 3. Dress with olive oil and oregano.", 15, 0, "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=400"],
        ["French Toast", "Sweet, eggy, buttery breakfast", "Thick bread, eggs, milk, cinnamon, vanilla, maple syrup", "1. Whisk eggs, milk, and spices. 2. Dip bread. 3. Cook on buttered skillet until golden.", 5, 10, "https://images.unsplash.com/photo-1484723091791-0fee59700063?auto=format&fit=crop&q=80&w=400"],
        ["Roast Chicken", "Classic Sunday dinner", "Whole chicken, potatoes, carrots, onions, herbs, lemon", "1. Stuff chicken with lemon and herbs. 2. Surround with chopped veg. 3. Roast until golden and cooked through.", 20, 90, "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=400"],
        ["Tomato Basil Soup", "Smooth and comforting", "Tomatoes, fresh basil, onion, garlic, cream, vegetable broth", "1. Sauté onions and garlic. 2. Add tomatoes and broth. 3. Simmer. 4. Blend until smooth. 5. Stir in cream and basil.", 10, 30, "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=400"],
        ["Quinoa Salad", "Healthy and protein-packed", "Quinoa, cherry tomatoes, cucumber, parsley, lemon juice, olive oil", "1. Cook and cool quinoa. 2. Chop vegetables. 3. Toss everything with lemon juice and olive oil.", 10, 15, "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=400"],
        ["Chocolate Chip Cookies", "Soft and chewy classic treat", "Flour, butter, brown sugar, white sugar, eggs, vanilla, chocolate chips", "1. Cream butter and sugars. 2. Add eggs and vanilla. 3. Mix in dry ingredients. 4. Fold in chips. 5. Bake.", 15, 12, "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=400"]
    ];

    recipes.forEach(recipe => {
        stmt.run(recipe);
    });
    
    stmt.finalize();
    console.log("Seeded database with 20 recipes!");
}

module.exports = db;
