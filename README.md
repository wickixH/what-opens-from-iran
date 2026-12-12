# What opens from Iran?

Every night [BuildIran](https://buildiran.now) asks 266 developer tools, AI services and platforms the same question, from test servers inside Iran and from control servers in Europe and the US: do you answer?

This repository is the result, as open data. It updates itself every night.

**Last check: 2026-12-11**

| Result | Services |
|---|---|
| Open from Iran | 168 |
| The provider refuses Iran | 60 |
| Cannot be reached from Iran | 22 |
| Different results between cities | 11 |
| Unclear | 5 |

## Files

- [data/tools.json](data/tools.json): every service with its status, the counts from the Iranian test servers and the time it was checked.
- [data/tools.csv](data/tools.csv): the same, as a table.
- [data/history.csv](data/history.csv): every status change since this repository started, one row each.

The live copy is at https://buildiran.now/data/tools.json. Each service has its own page in English and Farsi, for example https://buildiran.now/tools/github and https://buildiran.now/fa/tools/github.

## How it is measured

The same request is sent to each service through check-host.net from test servers in Iranian cities and from control servers in Germany, the Netherlands, the US and France. The difference decides the status:

- **open**: Answered normally from Iran.
- **blocked**: The provider refused requests from Iran while answering the control servers.
- **unreachable**: No connection from Iran while the control servers connected.
- **mixed**: Different results between the Iranian test servers.
- **inconclusive**: The control servers failed too, so nothing can be said.

## What it does not tell you

- It measures reach only. It does not show whether a person in Iran can create an account or pay.
- The test servers sit in data centres. Home and mobile connections can behave differently.
- "Unreachable" cannot separate filtering inside Iran from a provider silently dropping the connection.

## Use it

The data is free to use, share and build on under [CC BY 4.0](LICENSE). Credit it as: BuildIran, https://buildiran.now.

Something wrong, or a service missing? Open an issue here, or tell us at https://buildiran.now/open.

## فارسی

هر شب [بیلدایران](https://buildiran.now/fa) از 266 ابزار و سرویس دنیای تک یه سؤال می‌پرسه، هم از سرورهای تست توی ایران و هم از سرورهای کنترل توی اروپا و آمریکا: جواب می‌دی یا نه؟

این مخزن نتیجه‌ی همون چکه، به شکل داده‌ی باز. هر شب خودش به‌روز می‌شه. آخرین چک: 2026-12-11.

- از ایران باز می‌شن: 168
- خودِ سرویس ایران رو راه نمی‌ده: 60
- از ایران وصل نمی‌شن: 22

این چک فقط می‌گه سایت از ایران باز می‌شه یا نه. نمی‌گه می‌شه ثبت‌نام کرد یا پول داد. صفحه‌ی هر سرویس به فارسی: https://buildiran.now/fa/tools

همیشه یه درِ دیگه هست.
