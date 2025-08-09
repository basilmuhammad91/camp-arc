interface Category {
    id: number;
    label: string;
    target: string;
    sort: number | null;
}

interface Item {
    id: number;
    name: string;
    sort: number;
    target: string;
    Categories: Category[];
}

interface InputObject {
    CategoryName: string;
    CategorySort: number;
    Label: string;
    Target: string;
}



export function transformJson(input: InputObject[]): Item[] {
    const result: Item[] = [];
    const categoriesMap: { [name: string]: Category[] } = {};

    input?.forEach(item => {
        const category: Category = {
            id: result.length + 1,
            label: item.Label,
            target: item.Target,
            sort: null
        };

        if (!categoriesMap[item.CategoryName]) {
            categoriesMap[item.CategoryName] = [];
        }

        categoriesMap[item.CategoryName].push(category);
    });

    for (const name in categoriesMap) {
        if (Object.prototype.hasOwnProperty.call(categoriesMap, name)) {
            const categories = categoriesMap[name];
            const item: Item = {
                id: result.length + 1,
                name: name,
                sort: categories[0].sort || result.length + 1,
                target: "",
                Categories: categories
            };
            result.push(item);
        }
    }

    return result;
}

// const output: Item[] = transformJson([{}]);
// console.log(" array====", output);