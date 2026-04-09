import { Selector, t } from 'testcafe';

fixture `Recipe Management Client Test`
    .page `http://localhost:8080`;

test('Should verify the app loads and displays Savor brand', async t => {
    // Check if Navbar logo is present
    const logo = Selector('.logo');
    await t
        .expect(logo.exists).ok()
        .expect(logo.innerText).contains('Savor');

    // Check if page header is present
    const header = Selector('.page-header h2');
    await t
        .expect(header.exists).ok()
        .expect(header.innerText).contains('Your Collection');
});

test('Should open the New Recipe modal when button is clicked', async t => {
    const addBtn = Selector('#btn-add-recipe');
    const modalTitle = Selector('#modal-title');
    const modalOverlay = Selector('#recipe-modal');
    
    await t
        .click(addBtn)
        .expect(modalOverlay.hasClass('active')).ok()
        .expect(modalTitle.innerText).contains('Add New Recipe');
        
    // Close modal
    const closeBtn = Selector('#btn-close-modal');
    await t
        .click(closeBtn)
        .expect(modalOverlay.hasClass('active')).notOk();
});

test('Should verify API fetched recipes populate the grid', async t => {
    // Wait for the fetch API to populate recipes (TestCafe automatically waits, but we can verify class presence)
    const recipeCards = Selector('.recipe-card');
    
    // We expect there to be at least some recipes loaded from the API
    await t.expect(recipeCards.count).gt(0, "Recipes failed to load from the API into the grid");
    
    // Check elements inside the first card
    const firstCardTitle = recipeCards.nth(0).find('.card-title');
    await t.expect(firstCardTitle.exists).ok();
});
