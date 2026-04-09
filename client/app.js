const API_BASE = 'http://localhost:3000/api/recipes';

// DOM Elements
const recipeGrid = document.getElementById('recipe-grid');
const addBtn = document.getElementById('btn-add-recipe');
const modal = document.getElementById('recipe-modal');
const closeModalBtn = document.getElementById('btn-close-modal');
const cancelModalBtn = document.getElementById('btn-cancel-modal');
const recipeForm = document.getElementById('recipe-form');
const modalTitle = document.getElementById('modal-title');
const toastEl = document.getElementById('toast');

// State
let recipes = [];

// Initialize
document.addEventListener('DOMContentLoaded', fetchRecipes);

// Event Listeners
addBtn.addEventListener('click', () => openModal());
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);
recipeForm.addEventListener('submit', handleFormSubmit);

async function fetchRecipes() {
    try {
        const response = await fetch(API_BASE);
        if (!response.ok) throw new Error('API is not running');
        const data = await response.json();
        recipes = data.data.reverse(); // Reverse to show newest first
        renderRecipes();
    } catch (error) {
        showToast('Error loading recipes. Is the API running?', 'error');
        recipeGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--danger);">
                <h3>Unable to connect to the API</h3>
                <p>Please ensure the Node.js API is running on localhost:3000</p>
            </div>
        `;
    }
}

function renderRecipes() {
    recipeGrid.innerHTML = '';
    
    if (recipes.length === 0) {
        recipeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No recipes found. Add your first one!</p>';
        return;
    }

    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${recipe.image_url || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=400'}" alt="${recipe.title}" class="card-img">
            </div>
            <div class="card-content">
                <h3 class="card-title">${recipe.title}</h3>
                <p class="card-desc">${recipe.description || 'No description provided.'}</p>
                
                <div class="card-meta">
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        ${recipe.prep_time || 0}m prep
                    </div>
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                        ${recipe.cook_time || 0}m cook
                    </div>
                </div>
                
                <div class="card-actions">
                    <button class="btn btn-secondary" onclick="editRecipe(${recipe.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteRecipe(${recipe.id})">Delete</button>
                </div>
            </div>
        `;
        recipeGrid.appendChild(card);
    });
}

function openModal(recipe = null) {
    if (recipe) {
        modalTitle.textContent = 'Edit Recipe';
        document.getElementById('recipe-id').value = recipe.id;
        document.getElementById('title').value = recipe.title;
        document.getElementById('description').value = recipe.description || '';
        document.getElementById('ingredients').value = recipe.ingredients || '';
        document.getElementById('instructions').value = recipe.instructions || '';
        document.getElementById('prep_time').value = recipe.prep_time || '';
        document.getElementById('cook_time').value = recipe.cook_time || '';
        document.getElementById('image_url').value = recipe.image_url || '';
    } else {
        modalTitle.textContent = 'Add New Recipe';
        recipeForm.reset();
        document.getElementById('recipe-id').value = '';
    }
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('recipe-id').value;
    
    const recipeData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        ingredients: document.getElementById('ingredients').value,
        instructions: document.getElementById('instructions').value,
        prep_time: parseInt(document.getElementById('prep_time').value) || 0,
        cook_time: parseInt(document.getElementById('cook_time').value) || 0,
        image_url: document.getElementById('image_url').value
    };

    try {
        if (id) {
            // Update
            const res = await fetch(`${API_BASE}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recipeData)
            });
            if (!res.ok) throw new Error('Failed to update recipe');
            showToast('Recipe updated successfully!');
        } else {
            // Create
            const res = await fetch(API_BASE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recipeData)
            });
            if (!res.ok) throw new Error('Failed to create recipe');
            showToast('Recipe created successfully!');
        }
        
        closeModal();
        fetchRecipes();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function editRecipe(id) {
    const recipe = recipes.find(r => r.id === id);
    if (recipe) openModal(recipe);
}

async function deleteRecipe(id) {
    if (!confirm('Are you sure you want to delete this recipe?')) return;
    
    try {
        const res = await fetch(`${API_BASE}/${id}`, {
            method: 'DELETE'
        });
        if (!res.ok) throw new Error('Failed to delete recipe');
        showToast('Recipe deleted successfully!');
        fetchRecipes();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

function showToast(message, type = 'success') {
    toastEl.textContent = message;
    toastEl.className = `toast ${type} show`;
    
    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}
