---
name: food-data-lookup
description: Look up and log foods using USDA FoodData Central, Open Food Facts barcodes and photo/text estimation mapped to editable food records. Use for meal logging, nutrition data sources or food database design.
---

# Food data lookup

## Source order
1. **USDA FoodData Central** (free key): whole foods and generic items. Source of truth for nutrients.
2. **Open Food Facts** (no key, ODbL; attribute it): packaged foods by **barcode**.
3. Fallbacks with free tiers: DietlyAPI, Noms, Food Info, CalorieNinjas (natural language).
4. **Photo or text:** estimate with Claude vision (or `nutrients-mcp` as a reference), then **map each item to a USDA or Open Food Facts record**.

## Rules
- Show a confidence range for estimates (for example "520–680 kcal").
- Every logged item links to its source record and is editable; learn from user corrections.
- Store nutrients per 100 g plus the portion used; keep the source ID.
- Cache lookups; respect rate limits and licenses.
- Recall alerts: Daily Food Recalls / openFDA for logged packaged items (nice-to-have).

## Parsing pattern for "2 eggs and toast with butter"
Split into items → quantity + unit → match record → portion grams → nutrients → total with range.
