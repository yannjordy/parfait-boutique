
const SUPABASE_URL = 'https://xjckbqbqxcwzcrlmuvzf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhqY2ticWJxeGN3emNybG11dnpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1MTk1MzMsImV4cCI6MjA3NjA5NTUzM30.AMzAUwtjFt7Rvof5r2enMyYIYToc1wNWWEjvZqK_YXM';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Exemple : Récupérer les produits
async function fetchProduits() {
    const { data, error } = await supabase
        .from('produits')
        .select('*')
        .eq('statut', 'published')
        .order('date_creation', { ascending: false });
    
    if (error) {
        console.error('Erreur:', error);
        return [];
    }
    
    return data;
}

// Exemple : Ajouter un produit
async function ajouterProduit(produit) {
    const { data, error } = await supabase
        .from('produits')
        .insert([produit])
        .select();
    
    if (error) {
        console.error('Erreur:', error);
        return null;
    }
    
    return data[0];
}