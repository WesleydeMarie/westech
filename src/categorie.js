// Een post hoort bij zijn hoofdcategorie en bij elke categorie in alsoIn.
// Zo staat een post over Adaptive Protection onder Purview én onder Entra.
export const inCategory = (post, cat) => post.category === cat || (post.alsoIn || []).includes(cat);

export const allCategories = (post) => [post.category, ...(post.alsoIn || [])];
