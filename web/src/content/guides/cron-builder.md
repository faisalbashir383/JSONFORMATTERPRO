## How to read a cron expression

The five fields go from left to right: minute, hour, day of the month, month, day of the week.

```
30 9 * * 1-5
│  │ │ │ └── Monday to Friday
│  │ │ └──── every month
│  │ └────── every day of the month
│  └──────── 9 AM
└─────────── minute 30
```

So this runs at 9:30 AM on weekdays. Choose values in the dropdowns above or click a preset, and the expression and its description update together.

## Expressions people often need

These go beyond the dropdowns. Copy one and change the numbers.

| Expression | When it runs |
|---|---|
| `*/15 9-17 * * 1-5` | Every 15 minutes from 9:00 AM to 5:45 PM, on weekdays |
| `0 8,20 * * *` | 8 AM and 8 PM every day |
| `0 3 * * 0` | 3 AM every Sunday |
| `30 2 1 * *` | 2:30 AM on the first of each month |
| `0 0 1 */3 *` | Midnight on 1 January, April, July and October |
| `5 4 * * *` | 4:05 AM every day, a good time for backups |

## Mistakes that catch almost everyone

**Leaving the minute as `*`.** `* 9 * * *` doesn't mean "at 9 AM". It runs every minute from 9:00 to 9:59, which is 60 times. You want `0 9 * * *`.

**Setting both day fields.** `0 9 13 * 5` looks like Friday the 13th. In standard cron it runs on every 13th *and* on every Friday, because when both fields are set either one is enough. Set one, and check the other inside your script.

**Uneven steps.** `*/7` in the minute field doesn't run every 7 minutes. It runs at 0, 7, 14 and so on up to 56, then starts again at 0, only 4 minutes later. Use numbers that divide evenly into 60.

**Using `L` for the last day of the month.** The "Last day" option above works in schedulers like Quartz and AWS EventBridge, but not in the normal Linux crontab. There, run the job on days 28 to 31 and check whether tomorrow is the 1st:

```bash
0 23 28-31 * * [ "$(date -d tomorrow +\%d)" = "01" ] && /home/app/month-end.sh
```

## It works by hand but not in cron

- **Use full paths.** Cron runs with a very short `PATH`, so `node` or `python3` may not be found. Write `/usr/bin/python3 /home/app/job.py`.
- **Escape percent signs.** In a crontab, `%` means a new line. That's why `date` above has `\%d`.
- **Save the output.** Add `>> /home/app/job.log 2>&1` to the end of the line. Without it, the error message has probably gone to a local mailbox nobody reads.
- **Check the time zone.** Cron uses the server's, which is usually UTC. Run `date` on the server to see.
- **Avoid 1 AM to 3 AM if your server changes its clocks.** In spring that hour can be skipped, and in autumn it can happen twice.

## Not every scheduler is the same

GitHub Actions uses five fields, uses UTC by default, and won't run a job more often than every 5 minutes. Busy periods can delay it further. Kubernetes CronJobs also use five fields and let you set `timeZone`. Quartz puts seconds at the front, and AWS EventBridge adds a year at the end and needs a `?` in one of the two day fields. When you move an expression from one to another, check the number of fields first.
