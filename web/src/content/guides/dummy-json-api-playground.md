## What this playground is for

Pick a kind of data on the left, choose how many records you want and click **Try It Live**. The box at the top shows the address that was called. You can use that same address in your own code without a key or an account, and it works from any website because the API allows requests from every origin.

```javascript
const res = await fetch('https://jsonformatterspro.com/api/dummy-json/users/?count=3&fields=id,name,email');
const { data } = await res.json();
console.log(data);
```

Every response has the same shape: `success`, `count` and a `data` array with the records. Untick a field to leave it out, and the `fields` part of the address changes to match.

## Test the parts of your app that are easy to forget

Most apps look fine when the data arrives instantly. These settings help you see the rest:

- **Simulate a delay** of one or two seconds and watch your loading state. Does the button stay clickable? Does the page jump when the data arrives?
- **Simulate a 404 or 500** and see what your user sees. A blank screen means the error isn't being handled.
- **Ask for 1 record, then 100.** Lists that look good with five items often break at both ends.

## Good to know

The records are random, so you get different ones each time and an `id` won't bring back the same person twice. If your test needs the same data on every run, save one response to a file and load that. All the names, emails and phone numbers are made up, and the emails use `example.com`, which never belongs to a real person.

The [documentation](/dummy-json-api/) lists every field for each kind of data. To choose your own fields, use the [Dummy JSON Generator](/dummy-json/). To get an address that returns exactly the JSON you write, use the [Mock API Generator](/mock-api/).
