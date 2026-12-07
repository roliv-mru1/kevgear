import { initPlasmicLoader } from "@plasmicapp/loader-react";
import { Hero } from "./components/Hero";
import { ProductGrid } from "./components/ProductGrid";
import { MaterialsSection } from "./components/MaterialsSection";
import { MaterialsPage } from "./components/MaterialsPage";
import { EngineeringPage } from "./components/EngineeringPage";
import { SimulationPage } from "./components/SimulationPage";
import { Footer } from "./components/Footer";
import * as productData from "./data/products";

export const PLASMIC = initPlasmicLoader({
  projects: [
    {
      id: import.meta.env.VITE_PLASMIC_PROJECT_ID,
      token: import.meta.env.VITE_PLASMIC_API_TOKEN,
    },
  ],
  preview: import.meta.env.DEV,
});

PLASMIC.registerComponent(Hero, {
  name: "Hero",
  props: {
    featuredProduct: {
      type: "object",
      defaultValue: productData.BACKPACK_PRODUCTS[1],
    },
    onInspectProduct: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
    onShopBackpacks: {
      type: "eventHandler",
      argTypes: [],
    },
  },
});

PLASMIC.registerComponent(ProductGrid, {
  name: "ProductGrid",
  props: {
    products: {
      type: "object",
      defaultValue: productData.BACKPACK_PRODUCTS,
    },
    selectedCategory: {
      type: "string",
      defaultValue: "All",
    },
    categoryCounts: {
      type: "object",
    },
    sortBy: {
      type: "string",
      defaultValue: "featured",
    },
    onSelectCategory: {
      type: "eventHandler",
      argTypes: [{ name: "category", type: "string" }],
    },
    onChangeSort: {
      type: "eventHandler",
      argTypes: [{ name: "sort", type: "string" }],
    },
    onAddToCart: {
      type: "eventHandler",
      argTypes: [
        { name: "product", type: "object" },
        { name: "color", type: "string" },
      ],
    },
    onInspectProduct: {
      type: "eventHandler",
      argTypes: [
        { name: "product", type: "object" },
        { name: "color", type: "string" },
      ],
    },
  },
});

PLASMIC.registerComponent(MaterialsSection, {
  name: "MaterialsSection",
  props: {},
});

PLASMIC.registerComponent(MaterialsPage, {
  name: "MaterialsPage",
  props: {
    products: {
      type: "object",
      defaultValue: productData.BACKPACK_PRODUCTS,
    },
    onInspectProduct: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
    onAddToCart: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
  },
});

PLASMIC.registerComponent(EngineeringPage, {
  name: "EngineeringPage",
  props: {
    products: {
      type: "object",
      defaultValue: productData.BACKPACK_PRODUCTS,
    },
    onInspectProduct: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
    onAddToCart: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
  },
});

PLASMIC.registerComponent(SimulationPage, {
  name: "SimulationPage",
  props: {
    products: {
      type: "object",
      defaultValue: productData.BACKPACK_PRODUCTS,
    },
    onInspectProduct: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
    onAddToCart: {
      type: "eventHandler",
      argTypes: [{ name: "product", type: "object" }],
    },
  },
});

PLASMIC.registerComponent(Footer, {
  name: "Footer",
  props: {},
});