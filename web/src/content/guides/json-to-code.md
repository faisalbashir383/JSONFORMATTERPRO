## An example

Say an API returns this order:

```json
{
  "id": 7,
  "price": 19.5,
  "tags": ["mug"],
  "items": [{ "sku": "A1", "qty": 2 }],
  "owner": { "name": "Asha" }
}
```

Paste it on the left and pick TypeScript, and you get one interface for each object:

```typescript
export interface Root {
  id: number;
  price: number;
  tags: string[];
  items: ItemsItem[];
  owner: Owner;
}

export interface Owner {
  name: string;
}

export interface ItemsItem {
  sku: string;
  qty: number;
}
```

Pick Go for the same JSON and you get structs with the right `json:"..."` tags. Whole numbers become `int` and decimals become `float64`.

## Check these before you use the code

The tool can only see the one sample you give it. It can't know what the API does on other days, so read through the result with these in mind:

- **Arrays are typed from their first item.** If the second item has a field the first one lacks, that field is missing from the result. Put the most complete item first.
- **`null` says nothing about the type.** A field that's `null` in your sample comes out as a loose placeholder type. Replace the `null` with a real value before you convert, then mark the field as optional in the code.
- **Nothing is marked optional.** If the API sometimes leaves a field out, add the `?` in TypeScript, `Optional` in Python or a pointer in Go yourself.
- **Whole numbers can mislead.** A price of `20` looks like an integer, and the next response may say `19.99`. Use a decimal in your sample for anything that can have one.
- **Dates are strings.** JSON has no date type, so `"2026-01-05T10:00:00Z"` comes out as text. Change it to `datetime`, `time.Time` or `Instant` where your language can parse it.
- **Rename `Root` and `ItemsItem`.** They're named after their position in the JSON. `Order` and `OrderLine` will make more sense in six months.

## Getting a good sample

Use a real response instead of the example in the documentation, which is often out of date. Copy it from the Network tab in your browser's developer tools, and choose a record with as many fields filled in as you can find. If you have several, combine them into one that shows every field.

Take out real names, emails and tokens first if the code is going to be shared. The conversion runs in your browser and nothing is uploaded, but samples have a habit of ending up in commit messages and tickets.

## When to use something else

If the API publishes an OpenAPI or JSON Schema file, generate your code from that. A schema states which fields are optional, which values are allowed and what each one means, and a sample can't. You can read an OpenAPI file in the [Swagger Viewer](/swagger-viewer/) and test data against a schema with the [JSON Schema Validator](/json-schema-validator/).

If the JSON won't convert because it isn't valid, the [JSON Formatter](/) will show you the line with the problem.
