<script setup lang="ts">
import { liteClient as algoliasearch } from "algoliasearch/lite";
import "instantsearch.css/themes/reset-min.css";
import "./App.css";

const appId = import.meta.env.VITE_ALGOLIA_APPLICATION_ID;
const apiKey = import.meta.env.VITE_ALGOLIA_SEARCH_API_KEY;

if (!appId) {
  console.error("Missing environment variable: VITE_ALGOLIA_APPLICATION_ID");
}

if (!apiKey) {
  console.error("Missing environment variable: VITE_ALGOLIA_SEARCH_API_KEY");
}

const searchClient = algoliasearch(appId, apiKey);
const indexName = "quickstart-products";

// Shape of the records in the `quickstart-products` index.
// Update this to match your data if you use your own dataset.
export type ProductRecord = {
  title: string;
  description: string;
  product_type: string;
  price: number;
  showcase_image: string;
};
</script>

<template>
  <ais-instant-search :index-name="indexName" :search-client="searchClient">
    <ais-configure :hits-per-page.camel="12" />
    <header class="app-banner">
      <p class="app-banner-description">
        Follow the
        <a
          href="https://www.algolia.com/doc/guides/get-started/quickstart"
          rel="noreferrer"
          target="_blank"
          >Algolia quickstart</a
        >
        and start building in minutes.
      </p>
    </header>
    <div class="search-header">
      <ais-search-box placeholder="Search products" />
      <ais-powered-by />
    </div>

    <div class="search-body">
      <div class="filter-panel">
        <div class="filter-panel-section">
          <div class="filter-panel-section-title">Product type</div>
          <ais-refinement-list
            attribute="product_type"
            :sort-by="['count:desc']"
          />
        </div>
      </div>

      <div class="search-results">
        <ais-hits>
          <template #item="{ item }">
            <article class="product-card">
              <div class="product-card-image">
                <img :src="item.showcase_image" :alt="item.title" />
              </div>
              <div class="product-card-body">
                <p class="product-card-type">{{ item.product_type }}</p>
                <h2 class="product-card-title">
                  <ais-highlight attribute="title" :hit="item" />
                </h2>
                <p class="product-card-description">
                  <ais-snippet attribute="description" :hit="item" />
                </p>
                <p class="product-card-price">${{ item.price }}</p>
              </div>
            </article>
          </template>
        </ais-hits>
        <ais-pagination />
      </div>
    </div>
  </ais-instant-search>
</template>
