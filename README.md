# Olist 360° Marketplace Analytics

## Intelligent E-Commerce Analytics Dashboard

Olist 360° Marketplace Analytics is a full-stack business intelligence dashboard built to analyze the Brazilian Olist e-commerce marketplace.

The application transforms Olist marketplace data into an interactive analytics platform for understanding:

- Revenue and sales performance
- Customer behavior
- Product performance
- Seller operations
- Delivery and logistics performance
- Geographic distribution across Brazil

The dashboard provides business users with interactive KPIs, charts, filters, tables, and visual analytics across multiple business areas.

---

# Project Overview

Olist is a Brazilian marketplace that connects customers, sellers, logistics providers, and payment systems.

The Olist dataset contains information about:

- Customers
- Orders
- Order items
- Products
- Sellers
- Payments
- Reviews
- Delivery
- Geolocation

This project combines these datasets into a centralized analytics dashboard.

## Business Problem

Large e-commerce marketplaces generate data across many different areas of the business.

For example:

- Revenue data is stored in orders
- Product information is stored in product tables
- Seller information is stored separately
- Customer behavior is stored separately
- Payment information is stored separately
- Delivery information is stored separately

Analyzing these datasets individually makes it difficult to understand the complete marketplace.

Olist 360° solves this problem by providing a single analytics platform where users can explore the marketplace from multiple perspectives.

---

# Dashboard Features

## Executive Dashboard

The main dashboard provides a high-level overview of marketplace performance.

Key metrics include:

- Total customers
- Total orders
- Total products
- Total sellers
- Total revenue
- Average order value
- Order growth
- Monthly revenue trends
- Geographic performance
- Product category performance

The purpose of this page is to help management quickly understand the overall health of the marketplace.

---

## Customer Analytics

The customer analytics page analyzes customer behavior.

Features include:

- Customer segmentation
- RFM analysis
- Customer distribution
- Payment behavior
- Installment analysis
- Customer reviews
- Customer purchasing patterns
- Customer journey analysis

### RFM Analysis

RFM stands for:

**Recency**
- How recently a customer made a purchase.

**Frequency**
- How often the customer purchases.

**Monetary Value**
- How much revenue the customer generates.

This analysis helps identify:

- High-value customers
- Loyal customers
- New customers
- At-risk customers
- Low-value customers

---

## Product Analytics

The product analytics section helps analyze product performance.

Features include:

- Product category performance
- Category revenue
- Category order volume
- Product price analysis
- Freight cost analysis
- Product weight analysis
- Price versus freight analysis
- Product mix

This helps answer questions such as:

- Which categories generate the highest revenue?
- Which products are expensive to ship?
- Which categories receive the most orders?
- How does product weight affect freight cost?

---

## Seller Analytics

The seller dashboard analyzes marketplace merchant performance.

Features include:

- Seller revenue
- Seller order volume
- Seller ranking
- Merchant leaderboard
- Geographic seller distribution
- Delivery performance
- Delay risk
- Cancellation risk

This helps identify:

- Top-performing sellers
- Sellers with delivery problems
- Sellers with high revenue
- Sellers that may require operational attention

---

## Logistics Analytics

The logistics dashboard focuses on order fulfillment and delivery.

Features include:

- On-time deliveries
- Delayed deliveries
- Average delivery time
- Shipping performance
- Freight efficiency
- Delivery trends
- Logistics SLA analysis

SLA means **Service Level Agreement**.

The dashboard compares:

- Estimated delivery dates
- Actual delivery dates

This helps identify whether marketplace deliveries are meeting customer expectations.

---

## Geographic Analytics

The geographic analytics page visualizes marketplace activity across Brazil.

Features include:

- Brazilian state performance
- Geographic revenue
- Order distribution
- Regional analysis
- Interactive Brazil visualization
- Regional business ledger

Users can explore which regions contribute the most to:

- Revenue
- Orders
- Customers
- Sellers

---

# Global Filters

The application includes global filters that affect analytics across multiple pages.

Available filters include:

- Date range
- Brazilian state
- Product category
- Payment type

For example, a user can select:

```text
Date:
January 2018 to December 2018

State:
São Paulo

Category:
Computers

Payment:
Credit Card