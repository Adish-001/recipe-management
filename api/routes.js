const express = require('express');
const router = express.Router();
const db = require('./database');

/**
 * @api {get} /recipes Request all recipes
 * @apiName GetRecipes
 * @apiGroup Recipes
 * 
 * @apiSuccess {Object[]} recipes List of recipes.
 * @apiSuccess {Number} recipes.id Recipe ID.
 * @apiSuccess {String} recipes.title Title of the recipe.
 */
router.get('/recipes', (req, res) => {
    db.all("SELECT * FROM recipes", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

/**
 * @api {get} /recipes/:id Request a specific recipe
 * @apiName GetRecipe
 * @apiGroup Recipes
 * 
 * @apiParam {Number} id Recipe's unique ID.
 * 
 * @apiSuccess {Number} id Recipe ID.
 * @apiSuccess {String} title Title of the recipe.
 * @apiError RecipeNotFound The id of the recipe was not found.
 */
router.get('/recipes/:id', (req, res) => {
    const id = req.params.id;
    db.get("SELECT * FROM recipes WHERE id = ?", [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            res.json({ data: row });
        } else {
            res.status(404).json({ error: "Recipe not found" });
        }
    });
});

/**
 * @api {post} /recipes Create a new recipe
 * @apiName CreateRecipe
 * @apiGroup Recipes
 * 
 * @apiParam {String} title Title of the recipe.
 * @apiParam {String} [description] Description of the recipe.
 * @apiParam {String} [ingredients] Ingredients list.
 * @apiParam {String} [instructions] Recipe instructions.
 * @apiParam {Number} [prep_time] Prep time in minutes.
 * @apiParam {Number} [cook_time] Cook time in minutes.
 * @apiParam {String} [image_url] Image URL.
 * 
 * @apiSuccess {Number} id New recipe's ID.
 */
router.post('/recipes', (req, res) => {
    const { title, description, ingredients, instructions, prep_time, cook_time, image_url } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }
    
    db.run(
        `INSERT INTO recipes (title, description, ingredients, instructions, prep_time, cook_time, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [title, description, ingredients, instructions, prep_time, cook_time, image_url],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(201).json({ id: this.lastID, message: "Recipe created successfully" });
        }
    );
});

/**
 * @api {put} /recipes/:id Update an existing recipe
 * @apiName UpdateRecipe
 * @apiGroup Recipes
 * 
 * @apiParam {Number} id Recipe's unique ID.
 * @apiParam {String} title Title of the recipe.
 * 
 * @apiSuccess {String} message Success message.
 */
router.put('/recipes/:id', (req, res) => {
    const { title, description, ingredients, instructions, prep_time, cook_time, image_url } = req.body;
    const id = req.params.id;
    
    db.run(
        `UPDATE recipes SET title = ?, description = ?, ingredients = ?, instructions = ?, prep_time = ?, cook_time = ?, image_url = ? WHERE id = ?`,
        [title, description, ingredients, instructions, prep_time, cook_time, image_url, id],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (this.changes === 0) {
                res.status(404).json({ error: "Recipe not found" });
            } else {
                res.json({ message: "Recipe updated successfully" });
            }
        }
    );
});

/**
 * @api {delete} /recipes/:id Delete a recipe
 * @apiName DeleteRecipe
 * @apiGroup Recipes
 * 
 * @apiParam {Number} id Recipe's unique ID.
 * 
 * @apiSuccess {String} message Success message.
 */
router.delete('/recipes/:id', (req, res) => {
    const id = req.params.id;
    db.run("DELETE FROM recipes WHERE id = ?", [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: "Recipe deleted successfully", changes: this.changes });
    });
});

module.exports = router;
