<h2 id="complextype">How each part of an XSD is converted</h2>

| In the XSD | In the JSON Schema |
|---|---|
| `complexType` | `"type": "object"` |
| `sequence`, `all` | `properties`. JSON objects have no fixed order, so the order isn't enforced. |
| `choice` | `oneOf`, so exactly one of the options must be there |
| `minOccurs="0"` | Left out of `required` |
| `maxOccurs="unbounded"` or more than 1 | An `array`, with `maxItems` when there's a limit |
| `attribute` | A property with `@` in front, such as `@id` |
| `enumeration`, `pattern` | `enum`, `pattern` |
| `minLength`, `maxLength`, `minInclusive`, `maxInclusive` | `minLength`, `maxLength`, `minimum`, `maximum` |
| Named types | `definitions`, linked with `$ref` |
| `extension` of another type | `allOf` with the base type and the additions |

Whole-number types become `integer`, `decimal`, `float` and `double` become `number`, and dates become strings with a `format`.

<h2 id="examples">Examples</h2>

### An array, an optional field and an attribute

```xml
<xs:element name="order">
  <xs:complexType>
    <xs:sequence>
      <xs:element name="sku" type="xs:string" maxOccurs="unbounded"/>
      <xs:element name="note" type="xs:string" minOccurs="0"/>
    </xs:sequence>
    <xs:attribute name="id" type="xs:int" use="required"/>
  </xs:complexType>
</xs:element>
```

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "order",
  "type": "object",
  "properties": {
    "sku": { "type": "array", "items": { "type": "string" } },
    "note": { "type": "string" },
    "@id": { "type": "integer" }
  },
  "required": ["sku", "@id"]
}
```

`note` isn't in the `required` list because of `minOccurs="0"`. When nothing is written, XSD assumes `minOccurs="1"`, so `sku` is required even though the XSD never says so.

### One or the other, but not both

```xml
<xs:choice>
  <xs:element name="error" type="xs:string"/>
  <xs:element name="result" type="xs:int"/>
</xs:choice>
```

```json
{
  "type": "object",
  "properties": {
    "error": { "type": "string" },
    "result": { "type": "integer" }
  },
  "oneOf": [
    { "required": ["error"] },
    { "required": ["result"] }
  ]
}
```

A reply with an error passes, and so does one with a result. A reply with both, or with neither, fails.

### An element with text and an attribute

XML can hold a value and an attribute at once, as in `<price currency="EUR">19.50</price>`. JSON can't, so the text goes into a `#text` property:

```json
{
  "type": "object",
  "properties": {
    "#text": { "type": "number" },
    "@currency": { "type": "string" }
  },
  "required": ["#text", "@currency"]
}
```

## Check these after converting

- **Your XML-to-JSON library has to agree.** The `@` and `#text` names are a common convention, not a standard. If your library writes attributes as `_id` or `$.id`, rename them in the schema.
- **A list with one item.** Many libraries turn a single repeated element into a plain value instead of an array with one item, and the schema will then reject it. Look for a "force array" setting.
- **Extra fields are allowed.** JSON Schema accepts unknown properties unless you add `"additionalProperties": false`. XSD rejects them by default, so add it where you need the same strictness.
- **Imported files aren't loaded.** The converter reads one file. If yours uses `xs:import` or `xs:include`, paste the types you need into it first, or they'll come out as plain strings.
- **Keys and uniqueness are dropped.** `xs:key`, `xs:keyref` and `xs:unique` have no equivalent in JSON Schema, so check those rules in your code.
- **Patterns can differ.** XSD has a few shortcuts, such as `\i` and `\c`, that JavaScript doesn't understand. The sample generator also doesn't follow patterns, so fix those values by hand.

Then try the result with a real document in the [JSON Schema Validator](/json-schema-validator/), including one that should fail.
