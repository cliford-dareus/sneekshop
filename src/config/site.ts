import { ProductCategories } from "./products";

export type SiteConfig = {
    title: string;
    description: string;
    mainNav: MainNavItem[];
};

interface navItemProp {
    title: string;
    href?: string;
    description?: string;
}

export interface NavItem extends navItemProp {
    items?: NavItem[];
}

export type MainNavItem = NavItem;

export const siteConfig = {
    title: "sneekshop",
    description: "Multi-vendor marketplace for clothing, sneakers, and accessories",
    mainNav: [
        {
            title: "shop",
            items: [
                {
                    title: "Products",
                    href: "/products",
                    description: "Browse all products",
                    items: [],
                },
                {
                    title: "Collections",
                    href: "/collections",
                    description: "Curated collections",
                    items: [],
                },
                {
                    title: "Sales",
                    href: "/sales",
                    description: "Current deals",
                    items: [],
                },
            ],
        },
        ...ProductCategories.map((category) => ({
            title: category.category,
            items: [
                {
                    title: "All",
                    href: `/categories/${category.category.toLowerCase()}`,
                    description: `All ${category.category}.`,
                    items: [],
                },
                ...category.subCategories.map((subcategory) => ({
                    title: subcategory.title,
                    href: `/categories/${category.category.toLowerCase()}/${subcategory.slug
                        }`,
                    description: subcategory.description,
                    items: [],
                })),
            ] satisfies MainNavItem[],
        })),
    ],
} satisfies SiteConfig;