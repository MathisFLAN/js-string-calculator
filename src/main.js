// Séparateurs acceptés par défaut : la virgule et le retour à la ligne.
// [,\n] est une regex qui veut dire « une virgule OU un retour à la ligne ».
const DEFAULT_SEPARATORS = /[,\n]/;

// Une chaîne qui commence par « // » définit son propre séparateur (étape 4).
const CUSTOM_SEPARATOR_PREFIX = '//';

// Les nombres strictement plus grands que cette valeur sont ignorés (étape 7).     q
const MAX_NUMBER = 1000;

// Transforme une chaîne avec séparateur personnalisé en chaîne avec des virgules.
// Exemple : "//;\n1;2"  ->  "1,2"
// Une chaîne sans en-tête « // » est renvoyée telle quelle.
function normalizeSeparators(numbersStr) {
    // Pas d'en-tête « // » : rien à faire, on garde la chaîne d'origine.
    if (!numbersStr.startsWith(CUSTOM_SEPARATOR_PREFIX)) 
        return numbersStr;

    // Le séparateur est le caractère juste après « // » (index 2).
    // Exemple : dans "//;\n1;2", c'est « ; ».
    const separator = numbersStr[CUSTOM_SEPARATOR_PREFIX.length];

    // On garde uniquement ce qui suit le premier retour à la ligne,
    // c'est-à-dire les nombres sans l'en-tête. Exemple : "1;2".
    const numbers = numbersStr.slice(numbersStr.indexOf('\n') + 1);

    // On découpe sur le séparateur puis on recolle avec des virgules :
    // "1;2" -> ["1", "2"] -> "1,2".
    // split() avec une simple chaîne (et pas une regex) permet d'utiliser
    // sans souci des caractères spéciaux comme « . » ou « * ».
    return numbers.split(separator).join(',');
}

// Lève une exception si la liste contient au moins un nombre négatif (étapes 5 et 6).
// Le message affiche tous les négatifs, séparés par « , ».
// Exemple : [-1, 2, -3]  ->  Error("Negatives not allowed. -1, -3")
function assertNoNegatives(numbers) {
    // filter() garde seulement les nombres négatifs.
    const negatives = numbers.filter((n) => n < 0);

    // S'il y en a au moins un, on arrête tout avec une erreur.
    if (negatives.length > 0) {
        throw new Error(`Negatives not allowed. ${negatives.join(', ')}`);
    }
}

// Fonction principale : renvoie la somme des nombres contenus dans la chaîne.
// Exemples : "" -> 0, "1,2" -> 3, "1\n2,3" -> 6, "//;\n1;2" -> 3
export function add(numbersStr) {
    const numbers = normalizeSeparators(numbersStr) // "//;\n1;2" -> "1,2"
        .split(DEFAULT_SEPARATORS)                  // "1,2"      -> ["1", "2"]
        .map(Number);                               // ["1", "2"] -> [1, 2]
    // Remarque : "" donne [""] puis [0] car Number("") vaut 0,
    // c'est pour ça que la chaîne vide renvoie bien 0 sans cas particulier.

    // Refuse les nombres négatifs (lève une exception s'il y en a).
    assertNoNegatives(numbers);

    return numbers
        .filter((n) => n <= MAX_NUMBER)    // retire les nombres > 1000
        .reduce((sum, n) => sum + n, 0);   // additionne tout, en partant de 0
}
