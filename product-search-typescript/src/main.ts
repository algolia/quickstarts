import { liteClient as algoliasearch } from "algoliasearch/lite";
import instantsearch from "instantsearch.js";
import {
  configure,
  hits,
  pagination,
  poweredBy,
  refinementList,
  searchBox,
} from "instantsearch.js/es/widgets";
import "instantsearch.css/themes/reset-min.css";
import "./style.css";

type Product = {
  title: string;
  description: string;
  product_type: string;
  showcase_image: string;
  price: number;
};

const appId = import.meta.env.VITE_ALGOLIA_APPLICATION_ID;
const apiKey = import.meta.env.VITE_ALGOLIA_SEARCH_API_KEY;

if (!appId) {
  console.error("Missing environment variable: VITE_ALGOLIA_APPLICATION_ID");
}

if (!apiKey) {
  console.error("Missing environment variable: VITE_ALGOLIA_SEARCH_API_KEY");
}

const searchClient = algoliasearch(appId, apiKey);

const search = instantsearch({
  indexName: "quickstart-products",
  searchClient,
});

search.addWidgets([
  configure({ hitsPerPage: 12 }),
  searchBox({
    container: "#searchbox",
    placeholder: "Search products",
  }),
  poweredBy({ container: "#powered-by" }),
  refinementList({
    container: "#product-type",
    attribute: "product_type",
    sortBy: ["count:desc"],
  }),
  hits<Product>({
    container: "#hits",
    templates: {
      item: (hit, { html, components }) => html`
        <article class="product-card">
          <div class="product-card-image">
            <img src="${hit.showcase_image}" alt="${hit.title}" />
          </div>
          <div class="product-card-body">
            <p class="product-card-type">${hit.product_type}</p>
            <h2 class="product-card-title">
              ${components.Highlight({ hit, attribute: "title" })}
            </h2>
            <p class="product-card-description">
              ${components.Snippet({ hit, attribute: "description" })}
            </p>
            <p class="product-card-price">$${hit.price}</p>
          </div>
        </article>
      `,
    },
  }),
  pagination({ container: "#pagination" }),
]);

search.start();
