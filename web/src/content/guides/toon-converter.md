## Does TOON really save tokens?

Sometimes. Many pages promise 30 to 60%, but they usually compare TOON with *formatted* JSON, full of spaces and line breaks. Nobody has to send that to a model, because removing the spaces is free. So we counted all three, using OpenAI's o200k tokenizer:

| Data | Formatted JSON | Compact JSON | TOON | TOON against compact |
|---|---|---|---|---|
| 50 users, 4 fields each | 1,642 | 888 | 527 | 41% fewer |
| 3 users, 4 fields each | 107 | 58 | 42 | 28% fewer |
| Nested settings object | 81 | 42 | 48 | 14% more |
| 3 events with different fields | 108 | 55 | 69 | 25% more |

The pattern is clear. TOON wins when you have a list of objects with the same fields, and the longer the list, the more it wins. For nested or irregular data, `JSON.stringify(data)` without indentation is shorter, and every model already knows it well.

## Where the saving comes from

Compact JSON repeats every field name on every row:

```json
{"users":[{"id":1,"name":"Asha Rao","role":"admin"},{"id":2,"name":"Ben Cole","role":"editor"}]}
```

TOON writes the names once, like the header of a table, and says how many rows follow:

```
users[2]{id,name,role}:
  1,Asha Rao,admin
  2,Ben Cole,editor
```

When the objects in a list don't share the same fields, TOON can't build that table. It lists them one by one with indentation, and the advantage is gone.

## Before you use it in a real project

- **Test the answers, not only the size.** Models have seen far more JSON than TOON. Try 20 or 30 real questions with both formats and compare the results. A cheaper prompt isn't cheaper if you have to ask twice.
- **Tell the model what it's looking at.** One line is enough: "The data below is in TOON format. The names in braces are the columns."
- **Ask for the reply in JSON.** Most APIs can guarantee valid JSON output, and nothing similar exists for TOON.
- **Remove fields first.** Leaving out columns the model doesn't need often saves more than changing the format.
- **Look at prompt caching.** If you send the same data again and again, your provider's caching may save more than any format, with no change to the data.

## Doing it in code

```javascript
import { encode, decode } from '@toon-format/toon';

const toon = encode(data);
const back = decode(toon);
```

This is the same library the converter above uses, so you'll get the same output.
